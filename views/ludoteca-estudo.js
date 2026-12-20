// Ludoteca: revisão, confirmação de domínio, treino adaptativo, provas, diagnóstico e reflexão escrita.
// Cada construtor recebe (escola, argumento, raiz, refazer) e devolve o nó vivo da tela, ou null se não há o que montar.
import { NOTA_MINIMA, revisoesPendentes } from '../core.js';
import { esc, fmtData, link } from '../ui.js';
import { gravarEscola, ler } from '../ludoteca/armazem.js';
import { montarExercicio, maoHTML } from '../ludoteca/exercicios.js';
import * as P from '../ludoteca/progresso.js';
import { escolherTema, forcaDe, registrarTreino } from '../ludoteca/treino.js';
import { criarTabuleiro } from '../ludoteca/xadrez/tabuleiro.js';
import { abas, aulaDe, migalha, naoAchei, plural } from './ludoteca-comum.js';

const div = () => document.createElement('div');
const linkAula = (escola, id) => link(`ludoteca-${escola.id}.aula.${id}`, esc(aulaDe(escola, id).titulo));

/* ---------- Provas e diagnóstico ---------- */
/** Questões corrigidas juntas no fim. `aoEntregar(certas)` grava e devolve o HTML do resultado. */
function montarProva(questoes, aoEntregar) {
  const no = div();
  no.innerHTML = `<div class="lud-exercicios">${questoes.map((_, i) => `<div data-q="${i}"></div>`).join('')}</div><p class="saidas"><button type="button" class="btn primario" data-entregar>Entregar</button></p><div data-resultado role="status"></div>`;
  const itens = questoes.map((q, i) => montarExercicio(no.querySelector(`[data-q="${i}"]`), q, { numero: i + 1, prova: true }));
  no.querySelector('[data-entregar]').addEventListener('click', (ev) => {
    const faltam = itens.filter((x) => !x.respondido()).length;
    if (faltam && !confirm(`${plural(faltam, ['questão sem resposta conta', 'questões sem resposta contam'])} como erro. Entregar assim mesmo?`)) return;
    const certas = itens.map((x) => x.certo());
    itens.forEach((x) => x.revelar());
    ev.target.disabled = true;
    const r = no.querySelector('[data-resultado]');
    r.innerHTML = aoEntregar(certas);
    r.scrollIntoView({ block: 'nearest' });
  });
  return no;
}
const anotarTodas = (e, questoes, certas, origem, padrao) => questoes.reduce((x, q, i) => P.anotar(x, { aula: q.aula || padrao, ex: q, certo: certas[i], origem }), e);

export function avaliacao(escola, e, id) {
  const n = escola.niveis.find((x) => x.id === id);
  if (!n) return naoAchei(escola);
  return `<header class="cab">${migalha(escola, link(`ludoteca-${escola.id}.aprender`, 'Percurso'))}<h1>Avaliação: ${esc(n.nome)}</h1><p class="sub">Questões deste nível e dos anteriores. A correção vem no fim, com a explicação de cada uma. Nota mínima: ${NOTA_MINIMA}%. Vale a melhor tentativa.</p></header>
  ${P.avaliacaoLiberada(e, n) ? '<div data-viva></div>' : `<p class="estado-vazio">Passe antes por todas as aulas do nível. ${link(`ludoteca-${escola.id}.aprender`, 'Ver o percurso')}</p>`}`;
}
export function construirAvaliacao(escola, id, root, refazer) {
  const alvo = root.querySelector('[data-viva]');
  if (!alvo) return null;
  const questoes = P.montarAvaliacao(escola.niveis.find((x) => x.id === id), escola.niveis);
  const no = montarProva(questoes, (certas) => {
    const acertos = certas.filter(Boolean).length, nota = Math.round((100 * acertos) / questoes.length);
    const erradas = questoes.filter((q, i) => !certas[i] && q.aula), rever = [...new Set(erradas.map((q) => q.aula))];
    gravarEscola(escola.id, (e) => P.registrarAvaliacao(erradas.reduce((x, q) => P.registrarResposta(x, q.aula, q.id, false), anotarTodas(e, questoes, certas, 'prova', id)), id, acertos, questoes.length, rever));
    return `<div class="vazio"><h2>${nota}%</h2><p>${acertos} de ${questoes.length} questões certas. ${nota >= NOTA_MINIMA ? 'Avaliação aprovada.' : `Faltou chegar a ${NOTA_MINIMA}%. Reveja as explicações acima e tente de novo quando quiser.`}</p>
      ${rever.length ? `<p>Aulas a rever: ${rever.map((x) => linkAula(escola, x)).join(', ')}.</p>` : ''}
      <p class="saidas">${link(`ludoteca-${escola.id}.aprender`, 'Voltar ao percurso', 'btn')}<button type="button" class="btn" data-refazer>Fazer outra vez</button></p></div>`;
  });
  no.addEventListener('click', (ev) => { if (ev.target.closest('[data-refazer]')) refazer(); });
  alvo.replaceWith(no);
  return no;
}

