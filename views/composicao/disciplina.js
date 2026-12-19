// D.3 (composição incorporada da proposta D): a disciplina abre com o seu santo em destaque e com a próxima ação; o percurso detalhado é o atual.
import { disciplina as base } from '../disciplina.js';
import { disciplinaPorId, rotuloEtapa } from '../../data/disciplinas.js';
import { noPorId } from '../../data/arvore.js';
import { SANTOS_DAS_AREAS } from '../../data/santos.js';
import { todasAulas } from '../../data/curriculo.js';
import { aulaConcluida, pendenciaDisciplinas } from '../../core.js';
import { esc, link } from '../../ui.js';
import { patronoHTML } from './santo.js';
import { areaComSanto } from '../../pecas.js';

const tituloAula = Object.fromEntries(todasAulas.map((a) => [a.id, a.titulo]));
const CORPO = '<section><h2>Método próprio</h2>';

export function disciplina(ctx, id) {
  const html = base(ctx, id);
  const d = disciplinaPorId[id];
  if (!d) return html;
  const aulas = Object.values(d.aulas || {}).flat().filter((a) => tituloAula[a]);
  const feitas = aulas.filter((a) => aulaConcluida(ctx.estado, a)).length;
  const proxima = aulas.find((a) => !aulaConcluida(ctx.estado, a));
  const pendencia = pendenciaDisciplinas(ctx.estado);
  const area = areaComSanto(id);
  const propria = SANTOS_DAS_AREAS[d.no];
  const inicioCorpo = html.indexOf(CORPO);
  const aviso = html.slice(0, inicioCorpo).match(/<div class="aviso">[\s\S]*?<\/div>/)?.[0] || '';
  return `<header class="cab abertura-disciplina"><nav class="migalha" aria-label="Caminho">${link('mapa', 'Mapa')} / ${link(`area-${noPorId[d.no].pai}`, esc(noPorId[noPorId[d.no].pai].nome))}</nav>
    <h1>${esc(d.nome)}</h1><p class="sub">${esc(noPorId[d.no].desc)}</p>
    ${proxima ? `<a class="btn primario grande" href="#aula-${proxima}">${feitas ? 'Continuar' : 'Abrir a primeira aula'}: ${esc(tituloAula[proxima])}</a>` : ''}
    <p class="meta">${aulas.length} ${aulas.length === 1 ? 'aula' : 'aulas'} em ${d.etapas.length} etapas, ${feitas} concluídas.${pendencia ? ` Esta disciplina entra no seu percurso depois: ${esc(pendencia.charAt(0).toLowerCase() + pendencia.slice(1))}. Até lá, a consulta é livre.` : ''}</p>
  </header>
  ${area ? `<div class="santos-aba grande">${propria ? '' : `<p class="de-area">Santo da área ${esc(area.nome)}</p>`}${patronoHTML(SANTOS_DAS_AREAS[area.id])}</div>` : ''}
  ${aviso}
  <nav class="etapas-regua" aria-label="Etapas"><ol>${d.etapas.map((e, i) => {
    const daEtapa = d.aulas?.[e.etapa] || [];
    const pronta = daEtapa.length && daEtapa.every((a) => aulaConcluida(ctx.estado, a));
    return `<li class="${pronta ? 'feito' : daEtapa.includes(proxima) ? 'atual' : ''}"><button type="button" data-ir-etapa="${i}"><b>${i + 1}</b> ${esc(rotuloEtapa(e))}</button></li>`;
  }).join('')}</ol></nav>
  ${html.slice(inicioCorpo)}`;
}

disciplina.ligar = (root, ctx, id) => {
  base.ligar(root, ctx, id);
  root.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-ir-etapa]');
    if (!b) return;
    const etapa = root.querySelectorAll('.etapas-disc > li > details')[b.dataset.irEtapa];
    etapa.open = true;
    etapa.scrollIntoView({ block: 'start' });
    etapa.querySelector('summary').focus({ preventScroll: true });
  });
};
