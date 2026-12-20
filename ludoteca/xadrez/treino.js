// Treino de xadrez: problemas do banco aberto do Lichess (banco.js), por tema. Carregado só quando a tela de treino abre.
import { Chess } from '../vendor/chess.js';
import { jogarUCI } from './analise.js';
import { BANCO } from './banco.js';
import { escolherProblema } from '../treino.js';

/** Tema do banco → nome na tela e aula que o ensina. */
export const TEMAS_TREINO = {
  mate: { nome: 'Xeque-mate', aula: 'x-padroes-mate' }, garfo: { nome: 'Garfo', aula: 'x-taticas' }, cravada: { nome: 'Cravada', aula: 'x-taticas' },
  espeto: { nome: 'Espeto e raio X', aula: 'x-taticas' }, descoberto: { nome: 'Ataque descoberto', aula: 'x-descoberto' }, desvio: { nome: 'Desvio e atração', aula: 'x-desvio' },
  sacrificio: { nome: 'Sacrifício', aula: 'x-sacrificios' }, promocao: { nome: 'Peão avançado', aula: 'x-conversao' }, quieto: { nome: 'Lance quieto', aula: 'x-visualizacao' },
  defesa: { nome: 'Defesa', aula: 'x-defesa' }, zugzwang: { nome: 'Zugzwang', aula: 'x-zugzwang' }, 'final-peoes': { nome: 'Finais de peões', aula: 'x-finais-peoes' },
  'final-torres': { nome: 'Finais de torre', aula: 'x-finais-torres' }, 'final-menores': { nome: 'Finais de bispo e cavalo', aula: 'x-finais-menores' },
};

/** Problema do banco no formato dos exercícios: o primeiro lance é do adversário e já vem jogado. */
export function exercicioDoProblema(p) {
  const jogo = new Chess(p.fen);
  jogarUCI(jogo, p.lances[0]);
  const fen = jogo.fen(), linha = p.lances.slice(1).map((u) => jogarUCI(jogo, u).san);
  return { id: p.id, tipo: 'lance', fen, linha, enunciado: `${fen.split(' ')[1] === 'w' ? 'As brancas' : 'As pretas'} jogam. Encontre a melhor continuação.`,
    explicacao: `Tema: ${TEMAS_TREINO[p.tema].nome.toLowerCase()}. Dificuldade ${p.forca} na escala do Lichess. Antes de seguir, diga com suas palavras por que o primeiro lance funciona.` };
}
export function proximo(treino, tema, rng = Math.random) {
  const p = escolherProblema(BANCO, treino, tema, rng);
  return { ex: exercicioDoProblema(p), tema, forca: p.forca, aula: TEMAS_TREINO[tema].aula };
}
export const FONTE = 'Problemas do banco aberto do Lichess (CC0), com os lances conferidos pelo Stockfish.';
