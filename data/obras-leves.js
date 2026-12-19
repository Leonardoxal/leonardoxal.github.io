// Consultas da mediateca para as telas de uso diário, sobre o resumo gerado (obras-resumo.js), sem o catálogo inteiro.
// Mesmos nomes e resultados das funções de mediateca.js; app/tests/obras-resumo.test.mjs confere a equivalência.
import { OBRAS_PRONTAS, EM_PREPARACAO_POR_MODULO, contagemPorCategoria } from './obras-resumo.js';

export { contagemPorCategoria };
export { CATEGORIAS } from './categorias-obras.js';
/** Só as obras prontas: as únicas exigidas e, portanto, as únicas que estas telas abrem pelo id. */
export const obraPorId = Object.fromEntries(OBRAS_PRONTAS.map((o) => [o.id, o]));
export const obrasObrigatorias = (modulos) => OBRAS_PRONTAS.filter((o) => o.modulos.some((m) => modulos.includes(m))).map((o) => o.id);
export const obrasDoDegrau = (degrau) => obrasObrigatorias(degrau.modulos);
/** Quantas obras dos módulos ainda estão em preparação (sem contexto e aula). */
export const totalEmPreparacao = (modulos) => modulos.reduce((s, m) => s + (EM_PREPARACAO_POR_MODULO[m] || 0), 0);
