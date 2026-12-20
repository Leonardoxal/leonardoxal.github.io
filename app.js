// Ponto de entrada: roteador por âncora (#painel, #aula-m1-1 …), casca da interface, cronômetro e busca global.
import { criarStore } from './store.js';
import { buscar } from './core.js';
import { esc, link, toast, novoId, fmtMin } from './ui.js';
import { LIVROS } from './data/livros.js';
import { cruz } from './ornamentos.js';
import { santosDaAba } from './views/composicao/santo.js';
import { cabecalhoBibliotecaHTML } from './views/biblioteca-cabecalho.js';
import { criarNota } from './ui.js';

/**
 * Índice da busca, montado na primeira visita à busca: só então baixa o índice gerado (data/indice-busca.js, com o
 * texto das aulas e as obras da mediateca) e os dados das outras seções, para nada disso pesar na abertura do app.
 */
let INDICE = null;
let termosNasAulas = null;
let termosDaConsulta = null;
let montandoIndice = null;
async function montarIndice() {
  const [{ todasAulas }, buscaAulas, { CONCEITOS }, { AUTORES }, { MOVIMENTOS }, { NOS }, { SIMBOLOS }, { DISCIPLINAS }, { OBRAS_BUSCA }, { CATEGORIAS }, { IDIOMAS }, { EPOCAS }, { INTEGRADORES }, xadrez, poker] = await Promise.all([
    import('./data/curriculo.js'), import('./busca-aulas.js'), import('./data/conceitos.js'), import('./data/autores.js'),
    import('./data/genealogia.js'), import('./data/arvore.js'), import('./data/simbolos.js'), import('./data/disciplinas.js'),
    import('./data/indice-busca.js'), import('./data/categorias-obras.js'), import('./data/idiomas.js'), import('./data/epocas.js'), import('./data/integradores.js'),
    import('./ludoteca/xadrez/curriculo.js'), import('./ludoteca/poker/curriculo.js'),
  ]);
  ({ termosNasAulas, termosDaConsulta } = buscaAulas);
  return [
    ...todasAulas.map((a) => ({ tipo: 'Aula', href: `aula-${a.id}`, titulo: `${a.id} — ${a.titulo}`, aula: a.id, texto: '' })),
    ...LIVROS.map((l) => ({ tipo: 'Livro', href: `livro-${l.id}`, titulo: l.titulo, texto: `${l.autor} ${l.area} ${l.objetivo}` })),
    ...CONCEITOS.map((c) => ({ tipo: 'Conceito', href: `conceito-${c.id}`, titulo: c.termo, texto: `${c.simples} ${c.tecnica}` })),
    ...AUTORES.map((a) => ({ tipo: 'Autor', href: 'autores', titulo: a.nome, texto: a.resumo })),
    ...MOVIMENTOS.map((m) => ({ tipo: 'Ideia', href: `ideia-${m.id}`, titulo: m.nome, texto: `${m.pessoas} ${m.origem}` })),
    ...NOS.map((n) => ({ tipo: 'Área', href: `area-${n.id}`, titulo: n.nome, texto: n.desc })),
    ...SIMBOLOS.map((s) => ({ tipo: 'Símbolo', href: `simbolo-${s.id}`, titulo: s.nome, texto: `${s.contexto} ${s.significados.map((g) => g.texto).join(' ')}` })),
    ...DISCIPLINAS.map((d) => ({ tipo: 'Disciplina', href: `disciplina-${d.id}`, titulo: `Percurso de ${d.nome}`, texto: d.metodo })),
    // os livros do acervo já estão acima; aqui entram as demais obras da mediateca
    ...OBRAS_BUSCA.map(([id, categoria, titulo, criador, temas]) => ({ tipo: CATEGORIAS[categoria], href: `obra-${id}`, titulo: `${titulo} — ${criador}`, texto: temas })),
    ...IDIOMAS.map((l) => ({ tipo: 'Idioma', href: 'idiomas', titulo: l.nome, texto: `${l.porque} ${l.alvos.join(' ')}` })),
    ...EPOCAS.map((e) => ({ tipo: 'Época', href: `epoca-${e.id}`, titulo: e.titulo, texto: `${e.anos} ${e.apresentacao}` })),
    ...[['xadrez', 'Xadrez', xadrez], ['poker', 'Poker', poker]].flatMap(([id, nome, c]) => [{ tipo: 'Ludoteca', href: `ludoteca-${id}`, titulo: nome, texto: 'jogo jogar aprender' },
      ...c.NIVEIS.flatMap((n) => n.aulas.map((a) => ({ tipo: 'Ludoteca', href: `ludoteca-${id}.aula.${a.id}`, titulo: `${nome}: ${a.titulo}`, texto: `${a.resumo} ${a.objetivos.join(' ')}` })))]),
    ...INTEGRADORES.map((m) => ({ tipo: 'Integrador', href: `integrador-${m.id}`, titulo: m.titulo, texto: `${m.descricao} ${m.pergunta}` })),
  ];
}
let consulta = '';

