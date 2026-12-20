// Ludoteca: átrio, portal de cada escola e área de Aprendizado. A área Jogar fica em ludoteca-xadrez.js e ludoteca-poker.js.
// Rotas: #ludoteca, #ludoteca-xadrez, #ludoteca-xadrez.aula.x-taticas … O progresso é próprio (ludoteca/armazem.js).
import { NOTA_MINIMA } from '../core.js';
import { barra, esc, fmtData, link, linkExterno, salvarArquivo, toast } from '../ui.js';
import { carregar, exportar, gravarEscola, importar, ler, pronto } from '../ludoteca/armazem.js';
import { montarExercicio, maoHTML } from '../ludoteca/exercicios.js';
import { ativa } from '../ludoteca/flags.js';
import * as I from '../ludoteca/indicadores.js';
import * as P from '../ludoteca/progresso.js';
import { NATUREZAS } from '../ludoteca/poker/teoria.js';
import { cartas, cartasHTML } from '../ludoteca/poker/cartas.js';
import { pontos } from '../ludoteca/xadrez/motor.js';
import { criarTabuleiro, sanPt } from '../ludoteca/xadrez/tabuleiro.js';
import { ESCOLAS, abas, aulaDe, avisoHTML, chipSituacao, migalha, naoAchei, plural, recomendacoesHTML } from './ludoteca-comum.js';
import * as estudo from './ludoteca-estudo.js';
import { montarLaboratorio } from './ludoteca-laboratorio.js';

/* ---------- Carga sob demanda: estilo e progresso chegam antes do primeiro desenho da Ludoteca ---------- */
let estilo = null;
const carregarEstilo = () => (estilo ||= new Promise((ok) => {
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = new URL('../estilo/ludoteca.css', import.meta.url).href;
  l.onload = l.onerror = ok; // sem a folha, o conteúdo continua legível
  document.head.append(l);
}));
let estiloPronto = false;

/* Uma tela em uso (exercícios respondidos, prova em curso) sobrevive aos redesenhos do app; só a navegação a descarta. */
let viva = null;
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => { viva = null; }, { capture: true });

const concluidas = (escola, e) => escola.niveis.flatMap((n) => n.aulas).filter((a) => P.notaDaAula(e, a) >= NOTA_MINIMA).length;
const totalAulas = (escola) => escola.niveis.reduce((s, n) => s + n.aulas.length, 0);

