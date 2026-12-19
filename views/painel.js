// Início: a entrada da instituição e a mesa de estudo. Todos os números derivam do estado real do estudante;
// a composição responde primeiro "onde parei e o que faço agora", depois mostra a casa (santos, percurso, acervo).
import { MODULOS, DEGRAUS, moduloPorId, todasAulas } from '../data/curriculo.js';
import { aulaPorId } from '../data/aulas/indice.js';
import { LIVROS, livroPorId } from '../data/livros.js';
import { TOTAL_OBRAS } from '../data/obras-resumo.js';
import { conceitoPorId } from '../data/conceitos.js';
import { aulaParaContinuar, faseIniciacaoConcluida, progressoCurso, progressoModulo, progressoDegrau, aulaConcluida, revisoesPendentes, minutosSemana, minutosTotal, pctLivro, conquistas, lacunas, NOTA_MINIMA, retencaoPendente, DIAS_RETENCAO } from '../core.js';
import { avaliacaoPorId } from '../data/avaliacoes-resumo.js';
import { SANTOS_DAS_ABAS } from '../data/santos.js';
import { esc, barra, link, fmtData, fmtMin, MODOS, modoEstudo, definirModo, SECOES_AULA, separarMarcador, faseHTML } from '../ui.js';
import { AREAS, ogiva, nomeDoSanto, escadariaHTML, capaHTML } from '../pecas.js';
import { rotaHTML } from '../rota.js';
import { patronoHTML } from './composicao/santo.js';

const disponiveis = new Set(Object.keys(aulaPorId));

const MAX_LACUNAS = 6;
const MAX_REFAZER = 2;
const CAPAS = 8; // duas prateleiras de quatro
const aulaPor = Object.fromEntries(todasAulas.map((a) => [a.id, a]));
const linkAula = (id, prefixo = '') => link(`aula-${id}`, esc(`${prefixo}${aulaPor[id]?.titulo || id}`));
// o arco gótico que emoldura os vãos laterais do pórtico
const ARCO = '<svg class="arco" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 100V36C0 20 26 9 50 0 74 9 100 20 100 36V100"/><path pathLength="1" d="M3 100V37C3 22 28 11.5 50 3 72 11.5 97 22 97 37V100"/></svg>';
// áreas que têm página de área no mapa; as demais abrem a página da disciplina
const COM_AREA = new Set(['teologia', 'filosofia', 'naturais', 'artes']);

// ids das tentativas: quiz-<aula>, quiz-av-<aula>, quiz-livro-<livro> ou o id da avaliação
function linkAvaliacao(id) {
  if (id.startsWith('quiz-livro-')) { const l = id.slice(11); return link(`livro-${l}`, esc(`Questionário: ${livroPorId[l]?.titulo || l}`)); }
  if (id.startsWith('quiz-av-')) return linkAula(id.slice(8), 'Aprofundamento: ');
  if (id.startsWith('quiz-')) return linkAula(id.slice(5));
  return link(`aval-${id}`, esc(avaliacaoPorId[id]?.titulo || id));
}
// chave da discursiva: <prefixo>-<n>, onde o prefixo é a aula, a aula com -av, livro-<id> ou a avaliação
function linkDiscursiva(chave) {
  const pref = chave.replace(/-\d+$/, '');
  if (pref.startsWith('livro-')) { const l = pref.slice(6); return link(`livro-${l}`, esc(`Questionário: ${livroPorId[l]?.titulo || l}`)); }
  const aula = pref.replace(/-av$/, '');
  return aulaPor[aula] ? linkAula(aula) : link(`aval-${pref}`, esc(avaliacaoPorId[pref]?.titulo || pref));
}

