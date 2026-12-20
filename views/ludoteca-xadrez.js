// Jogar xadrez: configuração, partida contra o Stockfish local, histórico e análise. Independente das aulas.
// A partida vive no módulo, fora da tela: os redesenhos do app só trocam a vista ligada a ela.
import { esc, fmtData, link, novoId, salvarArquivo, toast } from '../ui.js';
import { avisoDeGravacao, gravarEscola, ler } from '../ludoteca/armazem.js';
import { adicionarErroDePartida } from '../ludoteca/progresso.js';
import { Chess } from '../ludoteca/vendor/chess.js';
import { criarTabuleiro, sanPt } from '../ludoteca/xadrez/tabuleiro.js';
import { criarMotor, NIVEIS, nivelPorId, nivelSugerido, pontos } from '../ludoteca/xadrez/motor.js';
import { analisarPartida, CLASSES, exercicioDoErro, fimDeJogo, jogarUCI, resultadoPorTempo, TEMAS } from '../ludoteca/xadrez/analise.js';

const RELOGIOS = [['', 'Sem relógio'], ['300+3', '5 min + 3 s por lance'], ['600+5', '10 min + 5 s por lance'], ['900+10', '15 min + 10 s por lance'], ['1800+0', '30 min']];
const NOMES_COR = { w: 'brancas', b: 'pretas' };
const PAUSA_MOTOR = 450; // ms: resposta instantânea atrapalha acompanhar o lance
const migalha = (...resto) => `<nav class="migalha" aria-label="Você está em">${[link('ludoteca', 'Ludoteca'), link('ludoteca-xadrez', 'Xadrez'), ...resto].join(' / ')}</nav>`;
const abas = (atual) => `<nav class="abas-mapa" aria-label="Jogar">${[['jogar', 'Nova partida'], ['historico', 'Histórico']].map(([id, n]) => `<a href="#ludoteca-xadrez.${id}"${id === atual ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
const aviso = () => (avisoDeGravacao() ? `<div class="aviso" role="alert">${esc(avisoDeGravacao())}</div>` : '');
const ROTULO = { 1: 'Vitória', .5: 'Empate', 0: 'Derrota' };
const gravarEmCurso = (emCurso) => gravarEscola('xadrez', (e) => ({ ...e, emCurso }));

let motor = null;
const obterMotor = () => (motor ||= criarMotor());
// fora das telas de xadrez, o motor libera a memória
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#ludoteca-xadrez.')) { motor?.fechar(); motor = null; } });

/* ---------- Partida em curso ---------- */
let partida = null; // { dados, jogo, vista, pensando, tique, erro, fim }

function retomar(dados) {
  const jogo = new Chess();
  for (const l of dados.lances) jogo.move(l);
  return { dados, jogo, vista: null, pensando: false, tique: 0, erro: '', fim: null };
}
const emVista = (p) => Boolean(p.vista?.root.isConnected);

function salvar(p) {
  p.dados = { ...p.dados, lances: p.jogo.history() };
  gravarEmCurso(p.dados);
}
function encerrar(p, { resultado, motivo }) {
  if (p.fim) return;
  clearInterval(p.tique);
  const { relogio: _, ...dados } = p.dados;
  p.fim = { resultado, motivo };
  const registro = { ...dados, lances: p.jogo.history(), data: Date.now(), resultado, motivo, temas: [] };
  const chave = { 1: 'vitorias', .5: 'empates', 0: 'derrotas' }[pontos(registro)];
  if (registro.lances.length < 2) { gravarEmCurso(null); p.semRegistro = true; } else gravarEscola('xadrez', (e) => ({ ...e, emCurso: null, historico: [...e.historico, registro],
    totais: { ...e.totais, partidas: (e.totais.partidas || 0) + 1, [chave]: (e.totais[chave] || 0) + 1 } }));
  p.vista?.atualizar();
}
/** Depois de cada lance: incremento, gravação, fim natural e vez do computador. */
function depoisDoLance(p, quem, lance) {
  if (p.dados.relogio) p.dados = { ...p.dados, relogio: { ...p.dados.relogio, [quem]: p.dados.relogio[quem] + p.dados.tempo.inc } };
  salvar(p);
  p.ultimo = { from: lance.from, to: lance.to };
  const fim = fimDeJogo(p.jogo);
  if (fim) encerrar(p, fim); else p.vista?.atualizar(quem === p.dados.cor ? '' : `O computador jogou ${sanPt(lance.san)}${p.jogo.inCheck() ? '. Xeque' : ''}.`);
  if (!fim) vezDoMotor(p);
}
async function vezDoMotor(p) {
  if (p.fim || p.pensando || p.jogo.turn() === p.dados.cor || !emVista(p)) return;
  p.pensando = true;
  p.erro = '';
  p.vista.atualizar();
  const fen = p.jogo.fen(), nivel = nivelPorId(p.dados.nivel), restante = p.dados.relogio?.[p.jogo.turn()];
  try {
    const legais = p.jogo.moves({ verbose: true }).map((l) => l.from + l.to + (l.promotion || ''));
    const forca = { ...nivel, ...(nivel.tempo && restante ? { tempo: Math.max(50, Math.min(nivel.tempo, restante / 25)) | 0 } : {}) };
    const [uci] = await Promise.all([obterMotor().jogar(fen, forca, legais), new Promise((r) => setTimeout(r, PAUSA_MOTOR))]);
    p.pensando = false;
    if (p.fim || p !== partida || p.jogo.fen() !== fen) return;
    depoisDoLance(p, p.jogo.turn(), jogarUCI(p.jogo, uci));
  } catch (e) {
    p.pensando = false;
    if (emVista(p)) { p.erro = `O computador não respondeu: ${e.message}.`; p.vista.atualizar(); }
  }
}
function ligarRelogio(p) {
  clearInterval(p.tique);
  if (!p.dados.relogio || p.fim) return;
  let antes = performance.now();
  p.tique = setInterval(() => {
    // fora da tela o relógio para, e a partida fica à espera
    if (!emVista(p)) { clearInterval(p.tique); if (!p.fim) salvar(p); return; }
    const agora = performance.now(), vez = p.jogo.turn(), parado = p.erro !== '';
    const resta = Math.max(0, p.dados.relogio[vez] - (parado ? 0 : agora - antes));
    antes = agora;
    p.dados = { ...p.dados, relogio: { ...p.dados.relogio, [vez]: resta } };
    p.vista.relogios();
    if (resta === 0) encerrar(p, { resultado: resultadoPorTempo(p.jogo.fen(), vez), motivo: 'tempo esgotado' });
  }, 200);
}

/* ---------- Nova partida ---------- */
function jogar(e) {
  const sugerido = nivelSugerido(e.historico);
  return `<header class="cab">${migalha('Jogar')}<h1>Nova partida</h1><p class="sub">Partida livre contra o computador. O motor roda neste aparelho, sem conexão com serviço algum. Não é preciso ter feito nenhuma aula.</p></header>${abas('jogar')}${aviso()}
  ${e.emCurso ? `<div class="vazio"><p>Há uma partida em andamento, de ${fmtData(e.emCurso.inicio)}, com ${Math.ceil(e.emCurso.lances.length / 2)} lances.</p><p class="saidas">${link('ludoteca-xadrez.partida', 'Continuar', 'btn primario')}</p></div>` : ''}
  <form class="lud-config"><fieldset><legend>Força do adversário</legend>${NIVEIS.map((n) => `<label class="opcao"><input type="radio" name="nivel" value="${n.id}"${n.id === sugerido ? ' checked' : ''}> <span><strong>${n.id}. ${n.nome}</strong>${n.id === sugerido ? ' <span class="chip ok">indicado</span>' : ''}<br><span class="meta">${n.descricao}</span></span></label>`).join('')}</fieldset>
    <div><fieldset><legend>Suas peças</legend>${[['w', 'Brancas'], ['b', 'Pretas'], ['s', 'Sorteio']].map(([v, n], i) => `<label class="opcao"><input type="radio" name="cor" value="${v}"${i ? '' : ' checked'}> <span>${n}</span></label>`).join('')}</fieldset>
    <fieldset><legend>Tempo</legend>${RELOGIOS.map(([v, n], i) => `<label class="opcao"><input type="radio" name="tempo" value="${v}"${i ? '' : ' checked'}> <span>${n}</span></label>`).join('')}</fieldset>
    <p class="saidas"><button type="submit" class="btn primario grande">Começar</button></p></div></form>`;
}
jogar.ligar = (root, ctx) => root.querySelector('form').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const emCurso = ler().xadrez.emCurso;
  if (emCurso?.lances.length && !confirm('A partida em andamento será abandonada e não entrará no histórico. Começar outra?')) return;
  const f = new FormData(ev.target), [base, inc] = f.get('tempo') ? f.get('tempo').split('+').map((s) => Number(s) * 1000) : [];
  const cor = f.get('cor') === 's' ? (Math.random() < .5 ? 'w' : 'b') : f.get('cor');
  clearInterval(partida?.tique);
  partida = retomar({ id: novoId('x'), inicio: Date.now(), cor, nivel: Number(f.get('nivel')), tempo: base ? { base, inc } : null, relogio: base ? { w: base, b: base } : null, lances: [], voltas: 0 });
  gravarEmCurso(partida.dados);
  ctx.nav('ludoteca-xadrez.partida');
});