function busca() {
  let r = [];
  if (INDICE) {
    // o texto de cada aula, para esta consulta, são os termos que o índice encontrou nela (ver busca-aulas.js)
    const achados = termosNasAulas(termosDaConsulta(consulta));
    for (const x of INDICE) if (x.aula) x.texto = achados.get(x.aula) || '';
    r = buscar(INDICE, consulta);
  }
  return `<header class="cab"><h1>Busca</h1></header>
    <form class="filtros" id="f-busca" role="search"><label class="campo largo"><span>Buscar aulas, livros, obras, conceitos, autores e integradores</span><input type="search" id="b-q" value="${esc(consulta)}" autofocus></label></form>
    ${consulta && !INDICE ? '<p class="meta" role="status">Carregando o índice da busca…</p>' : consulta ? `<p class="meta">${r.length} resultado(s)</p><ul class="lista-busca">${r.map((x) => `<li><span class="chip">${x.tipo}</span> ${link(x.href, esc(x.titulo))}</li>`).join('')}</ul>` : '<p class="meta">Digite pelo menos uma palavra. Acentos são ignorados.</p>'}`;
}
busca.ligar = (root, ctx) => {
  // O índice (cerca de 750 kB comprimidos) só baixa quando o leitor começa a usar o campo (tecla, toque ou clique), ou
  // de imediato se já houver consulta. Pedido logo depois do primeiro desenho, ele ainda disputava a banda com a abertura
  // (LCP simulado de 7,3 s no celular). Custo: a primeira consulta mostra "Carregando o índice…" por cerca de 1 s em 4G.
  const iniciar = () => {
    montandoIndice ||= montarIndice().then((indice) => {
      INDICE = indice;
      // sem consulta digitada, a tela não muda com o índice: nada a redesenhar
      if (location.hash === '#busca' && consulta) ctx.render({ foco: 'b-q' });
    }).catch((e) => { montandoIndice = null; toast(`Não foi possível montar o índice da busca: ${e.message}`); });
  };
  if (consulta) iniciar();
  else for (const tipo of ['keydown', 'pointerdown', 'input']) root.querySelector('#f-busca').addEventListener(tipo, iniciar, { once: true });
  let t;
  root.querySelector('#f-busca').addEventListener('submit', (e) => e.preventDefault());
  root.querySelector('#b-q').addEventListener('input', (ev) => {
    consulta = ev.target.value;
    clearTimeout(t);
    t = setTimeout(() => { if (root.isConnected) ctx.render({ foco: 'b-q' }); }, 200);
  });
};

