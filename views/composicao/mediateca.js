// D.3 (composição incorporada da proposta D): a Biblioteca abre com a estante do degrau atual; o catálogo, a busca e os filtros são os atuais.
import { mediateca as base } from '../mediateca.js';
import { LIVROS } from '../../data/livros.js';
import { DEGRAUS } from '../../data/curriculo.js';
import { ESTADOS_LIVRO, esc } from '../../ui.js';
import { capaHTML, depoisDoCabecalho } from '../../pecas.js';

export * from '../mediateca.js';

const MAX = 10;
export function mediateca(ctx, id = '') {
  const html = base(ctx, id);
  const estado = ctx?.estado;
  if (id || !estado) return html;
  const degrau = DEGRAUS.find((d) => !estado.degraus[d.n]?.concluido) || DEGRAUS.at(-1);
  const situacao = (l) => estado.livros[l.id]?.estado || 'nao';
  const lendo = LIVROS.filter((l) => situacao(l) === 'lendo');
  const doDegrau = LIVROS.filter((l) => l.degrau === degrau.n && !lendo.includes(l)).sort((a, b) => a.ordem - b.ordem);
  return depoisDoCabecalho(html, `<section class="sec-estante"><h2>Na sua estante</h2>
    <ul class="estante legendada">${[...lendo, ...doDegrau].slice(0, MAX).map((l) => `<li><a href="#livro-${l.id}">${capaHTML(l)}<span class="sr">${esc(l.titulo)}, ${esc(l.autor)}. </span><small>${situacao(l) === 'nao' ? `${l.ordem}º do degrau ${l.degrau}` : ESTADOS_LIVRO[situacao(l)]}</small></a></li>`).join('')}</ul></section>
    <h2 class="titulo-catalogo">Catálogo</h2>`);
}
mediateca.ligar = base.ligar;
