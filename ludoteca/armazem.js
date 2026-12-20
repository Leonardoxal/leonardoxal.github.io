// Progresso da Ludoteca. Fica em IndexedDB, separado do estado acadêmico (store.js): histórico de partidas é volumoso e
// não pode disputar a cota do localStorage nem o limite por documento da conta, que guardam o percurso de estudos.
// Cada conta tem o seu registro; sem conta, vale o registro "local" deste aparelho.
import { SUPABASE } from '../config.js';

const BANCO = 'academia-ludoteca';
const TABELA = 'estado';
export const VERSAO = 1;
export const LIMITES = { partidas: 300, maos: 300, erros: 400, avaliacoes: 200, registro: 2000 };

const escola = () => ({ aulas: {}, avaliacoes: [], erros: [], historico: [], totais: {}, emCurso: null, registro: [], treino: {} });
export const estadoVazio = () => ({ v: VERSAO, editado: 0, xadrez: escola(), poker: escola() });

const objeto = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const lista = (x, limite) => (Array.isArray(x) ? x.filter((i) => i && typeof i === 'object').slice(-limite) : []);
const normalizarEscola = (e, limite) => {
  const s = objeto(e);
  return { aulas: objeto(s.aulas), avaliacoes: lista(s.avaliacoes, LIMITES.avaliacoes), erros: lista(s.erros, LIMITES.erros),
    historico: lista(s.historico, limite), totais: objeto(s.totais), emCurso: s.emCurso && typeof s.emCurso === 'object' ? s.emCurso : null,
    registro: lista(s.registro, LIMITES.registro), treino: objeto(s.treino) }; // ausentes nos registros anteriores a dezembro de 2026
};
export function normalizar(salvo) {
  const s = objeto(salvo);
  return { v: VERSAO, editado: Number(s.editado) || 0, xadrez: normalizarEscola(s.xadrez, LIMITES.partidas), poker: normalizarEscola(s.poker, LIMITES.maos) };
}
const temDados = (e) => ['xadrez', 'poker'].some((k) => Object.keys(e[k].aulas).length || e[k].historico.length || e[k].emCurso || e[k].avaliacoes.length || e[k].registro.length);

/** Identificador da conta aberta neste navegador, lido da sessão do Supabase; "local" sem conta. */
export function donoAtual(armazenamento = globalThis.localStorage) {
  try {
    const ref = new URL(SUPABASE.url).hostname.split('.')[0];
    return JSON.parse(armazenamento.getItem(`sb-${ref}-auth-token`))?.user?.id || 'local';
  } catch { return 'local'; }
}

let banco = null;
let dono = null;
let estado = estadoVazio();
let aviso = '';

const pedido = (req) => new Promise((ok, falha) => { req.onsuccess = () => ok(req.result); req.onerror = () => falha(req.error); });
function abrir() {
  banco ||= new Promise((ok, falha) => {
    const req = indexedDB.open(BANCO, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(TABELA);
    req.onsuccess = () => { req.result.onversionchange = () => { req.result.close(); banco = null; }; ok(req.result); };
    req.onerror = () => falha(req.error);
    req.onblocked = () => falha(new Error('armazenamento ocupado por outra aba'));
  }).catch((e) => { banco = null; throw e; });
  return banco;
}

/** Lê, transforma e grava na mesma transação: duas abas abertas não apagam o registro uma da outra. */
async function atualizar(chave, fn) {
  const db = await abrir();
  const tx = db.transaction(TABELA, 'readwrite');
  const fim = new Promise((ok, falha) => { tx.oncomplete = ok; tx.onabort = tx.onerror = () => falha(tx.error); });
  const tabela = tx.objectStore(TABELA);
  const novo = fn(normalizar(await pedido(tabela.get(chave))));
  tabela.put(novo, chave);
  await fim;
  return novo;
}

export async function carregar() {
  const chave = donoAtual();
  try {
    const db = await abrir();
    const ler = (k) => pedido(db.transaction(TABELA).objectStore(TABELA).get(k)).then(normalizar);
    let lido = await ler(chave);
    if (chave !== 'local' && !temDados(lido)) {
      // primeira entrada na conta: o que foi feito antes do login passa para ela e sai do registro sem conta
      const anterior = await ler('local');
      if (temDados(anterior)) { lido = await atualizar(chave, () => anterior); await atualizar('local', estadoVazio); }
    }
    estado = lido;
    aviso = '';
  } catch (e) {
    estado = estadoVazio();
    aviso = `O progresso da Ludoteca não pôde ser lido neste navegador (${e?.message || 'armazenamento indisponível'}). O que for feito agora vale só até fechar a página.`;
  }
  dono = chave;
  return estado;
}

/** Falso quando a conta mudou desde a última leitura: a tela recarrega antes de mostrar dados de outra pessoa. */
export const pronto = () => dono !== null && dono === donoAtual();
export const ler = () => estado;
export const avisoDeGravacao = () => aviso;

let gravacoes = 0;
/** Aplica fn (imutável) ao estado em memória já, e ao banco em seguida. Devolve a promessa da gravação. */
export function gravar(fn) {
  const aplicar = (e) => normalizar({ ...fn(e), editado: Date.now() });
  const vez = ++gravacoes;
  estado = aplicar(estado);
  // só a última gravação devolve o que veio do banco: uma anterior, mais lenta, não pode desfazer a memória
  return atualizar(dono ?? donoAtual(), aplicar).then((salvo) => { if (vez === gravacoes) estado = salvo; aviso = ''; return true; }, (e) => {
    aviso = `Não foi possível salvar o progresso da Ludoteca (${e?.message || 'armazenamento indisponível'}). Exporte um backup antes de fechar a página.`;
    return false;
  });
}
export const gravarEscola = (nome, fn) => gravar((e) => ({ ...e, [nome]: fn(e[nome]) }));

export const exportar = () => JSON.stringify({ tipo: 'academia-ludoteca', ...estado }, null, 2);
// o arquivo pode ter vindo de outra pessoa: nenhum texto importado leva marcação para as telas
const semMarcacao = (_, v) => (typeof v === 'string' ? v.replace(/[<>"]/g, '') : v);
export function importar(texto) {
  const obj = JSON.parse(texto, semMarcacao);
  if (obj?.tipo !== 'academia-ludoteca' || !(obj.v >= 1 && obj.v <= VERSAO)) throw new Error('Arquivo não reconhecido como backup da Ludoteca.');
  return gravar(() => normalizar(obj));
}