// Rotas: token exato ou prefixo seguido de id.
// Catálogo único: #biblioteca e #mediateca abrem a mesma tela; a sequência dos 607 livros fica em #trilha.
// Cada rota aponta para [arquivo em views/, exportação]: o módulo da tela só é baixado quando ela é aberta.
// o painel também é sob demanda: as outras rotas não avaliam a grade, os períodos e as épocas na abertura;
// a pré-carga do index.html (scripts/gerar-precarga.mjs) já baixa o painel, que é a rota padrão
const ROTAS = { painel: ['painel', 'painel'], busca, estudar: ['estudar', 'estudar'], epocas: ['epocas', 'epocas'], mapa: ['arvore', 'arvore'], escada: ['mapa', 'escada'], simbolos: ['simbolos', 'simbolos'], curso: ['curso', 'curso'], biblioteca: ['mediateca', 'mediateca'], trilha: ['biblioteca', 'biblioteca'], caderno: ['caderno', 'caderno'], avaliacoes: ['avaliacoes', 'avaliacoes'], revisar: ['avaliacoes', 'revisar'], cartoes: ['avaliacoes', 'cartoes'], atlas: ['atlas', 'atlas'], autores: ['atlas', 'autores'], genealogia: ['genealogia', 'genealogia'], plano: ['plano', 'plano'], periodos: ['periodos', 'periodos'], integradores: ['integradores', 'integradores'], mediateca: ['mediateca', 'mediateca'], idiomas: ['idiomas', 'idiomas'], entrar: ['entrar', 'entrar'], ludoteca: ['ludoteca', 'ludoteca'] };
const PREFIXOS = { 'ludoteca-': ['ludoteca', 'ludoteca'], 'epoca-': ['epocas', 'epoca'], 'periodo-': ['periodos', 'periodo'], 'integrador-': ['integradores', 'integrador'], 'obra-': ['mediateca', 'obra'], 'mediateca-': ['mediateca', 'mediateca'], 'mod-': ['curso', 'modulo'], 'aula-': ['curso', 'aula'], 'livro-': ['biblioteca', 'livro'], 'ler-': ['leitor', 'leitor'], 'nota-': ['caderno', 'nota'], 'aval-': ['avaliacoes', 'avaliacao'], 'conceito-': ['atlas', 'conceito'], 'ideia-': ['genealogia', 'genealogia'], 'area-': ['arvore', 'arvore'], 'disciplina-': ['disciplina', 'disciplina'], 'simbolo-': ['simbolos', 'simbolos'] };
const telas = new Map();
// Telas com composição própria: views/composicao/<tela>.js reaproveita o HTML e os comportamentos de views/<tela>.js
// e só muda a apresentação (cabeçalho com o santo, estante, escadaria, rota das áreas).
const COMPOSTAS = new Set(['mediateca', 'caderno', 'avaliacoes', 'mapa', 'arvore', 'genealogia', 'disciplina']);
const carregarTela = (arquivo) => import(`./views/${COMPOSTAS.has(arquivo) ? 'composicao/' : ''}${arquivo}.js`).then((m) => { telas.set(arquivo, m); return m; });
// A navegação principal e o menu "Mais" estão no index.html: vêm prontos no primeiro desenho, sem deslocar a página (CLS).
// Ideias e Símbolos moram no Atlas.
// A formação infantil mudou para a Academia para Verdade Jr.; os links antigos (favoritos, PDFs) vão para lá.
const JR = 'https://leonardoxal.github.io/academia-para-verdade-jr/';
const ROTA_JR = /^(infantil|jogos|jogo|assistir|acompanhar|desenhar)(-|$)/;
const SUBABAS = { atlas: [['atlas', 'Conceitos'], ['autores', 'Autores'], ['genealogia', 'Ideias'], ['simbolos', 'Símbolos']] };
const subabasHTML = (token, secao) => (SUBABAS[secao] && SUBABAS[secao].some(([t]) => t === token)
  ? `<nav class="abas-mapa" aria-label="Seções do Atlas">${SUBABAS[secao].map(([t, r]) => `<a href="#${t}" ${t === token ? 'aria-current="page"' : ''}>${r}</a>`).join('')}</nav>` : '');
const SECAO = { 'ludoteca-': 'ludoteca', epocas: 'estudar', 'epoca-': 'estudar', trilha: 'biblioteca', 'mod-': 'estudar', 'aula-': 'estudar', 'livro-': 'biblioteca', 'ler-': 'biblioteca', 'nota-': 'caderno', 'aval-': 'avaliacoes', 'conceito-': 'atlas', 'ideia-': 'atlas', genealogia: 'atlas', simbolos: 'atlas', 'simbolo-': 'atlas', revisar: 'avaliacoes', cartoes: 'avaliacoes', autores: 'atlas', entrar: 'plano', periodos: 'plano', 'periodo-': 'plano', integradores: 'curso', 'integrador-': 'curso', 'mediateca-': 'biblioteca', 'obra-': 'biblioteca', idiomas: 'mapa', 'area-': 'mapa', 'disciplina-': 'mapa' };

function resolver(token) {
  if (Object.hasOwn(ROTAS, token)) return { alvo: ROTAS[token], id: null, secao: SECAO[token] || token };
  for (const [p, alvo] of Object.entries(PREFIXOS)) if (token.startsWith(p)) return { alvo, id: token.slice(p.length), secao: SECAO[p] };
  return { alvo: ROTAS.painel, id: null, secao: 'painel' };
}

