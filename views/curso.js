// Curso completo, página de módulo e sala de aula.
import { MODULOS, moduloPorId, todasAulas, DEGRAUS } from '../data/curriculo.js';
import { aulaPorId } from '../data/aulas/indice.js';
import { carregarAula, aulaCarregada } from '../data/aulas/carregar.js';
import { LIVROS } from '../data/livros.js';
import { AVALIACOES } from '../data/avaliacoes-resumo.js';
import { aulaParaContinuar, FASE_TEOLOGICA, progressoModulo, aulaConcluivel, aulaConcluida, melhorNota, novoCartao, notasDe, notaMinima, nivelEvidencia, NIVEIS_EVIDENCIA, DIAS_RETENCAO } from '../core.js';
import { esc, barra, link, linkExterno, etiqueta, botaoFav, fmtData, toast, novoId, modoEstudo, definirModo, movimentoReduzido, OBRAS_ADIADAS, preencherObras, SECOES_AULA, chaveMarcador, separarMarcador } from '../ui.js';
import { cruz } from '../ornamentos.js';
import { patronoHTML } from './composicao/santo.js';
import { SANTOS_DAS_ABAS, SANTOS_DAS_AREAS } from '../data/santos.js';
import { noPorId } from '../data/arvore.js';
import { quizHTML, ligarQuiz } from './quiz.js';
import { profundidadeDaAula, aulaExpositiva } from '../profundidade.js';
import { epocaPorId, epocaDaAula, naFase3, motivoDaAula } from '../data/epocas.js';
import { DISCIPLINAS } from '../data/disciplinas-resumo.js';
import { INICIO_MULTIDISCIPLINAR } from '../core.js';

/** Onde o módulo está: um degrau da escada ou uma disciplina da fase multidisciplinar (fase 3). */
const nomeDisciplina = Object.fromEntries(DISCIPLINAS.map((d) => [d.id, d.nome]));
const ondeEsta = (m) => (m.degrau === null ? `Fase 3 · ${nomeDisciplina[m.disciplina] || m.disciplina}` : `Degrau ${m.degrau}`);

/** Linha da página da aula: em que época ela é estudada, ou que segue na trilha paralela. Fica aqui, e não em
 *  views/epocas.js, porque aquela tela importa data/contextos.js e, com ele, o catálogo inteiro da mediateca. */
function epocaDaAulaHTML(id) {
  if (!naFase3(id)) return '';
  const e = epocaPorId[epocaDaAula(id)];
  const motivo = motivoDaAula(id);
  return `<p class="meta">${e ? `Época: ${link(`epoca-${e.id}`, esc(e.titulo))} (${esc(e.anos)}).` : `${link('epocas', 'Trilha paralela')}: aula sem época, estudada ao lado das épocas.`}${motivo ? ` ${esc(motivo)}` : ''}</p>`;
}
// módulos de disciplina não têm degrau, mas pertencem à fase multidisciplinar: o bloqueio usa o início dela
const degrauDoBloqueio = (m) => m.degrau ?? INICIO_MULTIDISCIPLINAR;

const statusAula = (estado, a) => {
  if (aulaConcluida(estado, a.id)) return '<span class="chip ok">Concluída</span>';
  if (!aulaPorId[a.id]) return '<span class="chip neutro">Em preparação</span>';
  if (estado.aulas[a.id]) return '<span class="chip andamento">Em andamento</span>';
  return '<span class="chip">Disponível</span>';
};

/** Grupos abertos na lista do curso: guardados para a volta à página encontrar a mesma lista e a mesma posição. */
const gruposAbertos = new Set();
let gruposIniciados = false;

function linhaModulo(m, estado, atual) {
  const p = progressoModulo(m, estado);
  const prontas = m.aulas.filter((a) => aulaPorId[a.id]).length;
  const aqui = m.id === atual;
  return `<li class="mod-linha${aqui ? ' atual' : ''}${p.total && p.feitas === p.total ? ' feito' : ''}"><a href="#mod-${m.id}">
    <span class="mod-n">${m.n}</span>
    <span class="mod-texto"><h4>${esc(m.titulo)}</h4>${aqui ? '<span class="mod-aqui">Você está aqui</span>' : ''}
      <span class="mod-desc">${esc(m.descricao)}</span>
      <span class="mod-meta">${m.aulas.length} aulas, ${prontas} com conteúdo. Duração: ${m.semanas} semanas</span></span>
    <span class="mod-prog">${barra(p.pct, `Progresso do módulo ${m.n}`)}<span>${p.feitas}/${p.total} concluídas</span></span></a></li>`;
}

const somar = (mods, estado) => mods.map((m) => progressoModulo(m, estado)).reduce((s, p) => ({ feitas: s.feitas + p.feitas, total: s.total + p.total }), { feitas: 0, total: 0 });
const nomeDegrau = Object.fromEntries(DEGRAUS.map((d) => [d.n, d.nome]));

