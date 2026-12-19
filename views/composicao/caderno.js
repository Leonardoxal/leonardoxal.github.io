// D.3 (composição incorporada da proposta D): o caderno ganha índice por tipo de nota e atalhos de estudo; notas, busca e exportação são as atuais.
import { caderno as base, TIPOS_NOTA } from '../caderno.js';
import { depoisDoCabecalho } from '../../pecas.js';

export * from '../caderno.js';

export function caderno(ctx) {
  const { notas, revisoes } = ctx.estado;
  const total = (k) => notas.filter((n) => (n.tipo || 'livre') === k).length;
  const item = (k, nome, q) => `<li><button type="button" data-indice="${k}">${nome} <span>${q}</span></button></li>`;
  return depoisDoCabecalho(base(ctx), `<aside class="indice-caderno" aria-label="Índice do caderno"><h2>Índice</h2>
    <ul>${item('', 'Todas as notas', notas.length)}${Object.entries(TIPOS_NOTA).map(([k, nome]) => item(k, nome, total(k))).join('')}</ul>
    <h2>Estudar</h2><ul><li><a href="#cartoes">Cartões de revisão <span>${revisoes.length}</span></a></li><li><a href="#avaliacoes">Avaliações</a></li><li><a href="#trilha">Trilha de leitura</a></li></ul></aside>`);
}
caderno.ligar = (root, ctx) => {
  base.ligar(root, ctx);
  const tipo = root.querySelector('#n-tipo');
  const marcar = () => root.querySelectorAll('[data-indice]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.indice === tipo.value)));
  root.querySelector('.indice-caderno').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-indice]');
    if (!b) return;
    tipo.value = b.dataset.indice;
    marcar();
    tipo.dispatchEvent(new Event('input', { bubbles: true }));
  });
  marcar();
};