const conteudo = document.getElementById('conteudo');
const navMais = document.querySelector('.nav-mais');
const statusEl = document.getElementById('status');
let renderPendente = true;

const mostrarStatus = (status) => { statusEl.textContent = status.msg; statusEl.className = `status status-${status.modo}`; };
const store = criarStore(() => { if (renderPendente) render({ manterRolagem: true }); }, mostrarStatus);

const ctx = {
  get estado() { return store.estado; },
  get status() { return store.status; },
  store,
  /** opts.render=false grava sem redesenhar (campos de texto, para não perder o foco). */
  set(fn, opts = {}) {
    renderPendente = opts.render !== false;
    store.set(fn);
    renderPendente = true;
  },
  render: (opts) => render(opts),
  /** Depois do login: carrega o progresso da conta e abre o app. */
  async aoEntrar() { await store.conectar(); toast('Conta conectada.'); location.hash = 'plano'; },
  /** Sai da conta; o app continua funcionando sem conta. */
  async sair() {
    try { await store.desconectar(); } catch (e) { toast(e.message); return; }
    render({ manterRolagem: true });
  },
  nav(token) { location.hash = token; },
  novaNota(vinculo, titulo) { const id = criarNota(ctx.set, vinculo, titulo); ctx.nav(`nota-${id}`); },
};