/** Cabeçalho do Curso: cruz, título, ação principal com o andamento real e o santo de referência. */
function frontispicio(estado, proxima) {
  const geral = somar(MODULOS, estado);
  const pct = geral.total ? Math.round((geral.feitas / geral.total) * 100) : 0;
  const aula = proxima && todasAulas.find((a) => a.id === proxima);
  const m = aula && moduloPorId[aula.modulo];
  const comecou = geral.feitas > 0 || Boolean(estado.aulas[proxima]) || estado.atual.aula === proxima;
  return `<header class="frontispicio">
    <div class="front-texto">
      ${cruz(46)}
      <h1>Curso completo</h1>
      <p class="front-sub">${MODULOS.length} módulos em ordem de progressão: a escada (teologia, iniciação e filosofia) e as disciplinas.</p>
      ${aula ? `<p class="front-acao"><a class="front-botao" href="#aula-${aula.id}" data-continuar>${comecou ? 'Continuar aula' : 'Começar aula'}</a>
        <span><strong>${esc(aula.titulo)}</strong><span>Módulo ${m.n}, aula ${aula.n}: ${esc(m.titulo)}</span></span></p>`
      : '<p class="front-acao"><span><strong>Nenhuma aula pendente na escada.</strong></span></p>'}
      <div class="front-prog">${barra(pct, 'Progresso no curso')}<span>${geral.feitas} de ${geral.total} aulas concluídas</span></div>
    </div>
    <div class="front-santo">${patronoHTML(SANTOS_DAS_ABAS.curso[0])}</div>
  </header>`;
}

export function curso({ estado }) {
  const grupos = Map.groupBy(MODULOS, ondeEsta);
  const proxima = aulaParaContinuar(estado, todasAulas, (id) => Boolean(aulaPorId[id]), DEGRAUS);
  const atual = moduloPorId[todasAulas.find((a) => a.id === proxima)?.modulo] || MODULOS[0];
  if (!gruposIniciados) {
    gruposIniciados = true;
    gruposAbertos.add(ondeEsta(atual));
  }
  const grupo = ([nome, mods]) => {
    const total = somar(mods, estado);
    const { degrau, disciplina } = mods[0];
    const titulo = degrau === null ? esc(nomeDisciplina[disciplina] || disciplina) : `${esc(nome)}<span>${esc(nomeDegrau[degrau] || '')}</span>`;
    return `<details class="grupo-modulos"${mods.includes(atual) ? ' data-atual' : ''} data-grupo-mod="${esc(nome)}" ${gruposAbertos.has(nome) ? 'open' : ''}><summary><h3>${titulo}</h3>
      <span class="meta">${mods.length} ${mods.length === 1 ? 'módulo' : 'módulos'}, ${total.feitas}/${total.total} aulas concluídas</span></summary>
      <ol class="mod-lista">${mods.map((m) => linhaModulo(m, estado, atual.id)).join('')}</ol></details>`;
  };
  const todos = [...grupos];
  return `${frontispicio(estado, proxima)}
    <p class="front-nota">Aulas marcadas "em preparação" têm estrutura definida e conteúdo a ser publicado; não contam como concluídas. Para estudar um mesmo objeto por várias disciplinas, veja os ${link('integradores', 'módulos integradores')}.</p>
    <section class="curso-parte"><h2>Degraus da escada</h2>${todos.filter(([, m]) => m[0].degrau !== null).map(grupo).join('')}</section>
    <section class="curso-parte"><h2>Disciplinas</h2>${todos.filter(([, m]) => m[0].degrau === null).map(grupo).join('')}</section>`;
}
curso.ligar = (root) => root.querySelectorAll('[data-grupo-mod]').forEach((d) => d.addEventListener('toggle', () => {
  gruposAbertos[d.open ? 'add' : 'delete'](d.dataset.grupoMod);
}));

export function modulo({ estado }, id) {
  const m = moduloPorId[id];
  if (!m) return '<p>Módulo não encontrado.</p>';
  const p = progressoModulo(m, estado);
  const livros = LIVROS.filter((l) => l.modulo === m.id).sort((a, b) => a.degrau - b.degrau || a.ordem - b.ordem);
  const avals = AVALIACOES.filter((a) => a.modulo === m.id);
  return `<nav class="migalha">${link('curso', 'Curso')} / Módulo ${m.n}</nav>
  <header class="cab"><span class="num">Módulo ${m.n} · ${esc(ondeEsta(m))} · ${m.semanas} semanas</span><h1>${esc(m.titulo)}</h1><p class="sub">${esc(m.descricao)}</p>
    ${barra(p.pct)}<span class="meta">${p.feitas}/${p.total} aulas concluídas</span>
    ${m.prereq.length ? `<p class="meta">Pré-requisitos: ${m.prereq.map((x) => link(`mod-${x}`, `Módulo ${moduloPorId[x].n}`)).join(', ')}</p>` : ''}</header>
  <div class="grade-2">
    <section><h2>Objetivos de aprendizagem</h2><ul>${m.objetivos.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
      <h2>Critérios de conclusão</h2><ul>${m.criterios.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
    <section><h2>Aulas</h2><ol class="lista-aulas">${m.aulas.map((a) => `<li><a href="#aula-${a.id}"><span>${a.n}. ${esc(a.titulo)}</span>${statusAula(estado, a)}</a></li>`).join('')}</ol></section>
    ${OBRAS_ADIADAS}
  </div>
  <section><h2>Leituras e bibliografia do módulo</h2>
    ${livros.length ? `<ul class="lista-livros-curta">${livros.map((l) => `<li>${link(`livro-${l.id}`, esc(l.titulo))} — ${esc(l.autor)} <span class="meta">(degrau ${l.degrau})</span></li>`).join('')}</ul>` : '<p class="meta">As leituras deste módulo são retomadas de degraus anteriores; veja o Mapa.</p>'}</section>
  <section><h2>Exercícios e avaliação do módulo</h2>
    ${avals.length ? `<ul>${avals.map((a) => `<li>${link(`aval-${a.id}`, esc(a.titulo))} ${melhorNota(estado, a.id) >= 0 ? `<span class="meta">melhor nota: ${melhorNota(estado, a.id)}%</span>` : ''}</li>`).join('')}</ul>` : '<p class="meta">A prova deste módulo será publicada junto com o conteúdo das aulas. Enquanto isso, cada aula completa tem seu próprio questionário.</p>'}</section>`;
}

