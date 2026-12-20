// Texas Hold'em sem limite: regras completas da mão, sem tela e sem sorteio próprio. Cada função recebe a mesa e devolve
// outra, sem alterar a original, e a mesa é JSON puro: o mesmo módulo serve ao jogo local e à validação no servidor.
// Fichas são contagem de jogo: não têm preço, não se compram e não se trocam.
import { baralho, embaralhar, forca, descrever } from './cartas.js';

export const RUAS = ['pre-flop', 'flop', 'turn', 'river'];
export const NOMES_RUA = { 'pre-flop': 'Pré-flop', flop: 'Flop', turn: 'Turn', river: 'River' };
const CARTAS_DA_RUA = { flop: 3, turn: 1, river: 1 };

export function criarMesa({ jogadores, sb = 10, bb = 20, fichas = 2000, botao = 0 }) {
  if (jogadores.length < 2 || jogadores.length > 9) throw new Error('A mesa comporta de 2 a 9 jogadores.');
  if (!(Number.isInteger(sb) && Number.isInteger(bb) && sb > 0 && bb >= sb && Number.isInteger(fichas) && fichas >= bb)) throw new Error('Blinds ou fichas inválidos.');
  return { sb, bb, fichasIniciais: fichas, botao, numero: 0, fase: 'espera', registro: [], resultado: null,
    jogadores: jogadores.map((j) => ({ ...j, fichas: j.fichas ?? fichas })) };
}

const proximo = (mesa, de, filtro) => {
  const n = mesa.jogadores.length;
  for (let k = 1; k <= n; k++) { const i = (de + k) % n; if (filtro(mesa.jogadores[i])) return i; }
  return -1;
};
const naMao = (j) => !j.desistiu;
const podeAgir = (j) => !j.desistiu && j.fichas > 0;
const trocar = (mesa, i, campos) => ({ ...mesa, jogadores: mesa.jogadores.map((j, k) => (k === i ? { ...j, ...campos } : j)) });
const anotar = (mesa, item) => ({ ...mesa, registro: [...mesa.registro, item] });

function pagar(mesa, i, valor) {
  const j = mesa.jogadores[i], v = Math.min(valor, j.fichas);
  return trocar(mesa, i, { fichas: j.fichas - v, aposta: j.aposta + v, total: j.total + v });
}

/**
 * Começa a mão seguinte: passa o botão, repõe de graça quem ficou sem fichas, cobra os blinds e dá as cartas.
 * Com dois jogadores, o botão paga o small blind e fala primeiro antes do flop.
 */
export function novaMao(anterior, inteiro) {
  if (anterior.fase === 'jogo') throw new Error('A mão atual ainda não terminou.');
  const cartas = embaralhar(baralho(), inteiro);
  const n = anterior.jogadores.length;
  const botao = anterior.numero ? (anterior.botao + 1) % n : anterior.botao;
  let mesa = { ...anterior, botao, numero: anterior.numero + 1, fase: 'jogo', rua: 'pre-flop', comunitarias: [], resultado: null,
    registro: anterior.jogadores.flatMap((j, i) => (j.fichas <= 0 ? [{ tipo: 'recompra', i }] : [])),
    jogadores: anterior.jogadores.map((j) => {
      const fichas = j.fichas <= 0 ? anterior.fichasIniciais : j.fichas;
      return { ...j, fichas, aposta: 0, total: 0, desistiu: false, falou: null, cartas: [] };
    }) };
  // duas voltas a partir do primeiro depois do botão, como na mesa real
  let topo = 0;
  for (let volta = 0; volta < 2; volta++) for (let k = 1; k <= n; k++) {
    const i = (botao + k) % n;
    mesa = trocar(mesa, i, { cartas: [...mesa.jogadores[i].cartas, cartas[topo++]] });
  }
  const sbI = n === 2 ? botao : (botao + 1) % n, bbI = (sbI + 1) % n;
  for (const [i, valor] of [[sbI, mesa.sb], [bbI, mesa.bb]]) {
    mesa = pagar(mesa, i, valor);
    mesa = anotar(mesa, { tipo: 'blind', i, valor: mesa.jogadores[i].aposta });
  }
  return avancar({ ...mesa, baralho: cartas.slice(topo), apostaAtual: mesa.bb, aumentoMin: mesa.bb, vez: -1 }, bbI);
}