/** Convite no percurso: a primeira vez e depois a cada mês. */
export function diagnosticoHTML(escola, e) {
  const ultimo = P.ultimoDiagnostico(e), botao = link(`ludoteca-${escola.id}.diagnostico`, ultimo ? 'Refazer o diagnóstico' : 'Fazer o diagnóstico', 'btn');
  if (!ultimo) return `<section><h2>Por onde começar</h2><p>Doze questões, duas de cada nível, indicam o seu ponto de entrada. É opcional: quem está começando pode ir direto à primeira aula.</p><p class="saidas">${botao}</p></section>`;
  return `<section><h2>Diagnóstico</h2><p>Último em ${fmtData(ultimo.data)}. Ponto de entrada sugerido: ${esc(P.nivelDeEntrada(e, escola.niveis).nome)}.${P.diagnosticoRecomendado(e) ? ' Já passou um mês: vale repetir.' : ''}</p><p class="saidas">${botao}</p></section>`;
}
export const diagnostico = (escola) => `<header class="cab">${migalha(escola, link(`ludoteca-${escola.id}.aprender`, 'Percurso'))}<h1>Diagnóstico</h1><p class="sub">Duas questões de cada nível, sorteadas. Se não souber, deixe em branco: adivinhar só atrapalha a indicação.</p></header><div data-viva></div>`;
export function construirDiagnostico(escola, _, root) {
  const questoes = P.montarDiagnostico(escola.niveis);
  const no = montarProva(questoes, (certas) => {
    const porNivel = Object.fromEntries(escola.niveis.map((n) => { const dele = questoes.map((q, i) => [q, certas[i]]).filter(([q]) => q.doNivel === n.id); return [n.id, [dele.filter(([, c]) => c).length, dele.length]]; }));
    const acertos = certas.filter(Boolean).length;
    // um erro aqui não entra na revisão: a aula pode ainda não ter sido estudada
    gravarEscola(escola.id, (e) => P.registrarAvaliacao(anotarTodas(e, questoes, certas, 'diagnostico'), 'diagnostico', acertos, questoes.length, [], Date.now(), { porNivel }));
    const entrada = P.nivelDeEntrada(ler()[escola.id], escola.niveis);
    return `<div class="vazio"><h2>Comece por ${esc(entrada.nome)}</h2><ul>${escola.niveis.map((n) => `<li>${esc(n.nome)}: ${porNivel[n.id].join(' de ')}</li>`).join('')}</ul>
      <p>Duas questões por nível dão uma indicação, não uma medida. As aulas anteriores continuam abertas.</p>
      <p class="saidas">${link(`ludoteca-${escola.id}.aula.${entrada.aulas[0].id}`, `Abrir: ${esc(entrada.aulas[0].titulo)}`, 'btn primario')}${link(`ludoteca-${escola.id}.aprender`, 'Ver o percurso', 'btn')}</p></div>`;
  });
  root.querySelector('[data-viva]').replaceWith(no);
  return no;
}

/* ---------- Revisão: primeiro os erros vencidos, depois a confirmação das aulas aprendidas ---------- */
const exercicioDoErro = (escola, erro) => erro.proprio || aulaDe(escola, erro.aula)?.exercicios.find((x) => x.id === erro.exercicio);
const pendencias = (escola, e) => ({ erros: revisoesPendentes(e.erros).filter((x) => exercicioDoErro(escola, x)), aulas: P.aulasAConfirmar(e, escola.niveis) });

export function revisao(escola, e) {
  const { erros, aulas } = pendencias(escola, e);
  const datas = [...e.erros.map((x) => x.proxima), ...escola.niveis.flatMap((n) => n.aulas).map((a) => P.cartaoDaAula(e, a)?.proxima)].filter((t) => t > Date.now());
  return `<header class="cab">${migalha(escola, 'Aprendizado')}<h1>Revisão</h1><p class="sub">O que você errou volta em intervalos crescentes. O que aprendeu volta também: lembrar em outro dia é o que confirma o domínio.</p></header>${abas(escola, 'revisao')}
  ${erros.length || aulas.length ? '<div data-viva></div>' : `<p class="estado-vazio">${datas.length ? `Nada vencido hoje. A próxima revisão é em ${fmtData(Math.min(...datas))}.` : 'Nada na fila. Os exercícios errados e as aulas aprendidas entram aqui sozinhos.'}</p>`}`;
}

