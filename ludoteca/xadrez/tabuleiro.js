// Tabuleiro: 64 botões com nome por extenso, operáveis por toque, mouse (clique ou arraste) e teclado (setas e Enter).
// A peça nunca se move sozinha: o tabuleiro avisa o lance, e a tela decide a posição seguinte com mostrar().
import { Chess } from '../vendor/chess.js';
import { NOMES, nomeDaPeca, pecaSVG } from './pecas.js';

const COLUNAS = 'abcdefgh';
const LETRAS = { K: 'R', Q: 'D', R: 'T', B: 'B', N: 'C' };
/** Notação portuguesa: Nf3 vira Cf3, e8=Q vira e8=D. */
export const sanPt = (san) => String(san ?? '').replace(/[KQRBN]/g, (l) => LETRAS[l]);

const casasEmOrdem = (orientacao) => {
  const filas = [8, 7, 6, 5, 4, 3, 2, 1], colunas = [...COLUNAS];
  if (orientacao === 'b') { filas.reverse(); colunas.reverse(); }
  return filas.flatMap((f) => colunas.map((c) => c + f));
};
const descrever = (jogo) => {
  const lado = (cor) => jogo.board().flat().filter((p) => p?.color === cor).map((p) => `${NOMES[p.type]} ${p.square}`).join(', ');
  return `Brancas: ${lado('w')}. Pretas: ${lado('b')}. ${jogo.turn() === 'w' ? 'Brancas' : 'Pretas'} jogam.`;
};

/**
 * @param {HTMLElement} alvo
 * @param {{fen?:string, orientacao?:'w'|'b', cor?:'w'|'b'|null, ultimo?:{from:string,to:string}|null, marcando?:boolean,
 *   aoJogar?:(lance:{from:string,to:string,promotion?:string,san:string})=>void, aoMarcar?:(casas:string[])=>void}} opcoes
 *   cor: lado que o estudante move; null só mostra. marcando: em vez de mover, liga e desliga casas.
 */
