// Treino adaptativo: escolhe a dificuldade pelo desempenho, volta mais aos temas fracos e manda os erros para a revisão.
// A força é uma estimativa interna no modelo Elo (um problema vencido conta como adversário vencido). Serve para escolher
// exercícios; não é rating de jogador, e a tela diz isso.
import { adicionarErroDeTreino, anotar, sortear } from './progresso.js';

export const FORCA_INICIAL = 1000;
const K = 32, K_INICIO = 64, AJUSTE = 20; // as primeiras respostas movem mais a estimativa
const VISTOS = 400, PROXIMOS = 6, MINIMO_TEMA = 3;
const DESCONTO = 80; // abaixo da força estimada: acerto esperado perto de 60%, difícil sem desanimar

export const forcaDe = (treino) => treino.forca ?? FORCA_INICIAL;
export const esperado = (forca, dificuldade) => 1 / (1 + 10 ** ((dificuldade - forca) / 400));
export const novaForca = (treino, dificuldade, certo) => Math.round(Math.max(400, Math.min(3000, forcaDe(treino) + ((treino.feitos || 0) < AJUSTE ? K_INICIO : K) * (Number(certo) - esperado(forcaDe(treino), dificuldade)))));
const taxa = (t) => (t && t[1] >= MINIMO_TEMA ? t[0] / t[1] : .5);

/** Tema da vez: sorteio com peso maior para os de menor acerto. */
export function escolherTema(treino, temas, rng = Math.random) {
  const pesos = temas.map((t) => 1.15 - taxa(treino.temas?.[t])), total = pesos.reduce((a, b) => a + b, 0);
  let x = rng() * total;
  return temas.find((_, i) => (x -= pesos[i]) < 0) || temas.at(-1);
}
/** Entre os problemas não vistos do tema, um dos mais próximos da dificuldade adequada. Esgotados, recomeça. */
export function escolherProblema(banco, treino, tema, rng = Math.random) {
  const doTema = banco.filter((p) => p.tema === tema), vistos = new Set(treino.vistos || []), novos = doTema.filter((p) => !vistos.has(p.id));
  const alvo = forcaDe(treino) - DESCONTO;
  return sortear([...(novos.length ? novos : doTema)].sort((a, b) => Math.abs(a.forca - alvo) - Math.abs(b.forca - alvo)).slice(0, PROXIMOS), 1, rng)[0];
}

/** Guarda a primeira resposta a um problema. `ex` é o exercício inteiro; `aula`, a que ensina o tema. */
export function registrarTreino(escola, { ex, tema, forca, aula }, certo, agora = Date.now()) {
  const t = escola.treino || {}, [certos, total] = t.temas?.[tema] || [0, 0];
  const com = anotar({ ...escola, treino: { ...t, forca: novaForca(t, forca, certo), feitos: (t.feitos || 0) + 1, ultima: agora,
    temas: { ...t.temas, [tema]: [certos + Number(certo), total + 1] }, vistos: [...(t.vistos || []), ex.id].slice(-VISTOS) } }, { aula, ex: { ...ex, dimensao: 'pratica' }, certo, origem: 'treino' }, agora);
  return certo ? com : adicionarErroDeTreino(com, { id: ex.id, aula, exercicio: ex }, agora);
}
