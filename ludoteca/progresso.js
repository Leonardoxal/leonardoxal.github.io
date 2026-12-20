// Regras pedagógicas comuns às duas escolas: domínio confirmado no tempo, progressão, revisão de erros, provas e diagnóstico.
// Os indicadores que se leem do diário de respostas estão em indicadores.js; o treino adaptativo, em treino.js.
import { NOTA_MINIMA, novoCartao, responderCartao, revisoesPendentes } from '../core.js';

export const SITUACOES = { 'nao-iniciado': 'Não iniciada', 'em-desenvolvimento': 'Em desenvolvimento', aprendida: 'Aprendida, a confirmar', dominado: 'Dominada', revisar: 'A revisar' };
export const CONFIRMACOES = 2;       // confirmações em dias diferentes para uma aula passar de aprendida a dominada
export const QUESTOES_RETENCAO = 3;  // exercícios sorteados em cada confirmação
export const MINIMO_RETENCAO = 2;           // certos para a confirmação valer; o que errar volta pela fila de erros
export const DIAS_DIAGNOSTICO = 30;
const MAX_REGISTRO = 2000;
const DIA = 86400000;
export const RECORRENCIA = 2; // o mesmo tema em pelo menos duas partidas vira recomendação
const JANELA = 20;             // partidas ou mãos recentes observadas
const MAX_ERROS = 400;

const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);

/** Nota de uma aula: exercícios certos na última resposta, sobre o total da aula. */
export const notaDaAula = (escola, aula) => pct(aula.exercicios.filter((x) => escola.aulas[aula.id]?.respostas?.[x.id] === true).length, aula.exercicios.length);

/**
 * Cartão de confirmação da aula: nasce quando ela chega a 80% e volta em intervalos crescentes. Null antes disso.
 * Registros antigos não têm o campo; o cartão é deduzido da última resposta.
 */
export function cartaoDaAula(escola, aula) {
  const reg = escola.aulas[aula.id];
  if (!reg || notaDaAula(escola, aula) < NOTA_MINIMA) return null;
  return reg.retencao || novoCartao('', '', 'aula', reg.ultima, `r-${aula.id}`);
}
export const aulasAConfirmar = (escola, niveis, agora = Date.now()) => niveis.flatMap((n) => n.aulas).filter((a) => { const c = cartaoDaAula(escola, a); return c && c.proxima <= agora; });

/** Uma nota alta no dia da aula é aprendizado; domínio pede lembrar depois, em dias diferentes, e nenhum erro vencido. */
export function situacaoDaAula(escola, aula, agora = Date.now()) {
  if (!escola.aulas[aula.id]) return 'nao-iniciado';
  const cartao = cartaoDaAula(escola, aula);
  if (!cartao) return 'em-desenvolvimento';
  if (cartao.proxima <= agora || revisoesPendentes(escola.erros, agora).some((e) => e.aula === aula.id)) return 'revisar';
  return cartao.nivel >= CONFIRMACOES ? 'dominado' : 'aprendida';
}
/** Resultado de uma confirmação: passou, o intervalo cresce; falhou, recomeça. */
export function registrarRetencao(escola, aula, certos, agora = Date.now()) {
  const reg = escola.aulas[aula.id], cartao = reg?.retencao || novoCartao('', '', 'aula', reg?.ultima ?? agora, `r-${aula.id}`);
  return reg ? { ...escola, aulas: { ...escola.aulas, [aula.id]: { ...reg, retencao: responderCartao(cartao, certos >= MINIMO_RETENCAO, agora) } } } : escola;
}
export const faltamPrerequisitos = (escola, aula, niveis) => niveis.flatMap((n) => n.aulas).filter((a) => aula.prerequisitos?.includes(a.id) && notaDaAula(escola, a) < NOTA_MINIMA);

export const melhorAvaliacao = (escola, nivel) => Math.max(-1, ...escola.avaliacoes.filter((a) => a.nivel === nivel).map((a) => a.pct));
const aulasVencidas = (escola, nivel) => nivel.aulas.every((a) => notaDaAula(escola, a) >= NOTA_MINIMA);
export const nivelConcluido = (escola, nivel) => aulasVencidas(escola, nivel) && melhorAvaliacao(escola, nivel.id) >= NOTA_MINIMA;
export const avaliacaoLiberada = (escola, nivel) => nivel.aulas.every((a) => escola.aulas[a.id]);

/** Nível consolidado: além de concluído, com todas as aulas confirmadas em dias diferentes. */
export const nivelConsolidado = (escola, nivel, agora = Date.now()) => nivelConcluido(escola, nivel) && nivel.aulas.every((a) => situacaoDaAula(escola, a, agora) === 'dominado');

