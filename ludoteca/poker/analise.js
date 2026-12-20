// Análise educacional das decisões do estudante: compara a chance estimada da mão com o preço oferecido pelo pote.
// É uma estimativa por simulação contra faixas prováveis, não uma solução de equilíbrio; a tela diz isso.
import { equidade, percentil, classe, texto } from './cartas.js';
import { acoesLegais, pote, posicao, NOMES_RUA } from './mesa.js';
import { faixasProvaveis } from './adversarios.js';

/** Temas de erro e a aula que trata de cada um. */
export const TEMAS = {
  'mao-fraca': { nome: 'Mão inicial fraca para a posição', aula: 'p-maos-iniciais', depois: ['p-posicao', 'p-flops', 'p-faixas-posicao'] },
  'sem-preco': { nome: 'Pagou sem o preço necessário', aula: 'p-preco', depois: ['p-implicitas', 'p-esperanca'] },
  'desistiu-com-preco': { nome: 'Desistiu tendo preço para continuar', aula: 'p-preco', depois: ['p-esperanca', 'p-faixas'] },
  'desistiu-de-graca': { nome: 'Desistiu quando podia passar', aula: 'p-ruas' },
  'valor-perdido': { nome: 'Deixou de apostar com mão forte', aula: 'p-valor', depois: ['p-cobrar', 'p-tamanhos', 'p-plano', 'p-river'] },
  'aposta-sem-proposito': { nome: 'Apostou sem valor contra vários adversários', aula: 'p-blefe', depois: ['p-multiplos', 'p-polarizacao'] },
};
const LIMITE_FAIXA = { inicio: .18, meio: .26, fim: .42, blinds: .34 };
const MARGEM = .07;
const SIMULACOES = 1200;

/** Fotografia da decisão, tirada antes da ação: só o que o estudante via. */
export function fotografar(visao, acao) {
  const legal = acoesLegais(visao), eu = visao.jogadores[visao.eu];
  return { rua: visao.rua, cartas: eu.cartas, mesa: visao.comunitarias, pote: pote(visao), aPagar: legal.aPagar, acao: acao.tipo, ate: acao.ate ?? null,
    posicao: posicao(visao, visao.eu), faixas: faixasProvaveis(visao), jogadores: visao.jogadores.length, podiaAumentar: legal.podeAumentar,
    aumentos: visao.registro.filter((r) => r.tipo === 'aumentar').length,
    ultimo: !visao.jogadores.some((j, i) => i !== visao.eu && !j.desistiu && j.fichas > 0 && j.falou === null) };
}

const pct = (x) => `${Math.round(x * 100)}%`;
/** Parte das mãos iniciais sugerida para a posição; menos jogadores abrem a faixa, aumentos sucessivos a fecham. */
export const faixaSugerida = (f) => Math.min(.95, LIMITE_FAIXA[f.posicao] * (f.jogadores <= 3 ? 1.8 : 1)) / (1 + Math.max(0, f.aumentos - 1) * .6);

