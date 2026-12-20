// Conversa com o Stockfish (protocolo UCI). O motor roda num Web Worker, dentro do navegador: nenhuma posição sai do aparelho.
// `criarCanal` é injetável: os testes ligam o mesmo motor pelo Node.

/** aleatorio: chance de um lance qualquer; opcoes: entre quantas das melhores linhas o motor escolhe; elo: limite do próprio Stockfish. */
export const NIVEIS = [
  { id: 1, nome: 'Primeiros lances', descricao: 'Conhece as regras e pouco mais; deixa peças sem defesa.', aleatorio: .45, opcoes: 6, profundidade: 1 },
  { id: 2, nome: 'Principiante', descricao: 'Captura o que vê, mas erra com frequência.', aleatorio: .22, opcoes: 5, profundidade: 2 },
  { id: 3, nome: 'Amador', descricao: 'Defende as peças e cai em táticas de dois lances.', aleatorio: .08, opcoes: 4, profundidade: 4 },
  { id: 4, nome: 'Clube', descricao: 'Joga com plano e pune erros simples.', elo: 1400, tempo: 250 },
  { id: 5, nome: 'Clube forte', descricao: 'Tática segura e poucos descuidos.', elo: 1700, tempo: 350 },
  { id: 6, nome: 'Candidato', descricao: 'Exige precisão em todas as fases.', elo: 2000, tempo: 500 },
  { id: 7, nome: 'Mestre', descricao: 'Pune quase todo erro.', elo: 2400, tempo: 700 },
  { id: 8, nome: 'Força plena', descricao: 'O motor sem limite, para estudo e resistência.', tempo: 1000 },
];
export const nivelPorId = (id) => NIVEIS.find((n) => n.id === Number(id)) || NIVEIS[0];

/** Pontos do estudante numa partida do histórico: 1, 0,5 ou 0. */
export const pontos = ({ resultado, cor }) => (resultado === '1/2-1/2' ? .5 : (resultado === '1-0') === (cor === 'w') ? 1 : 0);
/** Força indicada para a próxima partida: sobe com duas vitórias nas três últimas do nível, desce com três derrotas. */
export function nivelSugerido(historico) {
  const atual = historico.at(-1)?.nivel;
  if (!atual) return 1;
  const ultimas = historico.filter((h) => h.nivel === atual).slice(-3), soma = ultimas.reduce((s, h) => s + pontos(h), 0);
  if (ultimas.length === 3 && soma === 0) return Math.max(1, atual - 1);
  return soma >= 2 ? Math.min(NIVEIS.length, atual + 1) : atual;
}

const ARQUIVO = new URL('../vendor/stockfish/stockfish-19-lite-single.js', import.meta.url);
const TEMPO_LIMITE = 30000;

function canalDoNavegador() {
  const w = new Worker(ARQUIVO);
  return { enviar: (t) => w.postMessage(t), ouvir: (fn) => { w.onmessage = (e) => fn(String(e.data)); },
    falhar: (fn) => { w.onerror = (e) => fn(new Error(e.message || 'o motor não carregou')); }, fechar: () => w.terminate() };
}

/** Uma linha "info" com avaliação exata, do ponto de vista de quem joga; null para as demais. */
export function lerInfo(linha) {
  if (/\b(lower|upper)bound\b/.test(linha)) return null;
  const placar = /\bscore (cp|mate) (-?\d+)/.exec(linha), pv = /\bpv (.+)$/.exec(linha);
  if (!placar || !pv) return null;
  const n = Number(placar[2]);
  return { ordem: Number(/\bmultipv (\d+)/.exec(linha)?.[1] || 1), cp: placar[1] === 'cp' ? n : null, mate: placar[1] === 'mate' ? n : null, pv: pv[1].trim().split(' ') };
}

export function criarMotor(criarCanal = canalDoNavegador) {
  let canal = null, aberto = null, ouvinte = null, rejeitar = null;
  let fila = Promise.resolve();

  function fechar(erro = new Error('motor encerrado')) {
    canal?.fechar();
    canal = null; aberto = null;
    rejeitar?.(erro);
  }
  /** Envia comandos e espera a linha que satisfaz `fim`; `cada` vê todas as linhas. */
  function pedir(comandos, fim, cada, limite = TEMPO_LIMITE) {
    return new Promise((ok, falha) => {
      if (!canal) { falha(new Error('motor encerrado')); return; }
      const relogio = setTimeout(() => fechar(new Error('o motor demorou demais para responder')), limite);
      const acabar = (fn) => (v) => { clearTimeout(relogio); ouvinte = rejeitar = null; fn(v); };
      rejeitar = acabar(falha);
      ouvinte = (linha) => { cada?.(linha); if (fim(linha)) acabar(ok)(linha); };
      for (const c of comandos) canal.enviar(c);
    });
  }
  function abrir() {
    aberto ||= (async () => {
      canal = criarCanal();
      canal.ouvir((linha) => ouvinte?.(linha));
      canal.falhar?.((e) => fechar(e));
      await pedir(['uci'], (l) => l.startsWith('uciok'));
      await pedir(['setoption name Hash value 16', 'isready'], (l) => l.startsWith('readyok'));
    })().catch((e) => { fechar(e); throw e; });
    return aberto;
  }
  /** Um cálculo por vez: o protocolo não distingue respostas de buscas simultâneas. */
  function calcular(fen, { profundidade, tempo, linhas = 1, elo = null }) {
    const tarefa = fila.then(async () => {
      await abrir();
      const melhores = [];
      const fim = await pedir([
        `setoption name UCI_LimitStrength value ${elo ? 'true' : 'false'}`, ...(elo ? [`setoption name UCI_Elo value ${elo}`] : []),
        `setoption name MultiPV value ${linhas}`, `position fen ${fen}`,
        `go${profundidade ? ` depth ${profundidade}` : ''}${tempo ? ` movetime ${tempo}` : ''}`,
      ], (l) => l.startsWith('bestmove'), (l) => { const i = lerInfo(l); if (i) melhores[i.ordem - 1] = i; });
      const lance = fim.split(' ')[1];
      return { lance: lance === '(none)' ? null : lance, linhas: melhores.filter(Boolean) };
    });
    fila = tarefa.catch(() => {});
    return tarefa;
  }

  return {
    abrir,
    fechar: () => fechar(),
    /** Avaliação para estudo, sem limite de força. cp e mate do ponto de vista de quem tem a vez. */
    async avaliar(fen, { profundidade = 12, tempo } = {}) {
      const r = await calcular(fen, { profundidade, tempo }), l = r.linhas[0];
      return { cp: l ? l.cp : 0, mate: l ? l.mate : null, melhor: r.lance };
    },
    /** Lance do adversário no nível pedido. `legais`: lances em notação UCI, para os níveis que erram de propósito. */
    async jogar(fen, nivel, legais, aleatorio = Math.random) {
      if (nivel.aleatorio && aleatorio() < nivel.aleatorio) return legais[Math.floor(aleatorio() * legais.length)];
      if (!nivel.opcoes) return (await calcular(fen, { tempo: nivel.tempo, elo: nivel.elo })).lance;
      const r = await calcular(fen, { profundidade: nivel.profundidade, linhas: nivel.opcoes });
      const valor = (l) => (l.mate !== null ? Math.sign(l.mate) * 10000 : l.cp);
      // entre as linhas a menos de um peão e meio da melhor: variado, sem entregar a partida a cada lance
      const boas = r.linhas.filter((l) => valor(l) >= valor(r.linhas[0]) - 150);
      return boas.length ? boas[Math.floor(aleatorio() * boas.length)].pv[0] : r.lance;
    },
  };
}
