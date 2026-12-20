// Indicadores de competência, lidos do diário de respostas (progresso.js) e do histórico de partidas.
// Quatro dimensões que não se somam: saber, fazer, lembrar depois e decidir em jogo. Nenhuma conta aulas terminadas.
import { NOTA_MINIMA } from '../core.js';
import { notaDaAula, situacaoDaAula, temasRecorrentes } from './progresso.js';

const DIA = 86400000;
const JANELA = 90;         // dias observados
export const MINIMO = 10;  // com menos respostas não se afirma nada
const LIMIAR_FRACO = 70;
const MINIMO_AREA = 5;
const ADIADAS = new Set(['retencao', 'erro', 'diagnostico', 'prova']); // respostas dadas sem a teoria à vista, em geral dias depois

const pct = (lista) => (lista.length ? Math.round((100 * lista.reduce((s, r) => s + r.c, 0)) / lista.length) : null);
const recentes = (escola, agora, dias = JANELA) => (escola.registro || []).filter((r) => agora - r.d <= dias * DIA);
/** A última resposta a cada exercício: insistir até acertar não vale mais do que acertar, e o erro antigo já corrigido não pesa. */
const ultimas = (registro) => [...new Map(registro.map((r) => [`${r.a}/${r.e}`, r])).values()];
const medida = (lista, minimo = MINIMO) => ({ valor: lista.length >= minimo ? pct(lista) : null, amostra: lista.length });

/**
 * @param {{valor:number|null, amostra:number, detalhe?:string}} competitivo calculado pela escola (a unidade difere: partida ou decisão)
 */
export function competencias(escola, competitivo, agora = Date.now()) {
  const r = recentes(escola, agora), u = ultimas(r);
  return {
    teoria: medida(u.filter((x) => x.t === 't')),
    pratica: medida(u.filter((x) => x.t === 'p')),
    consistencia: medida(r.filter((x) => ADIADAS.has(x.o))),
    competitivo,
  };
}

/** Xadrez: pontos nas últimas vinte partidas, com a precisão média das analisadas. O nível do adversário acompanha o número. */
export function competitivoXadrez(historico, pontos) {
  const h = historico.slice(-20), analisadas = h.filter((x) => x.analise?.precisao != null);
  if (h.length < 5) return { valor: null, amostra: h.length };
  return { valor: Math.round((100 * h.reduce((s, x) => s + pontos(x), 0)) / h.length), amostra: h.length,
    detalhe: `Força média dos adversários: ${(h.reduce((s, x) => s + (x.nivel || 1), 0) / h.length).toFixed(1).replace('.', ',')} de 8.${analisadas.length ? ` Precisão média: ${Math.round(analisadas.reduce((s, x) => s + x.analise.precisao, 0) / analisadas.length)}%.` : ''}` };
}
/** Poker: parte das mãos recentes sem decisão duvidosa. O saldo de fichas não entra, porque em poucas mãos ele é quase só sorte. */
export function competitivoPoker(historico) {
  const h = historico.filter((x) => x.decisoes?.length).slice(-100);
  return { valor: h.length >= 30 ? Math.round((100 * h.filter((x) => !(x.temas || []).length).length) / h.length) : null, amostra: h.length,
    detalhe: 'Mãos sem decisão duvidosa, pela análise aproximada do site. O saldo não entra na conta.' };
}

/** Acerto por área do currículo, sobre a última resposta a cada exercício. */
export function porArea(escola, niveis, areas, agora = Date.now()) {
  const areaDa = new Map(niveis.flatMap((n) => n.aulas.map((a) => [a.id, a.area])));
  const u = ultimas(recentes(escola, agora));
  return Object.entries(areas).map(([id, nome]) => ({ id, nome, ...medida(u.filter((r) => areaDa.get(r.a) === id), MINIMO_AREA) }));
}

/** Evolução nos últimos seis meses civis: respostas, acerto geral e acerto adiado (retenção). */
export function evolucao(escola, agora = Date.now(), meses = 6) {
  const fim = new Date(agora);
  return Array.from({ length: meses }, (_, i) => new Date(fim.getFullYear(), fim.getMonth() - meses + 1 + i, 1)).map((inicio) => {
    const depois = new Date(inicio.getFullYear(), inicio.getMonth() + 1, 1);
    const r = (escola.registro || []).filter((x) => x.d >= inicio && x.d < depois);
    return { mes: inicio.getTime(), respostas: r.length, acerto: pct(r), retencao: pct(r.filter((x) => ADIADAS.has(x.o))) };
  }).filter((m) => m.respostas);
}

/**
 * O que estudar agora, com o motivo: dificuldades repetidas nas partidas primeiro, depois áreas fracas nos exercícios.
 * Para cada uma, a primeira aula ainda não dominada.
 */
export function recomendacoes(escola, niveis, temas, areas, agora = Date.now(), limite = 4) {
  const aulas = niveis.flatMap((n) => n.aulas), naoDominada = (a) => situacaoDaAula(escola, a, agora) !== 'dominado';
  const dasPartidas = temasRecorrentes(escola.historico, temas).map((t) => {
    const trilha = [t.aula, ...(t.depois || [])].map((id) => aulas.find((a) => a.id === id)).filter(Boolean);
    return { origem: 'partidas', nome: t.nome, vezes: t.vezes, aula: trilha.find(naoDominada) || trilha[0] };
  });
  const dasAreas = porArea(escola, niveis, areas, agora).filter((a) => a.valor !== null && a.valor < LIMIAR_FRACO).sort((a, b) => a.valor - b.valor)
    .map((a) => ({ origem: 'exercicios', nome: a.nome, valor: a.valor, aula: aulas.filter((x) => x.area === a.id && escola.aulas[x.id]).sort((x, y) => notaDaAula(escola, x) - notaDaAula(escola, y))[0] || aulas.find((x) => x.area === a.id) }));
  const vistas = new Set();
  return [...dasPartidas, ...dasAreas].filter((r) => r.aula && !vistas.has(r.aula.id) && vistas.add(r.aula.id)).slice(0, limite);
}
export const aprendidas = (escola, niveis) => niveis.flatMap((n) => n.aulas).filter((a) => notaDaAula(escola, a) >= NOTA_MINIMA).length;