function passoHTML(escola, e) {
  const p = P.proximoPasso(e, escola.niveis), base = `ludoteca-${escola.id}`;
  if (!p) return { texto: 'Percurso concluído. As revisões continuam nos intervalos previstos.', href: `${base}.aprender`, rotulo: 'Rever o percurso' };
  if (p.tipo === 'revisao') return { texto: `${plural(p.quantos, ['erro espera', 'erros esperam'])} revisão.`, href: `${base}.revisao`, rotulo: 'Revisar agora' };
  if (p.tipo === 'retencao') return { texto: `${plural(p.quantos, ['aula espera', 'aulas esperam'])} confirmação.`, href: `${base}.revisao`, rotulo: 'Confirmar agora' };
  if (p.tipo === 'avaliacao') return { texto: `Avaliação do nível ${p.nivel.nome}.`, href: `${base}.avaliacao.${p.nivel.id}`, rotulo: 'Fazer a avaliação' };
  return { texto: `${p.nivel.nome}: ${p.aula.titulo}.`, href: `${base}.aula.${p.aula.id}`, rotulo: e.aulas[p.aula.id] ? 'Continuar a aula' : 'Abrir a aula' };
}
/* ---------- Átrio ---------- */
function atrio() {
  const estado = ler();
  return `<header class="cab"><h1>Ludoteca</h1><p class="sub">O jogo como exercício da inteligência e repouso da alma: duas escolas, cada uma com o seu estudo e a sua mesa.</p></header>
  ${avisoHTML()}
  <div class="lud-portas">${Object.values(ESCOLAS).map((s) => {
    const e = estado[s.id], feitas = concluidas(s, e), total = totalAulas(s);
    return `<section class="lud-porta"><h2>${link(`ludoteca-${s.id}`, s.nome)}</h2><p>${s.sub}</p>
      <dl><div><dt>Aprendizado</dt><dd>${feitas} de ${total} aulas aprendidas</dd></div><div><dt>Jogar</dt><dd>${plural(e.totais[s.id === 'xadrez' ? 'partidas' : 'maos'] || 0, s.unidade)} contra o computador</dd></div></dl>
      <p class="saidas">${link(`ludoteca-${s.id}.aprender`, 'Aprender', 'btn')}${link(`ludoteca-${s.id}.jogar`, 'Jogar', 'btn')}</p></section>`;
  }).join('')}</div>
  <section class="lud-medida"><h2>A medida do jogo</h2>
    <p>Santo Tomás ensina que a alma se cansa como o corpo e encontra no jogo o seu repouso, desde que haja medida, decência e atenção às circunstâncias. A virtude que governa isso ele chama, com Aristóteles, de eutrapelia.</p>
    <p class="meta">${linkExterno({ rotulo: 'Suma Teológica, II-II, q. 168, a. 2', url: 'https://www.newadvent.org/summa/3168.htm' })} · Aqui não há apostas, compras, prêmios nem anúncios.</p></section>
  <section><h2>Seus registros</h2>
    <p>O progresso da Ludoteca fica só neste navegador, separado do seu percurso acadêmico, que não é alterado. Para levá-lo a outro aparelho, exporte o arquivo e importe-o lá.</p>
    <p class="saidas"><button type="button" class="btn" data-exportar>Exportar registros</button><label class="btn lud-arquivo">Importar registros<input type="file" accept="application/json,.json" data-importar></label></p></section>`;
}
atrio.ligar = (root, ctx) => {
  root.querySelector('[data-exportar]').addEventListener('click', () => salvarArquivo(`ludoteca-${new Date().toISOString().slice(0, 10)}.json`, exportar()));
  root.querySelector('[data-importar]').addEventListener('change', async (ev) => {
    const arquivo = ev.target.files[0];
    if (!arquivo) return;
    if (!confirm('Importar substitui os registros da Ludoteca neste navegador. O percurso acadêmico não muda. Continuar?')) { ev.target.value = ''; return; }
    try { await importar(await arquivo.text()); toast('Registros importados.'); ctx.render(); } catch (e) { toast(`Não foi possível importar: ${e.message}`); }
  });
};

/* ---------- Portal de uma escola: as duas áreas lado a lado ---------- */
const FUTURO = ['Salas públicas e privadas', 'Convites entre membros', 'Partidas com reconexão', 'Classificação interna', 'Torneios'];
const onlineHTML = () => (ativa('MULTIPLAYER_ENABLED') ? '' : `<section class="lud-breve"><h2>Entre membros <span class="chip">Em breve</span></h2>
  <p>As partidas entre membros da Academia ainda não estão disponíveis. Estão previstos:</p><ul>${FUTURO.map((f) => `<li>${f}</li>`).join('')}</ul></section>`);

