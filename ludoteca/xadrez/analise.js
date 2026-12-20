// Análise pós-partida: perda de cada lance do estudante, classificação e tema, para indicar a aula que trata dele.
import { Chess } from '../vendor/chess.js';
import { sanPt } from './tabuleiro.js';

/** Temas de erro e a aula correspondente. */
export const TEMAS = {
  'mate-perdido': { nome: 'Mate curto não encontrado', aula: 'x-mates-basicos', depois: ['x-padroes-mate', 'x-visualizacao'] },
  'mate-sofrido': { nome: 'Rei exposto a mate', aula: 'x-seguranca-rei', depois: ['x-defesa', 'x-rei-centro'] },
  'peca-solta': { nome: 'Peça deixada sem defesa', aula: 'x-valor-trocas', depois: ['x-atacantes', 'x-visao'] },
  'tatica-perdida': { nome: 'Golpe tático não aproveitado', aula: 'x-taticas', depois: ['x-descoberto', 'x-raio-x', 'x-desvio', 'x-defensor', 'x-calculo'] },
  abertura: { nome: 'Imprecisão na abertura', aula: 'x-abertura', depois: ['x-abertas', 'x-opera', 'x-repertorio'] },
  final: { nome: 'Técnica de final', aula: 'x-finais-peoes', depois: ['x-conversao', 'x-finais-torres', 'x-finais-menores'] },
  posicional: { nome: 'Plano e posição', aula: 'x-planos', depois: ['x-peoes', 'x-isolado', 'x-pendentes', 'x-profilaxia'] },
};
export const CLASSES = { grave: 'Erro grave', erro: 'Erro', imprecisao: 'Imprecisão', bom: 'Bom lance' };
const VALOR = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const LANCES_DE_ABERTURA = 20; // meios-lances
const MATE_CURTO = 3;
const PECAS_DE_FINAL = 4;

/** Chance de vitória estimada (0 a 100) a partir da avaliação; mesma curva usada pelo Lichess. */
export function chance({ cp, mate }) {
  if (mate !== null && mate !== undefined) return mate > 0 ? 100 : 0;
  const c = Math.max(-1000, Math.min(1000, cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * c)) - 1);
}
const inverter = (a) => ({ cp: a.cp === null ? null : -a.cp, mate: a.mate === null ? null : -a.mate });
export const classificar = (perda) => (perda >= 30 ? 'grave' : perda >= 20 ? 'erro' : perda >= 10 ? 'imprecisao' : 'bom');

/** Joga um lance em notação UCI ("e7e8q"); null se não for legal. */
export const jogarUCI = (jogo, uci) => { try { return uci ? jogo.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }) : null; } catch { return null; } };
const pecas = (fen) => (fen.split(' ')[0].match(/[nbrq]/gi) || []).length;

/** Tema de um lance ruim, por sinais objetivos da posição; na dúvida, o mais geral da fase. */
export function temaDoErro({ fenAntes, fenDepois, antes, depois, ply }) {
  if (antes.mate > 0 && antes.mate <= MATE_CURTO) return 'mate-perdido';
  if (depois.mate > 0 && depois.mate <= MATE_CURTO) return 'mate-sofrido';
  const resposta = jogarUCI(new Chess(fenDepois), depois.melhor);
  if (resposta?.captured && VALOR[resposta.captured] >= 3) {
    const defendida = new Chess(fenDepois).attackers(resposta.to, resposta.color === 'w' ? 'b' : 'w').length > 0;
    if (!defendida || VALOR[resposta.piece] < VALOR[resposta.captured]) return 'peca-solta';
  }
  const ideal = jogarUCI(new Chess(fenAntes), antes.melhor);
  if (ideal && (ideal.captured || ideal.san.includes('+') || ideal.promotion)) return 'tatica-perdida';
  if (ply <= LANCES_DE_ABERTURA) return 'abertura';
  return pecas(fenAntes) <= PECAS_DE_FINAL ? 'final' : 'posicional';
}

