// D.3 (composição incorporada da proposta D): a cronologia vem antes dos filtros secundários, que ficam recolhidos e continuam todos disponíveis.
import { genealogia as base } from '../genealogia.js';

export * from '../genealogia.js';

let filtrosAbertos = false;
export function genealogia(ctx, id) {
  return base(ctx, id)
    .replace('<fieldset class="dias"><legend>Áreas</legend>', `<details class="mais-filtros" ${filtrosAbertos ? 'open' : ''}><summary>Filtrar por área e espectro político</summary><fieldset class="dias"><legend>Áreas</legend>`)
    .replace('</fieldset>\n  </form>', '</fieldset></details>\n  </form>');
}
genealogia.ligar = (root, ctx) => {
  base.ligar(root, ctx);
  const filtros = root.querySelector('.mais-filtros');
  filtros.addEventListener('toggle', () => { filtrosAbertos = filtros.open; });
};
