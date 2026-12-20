// Peças compartilhadas pelas telas da proposta D: o arco com o santo, a escadaria e a capa de livro.
import { SANTOS, SANTOS_DAS_AREAS, NATUREZAS } from './data/santos.js';
import { noPorId } from './data/arvore.js';
import { DEGRAUS } from './data/curriculo.js';
import { FASE_TEOLOGICA, FASE_INICIACAO } from './core.js';
import { esc } from './ui.js';

// Enquadramento de cada retrato, para o rosto ficar inteiro dentro do arco.
const FOCO = {
  justino: '50% 0', 'tomas-aquino': '42% 8%', beda: '42% 0', 'francisco-xavier': '42% 12%', 'vicente-paulo': '50% 26%',
  jose: '46% 14%', 'joao-damasceno': '52% 12%', 'alberto-magno': '52% 8%', 'francisco-sales': '50% 22%', 'tomas-more': '64% 12%',
  jeronimo: '78% 0', 'jose-cupertino': '30% 0', 'teresa-avila': '38% 0',
};

/** Retrato do santo numa janela ogival com cercadura dourada. Decorativo: o nome vem sempre escrito ao lado. */
export const ogiva = (chave, classe = '', carga = 'lazy') => `<span class="ogiva ${classe}"><span><img src="img/santos/arco/${chave}.jpg" alt="" loading="${carga}" decoding="async" style="object-position:${FOCO[chave] || '50% 10%'}"></span></span>`;

export const nomeDoSanto = (chave) => SANTOS[chave].nome;

/** As onze áreas que têm santo de referência, na ordem do currículo. */
export const AREAS = Object.entries(SANTOS_DAS_AREAS).map(([id, r]) => ({ id, nome: noPorId[id].nome, ...r, natureza: NATUREZAS[r.natureza] }));

/** Área com santo a que um ramo pertence: ele mesmo ou o antecessor mais próximo na árvore do conhecimento. */
export function areaComSanto(id) {
  for (let no = noPorId[id]; no; no = noPorId[no.pai]) if (SANTOS_DAS_AREAS[no.id]) return AREAS.find((a) => a.id === no.id);
  return null;
}

/** Pontos de divisão silábica nas palavras longas (vogal, consoante, vogal): o navegador nem sempre traz o dicionário do português. */
export const silabas = (texto) => texto.replace(/\p{L}{9,}/gu, (p) => p.replace(/(?<=\p{L})([aeiouáéíóúâêôãõ])(?=[bcdfgjlmnpqrstvxzç][aeiouáéíóúâêôãõ]{1,2}\p{L})/giu, '$1\u00AD'));

const ULTIMO = DEGRAUS[DEGRAUS.length - 1].n;
const FASES_DA_ESCADA = [
  ['Teologia', 'estudada isoladamente', FASE_TEOLOGICA[0], FASE_TEOLOGICA.at(-1)],
  ['Iniciação', 'filosofia e lógica', FASE_INICIACAO[0], FASE_INICIACAO.at(-1)],
  ['Formação multidisciplinar', 'filosofia por épocas, com as demais disciplinas', FASE_INICIACAO.at(-1) + 1, ULTIMO],
];

/** A escada da formação: catorze degraus que sobem, com a fase de cada trecho e a posição atual. */
export function escadariaHTML(estado) {
  const atual = DEGRAUS.find((d) => !estado.degraus[d.n]?.concluido)?.n ?? ULTIMO;
  const situacao = (n) => (estado.degraus[n]?.concluido ? ['feito', 'concluído'] : n === atual ? ['atual', 'você está aqui'] : ['', '']);
  return `<div class="escadaria"><ol>${DEGRAUS.map((d) => {
    const [classe, texto] = situacao(d.n);
    return `<li class="${classe}" style="--n:${d.n}"><a href="#escada" data-degrau="${d.n}"><b>${d.n}</b> <span>${silabas(esc(d.nome))}</span>${texto ? `<em>${texto}</em>` : ''}</a></li>`;
  }).join('')}</ol>
  <ul class="fases">${FASES_DA_ESCADA.map(([nome, nota, de, ate]) => `<li style="--de:${de + 1};--ate:${ate + 2}" class="${atual >= de && atual <= ate ? 'atual' : ''}"><strong>${nome}</strong> <span>${nota}</span></li>`).join('')}</ul></div>`;
}

const PANOS = ['azul', 'verde', 'borgonha', 'couro'];
/** Capa tipográfica: a cor do pano vem da área do livro, para a mesma área ter sempre a mesma encadernação. */
export function capaHTML(livro) {
  const pano = PANOS[[...livro.area].reduce((s, c) => s + c.codePointAt(0), 0) % PANOS.length];
  return `<span class="capa pano-${pano}" aria-hidden="true"><span>${silabas(esc(livro.titulo.replace(/\s*\(.*\)$/, '')))}</span><small>${esc(livro.autor.split(/ e | \(/)[0])}</small></span>`;
}

/** Encaixa um trecho logo depois do cabeçalho da tela atual; sem cabeçalho, entra no começo. */
export function depoisDoCabecalho(html, trecho) {
  const fim = html.indexOf('</header>');
  return fim < 0 ? trecho + html : html.slice(0, fim + 9) + trecho + html.slice(fim + 9);
}