/**
 * Analisa os lances de `cor` numa partida.
 * @param {string[]} lances em notação SAN, desde a posição inicial
 * @param {(fen:string)=>Promise<{cp:number|null,mate:number|null,melhor:string|null}>} avaliar ponto de vista de quem tem a vez
 * @param {(feito:number,total:number)=>boolean|void} [progresso] devolver false interrompe
 */
export async function analisarPartida(lances, cor, avaliar, progresso) {
  const jogo = new Chess();
  const fens = [jogo.fen()];
  for (const l of lances) { jogo.move(l); fens.push(jogo.fen()); }
  const avaliacoes = [];
  for (const [i, fen] of fens.entries()) {
    const j = new Chess(fen);
    // posição terminal: o motor não tem lance a dar
    avaliacoes.push(j.isCheckmate() ? { cp: null, mate: -1, melhor: null } : j.isGameOver() ? { cp: 0, mate: null, melhor: null } : await avaliar(fen));
    if (progresso?.(i + 1, fens.length) === false) return null;
  }
  const meus = [];
  for (const [i, san] of lances.entries()) {
    if ((i % 2 === 0 ? 'w' : 'b') !== cor) continue;
    const antes = avaliacoes[i], depois = avaliacoes[i + 1];
    const ideal = jogarUCI(new Chess(fens[i]), antes.melhor);
    const perda = ideal?.san === san ? 0 : Math.max(0, chance(antes) - chance(inverter(depois)));
    const classe = classificar(perda);
    meus.push({ ply: i + 1, san, melhor: ideal?.san ?? null, perda: Math.round(perda), classe, fen: fens[i],
      tema: classe === 'bom' ? null : temaDoErro({ fenAntes: fens[i], fenDepois: fens[i + 1], antes, depois, ply: i + 1 }) });
  }
  const acerto = (perda) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * perda) - 3.1669)); // curva de precisão do Lichess
  return {
    precisao: meus.length ? Math.round(meus.reduce((s, l) => s + acerto(l.perda), 0) / meus.length) : null,
    lances: meus,
    tracado: avaliacoes.map((a, i) => Math.round(chance(i % 2 === 0 ? a : inverter(a)))), // sempre do lado das brancas
    temas: [...new Set(meus.filter((l) => l.classe === 'erro' || l.classe === 'grave').map((l) => l.tema))],
  };
}

/** Lance errado vira exercício: mesma posição, com o lance do motor como solução. */
export const exercicioDoErro = (lance) => ({ id: 'partida', tipo: 'lance', fen: lance.fen, linha: [lance.melhor],
  enunciado: `Na sua partida você jogou ${sanPt(lance.san)} nesta posição. Encontre o lance que o motor prefere.`,
  explicacao: `O motor indica ${sanPt(lance.melhor)}. Tema: ${TEMAS[lance.tema].nome.toLowerCase()}.` });

/** Tempo esgotado de `cor`: derrota, ou empate se o adversário não tem como dar mate (rei só, ou com uma peça menor). */
export function resultadoPorTempo(fen, cor) {
  const doOutro = fen.split(' ')[0].match(cor === 'w' ? /[a-z]/g : /[A-Z]/g).map((p) => p.toLowerCase()).filter((p) => p !== 'k').join('');
  return ['', 'n', 'b'].includes(doOutro) ? '1/2-1/2' : cor === 'w' ? '0-1' : '1-0';
}

/** Fim natural da partida; null se ela continua. */
export function fimDeJogo(jogo) {
  if (jogo.isCheckmate()) return { resultado: jogo.turn() === 'w' ? '0-1' : '1-0', motivo: 'xeque-mate' };
  if (!jogo.isGameOver()) return null;
  const motivo = jogo.isStalemate() ? 'afogamento' : jogo.isInsufficientMaterial() ? 'material insuficiente' : jogo.isThreefoldRepetition() ? 'tripla repetição' : 'regra dos 50 lances';
  return { resultado: '1/2-1/2', motivo };
}