export function criarTabuleiro(alvo, opcoes = {}) {
  let { orientacao = 'w', cor = null, ultimo = null, marcando = false } = opcoes;
  let jogo = new Chess(opcoes.fen), origem = null, foco = null, inicioArraste = null;
  const marcadas = new Set();

  alvo.classList.add('tabuleiro');
  alvo.innerHTML = `<div class="casas" role="group"></div><p class="sr" data-descricao></p>
    <dialog class="promocao" aria-label="Escolha a peça da promoção"><p>Promover a</p><div></div></dialog>`;
  const grade = alvo.querySelector('.casas'), dialogo = alvo.querySelector('dialog');

  const vez = () => cor !== null && jogo.turn() === cor && !marcando;
  const destinos = (casa) => (casa && vez() ? jogo.moves({ square: casa, verbose: true }) : []);

  function desenhar() {
    const tinhaFoco = grade.contains(document.activeElement);
    const alvos = new Map(destinos(origem).map((l) => [l.to, l]));
    const rei = jogo.inCheck() ? jogo.findPiece({ type: 'k', color: jogo.turn() })[0] : null;
    const ordem = casasEmOrdem(orientacao);
    foco ||= ordem.find((c) => jogo.get(c)?.color === cor) || ordem[0];
    grade.setAttribute('aria-label', marcando ? 'Tabuleiro: marque as casas' : 'Tabuleiro');
    grade.innerHTML = ordem.map((casa, i) => {
      const peca = jogo.get(casa), clara = (COLUNAS.indexOf(casa[0]) + Number(casa[1])) % 2 === 0;
      const classes = ['casa', clara ? 'clara' : 'escura', casa === origem && 'origem', alvos.has(casa) && (peca ? 'captura' : 'destino'),
        (casa === ultimo?.from || casa === ultimo?.to) && 'ultimo', casa === rei && 'xeque', marcadas.has(casa) && 'marcada'].filter(Boolean).join(' ');
      const rotulo = [casa, peca ? nomeDaPeca(peca) : 'vazia', casa === rei && 'em xeque', casa === origem && 'selecionada', alvos.has(casa) && 'destino possível'].filter(Boolean).join(', ');
      const ativo = marcando || cor !== null;
      const coordenadas = `${i >= 56 ? `<i class="coluna" aria-hidden="true">${casa[0]}</i>` : ''}${i % 8 === 0 ? `<i class="fila" aria-hidden="true">${casa[1]}</i>` : ''}`;
      return ativo
        ? `<button type="button" class="${classes}" data-casa="${casa}" tabindex="${casa === foco ? 0 : -1}" aria-label="${rotulo}"${marcando ? ` aria-pressed="${marcadas.has(casa)}"` : ''}>${peca ? pecaSVG(peca) : ''}${coordenadas}</button>`
        : `<span class="${classes}" data-casa="${casa}" aria-hidden="true">${peca ? pecaSVG(peca) : ''}${coordenadas}</span>`;
    }).join('');
    alvo.querySelector('[data-descricao]').textContent = descrever(jogo);
    if (tinhaFoco) grade.querySelector(`[data-casa="${foco}"]`)?.focus({ preventScroll: true });
  }

  function perguntarPromocao(lado) {
    return new Promise((ok) => {
      dialogo.querySelector('div').innerHTML = ['q', 'r', 'b', 'n'].map((t) => `<button type="button" value="${t}" aria-label="${NOMES[t]}">${pecaSVG({ type: t, color: lado })}</button>`).join('');
      dialogo.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => dialogo.close(b.value)));
      dialogo.returnValue = '';
      dialogo.addEventListener('close', () => ok(dialogo.returnValue || null), { once: true });
      dialogo.showModal();
    });
  }
  /** @returns {Promise<boolean>} se o destino era legal */
  async function tentar(de, para) {
    const possiveis = destinos(de).filter((l) => l.to === para);
    if (!possiveis.length) return false;
    let lance = possiveis[0];
    if (lance.promotion) {
      const fen = jogo.fen(), peca = await perguntarPromocao(lance.color);
      if (!peca || jogo.fen() !== fen) return true; // cancelou, ou a posição mudou enquanto escolhia
      lance = possiveis.find((l) => l.promotion === peca);
    }
    origem = null;
    foco = para;
    opcoes.aoJogar?.({ from: lance.from, to: lance.to, promotion: lance.promotion, san: lance.san });
    return true;
  }
  async function acionar(casa) {
    foco = casa;
    if (marcando) {
      if (!marcadas.delete(casa)) marcadas.add(casa);
      opcoes.aoMarcar?.([...marcadas]);
    } else if (vez()) {
      if (origem && origem !== casa && await tentar(origem, casa)) return;
      origem = origem !== casa && jogo.get(casa)?.color === cor ? casa : null;
    } else return;
    desenhar();
  }

  grade.addEventListener('click', (ev) => { const b = ev.target.closest('button[data-casa]'); if (b) acionar(b.dataset.casa); });
  grade.addEventListener('keydown', (ev) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 8, ArrowUp: -8 }[ev.key];
    if (ev.key === 'Escape' && origem) { origem = null; desenhar(); return; }
    if (!passo) return;
    ev.preventDefault();
    const ordem = casasEmOrdem(orientacao), i = ordem.indexOf(foco), j = i + passo;
    if (j < 0 || j > 63 || (Math.abs(passo) === 1 && Math.floor(i / 8) !== Math.floor(j / 8))) return;
    grade.querySelector(`[data-casa="${foco}"]`).tabIndex = -1;
    foco = ordem[j];
    const novo = grade.querySelector(`[data-casa="${foco}"]`);
    novo.tabIndex = 0;
    novo.focus();
  });
  // arraste com o mouse: soltar numa casa legal joga; o clique simples continua valendo
  grade.addEventListener('pointerdown', (ev) => {
    const casa = ev.target.closest('button[data-casa]')?.dataset.casa;
    inicioArraste = ev.pointerType === 'mouse' && ev.button === 0 && vez() && jogo.get(casa)?.color === cor ? casa : null;
    if (inicioArraste) ev.target.closest('button').classList.add('arrastando');
  });
  grade.addEventListener('pointerup', (ev) => {
    grade.querySelector('.arrastando')?.classList.remove('arrastando');
    const casa = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-casa]')?.dataset.casa;
    if (inicioArraste && casa && casa !== inicioArraste) tentar(inicioArraste, casa);
    inicioArraste = null;
  });

  desenhar();
  return {
    mostrar(novo) {
      if (novo.fen) jogo = new Chess(novo.fen);
      if ('ultimo' in novo) ultimo = novo.ultimo;
      if ('cor' in novo) cor = novo.cor;
      if ('orientacao' in novo) orientacao = novo.orientacao;
      if ('marcando' in novo) marcando = novo.marcando;
      if (novo.marcadas) { marcadas.clear(); novo.marcadas.forEach((c) => marcadas.add(c)); }
      origem = null;
      desenhar();
    },
    virar() { orientacao = orientacao === 'w' ? 'b' : 'w'; desenhar(); return orientacao; },
  };
}