function portal(escola, e) {
  const passo = passoHTML(escola, e), nivel = P.nivelAtual(e, escola.niveis), feitas = concluidas(escola, e), total = totalAulas(escola);
  const curso = e.emCurso && (escola.id === 'xadrez' ? 'partida' : 'mesa');
  const jogos = e.totais[escola.id === 'xadrez' ? 'partidas' : 'maos'] || 0;
  return `<header class="cab"><nav class="migalha">${link('ludoteca', 'Ludoteca')}</nav><h1>${escola.nome}</h1><p class="sub">${escola.sub}</p></header>
  ${avisoHTML()}
  <div class="mesa"><section><p class="vao-rot">Aprendizado</p><h2>Estudar</h2><p class="mesa-objetivo">${esc(passo.texto)}</p>
      <p class="saidas">${link(passo.href, passo.rotulo, 'btn primario')}${link(`ludoteca-${escola.id}.aprender`, 'Ver o percurso')}</p></section>
    <section><p class="vao-rot">Jogar</p><h2>Contra o computador</h2><p class="mesa-objetivo">${escola.jogar}</p>
      <p class="saidas">${curso ? `${link(`ludoteca-${escola.id}.${curso}`, escola.id === 'xadrez' ? 'Continuar a partida' : 'Voltar à mesa', 'btn primario')}` : ''}${link(`ludoteca-${escola.id}.jogar`, escola.id === 'xadrez' ? 'Nova partida' : 'Nova mesa', `btn${curso ? '' : ' primario'}`)}${link(`ludoteca-${escola.id}.historico`, 'Histórico')}</p></section>
    <dl class="indicadores"><div class="ind"><dt>Nível</dt><dd class="ind-val">${esc(nivel.nome)}</dd></div>
      <div class="ind"><dt>Aulas aprendidas</dt><dd><span class="ind-val">${feitas}</span> de ${total}</dd><dd>${barra(Math.round((100 * feitas) / total), 'Aulas aprendidas')}</dd></div>
      <div class="ind"><dt>${escola.id === 'xadrez' ? 'Partidas' : 'Mãos'}</dt><dd class="ind-val">${jogos}</dd></div></dl></div>
  ${recomendacoesHTML(escola, e)}${onlineHTML()}`;
}

/* ---------- Aprendizado ---------- */
function aprender(escola, e) {
  return `<header class="cab">${migalha(escola, 'Aprendizado')}<h1>Percurso de ${escola.nome}</h1><p class="sub">Seis níveis, do primeiro contato ao estudo de alto rendimento. A ordem é uma recomendação: todas as aulas podem ser abertas.</p></header>
  ${abas(escola, 'aprender')}${avisoHTML()}${estudo.diagnosticoHTML(escola, e)}
  ${escola.niveis.map((n, i) => {
    const melhor = P.melhorAvaliacao(e, n.id);
    return `<section class="lud-nivel"><h2><span class="num">Nível ${i + 1}</span> ${esc(n.nome)}</h2><p>${esc(n.objetivo)}</p>
      <ol class="sequencia">${n.aulas.map((a) => `<li><div>${link(`ludoteca-${escola.id}.aula.${a.id}`, esc(a.titulo))}<p class="meta">${a.minutos} min · ${a.exercicios.length} exercícios ${chipSituacao(P.situacaoDaAula(e, a))}</p></div></li>`).join('')}</ol>
      <p class="saidas">${P.avaliacaoLiberada(e, n) ? link(`ludoteca-${escola.id}.avaliacao.${n.id}`, `Avaliação do nível ${i + 1}`, 'btn') : '<span class="meta">A avaliação abre depois de você passar por todas as aulas do nível.</span>'}${melhor >= 0 ? `<span class="chip ${melhor >= NOTA_MINIMA ? 'ok' : 'alerta'}">melhor nota: ${melhor}%</span>` : ''}${P.nivelConsolidado(e, n) ? '<span class="chip ok">nível consolidado</span>' : ''}</p></section>`;
  }).join('')}
  <section><h2>Como se mede o domínio</h2><ul><li>Com ${NOTA_MINIMA}% dos exercícios certos, a aula está aprendida. É o começo, não o domínio.</li><li>Ela volta em dias diferentes, com três exercícios sorteados. Depois de ${P.CONFIRMACOES} confirmações, sem erro vencido, está dominada. E continua voltando, cada vez mais longe.</li><li>Um nível se conclui com todas as aulas aprendidas e a avaliação em pelo menos ${NOTA_MINIMA}%. A avaliação inclui questões de níveis anteriores.</li><li>Cada erro volta em intervalos crescentes, até ser vencido.</li></ul>
  <p>Concluir o percurso dá uma base séria de estudo. Não faz de ninguém um mestre de xadrez nem um jogador profissional.</p>
  <p class="meta">As soluções de xadrez foram conferidas com o motor Stockfish, e as contas de poker, refeitas por programa. Os textos ainda não passaram por revisão independente.</p></section>`;
}