/** Um exercício de cada vez; `aoPrimeira(certo)` recebe só a primeira resposta, que mede a lembrança. */
function umPorVez(no, cabeca, ex, aoPrimeira, seguir) {
  no.innerHTML = `<p class="num">${cabeca}</p><div data-ex></div><p class="saidas"><button type="button" class="btn primario" data-seguinte hidden>Seguinte</button></p>`;
  const botao = no.querySelector('[data-seguinte]');
  let contado = false;
  montarExercicio(no.querySelector('[data-ex]'), ex, { numero: 1, aoResponder(certo) {
    if (!contado) aoPrimeira(certo);
    contado = true;
    botao.hidden = false;
  } });
  botao.addEventListener('click', seguir);
}

export function construirRevisao(escola, _, root) {
  const alvo = root.querySelector('[data-viva]');
  if (!alvo) return null;
  const no = div();
  const gravar = (fn) => gravarEscola(escola.id, fn);
  function confirmar(aula) {
    const questoes = P.sortear(aula.exercicios, P.QUESTOES_RETENCAO);
    let i = 0, certos = 0;
    const passo = () => {
      if (i === questoes.length) {
        gravar((e) => P.registrarRetencao(e, aula, certos));
        const e = ler()[escola.id], valeu = certos >= P.MINIMO_RETENCAO, cartao = P.cartaoDaAula(e, aula);
        no.innerHTML = `<div class="vazio" role="status"><h2>${valeu ? 'Confirmada' : 'Ainda não confirmada'}</h2><p>${esc(aula.titulo)}: ${certos} de ${questoes.length}. ${valeu && P.situacaoDaAula(e, aula) === 'dominado' ? 'A aula está dominada. ' : ''}${cartao ? `Volta em ${fmtData(cartao.proxima)}.` : `A nota da aula caiu para menos de ${NOTA_MINIMA}%: refaça os exercícios errados.`}</p>
          <p class="saidas">${valeu ? '' : linkAula(escola, aula.id)}<button type="button" class="btn primario" data-continuar>Continuar</button></p></div>`;
        no.querySelector('[data-continuar]').addEventListener('click', proximo);
        return;
      }
      const ex = questoes[i++];
      umPorVez(no, `Confirmação · ${linkAula(escola, aula.id)} · ${i} de ${questoes.length}`, ex, (certo) => {
        certos += Number(certo);
        gravar((e) => { const x = P.anotar(e, { aula: aula.id, ex, certo, origem: 'retencao' }); return certo ? x : P.registrarResposta(x, aula.id, ex.id, false); });
      }, passo);
    };
    passo();
  }
  function proximo() {
    const { erros, aulas } = pendencias(escola, ler()[escola.id]);
    if (erros.length) {
      const erro = erros[0], ex = exercicioDoErro(escola, erro), aula = aulaDe(escola, erro.aula);
      umPorVez(no, `${plural(erros.length, ['erro', 'erros'])} para hoje${aula ? ` · ${linkAula(escola, aula.id)}` : ''}`, ex,
        (certo) => gravar((e) => P.revisarErro(P.anotar(e, { aula: erro.aula, ex, certo, origem: 'erro' }), erro.id, certo)), proximo);
    } else if (aulas.length) {
      no.innerHTML = `<h2>Confirmar o que você aprendeu</h2><p>${plural(aulas.length, ['aula chegou', 'aulas chegaram'])} ao dia de confirmação. São ${P.QUESTOES_RETENCAO} exercícios de cada, sem consultar a teoria; ${P.MINIMO_RETENCAO} certos confirmam.</p>
        <ul class="lista-curta">${aulas.map((a, i) => `<li>${esc(a.titulo)} <button type="button" class="btn" data-confirmar="${i}" aria-label="Confirmar: ${esc(a.titulo)}">Confirmar</button></li>`).join('')}</ul>`;
      no.querySelectorAll('[data-confirmar]').forEach((b) => b.addEventListener('click', () => confirmar(aulas[b.dataset.confirmar])));
    } else no.innerHTML = `<p class="estado-vazio">Revisão concluída por hoje. ${link(`ludoteca-${escola.id}.aprender`, 'Voltar ao percurso')}</p>`;
  }
  proximo();
  alvo.replaceWith(no);
  return no;
}