function lacunasHTML(estado) {
  const l = lacunas(estado);
  const lista = (itens) => `<ul class="lista-curta">${itens.slice(0, MAX_LACUNAS).join('')}</ul>${itens.length > MAX_LACUNAS ? `<p class="meta">e mais ${itens.length - MAX_LACUNAS}.</p>` : ''}`;
  const discUnicas = [...new Set(l.discursivas.map(linkDiscursiva))];
  const retencao = retencaoPendente(estado);
  const vazio = !l.abaixo.length && !l.revisar.length && !discUnicas.length && !retencao.length;
  return `<section class="lacunas${vazio ? ' vazia' : ''}"><h2>O que ainda não domino</h2>
    <p class="meta">Só entra o que você já fez: avaliações abaixo de ${NOTA_MINIMA}% e discursivas escritas sem resultado confirmado. Aula apenas aberta não prova nada, nem a favor nem contra.</p>
    ${vazio ? '<p class="estado-vazio">Nada pendente nas atividades feitas até agora.</p>' : ''}
    ${l.abaixo.length ? `<h3>Avaliações abaixo do mínimo</h3>${lista(l.abaixo.map((a) => `<li>${linkAvaliacao(a.id)} <span class="meta">melhor nota ${a.melhor}%</span></li>`))}` : ''}
    ${l.revisar.length ? `<h3>Aulas que as provas mandaram revisar</h3>${lista(l.revisar.map((id) => `<li>${linkAula(id)}</li>`))}` : ''}
    ${retencao.length ? `<h3>Testes de retenção</h3><p class="meta">Aprovadas há ${DIAS_RETENCAO} dias ou mais, sem nova tentativa. Refaça sem rever antes: passar de novo confirma o domínio; se a nota cair, nada se perde e o item vira revisão.</p>${lista(retencao.map((r) => `<li>${linkAvaliacao(r.id)} <span class="meta">última tentativa em ${fmtData(r.ultima)}</span></li>`))}` : ''}
    ${discUnicas.length ? `<h3>Discursivas sem resultado confirmado</h3>${lista(discUnicas.map((x) => `<li>${x}</li>`))}<p class="meta">Peça a correção (opcional), confira os critérios e marque "Confirmo o resultado".</p>` : ''}
  </section>`;
}

function saudacao() {
  const h = new Date().getHours();
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
}

/** O vão da direita do pórtico: onde o estudante parou e a ação de continuar. */
function continuarHTML(estado, aulaCont, mostrarProximaAtividade) {
  if (mostrarProximaAtividade) return '<p class="vao-rot">A seguir</p><div id="painel-proxima" role="status">Carregando próxima atividade…</div>';
  const modulo = moduloPorId[aulaCont.modulo];
  const comecada = Boolean(estado.aulas[aulaCont.id]);
  return `<p class="vao-rot">${comecada ? 'Você parou em' : 'Sua próxima aula'}</p><h2>${esc(aulaCont.titulo)}</h2>
    <p>Aula ${aulaCont.n} do módulo ${modulo.n}, ${esc(modulo.titulo)}.</p>
    <a class="entra" href="#aula-${aulaCont.id}" data-continuar>${comecada ? 'Continuar a aula' : 'Começar a aula'}</a>
    <p class="vao-alt">${link(`aula-${aulaCont.id}`, 'Abrir esta aula desde o início')}</p>`;
}

/** O que pede atenção hoje: revisões vencidas, questionários abaixo do mínimo e a leitura em curso. */
function hojeHTML(estado) {
  const revisoes = revisoesPendentes(estado.revisoes).length;
  const refazer = lacunas(estado).abaixo.filter((a) => /^quiz-(?!av-|livro-)/.test(a.id)).slice(0, MAX_REFAZER);
  const livro = livroPorId[estado.atual.livro];
  const leitura = estado.livros[estado.atual.livro];
  const itens = [
    revisoes && [link('revisar', revisoes === 1 ? 'Revisar 1 cartão' : `Revisar ${revisoes} cartões`), 'Vencidos até hoje'],
    ...refazer.map((a) => { const id = a.id.slice(5); return [link(`aula-${id}.s11`, 'Refazer o questionário'), `${aulaPor[id]?.titulo || id}: melhor nota ${a.melhor}%`]; }),
    livro && [link(`livro-${livro.id}`, esc(livro.titulo)), leitura?.paginas ? `Leitura: página ${leitura.paginaAtual || 0} de ${leitura.paginas}` : 'Leitura em andamento'],
  ].filter(Boolean);
  return `<div class="hoje"><h2>Para hoje</h2>${itens.length ? `<ul>${itens.map(([a, nota]) => `<li>${a}<span>${esc(nota)}</span></li>`).join('')}</ul>` : '<p class="estado-vazio">Nenhuma revisão vencida e nenhum questionário a refazer.</p>'}</div>`;
}