/* ---------- Tela da partida ---------- */
const relogioTexto = (ms) => { const s = Math.ceil(ms / 1000); return ms < 20000 ? (ms / 1000).toFixed(1).replace('.', ',') : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const lancesHTML = (lances, atual = -1, href = false) => {
  const celula = (san, i) => (san ? (href ? `<button type="button" data-ir="${i + 1}"${i + 1 === atual ? ' aria-current="true"' : ''}>${esc(sanPt(san))}</button>` : `<span${i === lances.length - 1 ? ' class="ultimo"' : ''}>${esc(sanPt(san))}</span>`) : '<span></span>');
  return lances.length ? `<ol class="lud-lances">${Array.from({ length: Math.ceil(lances.length / 2) }, (_, k) => `<li>${celula(lances[2 * k], 2 * k)}${celula(lances[2 * k + 1], 2 * k + 1)}</li>`).join('')}</ol>` : '<p class="estado-vazio">Nenhum lance ainda.</p>';
};

function telaPartida(e) {
  if (!partida || (!partida.fim && partida.dados.id !== e.emCurso?.id)) partida = e.emCurso ? retomar(e.emCurso) : null;
  if (!partida) return `<header class="cab">${migalha('Jogar')}<h1>Partida</h1></header><p class="estado-vazio">Nenhuma partida em andamento. ${link('ludoteca-xadrez.jogar', 'Começar uma')}</p>`;
  const n = nivelPorId(partida.dados.nivel);
  const jogador = (quem, nome) => `<p class="lud-jogador"><span>${nome}</span>${partida.dados.relogio ? `<time data-relogio="${quem}"></time>` : ''}</p>`;
  const eu = partida.dados.cor, ele = eu === 'w' ? 'b' : 'w';
  return `<header class="cab cab-jogo">${migalha('Jogar')}<h1>Partida</h1></header>${aviso()}
  <div class="lud-jogo"><div class="lud-quadro">${jogador(ele, `Computador · ${n.nome}`)}<div data-tabuleiro></div>${jogador(eu, `Você · ${NOMES_COR[eu]}`)}</div>
    <div class="lud-lado"><div class="lud-estado" role="status" data-estado></div><div data-fim></div><h2>Lances</h2><div data-lances></div>
      <p class="saidas" data-acoes><button type="button" class="btn" data-virar>Virar o tabuleiro</button>${partida.dados.tempo ? '' : '<button type="button" class="btn" data-voltar>Voltar um lance</button>'}<button type="button" class="btn" data-desistir>Desistir</button></p></div></div>`;
}
telaPartida.ligar = (root) => {
  const p = partida;
  if (!p) return;
  const $ = (s) => root.querySelector(s);
  const quadro = criarTabuleiro($('[data-tabuleiro]'), { fen: p.jogo.fen(), orientacao: p.orientacao || p.dados.cor, ultimo: p.ultimo, aoJogar(lance) {
    if (p.fim || p.jogo.turn() !== p.dados.cor) return;
    depoisDoLance(p, p.dados.cor, p.jogo.move(lance));
  } });
  p.vista = {
    root,
    relogios() {
      for (const t of root.querySelectorAll('[data-relogio]')) {
        const ms = p.dados.relogio[t.dataset.relogio];
        t.textContent = relogioTexto(ms);
        t.classList.toggle('correndo', !p.fim && p.jogo.turn() === t.dataset.relogio);
        t.classList.toggle('pouco', ms < 20000);
      }
    },
    atualizar(frase = '') {
      const minha = p.jogo.turn() === p.dados.cor && !p.fim;
      quadro.mostrar({ fen: p.jogo.fen(), ultimo: p.ultimo || null, cor: minha ? p.dados.cor : null });
      $('[data-lances]').innerHTML = lancesHTML(p.jogo.history());
      $('[data-lances] ol')?.scrollTo(0, 1e6);
      $('[data-acoes]').hidden = Boolean(p.fim);
      const voltar = $('[data-voltar]');
      if (voltar) voltar.disabled = !minha || p.jogo.history().length < 2;
      $('[data-estado]').innerHTML = p.fim ? '' : p.erro ? `<p>${esc(p.erro)}</p><button type="button" class="btn" data-tentar>Tentar de novo</button>`
        : minha ? `${esc(frase)} ${p.jogo.inCheck() && !frase ? 'Xeque. ' : ''}Sua vez.` : 'O computador está pensando…';
      $('[data-tentar]')?.addEventListener('click', () => vezDoMotor(p));
      if (p.fim) {
        const pts = pontos({ resultado: p.fim.resultado, cor: p.dados.cor });
        $('[data-fim]').innerHTML = `<div class="vazio" role="status"><h2>${ROTULO[pts]}</h2><p>${esc(p.fim.resultado.replace('1/2-1/2', '½–½').replace('-', '–'))}, por ${esc(p.fim.motivo)}.</p>
          ${p.semRegistro ? '<p class="meta">Partida curta demais para o histórico.</p>' : ''}
          <p class="saidas">${p.semRegistro ? '' : link(`ludoteca-xadrez.analise.${p.dados.id}`, 'Analisar a partida', 'btn primario')}${link('ludoteca-xadrez.jogar', 'Nova partida', 'btn')}</p></div>`;
      }
      if (p.dados.relogio) this.relogios();
    },
  };
  $('[data-virar]').addEventListener('click', () => { p.orientacao = quadro.virar(); });
  $('[data-voltar]')?.addEventListener('click', () => {
    p.jogo.undo(); p.jogo.undo();
    p.dados = { ...p.dados, voltas: p.dados.voltas + 1 };
    const u = p.jogo.history({ verbose: true }).at(-1);
    p.ultimo = u ? { from: u.from, to: u.to } : null;
    salvar(p);
    p.vista.atualizar('Lance desfeito.');
  });
  $('[data-desistir]').addEventListener('click', () => { if (confirm('Desistir desta partida?')) encerrar(p, { resultado: p.dados.cor === 'w' ? '0-1' : '1-0', motivo: 'desistência' }); });
  p.vista.atualizar();
  ligarRelogio(p);
  vezDoMotor(p);
};

/* ---------- Histórico e estatísticas ---------- */
function pgn(h) {
  const j = new Chess(), n = nivelPorId(h.nivel), d = new Date(h.data);
  for (const l of h.lances) j.move(l);
  const nomes = h.cor === 'w' ? ['Estudante', `Stockfish (${n.nome})`] : [`Stockfish (${n.nome})`, 'Estudante'];
  const campos = { Event: 'Partida livre', Site: 'Academia da Verdade, Ludoteca', Date: `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`, Round: '-', White: nomes[0], Black: nomes[1], Result: h.resultado,
    TimeControl: h.tempo ? `${h.tempo.base / 1000}+${h.tempo.inc / 1000}` : '-', Termination: h.motivo };
  for (const [k, v] of Object.entries(campos)) j.setHeader(k, v);
  return j.pgn();
}
function historico(e) {
  const t = e.totais, analisadas = e.historico.filter((h) => h.analise), media = analisadas.length ? Math.round(analisadas.reduce((s, h) => s + h.analise.precisao, 0) / analisadas.length) : null;
  const porNivel = NIVEIS.map((n) => ({ n, hs: e.historico.filter((h) => h.nivel === n.id) })).filter((x) => x.hs.length);
  return `<header class="cab">${migalha('Jogar')}<h1>Histórico de partidas</h1><p class="sub">Registro das partidas livres. Não altera notas nem o percurso das aulas.</p></header>${abas('historico')}${aviso()}
  ${e.historico.length ? `<div class="balanco"><dl><div class="b-ok"><dt>vitórias</dt><dd>${t.vitorias || 0}</dd></div><div><dt>empates</dt><dd>${t.empates || 0}</dd></div><div class="b-rever"><dt>derrotas</dt><dd>${t.derrotas || 0}</dd></div><div><dt>precisão média</dt><dd>${media === null ? '—' : `${media}%`}</dd></div></dl></div>
  <section><h2>Por força</h2><div class="tabela-wrap"><table><thead><tr><th>Adversário</th><th>Partidas</th><th>Pontos</th></tr></thead><tbody>${porNivel.map(({ n, hs }) => `<tr><td>${n.id}. ${n.nome}</td><td class="num-tab">${hs.length}</td><td class="num-tab">${String(hs.reduce((s, h) => s + pontos(h), 0)).replace('.', ',')}</td></tr>`).join('')}</tbody></table></div></section>
  <section><h2>Partidas</h2><div class="tabela-wrap"><table><thead><tr><th>Data</th><th>Adversário</th><th>Peças</th><th>Resultado</th><th>Lances</th><th>Precisão</th><th></th></tr></thead><tbody>${[...e.historico].reverse().map((h) => `<tr><td>${fmtData(h.data)}</td><td>${esc(nivelPorId(h.nivel).nome)}</td><td>${NOMES_COR[h.cor]}</td><td>${ROTULO[pontos(h)]}, ${esc(h.motivo)}</td><td class="num-tab">${Math.ceil(h.lances.length / 2)}</td><td class="num-tab">${h.analise ? `${h.analise.precisao}%` : '—'}</td><td>${link(`ludoteca-xadrez.analise.${h.id}`, h.analise ? 'Rever' : 'Analisar')}</td></tr>`).join('')}</tbody></table></div>
    <p class="saidas"><button type="button" class="btn" data-pgn>Exportar todas em PGN</button></p></section>` : `<p class="estado-vazio">Nenhuma partida terminada. ${link('ludoteca-xadrez.jogar', 'Jogar a primeira')}</p>`}`;
}
historico.ligar = (root) => root.querySelector('[data-pgn]')?.addEventListener('click', () => salvarArquivo('partidas.pgn', `${ler().xadrez.historico.map(pgn).join('\n\n')}\n`));

/* ---------- Análise ---------- */
let posicaoVista = { id: null, ply: 0 };
let analisando = null; // { id, feito, total }
const tracadoHTML = (v) => {
  const x = (i) => ((i / Math.max(1, v.length - 1)) * 300).toFixed(1), y = (p) => (80 - p * .8).toFixed(1);
  return `<svg class="lud-tracado" viewBox="0 0 300 80" preserveAspectRatio="none" role="img" aria-label="Chance das brancas ao longo da partida: começa em ${v[0]}% e termina em ${v.at(-1)}%"><path class="area" d="M0 80 ${v.map((p, i) => `L${x(i)} ${y(p)}`).join(' ')} L300 80Z"/><line x1="0" x2="300" y1="40" y2="40"/></svg>`;
};
function analise(e, id) {
  const h = e.historico.find((x) => x.id === id);
  if (!h) return `<header class="cab">${migalha(link('ludoteca-xadrez.historico', 'Histórico'))}<h1>Análise</h1></header><p class="estado-vazio">Esta partida não está mais no histórico.</p>`;
  if (posicaoVista.id !== id) posicaoVista = { id, ply: 0 };
  const a = h.analise, erros = a?.lances.filter((l) => l.classe !== 'bom') || [];
  const andamento = analisando?.id === id;
  return `<header class="cab cab-jogo">${migalha(link('ludoteca-xadrez.historico', 'Histórico'))}<h1>Análise da partida</h1><p class="sub">${ROTULO[pontos(h)]} com as ${NOMES_COR[h.cor]} contra ${esc(nivelPorId(h.nivel).nome)}, em ${fmtData(h.data)}.</p></header>${aviso()}
  <div class="lud-jogo"><div class="lud-quadro"><div data-tabuleiro></div><p class="saidas lud-navegar"><button type="button" class="btn" data-mover="-999" aria-label="Início">«</button><button type="button" class="btn" data-mover="-1" aria-label="Lance anterior">‹</button><button type="button" class="btn" data-mover="1" aria-label="Lance seguinte">›</button><button type="button" class="btn" data-mover="999" aria-label="Fim">»</button></p>${a ? tracadoHTML(a.tracado) : ''}</div>
    <div class="lud-lado">${a ? `<p class="lud-precisao"><strong>${a.precisao}%</strong> de precisão</p><p class="meta">Comparação com os lances do motor. Antes de ler, pense no que você via em cada momento.</p>` : `<div class="vazio"><p>${andamento ? 'Analisando…' : 'O motor percorre a partida e aponta os lances que mais custaram. Leva alguns segundos.'}</p>${andamento ? '<progress data-progresso></progress>' : '<p class="saidas"><button type="button" class="btn primario" data-analisar>Analisar agora</button></p>'}</div>`}
      <div class="lud-estado" role="status" data-comentario></div><h2>Lances</h2><div data-lances></div><p class="saidas"><button type="button" class="btn" data-pgn>Exportar PGN</button></p></div></div>
  ${a ? `<section><h2>Momentos a rever</h2>${erros.length ? `<ul class="lista-curta lud-erros">${erros.map((l) => `<li><p><strong>${Math.ceil(l.ply / 2)}${l.ply % 2 ? '.' : '…'} ${esc(sanPt(l.san))}</strong> <span class="chip ${l.classe === 'imprecisao' ? '' : 'alerta'}">${CLASSES[l.classe]}</span><br>Melhor: <strong>${esc(sanPt(l.melhor))}</strong>. ${esc(TEMAS[l.tema].nome)}. ${link(`ludoteca-xadrez.aula.${TEMAS[l.tema].aula}`, 'Ver a aula')}</p>
      <p class="saidas"><button type="button" class="btn pequeno" data-ir="${l.ply - 1}">Ver a posição</button>${l.classe === 'imprecisao' ? '' : `<button type="button" class="btn pequeno" data-treinar="${l.ply}"${e.erros.some((x) => x.id === `p-${id}-${l.ply}`) ? ' disabled' : ''}>${e.erros.some((x) => x.id === `p-${id}-${l.ply}`) ? 'Na revisão' : 'Transformar em exercício'}</button>`}</p></li>`).join('')}</ul>` : '<p class="estado-vazio">Nenhum lance seu custou mais do que uma pequena diferença.</p>'}</section>` : ''}`;
}
analise.ligar = (root, ctx, id) => {
  const h = ler().xadrez.historico.find((x) => x.id === id);
  if (!h) return;
  const jogo = new Chess(), posicoes = [{ fen: jogo.fen(), ultimo: null }];
  for (const l of h.lances) { const m = jogo.move(l); posicoes.push({ fen: jogo.fen(), ultimo: m }); }
  const quadro = criarTabuleiro(root.querySelector('[data-tabuleiro]'), { orientacao: h.cor });
  const porPly = new Map((h.analise?.lances || []).map((l) => [l.ply, l]));
  const ir = (ply) => {
    posicaoVista.ply = Math.max(0, Math.min(h.lances.length, ply));
    const p = posicaoVista.ply, l = porPly.get(p), focado = document.activeElement?.closest?.('[data-lances]');
    quadro.mostrar(posicoes[p]);
    root.querySelector('[data-lances]').innerHTML = lancesHTML(h.lances, p, true);
    root.querySelector('[data-lances] [aria-current]')?.scrollIntoView({ block: 'nearest' });
    if (focado) root.querySelector('[data-lances] [aria-current]')?.focus({ preventScroll: true });
    root.querySelector('[data-comentario]').textContent = l ? `${sanPt(l.san)}: ${CLASSES[l.classe].toLowerCase()}${l.classe === 'bom' ? '' : `. O motor preferia ${sanPt(l.melhor)}`}.` : '';
    root.querySelectorAll('[data-mover]').forEach((b) => { b.disabled = Number(b.dataset.mover) < 0 ? p === 0 : p === h.lances.length; });
  };
  root.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-mover], [data-ir], [data-treinar]');
    if (!b) return;
    if (b.dataset.mover) ir(posicaoVista.ply + Number(b.dataset.mover));
    else if (b.dataset.ir) { ir(Number(b.dataset.ir)); if (b.closest('.lud-erros')) root.querySelector('.lud-quadro').scrollIntoView({ block: 'center' }); } else {
      const l = porPly.get(Number(b.dataset.treinar));
      gravarEscola('xadrez', (e) => adicionarErroDePartida(e, { id: `${id}-${l.ply}`, aula: TEMAS[l.tema].aula, exercicio: exercicioDoErro(l) }));
      b.disabled = true;
      b.textContent = 'Na revisão';
      toast('O erro entrou na Revisão de erros.');
    }
  });
  root.querySelector('[data-pgn]').addEventListener('click', () => salvarArquivo(`partida-${new Date(h.data).toISOString().slice(0, 10)}.pgn`, `${pgn(h)}\n`));
  root.querySelector('[data-analisar]')?.addEventListener('click', async () => {
    analisando = { id };
    ctx.render({ manterRolagem: true });
    const naTela = () => location.hash === `#ludoteca-xadrez.analise.${id}`;
    try {
      const r = await analisarPartida(h.lances, h.cor, (fen) => obterMotor().avaliar(fen), (feito, total) => {
        const barra = document.querySelector('[data-progresso]');
        if (barra) { barra.max = total; barra.value = feito; }
        return naTela();
      });
      // `temas` alimenta as recomendações do portal; a análise guarda só o que a tela usa
      if (r) await gravarEscola('xadrez', (e) => ({ ...e, historico: e.historico.map((x) => (x.id === id ? { ...x, temas: r.temas, analise: { precisao: r.precisao, tracado: r.tracado, lances: r.lances } } : x)) }));
    } catch (e) { if (naTela()) toast(`A análise parou: ${e.message}`); }
    analisando = null;
    if (naTela()) ctx.render({ manterRolagem: true });
  });
  ir(posicaoVista.ply);
};

export const telas = { jogar, partida: telaPartida, historico, analise };
