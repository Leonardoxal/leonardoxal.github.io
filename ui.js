// Utilitários de interface compartilhados pelas views.
import { ETIQUETAS } from './data/fontes.js';
import { DEGRAUS } from './data/curriculo.js';
import { faseFormacao, FASES, numeroFase } from './core.js';

export function faseHTML(estado) {
  const f = faseFormacao(estado, DEGRAUS.length);
  return `<p class="fase fase-${f}"><span class="chip">Fase ${numeroFase(f)}</span> ${esc(FASES[f])}</p>`;
}

export const movimentoReduzido = () => document.documentElement.classList.contains('leitura-movimento')
  || matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Escapa texto do usuário antes de inserir em HTML. */
// Modo de estudo (preferência do aparelho, como o tema): no guiado, abrir uma aula entra no percurso;
// na exploração livre, consultar não registra andamento nem conclusão.
const CHAVE_MODO = 'academia-verdade-modo';
export const MODOS = { guiado: 'Estudo guiado', livre: 'Exploração livre' };
export const modoEstudo = () => { try { return localStorage.getItem(CHAVE_MODO) === 'livre' ? 'livre' : 'guiado'; } catch { return 'guiado'; } };
export const definirModo = (m) => { try { localStorage.setItem(CHAVE_MODO, m in MODOS ? m : 'guiado'); } catch { /* sem armazenamento: vale o guiado */ } };

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const barra = (pct, rotulo = '') =>
  `<div class="barra" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(rotulo || 'Progresso')}"><span style="width:${Math.max(0, Math.min(100, pct))}%"></span></div>`;

export const fmtData = (t) => (t ? new Date(t).toLocaleDateString('pt-BR') : '—');
export const fmtMin = (m) => { const h = Math.floor(m / 60), r = Math.round(m % 60); return h ? `${h} h ${r ? `${r} min` : ''}`.trim() : `${r} min`; };
export const hojeISO = () => new Date().toISOString().slice(0, 10);
export const novoId = (p) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** Cria uma nota nova e devolve o id (usado pelas aulas, livros e caderno). Fica aqui, e não em views/caderno.js,
 *  para a abertura do app não carregar a tela do caderno e os dados que ela importa. */
export function criarNota(set, vinculo, titulo) {
  const id = novoId('n');
  set((e) => ({ ...e, notas: [...e.notas, { id, titulo: titulo || 'Nova nota', texto: '', tipo: vinculo ? 'resumo' : 'livre', vinculo, pagina: '', criada: Date.now(), editada: Date.now() }] }), { render: false });
  return id;
}

export const link = (href, texto, cls = '') => `<a href="#${href}" class="${cls}">${texto}</a>`;
export const linkExterno = (l) => (l ? `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" class="externo">${esc(l.rotulo || l.url)} ↗</a>` : '');

// Etiqueta fora de ETIQUETAS é dado inválido (o teste de regressão integral aponta qual): a página não pode quebrar por
// isso, e a etiqueta não é adivinhada, porque a classificação epistêmica é decisão acadêmica.
export const etiqueta = (tipo) => (ETIQUETAS[tipo] ? `<span class="etq etq-${tipo}">${ETIQUETAS[tipo].rotulo}</span>` : '');

/**
 * Seções de obras que dependem do catálogo da mediateca (vários MB): a página aparece sem esperar por ele, e as seções
 * entram no lugar do marcador quando ele chega. `gerar` recebe os módulos views/mediateca.js e data/mediateca.js.
 */
export const OBRAS_ADIADAS = '<div data-obras-adiadas></div>';
export function preencherObras(root, gerar) {
  const alvo = root.querySelector('[data-obras-adiadas]');
  if (!alvo) return;
  // mesmo com a seção já na tela (conceito, página curta), o pedido espera a thread principal desocupar depois do desenho
  const ocioso = () => new Promise((r) => (window.requestIdleCallback ? requestIdleCallback(r, { timeout: 2000 }) : setTimeout(r, 200)));
  const carregar = async () => {
    await ocioso();
    if (!alvo.isConnected) return;
    try {
      const [vista, dados] = await Promise.all([import('./views/mediateca.js'), import('./data/mediateca.js')]);
      if (alvo.isConnected) alvo.outerHTML = gerar(vista, dados);
    } catch (erro) {
      if (alvo.isConnected) alvo.innerHTML = `<p class="meta">Não foi possível carregar as obras relacionadas: ${esc(erro.message)}</p>`;
    }
  };
  if (!('IntersectionObserver' in window)) { carregar(); return; }
  // O catálogo (cerca de 370 kB comprimidos) só baixa quando a seção chega perto da tela. Pedido na abertura, ele
  // disputava a banda com a própria aula ou o conceito, que vêm antes dele na página.
  const obs = new IntersectionObserver((entradas) => {
    if (!entradas.some((e) => e.isIntersecting)) return;
    obs.disconnect();
    carregar();
  // margem de cima enorme: um salto de rolagem (sumário, tecla End) que passa por cima da seção também a carrega
  }, { rootMargin: '100000px 0px 800px 0px' });
  obs.observe(alvo);
  window.addEventListener('hashchange', () => obs.disconnect(), { once: true });
}

/** Seções da aula, na ordem dos ids #s0 a #s15 (sumário da aula e marcadores do painel). */
export const SECOES_AULA = ['Objetivos', 'Pré-requisitos', 'Explicação', 'Vocabulário', 'Exemplos', 'Contexto', 'Argumento', 'Objeções', 'Aplicação', 'Fonte original', 'Compreensão', 'Exercícios e avaliação', 'Resumo', 'Referências', 'Critérios para avançar', 'Aprofundamento'];
/** Marcador de uma seção da aula: guardado nos favoritos (sincronizados), aberto por #aula-<id>.<seção>. */
export const chaveMarcador = (aula, secao) => `marcador:${aula}.${secao}`;
export const separarMarcador = (token) => { const i = token.indexOf('.'); return i < 0 ? [token, ''] : [token.slice(0, i), token.slice(i + 1)]; };

export const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
export const ESTADOS_LIVRO = { nao: 'Não iniciado', lendo: 'Lendo', pausado: 'Pausado', concluido: 'Concluído' };
export const TIPOS_LIVRO = { primaria: 'Fonte primária', secundaria: 'Estudo secundário', referencia: 'Obra de referência' };

let toastTimer;
export function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

/** Copia texto para a área de transferência; se o navegador recusar, seleciona o texto no campo indicado. */
export async function copiar(texto, campo) {
  try { await navigator.clipboard.writeText(texto); toast('Copiado.'); return true; } catch {
    if (campo) { campo.hidden = false; campo.value = texto; campo.focus(); campo.select(); toast('Copie com Ctrl+C (ou toque e segure).'); }
    return false;
  }
}

/** Oferece um arquivo para salvar: no claude.ai, pela capacidade "downloads"; em outro lugar, pelo navegador. Devolve false se indisponível. */
export async function salvarArquivo(filename, data) {
  try {
    if (!window.claude) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' }));
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
      return true;
    }
    const d = await window.claude?.use?.('downloads');
    if (!d) return false;
    await d.save({ filename, data });
    return true;
  } catch { return false; }
}

export const favKey = (tipo, id) => `${tipo}:${id}`;
export const botaoFav = (estado, tipo, id) => {
  const on = estado.favoritos.includes(favKey(tipo, id));
  return `<button class="fav ${on ? 'on' : ''}" data-acao="fav" data-chave="${favKey(tipo, id)}" aria-pressed="${on}" title="${on ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">${on ? '★' : '☆'}<span class="sr">Favorito</span></button>`;
};
