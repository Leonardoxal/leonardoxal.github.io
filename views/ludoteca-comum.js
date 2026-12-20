// Ludoteca: dados das duas escolas e peças de tela comuns às áreas de Aprendizado.
import { esc, link } from '../ui.js';
import { avisoDeGravacao } from '../ludoteca/armazem.js';
import * as I from '../ludoteca/indicadores.js';
import * as P from '../ludoteca/progresso.js';
import * as curriculoXadrez from '../ludoteca/xadrez/curriculo.js';
import * as curriculoPoker from '../ludoteca/poker/curriculo.js';
import { TEMAS as TEMAS_XADREZ } from '../ludoteca/xadrez/analise.js';
import { TEMAS as TEMAS_POKER } from '../ludoteca/poker/analise.js';

export const ESCOLAS = {
  xadrez: { id: 'xadrez', nome: 'Xadrez', niveis: curriculoXadrez.NIVEIS, fontes: curriculoXadrez.FONTES, areas: curriculoXadrez.AREAS, temas: TEMAS_XADREZ, unidade: ['partida', 'partidas'],
    sub: 'Cálculo, previsão e paciência. Um jogo em que nada fica escondido e cada erro tem causa.',
    jogar: 'Partidas livres contra o computador, em oito forças, com análise depois do fim.' },
  poker: { id: 'poker', nome: 'Poker', niveis: curriculoPoker.NIVEIS, fontes: curriculoPoker.FONTES, areas: curriculoPoker.AREAS, temas: TEMAS_POKER, unidade: ['mão', 'mãos'],
    sub: 'Decidir bem sem saber tudo: probabilidade, medida e domínio de si. Sem apostas, com fichas que não valem nada.',
    jogar: 'Mesas simuladas de Texas Hold’em contra adversários do computador, com revisão das decisões.' },
};
export const aulaDe = (escola, id) => escola.niveis.flatMap((n) => n.aulas.map((a) => ({ ...a, nivel: n }))).find((a) => a.id === id);
export const plural = (n, [um, varios]) => `${n} ${n === 1 ? um : varios}`;


export const migalha = (escola, ...resto) => `<nav class="migalha" aria-label="Você está em">${[link('ludoteca', 'Ludoteca'), link(`ludoteca-${escola.id}`, escola.nome), ...resto].join(' / ')}</nav>`;
export const avisoHTML = () => (avisoDeGravacao() ? `<div class="aviso" role="alert">${esc(avisoDeGravacao())}</div>` : '');
const ABAS = [['aprender', 'Percurso'], ['treino', 'Treino'], ['revisao', 'Revisão'], ['desempenho', 'Desempenho'], ['bibliografia', 'Bibliografia']];
export const abas = (escola, atual) => `<nav class="abas-mapa" aria-label="Aprendizado">${ABAS.map(([id, nome]) => `<a href="#ludoteca-${escola.id}.${id}"${id === atual ? ' aria-current="page"' : ''}>${nome}</a>`).join('')}</nav>`;
export const naoAchei = (escola) => `${migalha(escola)}<h1>Página não encontrada</h1><p>${link(`ludoteca-${escola.id}`, `Voltar a ${escola.nome}`)}</p>`;
export const chipSituacao = (s) => `<span class="chip ${s === 'dominado' ? 'ok' : s === 'revisar' ? 'alerta' : ''}">${P.SITUACOES[s]}</span>`;

/** O que estudar agora, com o motivo: sempre sugestão, nunca condição para jogar. */
export function recomendacoesHTML(escola, e) {
  const itens = I.recomendacoes(e, escola.niveis, escola.temas, escola.areas);
  if (!itens.length) return '';
  return `<section><h2>O que estudar agora</h2><p class="meta">Dificuldades que se repetiram nas ${escola.unidade[1]} e áreas com menos acertos nos exercícios. Segui-las é opcional.</p>
    <ul class="lista-curta">${itens.map((r) => `<li><strong>${esc(r.nome)}</strong> <span class="meta">${r.origem === 'partidas' ? `em ${plural(r.vezes, escola.unidade)}` : `${r.valor}% de acerto nos exercícios`}</span><br>${link(`ludoteca-${escola.id}.aula.${r.aula.id}`, `Aula: ${esc(r.aula.titulo)}`)}</li>`).join('')}</ul></section>`;
}
