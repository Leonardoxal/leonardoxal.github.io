// D.3 (composição incorporada da proposta D): a rota das disciplinas abre o mapa; a árvore completa, com busca, zoom e filtros, continua abaixo.
import { arvore as base } from '../arvore.js';
import { rotaHTML, fichaDaArea, ligarRota } from '../../rota.js';

export * from '../arvore.js';

export function arvore(ctx, id) {
  const html = base(ctx, id);
  if (id) return html; // quem chega por #area-… já escolheu o ramo: vai direto à árvore
  const rota = `<section class="atlas-rota">${rotaHTML({ sel: 'teologia' })}<aside class="ficha-rota" data-ficha-rota aria-live="polite">${fichaDaArea('teologia')}</aside></section>
    <h2 class="titulo-arvore">A árvore completa</h2>`;
  return html.replace('<p class="meta nota-arvore">', `${rota}<p class="meta nota-arvore">`);
}
arvore.ligar = (root, ctx, id) => { base.ligar(root, ctx, id); ligarRota(root); };