function render(opts = {}) {
  const token = location.hash.slice(1) || 'painel';
  if (ROTA_JR.test(token)) { location.replace(`${JR}#${token}`); return; }
  const { alvo, id, secao } = resolver(token);
  document.querySelectorAll('.nav a').forEach((a) => a.setAttribute('aria-current', a.dataset.secao === secao ? 'page' : 'false'));
  // no celular a navegação é uma faixa que rola: o item atual fica sempre à vista
  document.querySelector('.nav > ul [aria-current="page"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  // "Explorar" só acende quando nenhum lugar principal está aceso
  navMais.classList.toggle('atual', [...navMais.querySelectorAll('a')].some((a) => a.dataset.secao === secao) && !document.querySelector('.nav > ul [aria-current="page"]'));
  const view = typeof alvo === 'function' ? alvo : telas.get(alvo[0])?.[alvo[1]];
  if (!view) {
    // a tela ainda não foi baixada: aviso enquanto chega, e redesenho se o leitor continuar na mesma rota
    const catalogo = alvo[1] === 'mediateca';
    // o cabeçalho é o mesmo da tela pronta (números do resumo leve), para a troca não deslocar a página
    const cabecalho = catalogo ? cabecalhoBibliotecaHTML() : '';
    const espera = catalogo ? 'Carregando o catálogo…' : 'Carregando…';
    conteudo.innerHTML = `${cabecalho}<p class="meta" role="status">${espera}</p>`;
    const aviso = conteudo.firstElementChild;
    const carregamentoAtual = () => conteudo.firstElementChild === aviso &&
      (location.hash.slice(1) || 'painel') === token;
    carregarTela(alvo[0])
      .then(() => { if (carregamentoAtual()) render(opts); })
      .catch((e) => { if (!carregamentoAtual()) return; conteudo.innerHTML = `${cabecalho}<div class="aviso" role="alert"><strong>Não foi possível abrir esta página.</strong> ${esc(e.message)} ${link('painel', 'Voltar ao painel')}</div>`; });
    return;
  }
  const y = window.scrollY;
  const novo = document.createElement('div');
  novo.className = 'vista';
  // cada tela se identifica, para a folha de estilo dar a cada função a sua composição
  novo.dataset.tela = token.split('-')[0];
  novo.dataset.alvo = token.split('.')[0];
  try {
    const html = view(ctx, id);
    // santo de referência só nas abas principais, logo depois do cabeçalho da página
    // o Curso e o Início compõem o seu santo dentro do próprio cabeçalho
    // o portal de cada escola da Ludoteca também tem o seu santo
    // um ramo do mapa (area-…) é a mesma tela do mapa aberta num nó: conserva o cabeçalho com o santo do mapa
    const santos = (id === null || token.startsWith('area-') || /^ludoteca-(xadrez|poker)$/.test(token)) && token !== 'curso' && token !== 'painel' ? santosDaAba(token, secao) : '';
    const fim = html.indexOf('</header>');
    const subabas = id === null ? subabasHTML(token, secao) : '';
    const extra = `${subabas}${santos ? `<div class="santos-aba">${santos}</div>` : ''}`;
    novo.innerHTML = extra && fim >= 0 ? `${html.slice(0, fim + 9)}${extra}${html.slice(fim + 9)}` : html;
  } catch (e) {
    novo.innerHTML = `<div class="aviso"><strong>Não foi possível abrir esta página.</strong> ${esc(e.message)} ${link('painel', 'Voltar ao painel')}</div>`;
  }
  conteudo.replaceChildren(novo);
  try { view.ligar?.(novo, ctx, id); } catch (e) { toast(`Erro: ${e.message}`); }
  if (opts.posicaoHistorico !== undefined) requestAnimationFrame(() => {
    if (novo.isConnected) window.scrollTo({ top: opts.posicaoHistorico, behavior: 'instant' });
  });
  else if (opts.manterRolagem) window.scrollTo(0, y);
  if (opts.foco) { const f = document.getElementById(opts.foco); if (f) { f.focus(); if (f.setSelectionRange && f.value != null && f.type !== 'number' && f.type !== 'date') f.setSelectionRange(f.value.length, f.value.length); } }
  atualizarCronometro();
}

// os menus "Mais" e "Ajustes" fecham ao escolher um destino, ao clicar fora e com Esc
const menusDoTopo = [navMais, document.querySelector('.ajustes')];
window.addEventListener('hashchange', () => menusDoTopo.forEach((m) => { m.open = false; }));
document.addEventListener('click', (ev) => menusDoTopo.forEach((m) => { if (m.open && !m.contains(ev.target)) m.open = false; }));
document.addEventListener('keydown', (ev) => {
  const aberto = ev.key === 'Escape' && menusDoTopo.find((m) => m.open);
  if (aberto) { aberto.open = false; aberto.querySelector('summary').focus(); }
});
// A navegação por fragmentos troca o DOM antes que o navegador possa restaurar a posição original.
const posicoesHistorico = new Map();
let proximaEntrada = 0;
function entradaHistorico() {
  const estado = history.state;
  if (estado?.academiaEntrada) return estado.academiaEntrada;
  const id = `${performance.timeOrigin}-${++proximaEntrada}`;
  history.replaceState({ ...estado, academiaEntrada: id }, '');
  return id;
}
history.scrollRestoration = 'manual';
let entradaAtiva = entradaHistorico();

// Retorno contextual: quem sai de uma aula para consultar um autor, uma obra ou o mapa volta ao ponto exato da leitura.
const retorno = document.getElementById('retorno');
const tokenDe = (url) => decodeURIComponent(new URL(url).hash.slice(1)) || 'painel';
const ehAula = (token) => token.startsWith('aula-');
let aulaDeOrigem = null; // { token, titulo, posicao }
// sobrevive à recarga no meio de uma consulta
const CHAVE_RETORNO = 'academia-verdade-retorno';
try { aulaDeOrigem = JSON.parse(sessionStorage.getItem(CHAVE_RETORNO)); } catch { /* sem armazenamento: vale só nesta visita */ }
function atualizarRetorno(tokenAnterior, token) {
  if (ehAula(tokenAnterior) && !ehAula(token)) {
    const titulo = conteudo.querySelector('h1')?.firstChild?.textContent.trim();
    aulaDeOrigem = titulo ? { token: tokenAnterior, titulo, posicao: posicoesHistorico.get(entradaAtiva) ?? 0 } : null;
  }
  if (ehAula(token)) aulaDeOrigem = null;
  // no Início, "Continuar estudando" já cumpre esse papel
  retorno.hidden = !aulaDeOrigem || token === 'painel' || token === 'curso'; // as duas telas já têm o botão de continuar
  if (aulaDeOrigem) {
    const a = retorno.querySelector('a');
    a.href = `#${aulaDeOrigem.token}`;
    // o título fica num span: no celular e nas avaliações o marcador encolhe e mostra só "Voltar à aula"
    a.replaceChildren('Voltar à aula', Object.assign(document.createElement('span'), { className: 'retorno-titulo', textContent: `: ${aulaDeOrigem.titulo}` }));
    a.title = `Voltar à aula: ${aulaDeOrigem.titulo}`;
  }
  try { sessionStorage.setItem(CHAVE_RETORNO, JSON.stringify(aulaDeOrigem)); } catch { /* idem */ }
}
// "Voltar à aula" e "Continuar" pedem à aula que abra no ponto de leitura; os demais links abrem no início
document.addEventListener('click', (ev) => {
  if (ev.button || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
  const a = ev.target.closest('a[data-continuar], #retorno a');
  if (!a) return;
  const token = a.getAttribute('href').slice(1);
  ctx.retomar = a.closest('#retorno') ? { token, ultima: true, y: aulaDeOrigem?.posicao } : { token };
});

window.addEventListener('scroll', () => {
  if (history.state?.academiaEntrada === entradaAtiva) posicoesHistorico.set(entradaAtiva, window.scrollY);
}, { passive: true });
window.addEventListener('hashchange', (ev) => {
  atualizarRetorno(tokenDe(ev.oldURL), tokenDe(ev.newURL));
  entradaAtiva = entradaHistorico();
  const posicaoHistorico = posicoesHistorico.get(entradaAtiva);
  if (ctx.retomar && ctx.retomar.token !== tokenDe(ev.newURL)) ctx.retomar = null;
  window.scrollTo({ top: 0, behavior: 'instant' });
  render({ posicaoHistorico });
  // na busca, o campo já recebe a digitação; nas outras telas, o foco vai para o conteúdo
  (document.getElementById('b-q') || conteudo).focus({ preventScroll: true });
});
// Busca de qualquer tela: "/" fora de campos de texto, ou Ctrl+K.
document.addEventListener('keydown', (ev) => {
  const digitando = ev.target.closest?.('input, textarea, select, [contenteditable]');
  const atalho = (ev.key === '/' && !digitando && !ev.ctrlKey && !ev.metaKey && !ev.altKey) || (ev.key.toLowerCase() === 'k' && (ev.ctrlKey || ev.metaKey));
  if (!atalho) return;
  ev.preventDefault();
  if (location.hash === '#busca') document.getElementById('b-q')?.focus(); else ctx.nav('busca');
});
// Intenção de navegar (mouse sobre um link interno, foco pelo teclado ou toque): a tela começa a baixar antes do clique.
// Uma falha aqui é ignorada de propósito; ela reaparece, com aviso, quando o leitor abre a rota (render).
const preCarregar = (ev) => {
  const a = ev.target.closest?.('a[href^="#"]');
  if (!a) return;
  const { alvo } = resolver(a.getAttribute('href').slice(1));
  if (typeof alvo !== 'function' && !telas.has(alvo[0])) carregarTela(alvo[0]).catch(() => {});
};
for (const tipo of ['pointerover', 'focusin', 'touchstart']) document.addEventListener(tipo, preCarregar, { passive: true });

// Favoritos e cronômetro funcionam em qualquer página.
document.addEventListener('click', (ev) => {
  const fav = ev.target.closest('[data-acao="fav"]');
  if (fav) {
    const k = fav.dataset.chave;
    ctx.set((e) => ({ ...e, favoritos: e.favoritos.includes(k) ? e.favoritos.filter((x) => x !== k) : [...e.favoritos, k] }), { render: false });
    const on = ctx.estado.favoritos.includes(k);
    fav.classList.toggle('on', on); fav.setAttribute('aria-pressed', String(on)); fav.firstChild.textContent = on ? '★' : '☆';
    if (k.startsWith('marcador:')) toast(on ? 'Seção marcada. O marcador aparece nos Favoritos do Início.' : 'Marcador removido.');
    else toast(on ? 'Adicionado aos favoritos.' : 'Removido dos favoritos.');
  }
  const au = ev.target.closest('[data-autor-sel]');
  if (au) carregarTela('atlas').then((m) => m.selecionarAutor(au.dataset.autorSel)).catch((e) => toast(`Erro: ${e.message}`));
  const cr = ev.target.closest('[data-acao="cronometro"]');
  if (cr) iniciarCronometro(cr.dataset.alvo);
});

// ---------- Cronômetro (o relógio em andamento é preferência local; a sessão vai para o estado ao parar) ----------
const CHAVE_CRONO = 'academia-verdade-cronometro';
let crono = (() => { try { return JSON.parse(localStorage.getItem(CHAVE_CRONO)) || null; } catch { return null; } })();
const barraCrono = document.getElementById('cronometro');
const guardarCrono = () => { try { crono ? localStorage.setItem(CHAVE_CRONO, JSON.stringify(crono)) : localStorage.removeItem(CHAVE_CRONO); } catch { /* sem armazenamento: o cronômetro vale só nesta aba */ } };

function iniciarCronometro(alvo) {
  if (crono) { toast('Já há um cronômetro em andamento.'); return; }
  crono = { inicio: Date.now(), alvo: alvo || null };
  guardarCrono(); atualizarCronometro(); toast('Cronômetro iniciado.');
}
function pararCronometro(salvar) {
  if (!crono) return;
  const minutos = Math.round((Date.now() - crono.inicio) / 60000);
  if (salvar && minutos >= 1) {
    const [tipo, id] = (crono.alvo || ':').split(':');
    const obs = tipo === 'aula' ? `Aula ${id}` : tipo === 'livro' ? `Leitura: ${LIVROS.find((l) => l.id === id)?.titulo || id}` : 'Estudo livre';
    const inicio = crono.inicio;
    crono = null; guardarCrono();
    ctx.set((e) => ({ ...e, sessoes: [...e.sessoes, { id: novoId('s'), inicio, minutos: Math.min(minutos, 720), alvo: tipo ? { tipo, id } : null, obs }] }), { manterRolagem: true });
    toast(`${fmtMin(minutos)} registrados.`);
  } else {
    crono = null; guardarCrono();
    if (salvar) toast('Menos de 1 minuto: nada foi registrado.');
  }
  atualizarCronometro();
}
let tick;
function atualizarCronometro() {
  clearInterval(tick);
  barraCrono.hidden = !crono;
  if (!crono) return;
  const pinta = () => {
    const s = Math.floor((Date.now() - crono.inicio) / 1000);
    barraCrono.querySelector('.crono-tempo').textContent = `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  };
  pinta(); tick = setInterval(pinta, 1000);
}
barraCrono.querySelector('[data-crono="parar"]').addEventListener('click', () => pararCronometro(true));
barraCrono.querySelector('[data-crono="descartar"]').addEventListener('click', () => pararCronometro(false));
document.getElementById('crono-livre').addEventListener('click', () => iniciarCronometro(null));

// ---------- Identidade visual: emblema e tema (preferência local; automático segue o sistema) ----------
document.getElementById('emblema').innerHTML = cruz(34);
const CHAVE_TEMA = 'academia-verdade-tema';
const TEMAS = { auto: 'automático', light: 'claro', dark: 'escuro' };
const botaoTema = document.getElementById('tema');
function aplicarTema(t) {
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  botaoTema.textContent = `Tema: ${TEMAS[t]}`;
}
let tema = (() => { try { return TEMAS[localStorage.getItem(CHAVE_TEMA)] ? localStorage.getItem(CHAVE_TEMA) : 'auto'; } catch { return 'auto'; } })();
aplicarTema(tema);
botaoTema.addEventListener('click', () => {
  const ordem = Object.keys(TEMAS);
  tema = ordem[(ordem.indexOf(tema) + 1) % ordem.length];
  aplicarTema(tema);
  try { localStorage.setItem(CHAVE_TEMA, tema); } catch { /* sem armazenamento: vale só nesta aba */ }
});

for (const botao of document.querySelectorAll('[data-leitura]')) {
  const opcao = botao.dataset.leitura;
  const chave = `academia-verdade-leitura-${opcao}`;
  const aplicar = (ativo) => {
    document.documentElement.classList.toggle(`leitura-${opcao}`, ativo);
    botao.setAttribute('aria-pressed', String(ativo));
  };
  try { aplicar(localStorage.getItem(chave) === 'true'); } catch { aplicar(false); }
  botao.addEventListener('click', () => {
    const ativo = botao.getAttribute('aria-pressed') !== 'true';
    aplicar(ativo);
    try { localStorage.setItem(chave, String(ativo)); } catch { /* sem armazenamento: vale só nesta aba */ }
  });
}

mostrarStatus(store.status);
const inicial = location.hash.slice(1) || 'painel';
atualizarRetorno(inicial, inicial);
if (ehAula(inicial) && performance.getEntriesByType('navigation')[0]?.type === 'reload') ctx.retomar = { token: inicial, ultima: true };
render();
store.conectar();
// "hidden" é o último evento confiável ao fechar a aba no celular; "visible" traz o que outro aparelho salvou
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') store.enviarAgora(); else store.sincronizar(); });
