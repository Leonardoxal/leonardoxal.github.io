// Conteúdo completo de uma aula, sob demanda: só o arquivo do módulo da aula é baixado (Fase 2 do Prompt Mestre V4.0).
// Monta o mesmo objeto que index.js monta para aulaPorId; app/tests/indice-aulas.test.mjs confere a equivalência.
import entregas from '../entregas-publicadas.js';
import { ARQUIVO_DA_AULA, aulaPorId } from './indice.js';

const cache = new Map();
const pendentes = new Map();

/** A aula já carregada, ou undefined. */
export const aulaCarregada = (id) => cache.get(id);

/** Carrega (uma vez) e devolve o conteúdo completo da aula; null se a aula não existir. */
export async function carregarAula(id) {
  if (cache.has(id)) return cache.get(id);
  if (pendentes.has(id)) return pendentes.get(id);
  // o overlay é indexado por escopo; aulas do acervo são achadas pelo ID da própria aula
  const entrega = entregas[id] ?? Object.values(entregas).find((e) => e.acervo && e.aula.id === id);
  let aula = null;
  if (entrega?.acervo) aula = entrega.aula;
  else if (ARQUIVO_DA_AULA[id]) {
    const [arquivo, nome] = ARQUIVO_DA_AULA[id];
    const carregamento = import(`./${arquivo}.js`).then(async (modulo) => {
      const base = modulo[nome].findLast((a) => a.id === id);
      const avancado = base.avancado || (aulaPorId[id]?.avancado
        ? (await import('./avancado.js')).AVANCADO[id] : null);
      const completa = { ...base, avancado: avancado || null, ...entrega?.aula };
      cache.set(id, completa);
      return completa;
    }).finally(() => pendentes.delete(id));
    pendentes.set(id, carregamento);
    return carregamento;
  }
  if (aula) cache.set(id, aula);
  return aula;
}
