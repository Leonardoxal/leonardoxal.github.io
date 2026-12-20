// Classificação interna, pareamento e torneios. DESLIGADO: ver flags.js e docs/LUDOTECA-MULTIPLAYER.md. Módulo puro.
// Só o xadrez tem classificação: no poker, poucas mãos medem mais a sorte do que o jogo.
import { exigirRecurso } from './servidor.js';

const INICIAL = 1200, PISO = 100;
const PROVISORIAS = 20;
const ESPERA_PARA_ALARGAR = 10_000; // a cada 10 s de espera, aceita 50 pontos a mais de diferença
const FAIXA = { inicial: 100, passo: 50, maxima: 600 };

export const novaClassificacao = () => ({ pontos: INICIAL, partidas: 0 });

/** Elo com K maior nas primeiras partidas. `placar` é de `a`: 1, 0,5 ou 0. */
export function atualizarClassificacao(a, b, placar, flags) {
  exigirRecurso('COMMUNITY_RANKING_ENABLED', flags);
  if (![0, .5, 1].includes(placar)) throw new Error('Placar inválido.');
  const esperado = 1 / (1 + 10 ** ((b.pontos - a.pontos) / 400));
  const mudar = (c, obtido, previsto) => ({ pontos: Math.max(PISO, Math.round(c.pontos + (c.partidas < PROVISORIAS ? 40 : 20) * (obtido - previsto))), partidas: c.partidas + 1 });
  return [mudar(a, placar, esperado), mudar(b, 1 - placar, 1 - esperado)];
}

/** Forma pares de uma fila [{ usuario, pontos, desde, tempo, bloqueados }]: mesmo tempo, força próxima, quem espera há mais tempo primeiro. */
export function parear(fila, agora, flags) {
  exigirRecurso('MATCHMAKING_ENABLED', flags);
  const faixa = (x) => Math.min(FAIXA.maxima, FAIXA.inicial + FAIXA.passo * Math.floor((agora - x.desde) / ESPERA_PARA_ALARGAR));
  const livres = [...fila].sort((a, b) => a.desde - b.desde), pares = [];
  while (livres.length > 1) {
    const a = livres.shift();
    const aceitos = livres.filter((b) => b.usuario !== a.usuario && b.tempo === a.tempo && Math.abs(a.pontos - b.pontos) <= Math.max(faixa(a), faixa(b))
      && !a.bloqueados?.includes(b.usuario) && !b.bloqueados?.includes(a.usuario));
    if (!aceitos.length) continue;
    const b = aceitos.reduce((m, x) => (Math.abs(x.pontos - a.pontos) < Math.abs(m.pontos - a.pontos) ? x : m));
    livres.splice(livres.indexOf(b), 1);
    pares.push([a.usuario, b.usuario]);
  }
  return pares;
}

/** Todos contra todos, pelo método do círculo: cada par se enfrenta uma vez. [brancas, pretas]; null é folga. */
export function rodadas(participantes, flags) {
  exigirRecurso('TOURNAMENTS_ENABLED', flags);
  if (participantes.length < 3 || participantes.length > 16 || new Set(participantes).size !== participantes.length) throw new Error('O torneio comporta de 3 a 16 participantes distintos.');
  const p = participantes.length % 2 ? [...participantes, null] : [...participantes], n = p.length;
  return Array.from({ length: n - 1 }, (_, r) => {
    const giro = [p[0], ...p.slice(1).map((_, i) => p[1 + ((i + r) % (n - 1))])];
    return Array.from({ length: n / 2 }, (_, i) => {
      const par = [giro[i], giro[n - 1 - i]];
      return (i === 0 ? r % 2 : i % 2) ? par.reverse() : par;
    });
  });
}

/** Tabela do torneio: pontos e, no empate, Sonneborn-Berger. `resultados` = [{ brancas, pretas, placar }]. */
export function tabela(participantes, resultados) {
  const pontos = new Map(participantes.map((p) => [p, 0]));
  for (const { brancas, pretas, placar } of resultados) { pontos.set(brancas, pontos.get(brancas) + placar); pontos.set(pretas, pontos.get(pretas) + 1 - placar); }
  const desempate = (p) => resultados.reduce((s, r) => s + (r.brancas === p ? r.placar * pontos.get(r.pretas) : r.pretas === p ? (1 - r.placar) * pontos.get(r.brancas) : 0), 0);
  return participantes.map((p) => ({ participante: p, pontos: pontos.get(p), desempate: desempate(p) })).sort((a, b) => b.pontos - a.pontos || b.desempate - a.desempate);
}
