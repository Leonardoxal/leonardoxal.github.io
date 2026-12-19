// Busca no texto das aulas pelo índice invertido (data/indice-busca.js), sem baixar as aulas completas.
// Para cada aula, devolve os termos da consulta que aparecem no seu texto. Usar esse resultado como "texto" da aula
// na busca global dá o mesmo resultado da varredura do texto inteiro: um termo encontrado está no texto, e todo
// trecho de um termo encontrado também está.
import { AULAS_BUSCA, TOKENS, POSTAGENS } from './data/indice-busca.js';
import { normalizar } from './core.js';

/** Os termos de uma consulta, normalizados e separados por espaço (a entrada de termosNasAulas). */
export const termosDaConsulta = (consulta) => normalizar(consulta).split(/\s+/).filter(Boolean);

const tokens = TOKENS.split('\n');
const brutas = POSTAGENS.split(';');
const decodificadas = new Map();
function aulasDoToken(k) {
  if (!decodificadas.has(k)) {
    let atual = 0;
    decodificadas.set(k, brutas[k].split(',').map((d) => (atual += parseInt(d, 36))));
  }
  return decodificadas.get(k);
}

/** Termos já normalizados e sem espaço → Map(id da aula → termos encontrados no texto, separados por espaço). */
export function termosNasAulas(termos) {
  const achados = new Map();
  for (const termo of new Set(termos)) {
    const aulas = new Set();
    tokens.forEach((t, k) => { if (t.includes(termo)) for (const i of aulasDoToken(k)) aulas.add(i); });
    for (const i of aulas) {
      const id = AULAS_BUSCA[i];
      achados.set(id, achados.has(id) ? `${achados.get(id)} ${termo}` : termo);
    }
  }
  return achados;
}