/** @returns {{tema:string|null, chance:number, preco:number, texto:string}} */
export function analisarDecisao(f, aleatorio = Math.random) {
  const chance = equidade(f.cartas, f.mesa, f.faixas, SIMULACOES, aleatorio);
  const preco = f.aPagar ? f.aPagar / (f.pote + f.aPagar) : 0;
  const base = f.aPagar ? `Chance estimada de ${pct(chance)}; o pote pedia pelo menos ${pct(preco)}.` : `Chance estimada de ${pct(chance)}, sem nada a pagar.`;
  const r = (tema, texto) => ({ tema, chance, preco, texto: `${base} ${texto}` });
  if (f.acao === 'desistir' && !f.aPagar) return r('desistiu-de-graca', 'Passar não custava nada e mantinha a mão viva.');
  if (f.rua === 'pre-flop') {
    const p = percentil(f.cartas), limite = faixaSugerida(f);
    const entrou = f.acao === 'pagar' || f.acao === 'aumentar';
    if (entrou && p > limite * 1.15 && !(f.posicao === 'blinds' && preco < .25)) return r('mao-fraca', `${classe(f.cartas)} fica fora das ${pct(limite)} melhores mãos sugeridas para esta posição.`);
    if (f.acao === 'desistir' && p <= .06) return r('desistiu-com-preco', `${classe(f.cartas)} está entre as ${pct(p)} melhores mãos iniciais.`);
    return r(null, 'Escolha coerente com a posição.');
  }
  if (f.acao === 'pagar' && chance < preco - MARGEM) {
    return r('sem-preco', f.rua === 'river' ? 'No river não há mais cartas por vir: a chance precisa cobrir o preço.' : 'Só se justificaria se, completando a mão, você ganhasse mais apostas depois.');
  }
  if (f.acao === 'desistir' && chance > preco + MARGEM + .05) return r('desistiu-com-preco', 'Pagar era melhor do que desistir, em média.');
  if (f.rua === 'river' && f.acao === 'passar' && f.ultimo && f.podiaAumentar && chance > .78) {
    return r('valor-perdido', 'Você era o último a falar, com mão provavelmente vencedora: mãos piores poderiam pagar uma aposta.');
  }
  if (f.rua === 'river' && f.acao === 'aumentar' && f.faixas.length > 1 && chance < 1 / (f.faixas.length + 1)) {
    return r('aposta-sem-proposito', 'Contra vários adversários, as mãos piores desistem e as melhores pagam.');
  }
  return r(null, 'Decisão coerente com o preço.');
}

/** Soma a mão às estatísticas do estudante (assento 0). Os totais ficam mesmo quando a mão sai do histórico. */
export function somarEstatisticas(t, mesa) {
  const flop = mesa.registro.findIndex((r) => r.tipo === 'rua');
  const antesDoFlop = (flop < 0 ? mesa.registro : mesa.registro.slice(0, flop)).filter((r) => r.i === 0);
  const aumentou = antesDoFlop.some((r) => r.tipo === 'aumentar');
  const ganhou = mesa.resultado.saldo[0] > 0, mostrou = mesa.resultado.mostra && !mesa.jogadores[0].desistiu;
  const mais = (k, v) => (t[k] || 0) + Number(v);
  return { maos: mais('maos', 1), entradas: mais('entradas', aumentou || antesDoFlop.some((r) => r.tipo === 'pagar')), aumentos: mais('aumentos', aumentou),
    mostradas: mais('mostradas', mostrou), mostradasGanhas: mais('mostradasGanhas', mostrou && ganhou), ganhas: mais('ganhas', ganhou), blinds: mais('blinds', mesa.resultado.saldo[0] / mesa.bb) };
}

const CERTA = { 'mao-fraca': 'Desistir', 'sem-preco': 'Desistir', 'desistiu-com-preco': 'Continuar', 'desistiu-de-graca': 'Passar', 'valor-perdido': 'Apostar', 'aposta-sem-proposito': 'Passar' };
/** Decisão duvidosa vira exercício: a mesma situação, com a resposta que a análise indica. */
export function exercicioDaDecisao(f, { tema, texto: explicacao }) {
  const opcoes = f.aPagar ? ['Desistir', 'Continuar'] : ['Desistir', 'Passar', 'Apostar'];
  // com aposta a pagar, "passar" equivale a desistir; sem aposta, desistir da mão fraca equivale a passar
  const certa = opcoes.includes(CERTA[tema]) ? CERTA[tema] : f.aPagar ? 'Desistir' : 'Passar';
  const rivais = f.faixas.length, mesa = f.mesa.map(texto).join(' ');
  return { id: 'partida', tipo: 'mc', mao: f.cartas.map(texto).join(' '), ...(mesa ? { mesa } : {}), opcoes, correta: opcoes.indexOf(certa), explicacao,
    enunciado: `De uma mão sua, ${NOMES_RUA[f.rua].toLowerCase()}. O pote tem ${f.pote} fichas e ${f.aPagar ? `faltam ${f.aPagar} para pagar` : 'não há aposta a pagar'}, contra ${rivais} ${rivais === 1 ? 'adversário' : 'adversários'}. O que fazer?` };
}
