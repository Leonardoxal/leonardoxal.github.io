// Exercícios interativos das duas escolas, no mesmo formato visual dos questionários da Academia.
import { esc } from '../ui.js';
import { corrigirExercicio } from './progresso.js';
import { Chess } from './vendor/chess.js';
import { criarTabuleiro, sanPt } from './xadrez/tabuleiro.js';
import { cartas, cartasHTML } from './poker/cartas.js';

let serie = 0;
const ESPERA_RESPOSTA = 350; // ms antes da réplica automática, para o olho acompanhar

export const maoHTML = (mao, mesa, maos) => `<div class="cartas-exercicio">${[
  mao && `<figure>${cartasHTML(cartas(mao))}<figcaption>Suas cartas</figcaption></figure>`,
  ...(maos || []).map((m, i) => `<figure>${cartasHTML(cartas(m))}<figcaption>${['Primeira', 'Segunda', 'Terceira', 'Quarta'][i]} mão</figcaption></figure>`),
  mesa && `<figure>${cartasHTML(cartas(mesa))}<figcaption>Mesa</figcaption></figure>`].filter(Boolean).join('')}</div>`;

/** Resposta certa por extenso, para quem errou ou pediu a solução. */
function solucao(ex) {
  if (ex.tipo === 'mc') return ex.opcoes[ex.correta];
  if (ex.tipo === 'numero') return `${String(ex.resposta).replace('.', ',')} ${ex.unidade}`;
  if (ex.tipo === 'casas') return ex.casas.join(', ');
  return ex.linha.map((p) => sanPt(p.split('|')[0])).join(' ');
}

/**
 * Monta um exercício dentro de `alvo`.
 * @param {{numero:number, prova?:boolean, aoResponder?:(certo:boolean)=>void}} op prova: não corrige na hora; resposta() informa no fim
 * @returns {{respondido:()=>boolean, certo:()=>boolean, revelar:()=>void}}
 */
export function montarExercicio(alvo, ex, { numero, prova = false, aoResponder } = {}) {
  const nome = `lud-ex-${++serie}`;
  const tabuleiro = ex.tipo === 'lance' || ex.tipo === 'casas' || ex.fen;
  alvo.innerHTML = `<form class="quiz" novalidate><fieldset class="item"><legend>${numero}. ${esc(ex.enunciado)}</legend>
    ${tabuleiro ? '<div data-tabuleiro></div>' : ''}${ex.mao || ex.mesa || ex.maos || ex.confere?.maos ? maoHTML(ex.mao, ex.mesa, ex.maos || (ex.confere?.tipo === 'compara' ? ex.confere.maos : null)) : ''}
    ${ex.tipo === 'mc' ? ex.opcoes.map((o, j) => `<label class="opcao"><input type="radio" name="${nome}" value="${j}"> <span>${esc(o)}</span></label>`).join('') : ''}
    ${ex.tipo === 'numero' ? `<label class="campo resposta-numero"><span>Resposta (${esc(ex.unidade)})</span><input type="text" inputmode="decimal" autocomplete="off" name="${nome}"></label>` : ''}
    <div class="feedback" role="status" hidden></div>
    ${prova ? '' : `<div class="quiz-acoes">${ex.tipo === 'lance' ? '' : '<button type="submit" class="btn primario">Corrigir</button>'}<button type="button" class="btn" data-solucao>Ver a solução</button></div>`}
  </fieldset></form>`;
  const form = alvo.querySelector('form'), fb = alvo.querySelector('.feedback');
  let resposta, resultado = null, encerrado = false;

  const dizer = (classe, html) => { fb.className = `feedback ${classe}`; fb.innerHTML = html; fb.hidden = false; };
  function encerrar() {
    encerrado = true;
    alvo.querySelectorAll('input, .quiz-acoes button').forEach((e) => { e.disabled = true; });
  }
  function acertou() {
    resultado = true;
    encerrar();
    if (prova) dizer('', 'Resposta registrada.');
    else { dizer('ok', `<strong>Certo.</strong> ${esc(ex.explicacao)}`); aoResponder?.(true); }
  }
  function errou(dica) {
    resultado = false;
    if (prova) { encerrar(); dizer('', 'Resposta registrada.'); return; }
    dizer('erro', dica);
    aoResponder?.(false);
  }
  function revelar() {
    encerrar();
    quadro?.mostrar({ cor: null, marcando: false, ...(ex.tipo === 'casas' ? { marcadas: ex.casas } : {}) });
    dizer(resultado ? 'ok' : 'erro', `<strong>${resultado ? 'Certo.' : `Solução: ${esc(solucao(ex))}.`}</strong> ${esc(ex.explicacao)}`);
  }

  const quadro = tabuleiro ? montarTabuleiro() : null;
  function montarTabuleiro() {
    const jogo = new Chess(ex.fen), lado = jogo.turn();
    let passo = 0;
    const terminaEmMate = ex.linha?.at(-1).endsWith('#');
    const t = criarTabuleiro(alvo.querySelector('[data-tabuleiro]'), {
      fen: ex.fen, orientacao: lado, cor: ex.tipo === 'lance' ? lado : null, marcando: ex.tipo === 'casas',
      aoMarcar(casas) { resposta = casas; },
      aoJogar(lance) {
        const teste = new Chess(jogo.fen());
        teste.move(lance);
        const mate = teste.isCheckmate();
        if (!ex.linha[passo].split('|').includes(lance.san) && !(terminaEmMate && mate)) {
          t.mostrar({ fen: jogo.fen() });
          if (prova) t.mostrar({ cor: null });
          errou(`<strong>${esc(sanPt(lance.san))} não é o lance procurado.</strong> A posição voltou: tente outro.`);
          return;
        }
        jogo.move(lance);
        passo++;
        t.mostrar({ fen: jogo.fen(), ultimo: lance, cor: null });
        if (mate || passo >= ex.linha.length) { acertou(); return; }
        if (!prova) dizer('ok', 'Certo. Continue.');
        setTimeout(() => {
          if (encerrado || !alvo.isConnected) return;
          const replica = jogo.move(ex.linha[passo].split('|')[0]);
          passo++;
          t.mostrar({ fen: jogo.fen(), ultimo: replica, cor: lado });
        }, ESPERA_RESPOSTA);
      },
    });
    return t;
  }

  form.addEventListener('input', () => {
    if (ex.tipo === 'mc') { const m = form.querySelector('input:checked'); resposta = m ? Number(m.value) : undefined; }
    if (ex.tipo === 'numero') { const v = form.querySelector('input').value.trim().replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'); resposta = v === '' || Number.isNaN(Number(v)) ? undefined : Number(v); }
  });
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (prova || encerrado || ex.tipo === 'lance') return;
    if (resposta === undefined || resposta.length === 0) { dizer('', ex.tipo === 'numero' ? 'Escreva um número.' : 'Escolha uma resposta.'); return; }
    if (corrigirExercicio(ex, resposta)) { acertou(); if (ex.tipo === 'casas') quadro.mostrar({ marcando: false }); }
    else errou('<strong>Ainda não.</strong> Reveja a teoria e tente outra vez, ou veja a solução.');
  });
  alvo.querySelector('[data-solucao]')?.addEventListener('click', () => { if (resultado === null) aoResponder?.(false); resultado = false; revelar(); });

  return {
    respondido: () => (ex.tipo === 'lance' ? resultado !== null : resposta !== undefined && resposta.length !== 0),
    certo: () => (ex.tipo === 'lance' ? resultado === true : resposta !== undefined && corrigirExercicio(ex, resposta)),
    revelar() { if (prova) resultado = this.certo(); revelar(); },
  };
}
