// D.3 (composição incorporada da proposta D): um balanço das provas antes das listas; provas, correções, revisões e histórico são os atuais.
import { avaliacoes as base } from '../avaliacoes.js';
import { AVALIACOES } from '../../data/avaliacoes.js';
import { melhorNota, revisoesPendentes } from '../../core.js';
import { depoisDoCabecalho } from '../../pecas.js';

export * from '../avaliacoes.js';

export function avaliacoes(ctx) {
  const { estado } = ctx;
  const notas = AVALIACOES.map((a) => [melhorNota(estado, a.id), a.minimo]);
  const aprovadas = notas.filter(([n, min]) => n >= 0 && n >= min).length;
  const abaixo = notas.filter(([n, min]) => n >= 0 && n < min).length;
  const pendentes = revisoesPendentes(estado.revisoes).length;
  const marco = (classe, valor, rotulo) => `<div class="${classe}"><dt>${rotulo}</dt><dd>${valor}</dd></div>`;
  return depoisDoCabecalho(base(ctx), `<div class="balanco"><dl>${marco('b-ok', aprovadas, 'Aprovadas')}${marco('b-rever', abaixo, 'Abaixo da nota mínima')}${marco('b-rever', pendentes, 'Cartões vencidos hoje')}${marco('', AVALIACOES.length - aprovadas - abaixo, 'Por fazer')}</dl>
    <progress max="${AVALIACOES.length}" value="${aprovadas}" aria-label="Provas aprovadas">${aprovadas} de ${AVALIACOES.length}</progress></div>`);
}
avaliacoes.ligar = base.ligar;