function diagramaArgumento(arg) {
  return `<figure class="argumento" aria-label="Diagrama do argumento">
    <figcaption>${etiqueta(arg.tag)} ${esc(arg.titulo)}</figcaption>
    <ol class="premissas">${arg.premissas.map((p, i) => `<li><span class="pn">P${i + 1}</span>${esc(p)}</li>`).join('')}</ol>
    <div class="seta" aria-hidden="true">↓ logo</div>
    <div class="conclusao"><span class="pn">C</span>${esc(arg.conclusao)}</div>
    ${arg.nota ? `<p class="nota-arg">${esc(arg.nota)}</p>` : ''}</figure>`;
}

function aulaEmPreparacao(m, a) {
  const livros = LIVROS.filter((l) => l.modulo === m.id);
  return `<nav class="migalha">${link('curso', 'Curso')} / ${link(`mod-${m.id}`, `Módulo ${m.n}`)} / Aula ${a.n}</nav>
  <header class="cab"><span class="num">Módulo ${m.n} · Aula ${a.n}</span><h1>${esc(a.titulo)}</h1></header>
  <div class="aviso"><strong>Aula em preparação.</strong> A estrutura e o lugar desta aula na trilha estão definidos, mas o conteúdo completo ainda não foi publicado. Ela não pode ser concluída até lá e não conta no progresso.</div>
  <section><h2>Objetivos do módulo</h2><ul>${m.objetivos.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
  ${livros.length ? `<section><h2>Leituras que você já pode começar</h2><ul>${livros.map((l) => `<li>${link(`livro-${l.id}`, esc(l.titulo))} — ${esc(l.autor)}</li>`).join('')}</ul></section>` : ''}`;
}

function blocoConclusao(estado, m, meta, a, conc) {
  const st = estado.aulas[a.id] || {};
  const proxima = m.aulas[meta.n];
  return `<section id="s14" class="concluir"><h2>Critérios para avançar</h2><ul>${(a.criterios || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    ${aulaConcluida(estado, a.id)
      ? `<p class="ok-msg">Concluída em ${fmtData(st.fim)}.</p>${proxima ? `<a class="btn primario" href="#aula-${proxima.id}">Próxima: ${esc(proxima.titulo)}</a>` : ''}`
      : `${conc.ok ? '' : `<p><strong>Falta:</strong></p><ul class="faltas">${conc.faltas.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`}
         <button class="btn primario" data-acao="concluir" ${conc.ok ? '' : 'disabled'}>Concluir</button>`}</section>`;
}

/** Aula de avaliação do módulo: orientação de estudo e a prova gerada a partir das aulas. */
function aulaAvaliacao(estado, m, meta, a) {
  const prova = provas[a.prova];
  const conc = aulaConcluivel(a, estado, m.aulas[meta.n - 2]?.id, prova, degrauDoBloqueio(m));
  return `<nav class="migalha">${link('curso', 'Curso')} / ${link(`mod-${m.id}`, `Módulo ${m.n}`)} / Aula ${meta.n}</nav>
  <article class="aula">
  <header class="cab"><span class="num">Módulo ${m.n}: ${esc(m.titulo)} · ${esc(a.duracao)}</span><h1>${esc(a.titulo)}</h1>
    <div class="acoes-aula"><button class="btn" data-acao="cronometro" data-alvo="aula:${a.id}">Iniciar cronômetro</button></div></header>
  <section class="texto">${a.orientacao}</section>
  <section><h2>Aulas cobertas</h2><ol class="lista-curta">${m.aulas.slice(0, -1).map((x) => `<li>${link(`aula-${x.id}`, esc(x.titulo))} ${aulaConcluida(estado, x.id) ? '<span class="chip ok">concluída</span>' : ''}</li>`).join('')}</ol></section>
  <section id="s11"><h2>${esc(prova?.titulo || 'Prova')}</h2>
    <p class="dica">${prova?.itens.some((it) => it.tipo !== 'disc') ? `Nota mínima: ${notaMinima(estado)}%. Vale a melhor tentativa. ` : ''}As discursivas aceitam conclusões diferentes, desde que bem fundamentadas.</p>
    ${prova ? quizHTML(prova.itens, prova.id, prova.id, estado, notaMinima(estado)) : '<p class="aviso">Prova não encontrada.</p>'}</section>
  ${blocoConclusao(estado, m, meta, a, conc)}</article>`;
}

// #aula-<id>.<seção> (links dos marcadores) abre a aula e leva à seção marcada.
export function aula(ctx, token) {
  return aulaHTML(ctx, separarMarcador(token)[0]);
}
let provas = null;
export const carregarProvas = () => import('../data/avaliacoes.js').then((m) => { provas = m.avaliacaoPorId; });
const naAula = (id) => (globalThis.location?.hash || '').replace(/\.s\d+$/, '') === `#aula-${id}`;

const falhasCarga = new Set();

function aulaAguardando(ctx, m, meta, titulo, prova = false) {
  const { id } = meta;
  const falhou = falhasCarga.has(id);
  if (!falhou) {
    (prova ? carregarProvas() : carregarAula(id)).then(
      () => { if (naAula(id)) ctx.render(); },
      () => {
        falhasCarga.add(id);
        if (naAula(id)) ctx.render();
      },
    );
  }
  return `<nav class="migalha">${link('curso', 'Curso')} / ${link(`mod-${m.id}`, `Módulo ${m.n}`)} / Aula ${meta.n}</nav>
  <header class="cab"><h1>${esc(titulo)}</h1></header>
  ${falhou
    ? `<p class="aviso" role="alert">Não foi possível carregar ${prova ? 'a prova' : 'a aula'}.</p>
      <button class="btn" type="button" data-recarregar-aula>Recarregar página</button> ${link(`mod-${m.id}`, 'Voltar ao módulo')}`
    : `<p class="meta" role="status">${prova ? 'Carregando a prova do módulo…' : `Carregando a aula ${esc(id)}…`}</p>`}`;
}

