// D.3 (composição incorporada da proposta D): a escada ganha a vista geral que sobe; os degraus detalhados (leituras, competências, conclusão) são os atuais.
import { escada as base } from '../mapa.js';
import { escadariaHTML } from '../../pecas.js';

export function escada(ctx) {
  const html = base(ctx);
  const tipos = /<p class="meta"><strong>Obras por tipo:[\s\S]*?<\/p>/.exec(html)?.[0] || ''; // atalho do acervo: vai para depois da escada
  return `${html.replace(tipos, '')}${tipos}`.replace('<ol class="escada" reversed>', `${escadariaHTML(ctx.estado)}<h2>Degrau a degrau</h2><ol class="escada" reversed>`);
}
escada.ligar = base.ligar;