/* ---------- Treino adaptativo ---------- */
export const treino = (escola) => `<header class="cab">${migalha(escola, 'Aprendizado')}<h1>Treino</h1><p class="sub">Exercícios que se ajustam a você: voltam mais os temas fracos, e a dificuldade acompanha os acertos.</p></header>${abas(escola, 'treino')}<div data-viva><p class="meta" role="status">Preparando…</p></div>`;
export function construirTreino(escola, _, root) {
  const no = div();
  no.innerHTML = '<p class="meta" role="status">Preparando…</p>';
  root.querySelector('[data-viva]').replaceWith(no);
  import(`../ludoteca/${escola.id}/treino.js`).then((m) => {
    const temas = Object.keys(m.TEMAS_TREINO);
    no.innerHTML = `<p><label class="campo"><span>Tema</span><select data-tema><option value="">Alternados, conforme as dificuldades</option>${temas.map((t) => `<option value="${t}">${esc(m.TEMAS_TREINO[t].nome)}</option>`).join('')}</select></label></p>
      <p class="meta" data-estado role="status"></p><div data-sessao></div><p class="meta">${esc(m.FONTE)} Os erros voltam na Revisão.</p>`;
    const escolha = no.querySelector('[data-tema]'), sessao = no.querySelector('[data-sessao]');
    const estado = () => {
      const t = ler()[escola.id].treino, feitos = t.feitos || 0;
      no.querySelector('[data-estado]').textContent = `${plural(feitos, ['exercício feito', 'exercícios feitos'])}. Dificuldade atual: ${forcaDe(t)}. O número serve só para escolher exercícios; não é classificação de jogador.`;
    };
    const proximo = () => {
      const t = ler()[escola.id].treino, item = m.proximo(t, escolha.value || escolherTema(t, temas));
      umPorVez(sessao, `${esc(m.TEMAS_TREINO[item.tema].nome)} · ${linkAula(escola, item.aula)}`, item.ex, (certo) => { gravarEscola(escola.id, (e) => registrarTreino(e, item, certo)); estado(); }, proximo);
    };
    escolha.addEventListener('change', proximo);
    estado();
    proximo();
  }).catch((e) => { no.innerHTML = `<div class="aviso" role="alert"><strong>Não foi possível abrir o treino.</strong> ${esc(e.message)}</div>`; });
  return no;
}

/* ---------- Reflexão: escrever antes de ver o modelo ---------- */
const MAX_REFLEXAO = 3000;
export function montarReflexao(alvo, escola, aula) {
  const r = aula.reflexao, salva = ler()[escola.id].aulas[aula.id]?.reflexao;
  alvo.innerHTML = `<h2>Reflexão escrita</h2>${r.fen ? '<div class="lud-figura" data-fen-reflexao></div>' : ''}${r.mao || r.mesa ? maoHTML(r.mao, r.mesa) : ''}
    <label class="campo lud-reflexao"><span>${esc(r.pergunta)}</span><textarea rows="6" maxlength="${MAX_REFLEXAO}">${esc(salva?.texto || '')}</textarea></label>
    <p class="saidas"><button type="button" class="btn" data-comparar>Comparar com um modelo</button></p><p class="meta" role="status" data-dizer>Escreva antes de comparar. O texto fica neste navegador e não vale nota.</p><div data-modelo></div>`;
  if (r.fen) criarTabuleiro(alvo.querySelector('[data-fen-reflexao]'), { fen: r.fen });
  const campo = alvo.querySelector('textarea'), dizer = (t) => { alvo.querySelector('[data-dizer]').textContent = t; };
  const marcados = () => [...alvo.querySelectorAll('[data-modelo] input')].map((i) => i.checked);
  const guardar = () => { gravarEscola(escola.id, (e) => P.registrarReflexao(e, aula.id, { texto: campo.value.trim(), criterios: marcados() })); dizer('Reflexão guardada.'); };
  function comparar(criterios = []) {
    alvo.querySelector('[data-modelo]').innerHTML = `<h3>Confira a sua resposta</h3>${r.criterios.map((c, i) => `<label class="opcao"><input type="checkbox"${criterios[i] ? ' checked' : ''}> <span>${esc(c)}</span></label>`).join('')}<h3>Uma resposta possível</h3><p>${esc(r.modelo)}</p>`;
    alvo.querySelectorAll('[data-modelo] input').forEach((i) => i.addEventListener('change', guardar));
  }
  alvo.querySelector('[data-comparar]').addEventListener('click', () => {
    if (!campo.value.trim()) { dizer('Escreva a sua resposta primeiro, mesmo que curta.'); campo.focus(); return; }
    comparar(marcados());
    guardar();
  });
  if (salva) comparar(salva.criterios);
}
