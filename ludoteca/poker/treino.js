// Treino de poker: situações geradas na hora, com resposta calculada por contagem exata. Nenhuma depende de opinião.
// A dificuldade é uma escala interna, estimada pelo número de passos da conta; não é medida de jogador.
import { mc, numero } from '../formas.js';
import { sortear } from '../progresso.js';
import { forcaDe } from '../treino.js';
import { baralho, categoria, descrever, forca, texto } from './cartas.js';
import { C, equidadeExata } from './teoria.js';

const inteiro = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
const um = (lista, rng) => lista[Math.floor(rng() * lista.length)];
const casa1 = (x) => Math.round(x * 10) / 10;
const br = (x) => String(casa1(x)).replace('.', ',');
const exato = { natureza: 'exato' };
const escrito = (cs) => cs.map(texto).join(' ');

/** Cada gerador recebe o grau (1 a 4) e devolve o exercício. */
const GERADORES = {
  leitura(grau, rng) {
    let c;
    // graus altos só aceitam mãos da mesma categoria, em que o desempate decide
    do { c = sortear(baralho(), 9, rng); } while (grau > 2 && categoria(forca([...c.slice(0, 2), ...c.slice(4)])) !== categoria(forca([...c.slice(2, 4), ...c.slice(4)])));
    const mesa = c.slice(4), a = forca([c[0], c[1], ...mesa]), b = forca([c[2], c[3], ...mesa]), maos = [escrito(c.slice(0, 2)), escrito(c.slice(2, 4))];
    return mc('', 'Quem vence no showdown?', ['A primeira mão', 'A segunda mão', 'Empate'], a === b ? 2 : a > b ? 0 : 1, `Primeira: ${descrever(a)}. Segunda: ${descrever(b)}.`, { mesa: escrito(mesa), confere: { tipo: 'compara', maos }, ...exato });
  },
  preco(grau, rng) {
    const pote = inteiro(rng, 4, 30) * (grau > 2 ? 15 : 20), aposta = Math.round(pote * um(grau > 2 ? [.35, .6, .8, 1.25, 1.5] : [.5, 1], rng));
    const r = (100 * aposta) / (pote + 2 * aposta);
    return numero('', `O pote tem ${pote} e o adversário aposta ${aposta}. De que chance mínima, em %, você precisa para pagar?`, casa1(r), '%', `${aposta} ÷ (${pote} + ${aposta} + ${aposta}) = ${br(r)}%.`, { margem: 1, ...exato });
  },
  outs(grau, rng) {
    const outs = inteiro(rng, 2, grau > 2 ? 17 : 12), duas = grau > 1 && rng() < .6;
    const r = 100 * (duas ? 1 - ((47 - outs) * (46 - outs)) / (47 * 46) : outs / 46);
    return numero('', duas ? `No flop você tem ${outs} outs e verá as duas cartas que faltam. Qual é a chance de acertar ao menos uma, em %?` : `No turn você tem ${outs} outs. Qual é a chance de acertar no river, em %?`, casa1(r), '%',
      duas ? `1 − (${47 - outs}/47 × ${46 - outs}/46) = ${br(r)}%. A regra do 4 daria ${outs * 4}%.` : `${outs} ÷ 46 = ${br(r)}%. A regra do 2 daria ${outs * 2}%.`, { margem: 2, ...exato });
  },
  combos(grau, rng) {
    const [a, b] = sortear(['A', 'K', 'Q', 'J', 'T'], 2, rng), va = inteiro(rng, 0, 2), vb = inteiro(rng, 0, grau > 2 ? 2 : 1);
    if (grau < 3 || rng() < .5) return numero('', `Você vê ${va} ${va === 1 ? 'carta' : 'cartas'} ${a} e ${vb} ${vb === 1 ? 'carta' : 'cartas'} ${b}. Quantas combinações de ${a}${b} o adversário ainda pode ter?`, (4 - va) * (4 - vb), 'combinações', `${4 - va} × ${4 - vb} = ${(4 - va) * (4 - vb)}.`, exato);
    const r = C(4 - va, 2) + (4 - va) * (4 - vb);
    return numero('', `Você vê ${va} ${a} e ${vb} ${b}. Quantas combinações somam o par ${a}${a} e a mão ${a}${b}?`, r, 'combinações', `${a}${a}: ${C(4 - va, 2)}. ${a}${b}: ${(4 - va) * (4 - vb)}. Total ${r}.`, exato);
  },
  esperado(grau, rng) {
    const pote = inteiro(rng, 5, 20) * 10, aposta = inteiro(rng, 3, 20) * 10, p = inteiro(rng, 4, 14) * 5;
    if (grau < 3) { const r = (p / 100) * (pote + aposta) - (1 - p / 100) * aposta; return numero('', `O pote tem ${pote}, o adversário aposta ${aposta}, é a última rodada e você vence ${p}% das vezes. Qual é o valor esperado de pagar, em fichas?`, casa1(r), 'fichas', `${p}% × ${pote + aposta} − ${100 - p}% × ${aposta} = ${br(r)}.`, { margem: 1, ...exato }); }
    const q = inteiro(rng, 2, 8) * 5, r = (p / 100) * pote + (1 - p / 100) * ((q / 100) * (pote + aposta) - (1 - q / 100) * aposta);
    return numero('', `Você faz um semiblefe de ${aposta} num pote de ${pote}. O adversário desiste ${p}% das vezes; quando paga, você vence ${q}%, sem mais apostas. Qual é o valor esperado, em fichas?`, casa1(r), 'fichas', `${p}% × ${pote} + ${100 - p}% × (${q}% × ${pote + aposta} − ${100 - q}% × ${aposta}) = ${br(r)}.`, { margem: 1, ...exato });
  },
  frequencias(grau, rng) {
    const pote = inteiro(rng, 4, 20) * 10, f = um(grau > 2 ? [.33, .66, .75, 1.5, 2] : [.5, 1], rng), aposta = Math.round(pote * f), defesa = rng() < .5;
    const r = (100 * (defesa ? pote : aposta)) / (pote + aposta);
    return numero('', defesa ? `O adversário aposta ${aposta} num pote de ${pote}. Que parte da sua faixa, em %, impede que ele lucre blefando com qualquer carta?` : `Você blefa ${aposta} num pote de ${pote}, sem chance de vencer se for pago. Quantas vezes em cem ele precisa desistir para o blefe empatar?`, casa1(r), '%', `${defesa ? pote : aposta} ÷ (${pote} + ${aposta}) = ${br(r)}%.`, { margem: 1, ...exato });
  },
  equidade(grau, rng) {
    let c, r;
    do { c = sortear(baralho(), 8, rng); r = 100 * equidadeExata(c.slice(0, 2), c.slice(2, 4), c.slice(4)); } while (r < 5 || r > 95);
    const maos = [escrito(c.slice(0, 2)), escrito(c.slice(2, 4))];
    return numero('', 'As mãos estão abertas e falta só o river. Que parte do pote, em %, cabe em média à primeira mão? Empate conta metade.', casa1(r), '%', `Contando as 44 cartas possíveis: ${br(r)}%.`, { mesa: escrito(c.slice(4)), maos, margem: 5 - grau, ...exato });
  },
  bayes(grau, rng) {
    const h = inteiro(rng, 2, 8) * 5, s = inteiro(rng, 12, 18) * 5, n = inteiro(rng, 1, 8) * 5, r = (100 * h * s) / (h * s + (100 - h) * n);
    return numero('', `Você estima que ${h}% dos jogadores são muito agressivos. Estes fazem certa jogada ${s}% das vezes; os demais, ${n}%. Um desconhecido acaba de fazê-la. Qual é a chance, em %, de ele ser agressivo?`, casa1(r), '%', `${h} × ${s} ÷ (${h} × ${s} + ${100 - h} × ${n}) = ${br(r)}%.`, { margem: 1.5, ...exato });
  },
};
export const TEMAS_TREINO = {
  leitura: { nome: 'Leitura de mãos', aula: 'p-combinacoes', base: 600 }, preco: { nome: 'Preço do pote', aula: 'p-preco', base: 850 }, outs: { nome: 'Outs e chance', aula: 'p-outs', base: 900 },
  combos: { nome: 'Combinações', aula: 'p-combinatoria', base: 950 }, frequencias: { nome: 'Blefe e defesa', aula: 'p-equilibrio', base: 1050 }, esperado: { nome: 'Valor esperado', aula: 'p-esperanca', base: 1100 },
  equidade: { nome: 'Chance exata no turn', aula: 'p-simulacao', base: 1300 }, bayes: { nome: 'Atualizar uma crença', aula: 'p-bayes', base: 1400 },
};
const PASSO = 180;
export function proximo(treino, tema, rng = Math.random) {
  const { base, aula } = TEMAS_TREINO[tema], grau = Math.max(1, Math.min(4, 1 + Math.round((forcaDe(treino) - 80 - base) / PASSO)));
  const ex = { ...GERADORES[tema](grau, rng), id: `g${Date.now().toString(36)}${Math.floor(rng() * 1e6).toString(36)}` };
  return { ex, tema, forca: base + (grau - 1) * PASSO, aula };
}
export const FONTE = 'Situações geradas neste aparelho, com resposta por contagem exata.';