/** Selo da distinção: cheio quando obtida, arco proporcional ao andamento real, só o contorno quando por alcançar. */
function seloHTML(c) {
  const situacao = c.ok ? 'obtida' : c.feito > 0 ? 'andamento' : 'pendente';
  const fracao = c.ok ? 1 : c.feito / c.meta;
  return `<li class="distincao ${situacao}"><svg class="selo" viewBox="0 0 64 64" aria-hidden="true">
      <circle class="selo-orla" cx="32" cy="32" r="29"/><circle class="selo-trilho" cx="32" cy="32" r="24"/>
      <circle class="selo-arco" cx="32" cy="32" r="24" pathLength="100" stroke-dasharray="${Math.round(fracao * 100)} 100" transform="rotate(-90 32 32)"/>
      <path class="selo-cruz" d="M32 19v26M23 28h18M32 19l-2.4 3.4h4.8zM32 45l-2.4-3.4h4.8zM23 28l3.4-2.4v4.8zM41 28l-3.4-2.4v4.8z"/></svg>
    <span class="distincao-nome">${esc(c.titulo)}</span>
    <span class="distincao-estado">${c.ok ? 'Obtida' : c.feito > 0 ? `Em andamento: ${c.feito} de ${c.meta}` : 'Por alcançar'}</span></li>`;
}

