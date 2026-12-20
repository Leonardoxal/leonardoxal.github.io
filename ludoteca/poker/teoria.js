// Matemática usada nas aulas, no treino e no laboratório de poker. Três naturezas de resultado, sempre declaradas na tela:
// exato (contagem completa), simulação (amostra, com margem de erro) e modelo (jogo simplificado, que não é o Hold'em).
import { baralho, forca } from './cartas.js';

export const NATUREZAS = { exato: 'cálculo exato', simulacao: 'simulação', modelo: 'modelo simplificado' };

/** Combinações de n elementos tomados k a k. */
export const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };

/** Chance exata contra uma mão conhecida, percorrendo todas as cartas por vir. Pensada para turn e river (no flop são 990 casos). */
export function equidadeExata(mao, rival, mesa) {
  const usadas = new Set([...mao, ...rival, ...mesa]), resto = baralho().filter((c) => !usadas.has(c));
  let soma = 0, casos = 0;
  (function abrir(completa, de) {
    if (completa.length === 5) {
      const a = forca([...mao, ...completa]), b = forca([...rival, ...completa]);
      soma += a > b ? 1 : a === b ? .5 : 0; casos++;
      return;
    }
    for (let i = de; i < resto.length; i++) abrir([...completa, resto[i]], i + 1);
  })([...mesa], 0);
  return soma / casos;
}

/** Margem de 95% de uma proporção estimada com n sorteios independentes. */
export const margem95 = (p, n) => 1.96 * Math.sqrt((p * (1 - p)) / n);

function normal(rng) { return Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng()); }
/** Trajetórias de resultado em big blinds. Modelo: cada bloco de cem mãos é um sorteio normal com a média e o desvio dados. */
export function trajetorias({ media, desvio, maos, quantas = 12 }, rng = Math.random) {
  return Array.from({ length: quantas }, () => { let s = 0; return Array.from({ length: Math.round(maos / 100) }, () => (s += media + desvio * normal(rng))); });
}
/** Chance de terminar no negativo no mesmo modelo, pela distribuição normal (aproximação de Abramowitz e Stegun, 26.2.17). */
export function chanceDePrejuizo({ media, desvio, maos }) {
  const z = (media * Math.sqrt(maos / 100)) / desvio, t = 1 / (1 + .2316419 * Math.abs(z));
  const cauda = Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? cauda : 1 - cauda;
}

/* ---------- Poker de Kuhn: três cartas (0 valete, 1 dama, 2 rei), uma ficha de entrada e uma aposta de uma ficha ---------- */
const DISTRIBUICOES = [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]];
/** Ganho do primeiro jogador num fim de mão; null se ela continua. p passa (ou desiste), b aposta (ou paga). */
function fimDeKuhn(h, [a, b]) {
  const maior = a > b ? 1 : -1;
  return { pp: maior, bb: 2 * maior, pbb: 2 * maior, bp: 1, pbp: -1 }[h] ?? null;
}
/** Valor esperado do primeiro jogador. Cada estratégia dá a chance de apostar ou pagar em "carta+história": { '0': 1/3, '1pb': 2/3, '0p': … }. */
export function valorDeKuhn(primeiro, segundo) {
  const valor = (h, mao) => {
    const fim = fimDeKuhn(h, mao);
    if (fim !== null) return fim;
    const vez = h.length % 2, b = (vez ? segundo : primeiro)[`${mao[vez]}${h}`] ?? 0;
    return b * valor(`${h}b`, mao) + (1 - b) * valor(`${h}p`, mao);
  };
  return DISTRIBUICOES.reduce((s, m) => s + valor('', m), 0) / 6;
}
const SITUACOES_KUHN = [['', 'pb'], ['p', 'b']].map((hs) => hs.flatMap((h) => [0, 1, 2].map((c) => `${c}${h}`)));
/** Melhor resposta por busca completa nas 64 estratégias puras do jogador. */
export function melhorRespostaDeKuhn(jogador, adversaria) {
  let melhor = { valor: -Infinity, estrategia: null };
  for (let m = 0; m < 64; m++) {
    const e = Object.fromEntries(SITUACOES_KUHN[jogador].map((k, i) => [k, (m >> i) & 1]));
    const valor = jogador === 0 ? valorDeKuhn(e, adversaria) : -valorDeKuhn(adversaria, e);
    if (valor > melhor.valor + 1e-12) melhor = { valor, estrategia: e };
  }
  return melhor;
}
/** Família de equilíbrios de Kuhn (1950): o primeiro jogador escolhe a (0 a 1/3), e o valor do jogo é sempre −1/18. */
export const equilibrioDeKuhn = (a = 1 / 3) => [{ 0: a, 1: 0, 2: 3 * a, '0pb': 0, '1pb': a + 1 / 3, '2pb': 1 }, { '0p': 1 / 3, '1p': 0, '2p': 1, '0b': 0, '1b': 1 / 3, '2b': 1 }];
/** Quanto os dois lados juntos ganhariam desviando para a melhor resposta; zero só no equilíbrio. */
export const exploracaoDeKuhn = ([a, b]) => melhorRespostaDeKuhn(0, b).valor + melhorRespostaDeKuhn(1, a).valor;

/** Minimização de arrependimento contrafactual (Zinkevich e outros, 2007) no poker de Kuhn; devolve as estratégias médias. */
export function treinarKuhn(iteracoes) {
  const nos = {};
  const no = (k) => (nos[k] ||= { r: [0, 0], s: [0, 0] });
  const estrategia = (r) => { const p = Math.max(0, r[0]), b = Math.max(0, r[1]); return p + b ? [p / (p + b), b / (p + b)] : [.5, .5]; };
  function percorrer(h, mao, pa, pb) { // valor para quem tem a vez
    const vez = h.length % 2, fim = fimDeKuhn(h, mao);
    if (fim !== null) return vez ? -fim : fim;
    const n = no(`${mao[vez]}${h}`), e = estrategia(n.r), meu = vez ? pb : pa, dele = vez ? pa : pb;
    const u = ['p', 'b'].map((x, i) => -(vez ? percorrer(h + x, mao, pa, pb * e[i]) : percorrer(h + x, mao, pa * e[i], pb)));
    const v = e[0] * u[0] + e[1] * u[1];
    for (const i of [0, 1]) { n.r[i] += dele * (u[i] - v); n.s[i] += meu * e[i]; }
    return v;
  }
  for (let i = 0; i < iteracoes; i++) for (const m of DISTRIBUICOES) percorrer('', m, 1, 1);
  const media = (ks) => Object.fromEntries(ks.map((k) => { const { s } = no(k), t = s[0] + s[1]; return [k, t ? s[1] / t : .5]; }));
  return SITUACOES_KUHN.map(media);
}