/** Santo da área do módulo (o ramo ou o antecessor mais próximo na árvore do conhecimento), no cabeçalho da aula. */
function patronoDaAula(m) {
  let no = noPorId[m.disciplina || (FASE_TEOLOGICA.includes(m.degrau) ? 'teologia' : 'filosofia')];
  while (no && !SANTOS_DAS_AREAS[no.id]) no = noPorId[no.pai];
  return no ? `<div class="patrono-aula">${patronoHTML(SANTOS_DAS_AREAS[no.id])}</div>` : '';
}

function aulaHTML(ctx, id) {
  const { estado } = ctx;
  // o módulo vem do currículo, não do prefixo do id: aulas que mudaram de módulo conservam o id antigo
  const m = moduloPorId[todasAulas.find((x) => x.id === id)?.modulo];
  const meta = m?.aulas.find((x) => x.id === id);
  if (!meta) return '<p>Aula não encontrada.</p>';
  if (!aulaPorId[id]) return aulaEmPreparacao(m, meta);
  // o conteúdo completo vem sob demanda; enquanto chega, a página mostra o aviso e redesenha ao terminar
  const a = aulaCarregada(id);
  if (!a) return aulaAguardando(ctx, m, meta, aulaPorId[id].titulo);
  if (a.tipo === 'avaliacao') {
    // As questões só são carregadas nas rotas de avaliação.
    return provas ? aulaAvaliacao(estado, m, meta, a) : aulaAguardando(ctx, m, meta, a.titulo, true);
  }
  const anterior = m.aulas[meta.n - 2]?.id;
  const conc = aulaConcluivel(a, estado, anterior, null, degrauDoBloqueio(m));
  const st = estado.aulas[id] || {};
  const nota = melhorNota(estado, `quiz-${id}`);
  const proxima = m.aulas[meta.n];
  return `<nav class="migalha">${link('curso', 'Curso')} / ${link(`mod-${m.id}`, `Módulo ${m.n}`)} / Aula ${meta.n}</nav>
  <article class="aula">
  <header class="cab">${patronoDaAula(m)}<span class="num">Módulo ${m.n}: ${esc(m.titulo)} · Aula ${meta.n} · ${esc(a.duracao)}</span>
    <h1>${esc(a.titulo)} ${botaoFav(estado, 'aula', id)}</h1>
    <div class="acoes-aula"><button class="btn" data-acao="nota-aula">Nova nota desta aula</button>
      <button class="btn" data-acao="cartoes">Gerar cartões de revisão</button>
      <button class="btn" data-acao="cronometro" data-alvo="aula:${id}">Iniciar cronômetro</button>
      <button class="btn" data-acao="foco" aria-pressed="false">Modo foco</button>
      <span class="grupo-fonte" role="group" aria-label="Tamanho do texto"><button class="btn" data-acao="fonte" data-passo="-1" aria-label="A− diminuir o texto">A−</button><button class="btn" data-acao="fonte" data-passo="1" aria-label="A+ aumentar o texto">A+</button></span>
      <button class="btn" data-acao="retomar" hidden>Retomar onde parei</button></div>
    <button class="btn pequeno sair-foco" data-acao="foco" type="button">Sair do modo foco</button>
    ${epocaDaAulaHTML(id)}
    <p class="meta evidencia">Evidência nesta aula: <strong>${esc(NIVEIS_EVIDENCIA[Math.max(nivelEvidencia(estado, a), modoEstudo() === 'guiado' ? 1 : 0)])}</strong> <span>(acessada → estudada → exercício → prova → competência → domínio confirmado em nova prova ${DIAS_RETENCAO} dias depois)</span></p>
    ${profundidadeHTML(a)}
    ${modoEstudo() === 'livre' ? `<p class="aviso aviso-modo"><strong>Exploração livre.</strong> Esta visita não muda o seu percurso nem o "Continuar estudando", e a aula não é concluída. Exercícios e notas continuam sendo salvos. <button class="btn pequeno" data-acao="modo-guiado" type="button">Voltar ao estudo guiado</button></p>` : ''}</header>
  <div class="lateral"><nav class="sumario" aria-label="Seções da aula"><details><summary>Sumário da aula</summary><ol>
    ${SECOES_AULA.map((s, i) => (i === 15 && !a.avancado ? '' : `<li><a href="#aula-${id}" data-ir="s${i}">${s}</a></li>`)).join('')}</ol></details></nav>
    ${notasAulaHTML(estado, id)}</div>

  <section id="s0"><h2>O que você aprenderá</h2><ul>${a.aprendera.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section id="s1"><h2>Pré-requisitos</h2><ul>${a.prereq.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section id="s2" class="texto">${a.explicacao}</section>
  <section id="s3"><h2>Vocabulário essencial</h2><dl class="vocab">${a.vocabulario.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join('')}</dl></section>
  <section id="s4" class="texto"><h2>Exemplos concretos</h2>${a.exemplos}</section>
  <section id="s5" class="texto"><h2>Contexto histórico</h2>${a.contexto}</section>
  <section id="s6"><h2>Argumento principal</h2>${diagramaArgumento(a.argumento)}</section>
  <section id="s7"><h2>Objeções relevantes</h2>${a.objecoes.map((o) => `<div class="objecao"><p><strong>Objeção.</strong> ${esc(o.objecao)} ${etiqueta(o.tag)}</p><p><strong>Resposta possível.</strong> ${esc(o.resposta)}</p></div>`).join('')}</section>
  <section id="s8" class="texto"><h2>Aplicação prática</h2>${a.aplicacao}</section>
  <section id="s9" class="texto fonte"><h2>Leitura orientada da fonte original</h2><p><strong>${esc(a.fonte.obra)}</strong></p>${a.fonte.orientacao}
    ${a.fonte.link ? `<p>${linkExterno(a.fonte.link)}</p>` : ''}
    <label class="opcao destaque"><input type="checkbox" data-acao="fonte-lida" ${st.fonteLida ? 'checked' : ''}> <span>Li a fonte orientada</span></label></section>
  <section id="s10"><h2>Perguntas de compreensão</h2><p class="dica">Responda mentalmente ou no Caderno antes de abrir a resposta.</p>
    ${a.perguntas.map((q) => `<details class="pergunta"><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join('')}</section>
  <section id="s11"><h2>Exercícios e avaliação</h2><p class="dica">Nota mínima para avançar: ${notaMinima(estado)}%. Você pode refazer quantas vezes quiser; vale a melhor tentativa.</p>
    ${quizHTML(a.exercicios, `quiz-${id}`, id, estado, notaMinima(estado))}</section>
  <section id="s12"><h2>Resumo final</h2><ul class="resumo">${a.resumo.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section id="s13"><h2>Referências verificáveis</h2><ul class="refs">${a.referencias.map((r) => `<li>${esc(r.texto)} ${linkExterno(r.link)}</li>`).join('')}</ul>
    <p class="meta">Etiquetas usadas no texto: ${['doutrina', 'fato', 'argumento', 'interpretacao', 'hipotese', 'debate'].map(etiqueta).join(' ')}</p></section>
  <div data-conexoes-aula><p class="conexoes-aula-impressao">As conexões ainda estão carregando. Para incluí-las, aguarde e imprima novamente.</p></div>
  <details id="obras-relacionadas"><summary>Obras relacionadas e leituras recomendadas</summary>${OBRAS_ADIADAS}</details>
  ${a.avancado ? `<section id="s15" class="avancado-sec texto"><h2>Aprofundamento</h2>
    <p class="dica">Parte obrigatória da aula: questionário com mínimo de ${notaMinima(estado)}% e questão discursiva.</p>
    ${a.avancado.texto}
    <h3>Leituras do aprofundamento</h3><ul class="refs">${a.avancado.leituras.map((r) => `<li>${esc(r.texto)} ${linkExterno(r.link)}</li>`).join('')}</ul>
    <h3>Questionário do aprofundamento</h3>${quizHTML(a.avancado.exercicios, `quiz-av-${id}`, `${id}-av`, estado, notaMinima(estado))}</section>` : ''}
  <section id="s14" class="concluir"><h2>Critérios para avançar</h2><ul>${a.criterios.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    ${aulaConcluida(estado, id)
      ? `<p class="ok-msg">Aula concluída em ${fmtData(st.fim)}. Melhor nota: ${nota}%.</p>${proxima ? `<a class="btn primario" href="#aula-${proxima.id}">Próxima aula: ${esc(proxima.titulo)}</a>` : ''}`
      : `${conc.ok ? '' : `<p><strong>Falta:</strong></p><ul class="faltas">${conc.faltas.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`}
         <button class="btn primario" data-acao="concluir" ${conc.ok ? '' : 'disabled'}>Concluir aula</button>`}
  </section></article>`;
}

// Preferências de leitura deste aparelho (como o tema): modo foco, tamanho do texto e posição em cada aula.
const CHAVE_LEITURA = 'academia-verdade-leitura';
const ESCALAS = [0.9, 1, 1.1, 1.2, 1.35];
const MAX_POSICOES = 60;
const TOPO = 400; // px: abaixo disso não há leitura a retomar
const lerPrefs = () => { try { return { foco: false, escala: 1, pos: {}, ...JSON.parse(localStorage.getItem(CHAVE_LEITURA) || '{}') }; } catch { return { foco: false, escala: 1, pos: {} }; } };
const gravarPrefs = (p) => { try { localStorage.setItem(CHAVE_LEITURA, JSON.stringify(p)); } catch { /* sem armazenamento: vale só nesta visita */ } };
// Último ponto visto nesta aba (mesmo perto do topo): serve à recarga e ao "Voltar à aula".
const CHAVE_ULTIMA = 'academia-verdade-ultima-aula';

/** A seção salva ou, se o conteúdo mudou, a anterior mais próxima (na falta dela, a seguinte). */
export function secaoCompativel(ids, salva) {
  if (ids.includes(salva)) return salva;
  const n = (s) => Number(String(s).slice(1));
  const ordem = [...ids].sort((a, b) => n(a) - n(b));
  return ordem.filter((s) => n(s) < n(salva)).pop() || ordem[0] || null;
}

// Transparência (Partes XI e XXI): quanto desta aula já está no padrão de profundidade e o que falta escrever.
function profundidadeHTML(a) {
  if (!aulaExpositiva(a)) return '';
  const p = profundidadeDaAula(a);
  return `<details class="profundidade"><summary>Padrão de profundidade: ${p.atendidos} de ${p.total} itens</summary>
    <p class="meta">Medida automática de presença e extensão, não de qualidade. ${p.faltas.length ? 'Ainda em aprofundamento nesta aula:' : 'Todos os itens presentes; a qualidade depende de revisão humana.'}</p>
    ${p.faltas.length ? `<ul class="lista-curta">${p.faltas.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}</details>`;
}

// Notas da aula ao lado do texto: escreve sem sair da aula; a nota vai para o Caderno, ligada à aula.
const itemNota = (n) => `<li>${link(`nota-${n.id}`, esc(n.titulo || 'Sem título'))}${n.texto ? `<br><span class="meta">${esc(n.texto.slice(0, 90))}${n.texto.length > 90 ? '…' : ''}</span>` : ''}</li>`;
function notasAulaHTML(estado, id) {
  const notas = notasDe(estado, 'aula', id).slice().sort((x, y) => (y.editada || y.criada) - (x.editada || x.criada));
  return `<details class="notas-aula"><summary>Minhas notas desta aula (<span data-notas-qtd>${notas.length}</span>)</summary>
    <label class="sr" for="nota-rapida-${id}">Nova nota</label>
    <textarea id="nota-rapida-${id}" rows="4" placeholder="Anote uma ideia, uma dúvida, uma objeção…"></textarea>
    <button type="button" class="btn pequeno" data-acao="nota-rapida">Salvar no Caderno</button>
    <ul class="lista-curta" data-notas-lista>${notas.slice(0, 5).map(itemNota).join('')}</ul>
  </details>`;
}
function ligarNotasAula(root, ctx, id, titulo) {
  const bloco = root.querySelector('.notas-aula');
  bloco?.querySelector('[data-acao="nota-rapida"]').addEventListener('click', () => {
    const campo = bloco.querySelector('textarea');
    const texto = campo.value.trim();
    if (!texto) { toast('Escreva a nota antes de salvar.'); return; }
    const agora = Date.now();
    const nota = { id: novoId('n'), titulo: `Notas — ${titulo}`, texto, tipo: 'resumo', vinculo: { tipo: 'aula', id }, pagina: '', criada: agora, editada: agora };
    // sem redesenhar: a correção dos exercícios na tela continua visível
    ctx.set((e) => ({ ...e, notas: [...e.notas, nota] }), { render: false });
    campo.value = '';
    bloco.querySelector('[data-notas-lista]').insertAdjacentHTML('afterbegin', itemNota(nota));
    bloco.querySelector('[data-notas-qtd]').textContent = notasDe(ctx.estado, 'aula', id).length;
    toast('Nota salva no Caderno.');
  });
}

// Sumário: aberto ao lado do texto em tela larga, recolhido no celular; marca a seção que está na tela.
const TELA_LARGA = '(min-width: 1100px)';
// O topo fixo muda de altura conforme a largura (a navegação quebra em duas linhas): o sumário e as seções param abaixo
// dele (--topo-altura). Ler getBoundingClientRect logo depois de inserir a aula forçava o layout síncrono da aula inteira,
// e o setProperty em seguida o repetia (578 ms de reflow com CPU 4x). O ResizeObserver mede depois do layout, uma vez
// por mudança de tamanho, e só reescreve a variável quando o valor muda.
let topoObservado = false;
function observarTopo() {
  const topo = document.querySelector('.topo');
  if (topoObservado || !topo) return;
  topoObservado = true;
  const raiz = document.documentElement.style;
  const aplicar = (altura) => { const v = `${Math.round(altura)}px`; if (raiz.getPropertyValue('--topo-altura') !== v) raiz.setProperty('--topo-altura', v); };
  if (!('ResizeObserver' in window)) { aplicar(topo.getBoundingClientRect().height); return; }
  new ResizeObserver(([e]) => aplicar(e.borderBoxSize?.[0]?.blockSize ?? e.target.getBoundingClientRect().height)).observe(topo);
}

function ligarSumario(root) {
  const det = root.querySelector('.sumario details');
  if (!det) return;
  det.open = window.matchMedia?.(TELA_LARGA).matches ?? false;
  observarTopo();
  if (!('IntersectionObserver' in window)) return;
  const links = Object.fromEntries([...det.querySelectorAll('[data-ir]')].map((l) => [l.dataset.ir, l]));
  const obs = new IntersectionObserver((entradas) => {
    const visivel = entradas.filter((e) => e.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)[0];
    if (!visivel || !links[visivel.target.id]) return;
    Object.values(links).forEach((l) => l.removeAttribute('aria-current'));
    links[visivel.target.id].setAttribute('aria-current', 'true');
  }, { rootMargin: '-15% 0px -70% 0px' });
  Object.keys(links).forEach((s) => { const el = root.querySelector(`#${s}`); if (el) obs.observe(el); });
  window.addEventListener('hashchange', () => obs.disconnect(), { once: true });
}

let limparLeitura = null;
function ligarLeitura(root, id, ctx) {
  limparLeitura?.();
  let prefs = lerPrefs();
  const secoes = () => [...root.querySelectorAll('article.aula section[id^="s"]')].filter((s) => /^s\d+$/.test(s.id));
  // âncora = seção no alto da tela e a fração já lida dela: resiste a outro tamanho de letra ou de tela
  const ancorar = () => {
    const s = secoes().filter((el) => el.getBoundingClientRect().top <= 1).pop();
    if (!s) return null;
    const r = s.getBoundingClientRect();
    return { s: s.id, f: Math.min(1, -r.top / (r.height || 1)) };
  };
  const irPara = ({ y, a }) => {
    let alvo = y;
    const s = a && secaoCompativel(secoes().map((el) => el.id), a.s);
    if (s) {
      const r = root.querySelector(`#${s}`).getBoundingClientRect();
      alvo = window.scrollY + r.top + (s === a.s ? Number(a.f) || 0 : 0) * r.height;
    }
    if (Number.isFinite(alvo) && alvo >= 0) window.scrollTo({ top: alvo, behavior: 'instant' });
  };
  const mantendoPonto = (mudar) => {
    const y = window.scrollY, a = y > 0 ? ancorar() : null;
    mudar();
    if (a) irPara({ y, a });
  };
  const aplicar = () => {
    const restaurarFoco = !prefs.foco && document.activeElement === root.querySelector('.sair-foco');
    document.body.classList.toggle('foco', prefs.foco);
    root.querySelectorAll('[data-acao="foco"]').forEach((b) => b.setAttribute('aria-pressed', String(prefs.foco)));
    document.documentElement.style.setProperty('--escala-texto', ESCALAS.includes(prefs.escala) ? prefs.escala : 1);
    if (restaurarFoco) root.querySelector('.acoes-aula [data-acao="foco"]').focus();
  };
  aplicar();
  const salvo = prefs.pos[id];
  const pedido = ctx.retomar?.token.startsWith(`aula-${id}`) ? ctx.retomar : null;
  let destino = null;
  if (pedido) {
    ctx.retomar = null;
    if (pedido.ultima) {
      let u = null;
      try { u = JSON.parse(sessionStorage.getItem(CHAVE_ULTIMA)); } catch { /* sem registro: vale a posição do histórico */ }
      destino = u?.id === id ? u : { y: pedido.y };
    } else if (salvo > TOPO) destino = { y: salvo, a: prefs.ancora?.[id] };
  }
  try { sessionStorage.removeItem(CHAVE_ULTIMA); } catch { /* idem */ }
  if (destino) requestAnimationFrame(() => { if (root.isConnected) irPara(destino); });
  const retomar = root.querySelector('[data-acao="retomar"]');
  if (salvo > TOPO && retomar && !destino) { retomar.hidden = false; retomar.addEventListener('click', () => { irPara({ y: salvo, a: prefs.ancora?.[id] }); retomar.hidden = true; }); }
  let t, visto = null, pendente = null;
  const gravar = () => {
    clearTimeout(t);
    if (!pendente) return;
    prefs = lerPrefs();
    const { [id]: _, ...outras } = prefs.pos;
    // as mais recentes ficam no fim; as antigas saem para o registro não crescer sem limite
    prefs.pos = Object.fromEntries([...Object.entries(outras).slice(-(MAX_POSICOES - 1)), [id, pendente.y]]);
    const ancoras = { ...prefs.ancora, [id]: pendente.a };
    prefs.ancora = Object.fromEntries(Object.keys(prefs.pos).filter((k) => ancoras[k]).map((k) => [k, ancoras[k]]));
    gravarPrefs(prefs);
    pendente = null;
  };
  // o ponto é lido no próprio evento: ao sair da aula a tela já é outra
  const guardarPosicao = () => {
    visto = { y: Math.round(window.scrollY), a: ancorar() };
    clearTimeout(t);
    // perto do topo não grava: ao abrir a aula o app rola para o topo, e isso apagaria a posição de leitura
    pendente = visto.y < TOPO ? null : visto;
    if (pendente) t = setTimeout(gravar, 400);
  };
  const despedir = () => {
    gravar();
    if (visto) try { sessionStorage.setItem(CHAVE_ULTIMA, JSON.stringify({ id, ...visto })); } catch { /* sem armazenamento: vale a posição do histórico */ }
  };
  let largura = window.innerWidth;
  const aoGirar = () => {
    if (window.innerWidth === largura) return; // no celular a barra de endereço muda só a altura
    largura = window.innerWidth;
    if (visto?.a) irPara(visto);
  };
  const sairComEsc = (ev) => { if (ev.key === 'Escape' && prefs.foco) { prefs = { ...lerPrefs(), foco: false }; gravarPrefs(prefs); mantendoPonto(aplicar); } };
  window.addEventListener('scroll', guardarPosicao, { passive: true });
  window.addEventListener('resize', aoGirar);
  window.addEventListener('pagehide', despedir);
  document.addEventListener('keydown', sairComEsc);
  // ao sair da aula (ou redesenhá-la): o foco não vale para as outras páginas e os ouvintes saem junto
  const limpar = () => {
    window.removeEventListener('scroll', guardarPosicao);
    window.removeEventListener('resize', aoGirar);
    window.removeEventListener('pagehide', despedir);
    document.removeEventListener('keydown', sairComEsc);
    window.removeEventListener('hashchange', limpar);
    despedir();
    document.body.classList.remove('foco');
    limparLeitura = null;
  };
  window.addEventListener('hashchange', limpar);
  limparLeitura = limpar;
  root.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-acao="foco"], [data-acao="fonte"]');
    if (!b) return;
    prefs = lerPrefs();
    if (b.dataset.acao === 'foco') prefs.foco = !prefs.foco;
    else { const i = ESCALAS.indexOf(prefs.escala); prefs.escala = ESCALAS[Math.min(ESCALAS.length - 1, Math.max(0, (i < 0 ? 1 : i) + Number(b.dataset.passo)))]; }
    gravarPrefs(prefs);
    mantendoPonto(aplicar);
  });
}