export function painel({ estado }) {
  const curso = progressoCurso(MODULOS, estado);
  const degrauAtual = DEGRAUS.find((d) => !estado.degraus[d.n]?.concluido) || DEGRAUS[DEGRAUS.length - 1];
  const pctDegrau = progressoDegrau(degrauAtual, MODULOS, disponiveis, estado);
  // "continuar" segue a escada; as aulas das disciplinas da fase 2 entram pela grade do Plano
  const livre = (a) => a.degrau !== null && aulaPorId[a.id] && !aulaConcluida(estado, a.id);
  const continuar = aulaParaContinuar(estado, todasAulas, (id) => Boolean(aulaPorId[id]), DEGRAUS);
  const aulaCont = continuar && todasAulas.find((a) => a.id === continuar);
  const proximas = todasAulas.filter((a) => livre(a) && a.id !== continuar).slice(0, 4);
  const mostrarProximaAtividade = faseIniciacaoConcluida(estado) || !aulaCont;
  const pend = revisoesPendentes(estado.revisoes);
  const semana = minutosSemana(estado.sessoes);
  const meta = estado.plano.horasSemana * 60;
  const livroId = estado.atual.livro;
  const livro = livroId && livroPorId[livroId];
  const notas = notasRecentes(estado);
  const historico = Object.entries(estado.tentativas).flatMap(([id, ts]) => ts.map((t) => ({ id, ...t }))).sort((a, b) => b.data - a.data).slice(0, 5);
  const favs = estado.favoritos.slice(0, 6);
  const conq = conquistas(estado, MODULOS);
  const obtidas = conq.filter((c) => c.ok).length;
  const modsAtivos = MODULOS.filter((m) => progressoModulo(m, estado).feitas > 0 || m.id === aulaCont?.modulo);
  const novo = !Object.keys(estado.aulas).length && !estado.sessoes.length;
  const estante = LIVROS.filter((l) => l.degrau === degrauAtual.n).sort((a, b) => a.ordem - b.ordem).slice(0, CAPAS);
  const patrono = SANTOS_DAS_ABAS.painel[0];

  const favLink = (k) => {
    const [t, id] = k.split(':');
    if (t === 'livro') return link(`livro-${id}`, esc(livroPorId[id]?.titulo || id));
    if (t === 'aula') return link(`aula-${id}`, esc(todasAulas.find((a) => a.id === id)?.titulo || id));
    if (t === 'conceito') return link(`conceito-${id}`, esc(conceitoPorId[id]?.termo || id));
    if (t === 'marcador') {
      const [aulaId, secao] = separarMarcador(id);
      const titulo = todasAulas.find((a) => a.id === aulaId)?.titulo || aulaId;
      return link(`aula-${id}`, `${esc(titulo)} <span class="meta">· ${esc(SECOES_AULA[Number(secao.slice(1))] || secao)}</span>`);
    }
    return esc(k);
  };

  return `<header class="portico"><div class="retabulo">
      <div class="vao">${ARCO}<p class="vao-rot">${saudacao()}${estado.perfil.nome ? `, ${esc(estado.perfil.nome)}` : ''}</p><h1>Academia da Verdade</h1>
        <p>Formação católica em teologia, filosofia e ciências: ${todasAulas.length} aulas em ${MODULOS.length} módulos, da catequese à investigação própria.</p>
        <p class="lema" lang="la">Fides, ratio, veritas</p></div>
      <div class="vao central">${patronoHTML(patrono).replace('<span class="ogiva ', '<span class="ogiva grande ')}<p class="patrono-titulo">padroeiro das escolas católicas</p></div>
      <div class="vao">${ARCO}${continuarHTML(estado, aulaCont, mostrarProximaAtividade)}</div>
    </div></header>

  <section class="mesa" aria-labelledby="mesa-titulo">
    <div class="mesa-degrau">
      <p class="vao-rot">Degrau ${degrauAtual.n} de ${DEGRAUS.length - 1}</p>
      <h2 id="mesa-titulo">${esc(degrauAtual.nome)}</h2>
      ${faseHTML(estado)}
      <p class="mesa-objetivo">${esc(degrauAtual.objetivo)}</p>
      ${barra(pctDegrau, `Degrau ${degrauAtual.n}`)}<p class="meta">${pctDegrau}% do degrau · ${link('escada', 'Ver na escada')}</p>
      <div class="modo-estudo" role="group" aria-label="Modo de estudo">${Object.entries(MODOS).map(([m, r]) => `<button class="btn pequeno" type="button" data-modo="${m}" aria-pressed="${modoEstudo() === m}">${r}</button>`).join('')}
        <span class="meta">${modoEstudo() === 'livre' ? 'Consultar não registra andamento nem conclusão.' : 'Abrir uma aula a coloca no seu percurso.'}</span></div>
    </div>
    ${hojeHTML(estado)}
    <dl class="indicadores">
      <div class="ind"><dt class="ind-rot">Curso</dt><dd class="ind-val">${curso.pct}%</dd><dd>${barra(curso.pct, 'Progresso total do curso')}<span class="meta">${curso.feitas} de ${curso.total} aulas</span></dd></div>
      <div class="ind"><dt class="ind-rot">Nesta semana</dt><dd class="ind-val">${fmtMin(semana)}</dd><dd>${barra(Math.round((semana / meta) * 100), 'Meta semanal')}<span class="meta">meta de ${fmtMin(meta)} · total ${fmtMin(minutosTotal(estado.sessoes))}</span></dd></div>
      <div class="ind"><dt class="ind-rot">Revisões</dt><dd class="ind-val">${pend.length}</dd><dd>${pend.length ? link('revisar', 'Revisar agora') : '<span class="meta">nada vencido hoje</span>'}</dd></div>
    </dl>
  </section>

  ${novo ? `<section class="boas-vindas"><h2>Por onde começar</h2><ol>
      <li>Faça a aula ${link('aula-m3-1', 'Como ler textos filosóficos')} (degrau 0): ela ensina o método usado no curso todo.</li>
      <li>Siga para o ${link('mod-m1', 'Módulo 1: Fundamentos da teologia católica')}.</li>
      <li>Ajuste suas horas semanais no ${link('plano', 'Plano de estudos')} (padrão: 6 h).</li>
      <li>Veja a jornada completa na ${link('escada', 'escada da formação')} e as áreas do saber no ${link('mapa', 'mapa do conhecimento')}.</li></ol>
      <label class="campo"><span>Nome para a saudação (opcional)</span><input id="nome" value="${esc(estado.perfil.nome)}" maxlength="40" autocomplete="given-name"></label></section>` : ''}

  ${lacunasHTML(estado)}

  <div class="caderno-estudo">
    <div class="caderno-principal">
      <section><h2>Próximas aulas</h2>${proximas.length ? `<ol class="sequencia">${proximas.map((a) => `<li>${link(`aula-${a.id}`, esc(a.titulo))}<span class="meta">Módulo ${moduloPorId[a.modulo].n}, aula ${a.n}</span></li>`).join('')}</ol>` : '<p class="estado-vazio">Nenhuma outra aula disponível no momento.</p>'}</section>
      <section><h2>Progresso por módulo</h2>${modsAtivos.length ? `<ul class="modulos-ativos">${modsAtivos.map((m) => { const p = progressoModulo(m, estado); return `<li>${link(`mod-${m.id}`, `<span class="mod-num">${m.n}</span> ${esc(m.titulo)}`)}<span class="meta">${p.feitas} de ${p.total} aulas</span>${barra(p.pct, `Módulo ${m.n}`)}</li>`; }).join('')}</ul>` : '<p class="estado-vazio">Ainda sem módulos iniciados.</p>'}
        <p class="saidas">${link('plano', 'Relatório completo')}</p></section>
    </div>
    <aside class="caderno-margem" aria-label="Leitura, notas e avaliações">
      <section class="livro-atual"><h2>Livro atual</h2>${livro ? `<a class="livro-atual-capa" href="#livro-${livroId}" tabindex="-1" aria-hidden="true">${capaHTML(livro)}</a><div><p>${link(`livro-${livroId}`, `<strong>${esc(livro.titulo)}</strong>`)}<br><span class="meta">${esc(livro.autor)}</span></p>${barra(pctLivro(estado, livroId), 'Leitura do livro atual')}<p class="meta">${pctLivro(estado, livroId)}% lido${estado.livros[livroId]?.paginas ? ` · p. ${estado.livros[livroId].paginaAtual || 0} de ${estado.livros[livroId].paginas}` : ' · informe o total de páginas na ficha do livro'}</p></div>` : `<p class="estado-vazio">Nenhum livro marcado como "Lendo". Comece pelo primeiro da trilha: ${link('livro-adler-como-ler', 'Como Ler Livros')}.</p>`}</section>
      <section><h2>Notas recentes</h2>${notas.length ? `<ul class="lista-curta">${notas.map((n) => `<li>${link(`nota-${n.id}`, esc(n.titulo || 'Sem título'))} <span class="meta" data-vinculo-nota="${esc(n.id)}"></span></li>`).join('')}</ul>` : '<p class="estado-vazio">Nenhuma nota ainda.</p>'}
        <p class="saidas">${link('caderno', 'Abrir o caderno')}</p></section>
      <section><h2>Histórico de avaliações</h2>${historico.length ? `<ul class="lista-curta historico">${historico.map((h) => `<li><span class="nota-aval">${h.pct}%</span>${linkAvaliacao(h.id)}<span class="meta">${fmtData(h.data)}</span></li>`).join('')}</ul>` : '<p class="estado-vazio">Nenhuma avaliação feita.</p>'}
        <p class="saidas">${link('avaliacoes', 'Todas as avaliações')}</p></section>
      <section><h2>Favoritos</h2>${favs.length ? `<ul class="lista-curta">${favs.map((k) => `<li>${favLink(k)}</li>`).join('')}</ul>` : '<p class="estado-vazio">Use ☆ em aulas, livros e conceitos para guardá-los aqui.</p>'}</section>
    </aside>
  </div>

  <section class="distincoes"><h2>Distinções acadêmicas</h2>
    <p class="meta">${obtidas ? `${obtidas} de ${conq.length} obtidas.` : 'Nenhuma obtida ainda.'} Cada distinção registra um marco real do estudo.</p>
    <ul>${conq.map(seloHTML).join('')}</ul></section>

  <section class="bloco"><h2>As disciplinas e seus santos</h2>
    <p>Cada área do saber é confiada a um santo que a viveu ou a ensinou. Entre pelo arco.</p>
    <ul class="cadeiral">${AREAS.map((a) => `<li><a href="#${COM_AREA.has(a.id) ? 'area' : 'disciplina'}-${a.id}">${ogiva(a.santo)}<strong>${esc(a.nome)}</strong><small>${esc(nomeDoSanto(a.santo))}</small></a></li>`).join('')}</ul></section>
  <section class="bloco"><h2>O percurso</h2>
    <p>Catorze degraus, cada um apoiado no anterior. ${curso.feitas ? `Você concluiu ${curso.feitas} de ${curso.total} aulas.` : 'A subida começa pela teologia.'}</p>
    ${escadariaHTML(estado)}</section>
  <section class="bloco par">
    <div><h2>O acervo</h2><p>${TOTAL_OBRAS.toLocaleString('pt-BR')} obras catalogadas. Estas são as primeiras leituras do degrau ${degrauAtual.n}.</p>
      <ul class="estante prateleiras">${estante.map((l) => `<li><a href="#livro-${l.id}"><span class="sr">${esc(l.titulo)}, ${esc(l.autor)}</span>${capaHTML(l)}</a></li>`).join('')}</ul>
      <p class="saidas">${link('biblioteca', 'Abrir a Biblioteca')} ${link('mediateca', 'Ver a Mediateca')}</p></div>
    <div><h2>O mapa do saber</h2><p>As ligações entre as disciplinas, para explorar sem alterar o seu percurso.</p>
      ${rotaHTML({ links: true })}
      <p class="saidas">${link('mapa', 'Explorar o mapa')} ${link('genealogia', 'Genealogia das ideias')}</p></div>
  </section>`;
}