export const ultimoDiagnostico = (escola) => escola.avaliacoes.filter((a) => a.nivel === 'diagnostico').at(-1);
export const diagnosticoRecomendado = (escola, agora = Date.now()) => agora - (ultimoDiagnostico(escola)?.data ?? -Infinity) >= DIAS_DIAGNOSTICO * DIA;
/** Primeiro nível em que o último diagnóstico mostrou falha; sem diagnóstico, o primeiro. */
export function nivelDeEntrada(escola, niveis) {
  const por = ultimoDiagnostico(escola)?.porNivel;
  if (!por) return niveis[0];
  return niveis.find((n) => !por[n.id] || por[n.id][0] < por[n.id][1]) || niveis.at(-1);
}
/** A ordem de estudo começa no nível de entrada; os anteriores não somem, ficam para depois. */
function emOrdem(escola, niveis) {
  const i = niveis.indexOf(nivelDeEntrada(escola, niveis));
  return [...niveis.slice(i), ...niveis.slice(0, i)];
}
/** Nível atual: o primeiro ainda não concluído. A consulta aos demais é livre; só a indicação do próximo passo muda. */
export const nivelAtual = (escola, niveis) => emOrdem(escola, niveis).find((n) => !nivelConcluido(escola, n)) || niveis.at(-1);

/** O próximo passo: erro vencido, confirmação vencida, aula pendente, avaliação do nível. Null quando tudo está concluído. */
export function proximoPasso(escola, niveis, agora = Date.now()) {
  const vencidos = revisoesPendentes(escola.erros, agora).length;
  if (vencidos) return { tipo: 'revisao', quantos: vencidos };
  const confirmar = aulasAConfirmar(escola, niveis, agora).length;
  if (confirmar) return { tipo: 'retencao', quantos: confirmar };
  const nivel = emOrdem(escola, niveis).find((n) => !nivelConcluido(escola, n));
  if (!nivel) return null;
  const aula = nivel.aulas.find((a) => notaDaAula(escola, a) < NOTA_MINIMA);
  return aula ? { tipo: 'aula', aula, nivel } : { tipo: 'avaliacao', nivel };
}

/** Teoria é o que se responde por conhecimento; prática, o que se decide diante de uma posição ou de uma mão. */
export const dimensaoDe = (ex) => ex.dimensao || (['lance', 'casas'].includes(ex.tipo) || ex.fen || ex.mao ? 'pratica' : 'teoria');
/**
 * Diário de respostas: base de todos os indicadores. Campos curtos porque são milhares de linhas.
 * d data, a aula, e exercício, c certo (0 ou 1), t 't' ou 'p', o origem (aula, retencao, erro, prova, diagnostico, treino)
 */
export const anotar = (escola, { aula, ex, certo, origem }, agora = Date.now()) => ({ ...escola,
  registro: [...(escola.registro || []), { d: agora, a: aula, e: ex.id, c: certo ? 1 : 0, t: dimensaoDe(ex) === 'teoria' ? 't' : 'p', o: origem }].slice(-MAX_REGISTRO) });

const idErro = (aula, exercicio) => `e-${aula}-${exercicio}`;

/** Guarda a resposta de um exercício; o erro entra na fila de revisão, e o mesmo erro não entra duas vezes. */
export function registrarResposta(escola, aulaId, exercicioId, certo, agora = Date.now()) {
  const reg = escola.aulas[aulaId] || { inicio: agora, respostas: {}, tentativas: 0 };
  const id = idErro(aulaId, exercicioId);
  const naFila = escola.erros.some((e) => e.id === id);
  let erros = escola.erros;
  if (!certo) {
    erros = naFila ? erros.map((e) => (e.id === id ? responderCartao(e, false, agora) : e))
      : [...erros, { ...novoCartao('', '', 'aula', agora, id), aula: aulaId, exercicio: exercicioId }].slice(-MAX_ERROS);
  }
  return { ...escola, erros, aulas: { ...escola.aulas, [aulaId]: { ...reg, ultima: agora, tentativas: reg.tentativas + 1, respostas: { ...reg.respostas, [exercicioId]: certo } } } };
}
export const abrirAula = (escola, aulaId, agora = Date.now()) => (escola.aulas[aulaId] ? escola
  : { ...escola, aulas: { ...escola.aulas, [aulaId]: { inicio: agora, ultima: agora, respostas: {}, tentativas: 0 } } });

/** Raciocínio escrito antes do modelo e conferido pelo próprio estudante. Fica à parte: autoavaliação não entra na nota. */
export const registrarReflexao = (escola, aulaId, reflexao, agora = Date.now()) => ({ ...abrirAula(escola, aulaId, agora),
  aulas: { ...escola.aulas, [aulaId]: { ...(abrirAula(escola, aulaId, agora).aulas[aulaId]), reflexao: { ...reflexao, data: agora } } } });