const devendo = (mesa, j) => podeAgir(j) && (j.falou === null || j.aposta < mesa.apostaAtual);
export const pote = (mesa) => mesa.jogadores.reduce((s, j) => s + j.total, 0);

/** Passa a vez, abre a rua seguinte ou encerra a mão. `ultimo` é quem acabou de agir. */
function avancar(mesa, ultimo) {
  const vivos = mesa.jogadores.filter(naMao);
  if (vivos.length === 1) return encerrar(mesa);
  const aptos = vivos.filter(podeAgir);
  // só um jogador com fichas e nada a pagar: não há mais com quem apostar
  const semDisputa = !aptos.length || (aptos.length === 1 && aptos[0].aposta >= Math.max(...vivos.map((j) => j.aposta)));
  if (!semDisputa) {
    const vez = proximo(mesa, ultimo, (j) => devendo(mesa, j));
    if (vez >= 0) return { ...mesa, vez };
  }
  if (mesa.rua === 'river') return encerrar(mesa);
  const rua = RUAS[RUAS.indexOf(mesa.rua) + 1], q = CARTAS_DA_RUA[rua];
  const abertas = mesa.baralho.slice(1, 1 + q); // a primeira é queimada
  return avancar(anotar({ ...mesa, rua, comunitarias: [...mesa.comunitarias, ...abertas], baralho: mesa.baralho.slice(1 + q), apostaAtual: 0, aumentoMin: mesa.bb,
    jogadores: mesa.jogadores.map((j) => ({ ...j, aposta: 0, falou: null })) }, { tipo: 'rua', rua, cartas: abertas }), mesa.botao);
}

/** O que pode fazer quem tem a vez. `min`, `max` e `ate` são sempre o total da aposta na rua, não o acréscimo. */
export function acoesLegais(mesa) {
  if (mesa.fase !== 'jogo') return null;
  const j = mesa.jogadores[mesa.vez];
  const aPagar = Math.max(0, Math.min(mesa.apostaAtual - j.aposta, j.fichas));
  const tudo = j.aposta + j.fichas;
  // aumento incompleto (all-in curto) não reabre as apostas para quem já falou
  const reaberto = j.falou === null || mesa.apostaAtual - j.falou >= mesa.aumentoMin;
  const outros = mesa.jogadores.some((o, i) => i !== mesa.vez && podeAgir(o));
  return { passar: aPagar === 0, aPagar, podeAumentar: tudo > mesa.apostaAtual && reaberto && outros,
    min: Math.min(tudo, mesa.apostaAtual + mesa.aumentoMin), max: tudo, aposta: mesa.apostaAtual === 0 };
}

/** @param {{tipo:'desistir'|'passar'|'pagar'|'aumentar', ate?:number}} acao Lança erro se a ação não é permitida. */
export function agir(mesa, acao) {
  const legal = acoesLegais(mesa);
  if (!legal) throw new Error('Não há mão em andamento.');
  const i = mesa.vez;
  let m = mesa;
  if (acao.tipo === 'desistir') m = anotar(trocar(m, i, { desistiu: true }), { tipo: 'desistir', i });
  else if (acao.tipo === 'passar') {
    if (!legal.passar) throw new Error('Há aposta a pagar: não é possível passar.');
    m = anotar(m, { tipo: 'passar', i });
  } else if (acao.tipo === 'pagar') {
    if (legal.passar) throw new Error('Não há aposta a pagar.');
    m = pagar(m, i, legal.aPagar);
    m = anotar(m, { tipo: 'pagar', i, valor: legal.aPagar, allin: m.jogadores[i].fichas === 0 });
  } else if (acao.tipo === 'aumentar') {
    if (!legal.podeAumentar) throw new Error('As apostas não estão abertas para aumento.');
    if (!Number.isInteger(acao.ate) || acao.ate < legal.min || acao.ate > legal.max) throw new Error(`O aumento deve ficar entre ${legal.min} e ${legal.max}.`);
    const salto = acao.ate - m.apostaAtual;
    m = pagar(m, i, acao.ate - m.jogadores[i].aposta);
    m = anotar({ ...m, apostaAtual: acao.ate, aumentoMin: Math.max(m.aumentoMin, salto) },
      { tipo: legal.aposta ? 'apostar' : 'aumentar', i, ate: acao.ate, allin: m.jogadores[i].fichas === 0 });
  } else throw new Error('Ação desconhecida.');
  return avancar(trocar(m, i, { falou: m.apostaAtual }), i);
}