modulo.ligar = (root, ctx, id) => {
  const m = moduloPorId[id];
  if (m) preencherObras(root, (v) => v.leiturasRecomendadasHTML(m, 8, ctx.estado));
};

/** Botão de marcador em cada título de seção; o clique é tratado pelo ouvinte global dos favoritos (app.js). */
function ligarMarcadores(root, ctx, id) {
  root.querySelectorAll('article.aula > section[id^="s"] > h2, article.aula section[id^="s"] > h2').forEach((h2) => {
    const secao = h2.parentElement.id;
    if (!/^s\d+$/.test(secao) || h2.querySelector('.marcador')) return;
    const k = chaveMarcador(id, secao);
    const on = ctx.estado.favoritos.includes(k);
    h2.insertAdjacentHTML('beforeend', ` <button class="fav marcador ${on ? 'on' : ''}" type="button" data-acao="fav" data-chave="${k}" aria-pressed="${on}" title="Marcar esta seção">${on ? '★' : '☆'}<span class="sr">Marcar a seção ${esc(SECOES_AULA[Number(secao.slice(1))] || secao)}</span></button>`);
  });
}

aula.ligar = (root, ctx, token) => {
  const recarregar = root.querySelector('[data-recarregar-aula]');
  if (recarregar) {
    recarregar.addEventListener('click', () => location.reload());
    return;
  }
  const [id, secaoMarcada] = separarMarcador(token);
  const a = aulaCarregada(id);
  if (!a) return;
  const conexoes = root.querySelector('[data-conexoes-aula]');
  if (conexoes) requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!root.isConnected) return;
    Promise.all([import('./conexoes.js'), import('./integradores.js')]).then(([c, i]) => {
      if (root.isConnected) conexoes.innerHTML = c.conexoesAula(ctx.estado, id) + i.integradoresDaAulaHTML(id, ctx.estado);
    }).catch(() => {
      if (root.isConnected) conexoes.innerHTML = '<p class="aviso" role="status">Não foi possível carregar as conexões. Recarregue a página para tentar novamente.</p>';
    });
  }));
  ligarMarcadores(root, ctx, id);
  if (/^s\d+$/.test(secaoMarcada)) requestAnimationFrame(() => root.querySelector(`#${secaoMarcada}`)?.scrollIntoView());
  const m = moduloPorId[todasAulas.find((x) => x.id === id)?.modulo];
  const obras = root.querySelector('#obras-relacionadas');
  const carregarObras = () => {
    if (!obras.open) return;
    obras.removeEventListener('toggle', carregarObras);
    obras.querySelector('[data-obras-adiadas]').innerHTML = '<p class="meta" role="status">Carregando obras relacionadas…</p>';
    preencherObras(obras, (v) => (v.obrasDaAulaHTML(id, ctx.estado) + v.leiturasRecomendadasHTML(m, 6, ctx.estado))
      || '<p class="meta">Nenhuma obra relacionada cadastrada.</p>');
  };
  obras?.addEventListener('toggle', carregarObras);
  ligarLeitura(root, id, ctx);
  // na exploração livre, abrir não entra no percurso: nem "em andamento" nem o "Continuar estudando" do painel
  if (modoEstudo() === 'guiado' && (!ctx.estado.aulas[id] || ctx.estado.atual.aula !== id)) {
    ctx.set((e) => ({ ...e, atual: { ...e.atual, aula: id }, aulas: { ...e.aulas, [id]: { status: 'andamento', inicio: Date.now(), ...e.aulas[id], acesso: Date.now() } } }), { render: false });
  }
  // Atualiza só a seção de conclusão, para não apagar a correção do questionário na tela.
  const atualizarConclusao = () => {
    const tmp = document.createElement('div');
    tmp.innerHTML = aula(ctx, id);
    root.querySelector('#s14')?.replaceWith(tmp.querySelector('#s14'));
  };
  ligarQuiz(root.querySelector('#s11'), a.tipo === 'avaliacao' ? provas?.[a.prova]?.itens || [] : a.exercicios, ctx, atualizarConclusao);
  if (a.avancado) ligarQuiz(root.querySelector('#s15'), a.avancado.exercicios, ctx, atualizarConclusao);
  root.querySelectorAll('[data-ir]').forEach((el) => el.addEventListener('click', (ev) => { ev.preventDefault(); if (!window.matchMedia?.(TELA_LARGA).matches) el.closest('details').open = false; root.querySelector(`#${el.dataset.ir}`)?.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth' }); }));
  ligarSumario(root);
  ligarNotasAula(root, ctx, id, a.titulo);
  root.addEventListener('change', (ev) => {
    if (ev.target.dataset.acao === 'fonte-lida') {
      const v = ev.target.checked;
      ctx.set((e) => ({ ...e, aulas: { ...e.aulas, [id]: { ...e.aulas[id], fonteLida: v } } }), { render: false });
    }
    if (ev.target.matches('textarea[data-disc], input[data-crit], input[data-acao="fonte-lida"]')) setTimeout(atualizarConclusao, 700);
  });
  root.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-acao]');
    if (!b) return;
    if (b.dataset.acao === 'modo-guiado') { definirModo('guiado'); ctx.render({ manterRolagem: true }); toast('Estudo guiado: esta aula entra no seu percurso.'); return; }
    if (b.dataset.acao === 'concluir') {
      if (modoEstudo() === 'livre') { toast('Na exploração livre nada é concluído. Volte ao estudo guiado para concluir.'); return; }
      ctx.set((e) => ({ ...e, aulas: { ...e.aulas, [id]: { ...e.aulas[id], status: 'concluida', fim: Date.now() } } }), { render: false });
      atualizarConclusao();
      toast('Aula concluída.');
    }
    if (b.dataset.acao === 'nota-aula') ctx.novaNota({ tipo: 'aula', id }, `Notas — ${a.titulo}`);
    if (b.dataset.acao === 'cartoes') {
      const origem = `aula:${id}`;
      const existentes = new Set(ctx.estado.revisoes.filter((r) => r.origem === origem).map((r) => r.frente));
      const novos = a.revisao.filter(([f]) => !existentes.has(f)).map(([f, v]) => novoCartao(f, v, origem));
      ctx.set((e) => ({ ...e, revisoes: [...e.revisoes, ...novos] }), { render: false });
      toast(novos.length ? `${novos.length} cartão(ões) criado(s). Primeira revisão amanhã.` : 'Os cartões desta aula já existem.');
    }
  });
};