const notasRecentes = (estado) => estado.notas.slice().sort((a, b) => (b.editada || b.criada) - (a.editada || a.criada)).slice(0, 4);

painel.ligar = (root, ctx) => {
  const proxima = root.querySelector('#painel-proxima');
  if (proxima) {
    import('./grade.js').then(({ proximaAtividade }) => {
      if (!proxima.isConnected) return;
      const prox = proximaAtividade(ctx.estado);
      proxima.innerHTML = prox ? `<h2>${esc(prox.rotulo)}</h2><p>${esc(prox.contexto)}</p><a class="entra" href="#${prox.href}" data-continuar>Ir à próxima atividade</a>` : '<p>Nada pendente no momento: todas as aulas, provas e obras disponíveis foram concluídas.</p>';
      proxima.removeAttribute('role');
    }).catch(() => {
      if (proxima.isConnected) proxima.innerHTML = `Não foi possível carregar a próxima atividade. ${link('estudar', 'Abrir linha de estudo')}`;
    });
  }
  // o vínculo das notas (aula, livro, conceito, autor...) vem de views/caderno.js, que puxa os dados de todas essas
  // seções: carregado só quando há notas, depois do primeiro desenho
  const vinculos = root.querySelectorAll('[data-vinculo-nota]');
  if (vinculos.length) {
    import('./caderno.js').then(({ rotuloVinculo }) => {
      const porId = Object.fromEntries(notasRecentes(ctx.estado).map((n) => [n.id, n]));
      vinculos.forEach((el) => { el.textContent = rotuloVinculo(porId[el.dataset.vinculoNota]?.vinculo); });
    }).catch(() => { /* sem o rótulo, a nota continua listada e com link */ });
  }
  root.querySelectorAll('[data-modo]').forEach((b) => b.addEventListener('click', () => { definirModo(b.dataset.modo); ctx.render({ manterRolagem: true }); }));
  const n = root.querySelector('#nome');
  let t;
  n?.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => ctx.set((e) => ({ ...e, perfil: { ...e.perfil, nome: n.value.trim() } }), { render: false }), 500); });
};