function aula(escola, e, id) {
  const a = aulaDe(escola, id);
  if (!a) return naoAchei(escola);
  return `<header class="cab">${migalha(escola, link(`ludoteca-${escola.id}.aprender`, 'Percurso'), esc(a.nivel.nome))}<h1>${esc(a.titulo)}</h1><p class="meta">${a.minutos} minutos · <span data-situacao>${chipSituacao(P.situacaoDaAula(e, a))}</span></p></header>
  <div class="lud-aula" data-viva></div>`;
}
const figuraHTML = (t) => [
  t.fen && `<figure class="lud-figura"><div data-fen="${esc(t.fen)}"></div><figcaption>${esc(t.legenda || '')}</figcaption></figure>`,
  t.tabela && `<div class="tabela-wrap"><table><thead><tr><th>Combinação</th><th>O que é</th><th>Exemplo</th></tr></thead><tbody>${t.tabela.map(([n, d, c]) => `<tr><th scope="row">${esc(n)}</th><td>${esc(d)}</td><td>${cartasHTML(cartas(c))}</td></tr>`).join('')}</tbody></table></div>`,
].filter(Boolean).join('');

function construirAula(escola, id, root) {
  const a = aulaDe(escola, id), no = document.createElement('div');
  gravarEscola(escola.id, (e) => P.abrirAula(e, id));
  const todas = escola.niveis.flatMap((n) => n.aulas), seguinte = todas[todas.findIndex((x) => x.id === id) + 1];
  no.className = 'lud-aula';
  const faltam = P.faltamPrerequisitos(ler()[escola.id], a, escola.niveis);
  no.innerHTML = `${a.prerequisitos.length ? `<section><h2>Antes desta aula</h2><p>${a.prerequisitos.map((p) => link(`ludoteca-${escola.id}.aula.${p}`, esc(aulaDe(escola, p).titulo))).join(' · ')}</p>${faltam.length ? `<p class="meta">Ainda por aprender: ${faltam.map((x) => esc(x.titulo)).join(', ')}. Você pode seguir assim mesmo.</p>` : ''}</section>` : ''}
    <section><h2>Objetivos</h2><ul>${a.objetivos.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
    <section class="texto"><h2>Teoria</h2>${a.teoria.map((t) => `<div class="lud-teoria${t.fen ? ' com-figura' : ''}"><div><h3>${esc(t.titulo)}</h3>${t.natureza ? `<p class="meta">Natureza dos números: ${NATUREZAS[t.natureza]}</p>` : ''}${t.texto.map((p) => `<p>${esc(p)}</p>`).join('')}</div>${figuraHTML(t)}</div>`).join('')}</section>
    <section><h2>Prática guiada</h2><h3>${esc(a.pratica.titulo)}</h3><p>${esc(a.pratica.introducao)}</p><div class="lud-pratica" data-pratica></div></section>
    <section><h2>Exercícios</h2><div class="lud-exercicios">${a.exercicios.map((x) => `<div data-ex="${x.id}"></div>`).join('')}</div><p class="meta" data-nota role="status"></p></section>
    ${a.laboratorio ? '<section><h2>Laboratório</h2><div data-laboratorio></div></section>' : ''}
    <section data-reflexao></section>
    <section><h2>Critérios de domínio</h2><p class="meta">O que se espera que você faça sem ajuda.</p><ul>${a.dominio.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
    <section><h2>Erros comuns</h2><ul>${a.erros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
    <section class="lud-resumo"><h2>Em resumo</h2><p>${esc(a.resumo)}</p></section>
    <section><h2>Para aprofundar</h2><ul class="lista-curta">${a.fontes.map((f) => fonteHTML(escola.fontes[f])).join('')}</ul></section>
    <p class="saidas">${seguinte ? link(`ludoteca-${escola.id}.aula.${seguinte.id}`, `Próxima: ${esc(seguinte.titulo)}`, 'btn primario') : link(`ludoteca-${escola.id}.avaliacao.${a.nivel.id}`, 'Fazer a avaliação do nível', 'btn primario')}${link(`ludoteca-${escola.id}.jogar`, 'Jogar uma partida livre')}</p>`;
  no.querySelectorAll('[data-fen]').forEach((f) => { criarTabuleiro(f, { fen: f.dataset.fen }); });
  ligarPratica(no.querySelector('[data-pratica]'), a.pratica);
  if (a.laboratorio) montarLaboratorio(no.querySelector('[data-laboratorio]'), a.laboratorio);
  estudo.montarReflexao(no.querySelector('[data-reflexao]'), escola, a);
  const anotados = new Set(); // só a primeira resposta da visita vai para os indicadores
  const atualizar = () => {
    const e = ler()[escola.id];
    no.querySelector('[data-nota]').textContent = `Exercícios certos: ${P.notaDaAula(e, a)}%. Com ${NOTA_MINIMA}%, a aula está aprendida e volta em outro dia para confirmação.`;
    no.closest('.vista')?.querySelector('[data-situacao]')?.replaceChildren(...new DOMParser().parseFromString(chipSituacao(P.situacaoDaAula(e, a)), 'text/html').body.childNodes);
  };
  a.exercicios.forEach((x, i) => montarExercicio(no.querySelector(`[data-ex="${x.id}"]`), x, { numero: i + 1, aoResponder(certo) {
    const primeira = !anotados.has(x.id);
    anotados.add(x.id);
    gravarEscola(escola.id, (e) => P.registrarResposta(primeira ? P.anotar(e, { aula: a.id, ex: x, certo, origem: 'aula' }) : e, a.id, x.id, certo));
    atualizar();
  } }));
  root.querySelector('[data-viva]').replaceWith(no);
  atualizar();
  return no;
}