/** Erro no treino: o problema vai inteiro para a fila e volta no dia seguinte. */
export function adicionarErroDeTreino(escola, { id, aula, exercicio }, agora = Date.now()) {
  const chave = `t-${id}`;
  if (escola.erros.some((e) => e.id === chave)) return escola;
  return { ...escola, erros: [...escola.erros, { ...novoCartao('', '', 'treino', agora, chave), aula, proprio: exercicio }].slice(-MAX_ERROS) };
}
/** Erro real de partida vira exercício: a posição (ou a decisão) vai inteira, porque a partida pode sair do histórico. */
export function adicionarErroDePartida(escola, { id, aula, exercicio }, agora = Date.now()) {
  const chave = `p-${id}`;
  if (escola.erros.some((e) => e.id === chave)) return escola;
  return { ...escola, erros: [...escola.erros, { ...novoCartao('', '', 'partida', agora, chave), proxima: agora, aula, proprio: exercicio }].slice(-MAX_ERROS) };
}

/** Resposta na revisão: acertar sobe o intervalo; no último intervalo, o erro está vencido e sai da fila. */
export function revisarErro(escola, id, certo, agora = Date.now()) {
  const alvo = escola.erros.find((e) => e.id === id);
  if (!alvo) return escola;
  const novo = responderCartao(alvo, certo, agora);
  const vencido = certo && novo.nivel >= 4;
  return { ...escola, erros: vencido ? escola.erros.filter((e) => e.id !== id) : escola.erros.map((e) => (e.id === id ? novo : e)) };
}

export function registrarAvaliacao(escola, nivel, acertos, total, revisar, agora = Date.now(), extra = {}) {
  return { ...escola, avaliacoes: [...escola.avaliacoes, { ...extra, nivel, acertos, total, pct: pct(acertos, total), revisar: [...new Set(revisar)], data: agora }] };
}

/**
 * Dificuldades recorrentes: temas que aparecem em pelo menos RECORRENCIA partidas recentes, do mais ao menos frequente.
 * Cada registro do histórico traz `temas` (ids da análise); `catalogo` liga o tema à aula.
 */
export function temasRecorrentes(historico, catalogo, janela = JANELA) {
  const contagem = new Map();
  for (const h of historico.slice(-janela)) for (const t of new Set(h.temas || [])) if (Object.hasOwn(catalogo, t)) contagem.set(t, (contagem.get(t) || 0) + 1);
  return [...contagem].filter(([, n]) => n >= RECORRENCIA).sort((a, b) => b[1] - a[1]).map(([tema, vezes]) => ({ tema, vezes, ...catalogo[tema] }));
}

const semAcento = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, '');
/** Correção dos exercícios de resposta fechada; os de tabuleiro são corrigidos lance a lance pela tela. */
export function corrigirExercicio(ex, resposta) {
  if (ex.tipo === 'mc') return resposta === ex.correta;
  if (ex.tipo === 'numero') return typeof resposta === 'number' && Number.isFinite(resposta) && Math.abs(resposta - ex.resposta) <= (ex.margem ?? 0);
  if (ex.tipo === 'casas') return semAcento([...(resposta || [])].sort().join()) === [...ex.casas].sort().join();
  return false;
}

/** Sorteio sem repetição, com gerador injetável para os testes. */
export function sortear(itens, n, rng = Math.random) {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [copia[i], copia[j]] = [copia[j], copia[i]]; }
  return copia.slice(0, n);
}
const exerciciosDe = (niveis) => niveis.flatMap((n) => n.aulas.flatMap((a) => a.exercicios.map((x) => ({ ...x, aula: a.id, doNivel: n.id }))));
/** Prova cumulativa: as questões próprias, quatro exercícios das aulas do nível e quatro de níveis anteriores. */
export function montarAvaliacao(nivel, niveis = [nivel], rng = Math.random) {
  const antes = niveis.slice(0, Math.max(0, niveis.findIndex((n) => n.id === nivel.id)));
  return [...nivel.avaliacao, ...sortear(exerciciosDe([nivel]), 4, rng), ...sortear(exerciciosDe(antes), 4, rng)];
}
/** Diagnóstico: duas questões de cada nível, uma de teoria e uma de prática quando há das duas. */
export function montarDiagnostico(niveis, rng = Math.random) {
  return niveis.flatMap((n) => {
    const todos = sortear(exerciciosDe([n]), Infinity, rng), primeira = todos.find((x) => dimensaoDe(x) === 'teoria') || todos[0];
    const segunda = todos.find((x) => dimensaoDe(x) === 'pratica' && x.aula !== primeira?.aula) || todos.find((x) => x !== primeira);
    return [primeira, segunda].filter(Boolean);
  });
}