/** Pote principal e potes paralelos: cada camada só é disputada por quem a pagou inteira e não desistiu. */
export function potes(jogadores) {
  const camadas = [...new Set(jogadores.filter(naMao).map((j) => j.total))].sort((a, b) => a - b);
  const r = [];
  let piso = 0;
  for (const teto of camadas) {
    const valor = jogadores.reduce((s, j) => s + Math.max(0, Math.min(j.total, teto) - piso), 0);
    if (valor) r.push({ valor, disputam: jogadores.flatMap((j, i) => (naMao(j) && j.total >= teto ? [i] : [])) });
    piso = teto;
  }
  // o que um desistente pôs acima da última camada fica no último pote
  const sobra = jogadores.reduce((s, j) => s + Math.max(0, j.total - piso), 0);
  return sobra ? r.map((p, k) => (k === r.length - 1 ? { ...p, valor: p.valor + sobra } : p)) : r;
}

function encerrar(mesa) {
  const n = mesa.jogadores.length;
  const vivos = mesa.jogadores.flatMap((j, i) => (naMao(j) ? [i] : []));
  const mostra = vivos.length > 1;
  const forcas = mostra ? Object.fromEntries(vivos.map((i) => [i, forca([...mesa.jogadores[i].cartas, ...mesa.comunitarias])])) : {};
  const ganhos = Array(n).fill(0);
  const aEsquerda = (i) => (i - mesa.botao - 1 + n) % n;
  const divididos = potes(mesa.jogadores).map(({ valor, disputam }) => {
    const melhor = mostra ? Math.max(...disputam.map((i) => forcas[i])) : 0;
    // ficha indivisível: vai a quem está primeiro à esquerda do botão
    const vencedores = disputam.filter((i) => !mostra || forcas[i] === melhor).sort((a, b) => aEsquerda(a) - aEsquerda(b));
    const cota = Math.floor(valor / vencedores.length), resto = valor % vencedores.length;
    vencedores.forEach((i, k) => { ganhos[i] += cota + (k < resto ? 1 : 0); });
    return { valor, vencedores, disputam };
  });
  return { ...mesa, fase: 'fim', vez: -1, jogadores: mesa.jogadores.map((j, i) => ({ ...j, fichas: j.fichas + ganhos[i] })),
    resultado: { mostra, potes: divididos, ganhos, saldo: mesa.jogadores.map((j, i) => ganhos[i] - j.total),
      maos: Object.fromEntries(Object.entries(forcas).map(([i, f]) => [i, descrever(f)])) } };
}

/** O que o jogador i tem direito de ver: sem o baralho e sem as cartas alheias, salvo as mostradas no fim. */
export function visaoDe(mesa, i) {
  const { baralho: _, ...publica } = mesa;
  return { ...publica, eu: i, jogadores: mesa.jogadores.map((j, k) => (k === i || (mesa.resultado?.mostra && naMao(j)) ? j : { ...j, cartas: (j.cartas || []).map(() => null) })) };
}

/** Posição de quem está em i: 'blinds', 'inicio', 'meio' ou 'fim' (o botão e, em mesa cheia, o assento antes dele). */
export function posicao(mesa, i) {
  const n = mesa.jogadores.length, d = (i - mesa.botao + n) % n; // 0 = botão
  if (d === 0) return 'fim';
  if (n === 2 || d <= 2) return 'blinds';
  if (d === n - 1 && n > 4) return 'fim';
  return d - 3 < (n - 4) / 2 || n === 4 ? 'inicio' : 'meio';
}