/** Passo a passo comentado: lances no tabuleiro (xadrez) ou cartas abertas (poker). */
function ligarPratica(alvo, pratica) {
  const passos = pratica.lances ? [{ texto: 'Posição inicial. Avance para acompanhar.' }, ...pratica.lances.map(([san, texto]) => ({ san, texto }))] : pratica.passos;
  alvo.innerHTML = `${pratica.fen ? '<div data-quadro></div>' : ''}<div class="lud-comentario"><div aria-live="polite" data-comentario></div>
    <p class="saidas"><button type="button" class="btn" data-passo="-1">Anterior</button><button type="button" class="btn primario" data-passo="1">Seguinte</button></p></div>`;
  const quadro = pratica.fen && criarTabuleiro(alvo.querySelector('[data-quadro]'), { fen: pratica.fen });
  let atual = 0;
  async function mostrar() {
    const p = passos[atual];
    if (quadro) {
      const { Chess } = await import('../ludoteca/vendor/chess.js');
      const j = new Chess(pratica.fen);
      let ultimo = null;
      for (const x of passos.slice(1, atual + 1)) ultimo = j.move(x.san);
      quadro.mostrar({ fen: j.fen(), ultimo });
    }
    alvo.querySelector('[data-comentario]').innerHTML = `<p class="num">Passo ${atual + 1} de ${passos.length}</p>${p.san ? `<p class="lud-lance">${esc(sanPt(p.san))}</p>` : ''}${p.mao || p.mesa ? maoHTML(p.mao, p.mesa) : ''}${p.texto ? `<p>${esc(p.texto)}</p>` : ''}`;
    alvo.querySelector('[data-passo="-1"]').disabled = atual === 0;
    alvo.querySelector('[data-passo="1"]').disabled = atual === passos.length - 1;
  }
  alvo.querySelectorAll('[data-passo]').forEach((b) => b.addEventListener('click', () => { atual = Math.max(0, Math.min(passos.length - 1, atual + Number(b.dataset.passo))); mostrar(); }));
  mostrar();
}

