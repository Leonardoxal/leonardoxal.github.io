// Adversários computacionais. Decidem só com o que um jogador sentado ali veria (visaoDe): não leem as cartas dos outros.
import { equidade, percentil } from './cartas.js';
import { acoesLegais, pote, posicao } from './mesa.js';

/** faixa: fração de mãos iniciais jogadas; aperto: prêmio exigido sobre o preço do pote; agressao: chance de apostar com vantagem. */
export const PERFIS = {
  cauteloso: { nome: 'Cauteloso', descricao: 'Joga poucas mãos e só aposta com mão forte.', faixa: .16, aperto: .08, agressao: .45, blefe: .02 },
  pagador: { nome: 'Pagador', descricao: 'Entra em muitas mãos e paga quase tudo, mas raramente aumenta.', faixa: .5, aperto: -.08, agressao: .2, blefe: .01 },
  agressivo: { nome: 'Agressivo', descricao: 'Aposta e aumenta com frequência, às vezes sem mão.', faixa: .38, aperto: 0, agressao: .85, blefe: .16 },
  equilibrado: { nome: 'Equilibrado', descricao: 'Escolhe bem as mãos e aposta com propósito.', faixa: .24, aperto: .02, agressao: .68, blefe: .07 },
};
/** ruido: erro na leitura da própria chance; posicao e leitura: se usa o assento e as apostas alheias para decidir. */
export const DIFICULDADES = {
  1: { nome: 'Iniciante', descricao: 'Avaliam mal a própria mão e ignoram a posição.', ruido: .32, simulacoes: 60, posicao: false, leitura: false },
  2: { nome: 'Intermediário', descricao: 'Comparam a chance com o preço do pote.', ruido: .1, simulacoes: 150, posicao: true, leitura: false },
  3: { nome: 'Avançado', descricao: 'Usam a posição e leem as apostas dos outros.', ruido: .03, simulacoes: 300, posicao: true, leitura: true },
};
const NOMES = ['Anselmo', 'Beatriz', 'Clemente', 'Inês', 'Leandro'];
const ORDEM = ['equilibrado', 'pagador', 'agressivo', 'cauteloso', 'equilibrado'];
export const adversarios = (quantos, perfil = 'variado') => NOMES.slice(0, quantos)
  .map((nome, i) => ({ id: `ia-${i + 1}`, nome, perfil: Object.hasOwn(PERFIS, perfil) ? perfil : ORDEM[i] }));

const FATOR_POSICAO = { inicio: .7, meio: .9, fim: 1.35, blinds: 1 };

/** Faixa provável de cada adversário ainda na mão, pelo que ele fez antes do flop e pela agressão depois. */
export function faixasProvaveis(visao) {
  return visao.jogadores.flatMap((j, i) => {
    if (i === visao.eu || j.desistiu) return [];
    let faixa = 1, rua = 'pre-flop';
    for (const r of visao.registro) {
      if (r.tipo === 'rua') rua = r.rua;
      if (r.i !== i) continue;
      const agrediu = r.tipo === 'aumentar' || r.tipo === 'apostar';
      if (agrediu) faixa = rua === 'pre-flop' ? Math.min(faixa, .22) : Math.max(.08, faixa * .7);
      else if (r.tipo === 'pagar' && rua === 'pre-flop') faixa = Math.min(faixa, .5);
    }
    return [faixa];
  });
}

const limitar = (x, a, b) => Math.min(b, Math.max(a, x));
/** Valor de aposta: fração do pote depois de pagar, arredondada ao small blind e dentro do permitido. */
function tamanho(visao, legal, fracao) {
  const alvo = visao.apostaAtual + Math.round(((pote(visao) + legal.aPagar) * fracao) / visao.sb) * visao.sb;
  // quase tudo na mesa: vai tudo, para não sobrar um resto sem sentido
  return alvo >= legal.max * .85 ? legal.max : limitar(alvo, legal.min, legal.max);
}

/** @returns {{tipo:string, ate?:number}} sempre uma ação legal */
export function decidir(visao, perfilId, dificuldade, aleatorio = Math.random) {
  const p = PERFIS[perfilId] || PERFIS.equilibrado, d = DIFICULDADES[dificuldade] || DIFICULDADES[2];
  const eu = visao.jogadores[visao.eu], legal = acoesLegais(visao);
  const ceder = () => (legal.passar ? { tipo: 'passar' } : { tipo: 'desistir' });
  const continuar = () => (legal.passar ? { tipo: 'passar' } : { tipo: 'pagar' });
  const aumentar = (fracao) => (legal.podeAumentar ? { tipo: 'aumentar', ate: tamanho(visao, legal, fracao) } : continuar());
  const erro = (aleatorio() - .5) * 2 * d.ruido;
  const preco = legal.aPagar / (pote(visao) + legal.aPagar);

  if (visao.rua === 'pre-flop') {
    const relativa = percentil(eu.cartas) + erro;
    const aumentos = visao.registro.filter((r) => r.tipo === 'aumentar').length;
    const curta = visao.jogadores.length <= 3 ? 1.7 : 1;
    const faixa = limitar((p.faixa * curta * (d.posicao ? FATOR_POSICAO[posicao(visao, visao.eu)] : 1)) / (1 + aumentos * .9), .02, .95);
    if (relativa <= faixa * .45 && aumentos < 3 && aleatorio() < p.agressao + .1) return aumentar(aumentos ? .9 : .75);
    if (relativa <= faixa) return continuar();
    // preço muito bom: defende com uma faixa mais larga
    if (!legal.passar && preco < .22 && relativa <= faixa * 1.8) return { tipo: 'pagar' };
    return ceder();
  }

  const rivais = visao.jogadores.filter((j, i) => i !== visao.eu && !j.desistiu).length;
  const faixas = d.leitura ? faixasProvaveis(visao) : Array(rivais).fill(1);
  const chance = limitar(equidade(eu.cartas, visao.comunitarias, faixas, d.simulacoes, aleatorio) + erro, 0, 1);
  const justa = 1 / (rivais + 1);
  if (legal.passar) {
    if (chance > justa + .18 && aleatorio() < p.agressao) return aumentar(chance > .8 ? .8 : .55);
    if (chance < justa && aleatorio() < p.blefe) return aumentar(.6);
    return { tipo: 'passar' };
  }
  if (chance > .72 + .04 * rivais && aleatorio() < p.agressao) return aumentar(.85);
  if (chance >= preco + p.aperto) return { tipo: 'pagar' };
  if (aleatorio() < p.blefe * .4 && legal.podeAumentar) return aumentar(.8);
  return ceder();
}