const DIMENSOES = {
  teoria: ['Conhecimento teórico', 'Acerto nas questões de conceito.'], pratica: ['Habilidade prática', 'Acerto diante de uma posição ou de uma mão.'],
  consistencia: ['Consistência', 'Acerto dias depois: confirmações, revisões, provas e diagnósticos.'], competitivo: ['Desempenho em jogo', ''],
};
const valorHTML = (m) => (m.valor === null ? '<span class="meta">dados insuficientes</span>' : `<span class="ind-val">${m.valor}%</span>`);
const tabela = (cabecas, linhas) => `<div class="tabela-wrap"><table><thead><tr>${cabecas.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${linhas.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const porcento = (v) => (v === null ? '—' : `${v}%`);

function desempenho(escola, e) {
  const aulas = escola.niveis.flatMap((n) => n.aulas.map((a) => ({ a, n, s: P.situacaoDaAula(e, a) })));
  const conta = (s) => aulas.filter((x) => x.s === s).length;
  const c = I.competencias(e, escola.id === 'xadrez' ? I.competitivoXadrez(e.historico, pontos) : I.competitivoPoker(e.historico));
  const areas = I.porArea(e, escola.niveis, escola.areas).filter((a) => a.amostra), meses = I.evolucao(e);
  const nomeDaProva = (v) => (v.nivel === 'diagnostico' ? 'Diagnóstico' : escola.niveis.find((n) => n.id === v.nivel)?.nome || v.nivel);
  return `<header class="cab">${migalha(escola, 'Aprendizado')}<h1>Desempenho</h1><p class="sub">Quatro medidas que não se somam. Nenhuma conta aulas abertas ou terminadas.</p></header>${abas(escola, 'desempenho')}
  <section><h2>Competências</h2><dl class="lud-dimensoes">${Object.entries(DIMENSOES).map(([id, [nome, texto]]) => `<div><dt>${nome}</dt><dd>${valorHTML(c[id])}</dd><dd class="meta">${texto || (escola.id === 'xadrez' ? 'Pontos nas últimas vinte partidas contra o computador.' : 'Decisões nas últimas cem mãos contra o computador.')} ${esc(c[id].detalhe || '')} Base: ${plural(c[id].amostra, id === 'competitivo' ? escola.unidade : ['resposta', 'respostas'])}.</dd></div>`).join('')}</dl>
    <p class="meta">Últimos noventa dias nas três primeiras. Com menos de ${I.MINIMO} respostas, nada se afirma.</p></section>
  ${recomendacoesHTML(escola, e)}
  <section><h2>Por área</h2>${areas.length ? tabela(['Área', 'Acerto', 'Exercícios'], areas.map((a) => [esc(a.nome), porcento(a.valor), a.amostra])) : '<p class="estado-vazio">Responda aos exercícios das aulas para ver as áreas.</p>'}</section>
  <section><h2>Evolução</h2>${meses.length ? tabela(['Mês', 'Respostas', 'Acerto', 'Acerto dias depois'], meses.map((m) => [new Date(m.mes).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }), m.respostas, porcento(m.acerto), porcento(m.retencao)])) : '<p class="estado-vazio">A evolução aparece com as primeiras respostas.</p>'}</section>
  <section><h2>Aulas</h2><div class="balanco"><dl><div class="b-ok"><dt>dominadas</dt><dd>${conta('dominado')}</dd></div><div><dt>aprendidas, a confirmar</dt><dd>${conta('aprendida')}</dd></div><div><dt>em desenvolvimento</dt><dd>${conta('em-desenvolvimento')}</dd></div><div class="b-rever"><dt>a revisar</dt><dd>${conta('revisar')}</dd></div><div><dt>não iniciadas</dt><dd>${conta('nao-iniciado')}</dd></div></dl></div>
    ${tabela(['Aula', 'Nível', 'Acertos', 'Última vez', 'Situação'], aulas.map(({ a, n, s }) => [link(`ludoteca-${escola.id}.aula.${a.id}`, esc(a.titulo)), esc(n.nome), e.aulas[a.id] ? `${P.notaDaAula(e, a)}%` : '—', fmtData(e.aulas[a.id]?.ultima), P.SITUACOES[s]]))}</section>
  <section><h2>Avaliações e diagnósticos</h2>${e.avaliacoes.length ? tabela(['Data', 'Prova', 'Acertos', 'Nota'], [...e.avaliacoes].reverse().slice(0, 30).map((v) => [fmtData(v.data), esc(nomeDaProva(v)), `${v.acertos}/${v.total}`, `${v.pct}%`])) : '<p class="estado-vazio">Nenhuma avaliação feita.</p>'}</section>`;
}

const fonteHTML = (f) => `<li><strong>${esc(f.autor)}</strong>, <cite>${esc(f.titulo)}</cite>. <span class="meta">${esc(f.nota)}</span>${f.url ? ` ${linkExterno({ rotulo: 'abrir', url: f.url })}` : ''}</li>`;
function bibliografia(escola) {
  return `<header class="cab">${migalha(escola, 'Aprendizado')}<h1>Bibliografia</h1><p class="sub">Obras de referência para ir além das aulas. São indicações de leitura; não fazem parte do acervo da Biblioteca.</p></header>${abas(escola, 'bibliografia')}
  <ul class="lista-curta">${Object.values(escola.fontes).map(fonteHTML).join('')}</ul>`;
}

/* ---------- Distribuição das rotas ---------- */
const APRENDIZADO = { aprender, aula, desempenho, bibliografia, avaliacao: estudo.avaliacao, revisao: estudo.revisao, treino: estudo.treino, diagnostico: estudo.diagnostico };
const CONSTRUTORES = { aula: construirAula, avaliacao: estudo.construirAvaliacao, revisao: estudo.construirRevisao, treino: estudo.construirTreino, diagnostico: estudo.construirDiagnostico };
const JOGO = { xadrez: ['jogar', 'partida', 'historico', 'analise'], poker: ['jogar', 'mesa', 'historico', 'mao'] };
const telasDeJogo = new Map();
const partes = (id) => { const [escola, pagina = '', ...resto] = (id || '').split('.'); return { escola: Object.hasOwn(ESCOLAS, escola) ? ESCOLAS[escola] : null, pagina, arg: resto.join('.') }; };
const carregado = () => pronto() && estiloPronto;

/** Tela única de todas as rotas da Ludoteca. `id` é o que vem depois de "ludoteca-", ou null no átrio. */
export function ludoteca(ctx, id) {
  const { escola, pagina, arg } = partes(id);
  if (!carregado()) return `<header class="cab"><h1>${escola?.nome || 'Ludoteca'}</h1></header><p class="meta" role="status">Carregando…</p>`;
  if (!id) return atrio();
  if (!escola) return `<h1>Página não encontrada</h1><p>${link('ludoteca', 'Voltar à Ludoteca')}</p>`;
  const e = ler()[escola.id];
  if (!pagina) return portal(escola, e);
  if (Object.hasOwn(APRENDIZADO, pagina)) return APRENDIZADO[pagina](escola, e, arg);
  if (JOGO[escola.id].includes(pagina)) return telasDeJogo.get(escola.id)?.[pagina](e, arg) ?? '<p class="meta" role="status">Preparando…</p>';
  return naoAchei(escola);
}
ludoteca.ligar = async (root, ctx, id) => {
  const { escola, pagina, arg } = partes(id);
  if (!carregado()) {
    await Promise.all([carregarEstilo(), pronto() ? null : carregar()]);
    estiloPronto = true;
    if (root.isConnected) ctx.render();
    return;
  }
  if (!id) { atrio.ligar(root, ctx); return; }
  if (!escola) return;
  if (Object.hasOwn(CONSTRUTORES, pagina)) {
    const alvo = root.querySelector('[data-viva]');
    if (!alvo) return;
    if (viva?.id === id && viva.no) alvo.replaceWith(viva.no);
    else viva = { id, no: CONSTRUTORES[pagina](escola, arg, root, () => { viva = null; ctx.render(); window.scrollTo(0, 0); }) };
  } else if (JOGO[escola.id].includes(pagina)) {
    const tela = telasDeJogo.get(escola.id);
    if (tela) { tela[pagina].ligar?.(root, ctx, arg); return; }
    try { telasDeJogo.set(escola.id, (await import(`./ludoteca-${escola.id}.js`)).telas); } catch (e) {
      if (root.isConnected) root.innerHTML = `<div class="aviso" role="alert"><strong>Não foi possível abrir esta página.</strong> ${esc(e.message)}</div>`;
      return;
    }
    if (root.isConnected) ctx.render();
  }
};
