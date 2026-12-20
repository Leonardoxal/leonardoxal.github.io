// Autoridade das partidas entre membros. DESLIGADO: ver flags.js e docs/LUDOTECA-MULTIPLAYER.md.
// Módulo puro, sem rede nem banco: recebe a sala e um comando, confere as regras com os mesmos motores do modo individual
// e devolve a sala nova. Roda na função do Supabase; o navegador nunca decide um resultado.
import { Chess } from '../vendor/chess.js';
import { fimDeJogo, resultadoPorTempo } from '../xadrez/analise.js';
import { acoesLegais, agir, criarMesa, novaMao, visaoDe } from '../poker/mesa.js';
import { ativa } from '../flags.js';

export const PROTOCOLO = 1;
export const PRAZOS = { presenca: 45_000, abandono: 120_000, acaoPoker: 60_000 };
const VAGAS = { xadrez: [2, 2], poker: [2, 6] };
const TEMPO = { base: [60_000, 10_800_000], inc: [0, 60_000] };
const MOTIVOS_DE_DENUNCIA = ['conduta', 'trapaca', 'abandono', 'nome'];

/** Erro previsto: o código vai ao cliente; a mensagem não leva dados de outros membros. */
export class ErroLudoteca extends Error {
  constructor(codigo, mensagem) { super(mensagem); this.codigo = codigo; }
}
const exigir = (condicao, codigo, mensagem) => { if (!condicao) throw new ErroLudoteca(codigo, mensagem); };
export const exigirRecurso = (nome, flags) => exigir(ativa(nome, flags), 'desativado', 'Este recurso ainda não está disponível.');

const inteiroEm = (x, [min, max]) => Number.isInteger(x) && x >= min && x <= max;
const assentoDe = (sala, usuario) => sala.assentos.findIndex((a) => a.usuario === usuario);

/** Abre uma sala. `convite` é sorteado por quem chama; só o seu hash deve ir ao banco. */
export function criarSala({ id, jogo, visibilidade = 'privada', vagas = 2, tempo = null }, membro, agora, flags) {
  exigirRecurso('MULTIPLAYER_ENABLED', flags);
  exigir(Object.hasOwn(VAGAS, jogo), 'invalido', 'Jogo desconhecido.');
  exigir(['publica', 'privada'].includes(visibilidade), 'invalido', 'Visibilidade desconhecida.');
  exigir(inteiroEm(vagas, VAGAS[jogo]), 'invalido', 'Número de lugares inválido.');
  exigir(tempo === null || (jogo === 'xadrez' && inteiroEm(tempo.base, TEMPO.base) && inteiroEm(tempo.inc, TEMPO.inc)), 'invalido', 'Controle de tempo inválido.');
  return { protocolo: PROTOCOLO, id, jogo, visibilidade, vagas, tempo: tempo && { base: tempo.base, inc: tempo.inc }, anfitriao: membro.id, convidados: [], estado: 'aberta', versao: 1, criada: agora,
    assentos: [{ usuario: membro.id, nome: membro.nome, visto: agora }], partida: null, registro: [] };
}

/* ---------- Comandos ---------- */
const relogiosAgora = (p, agora) => (p.relogio ? { ...p.relogio, [p.vez]: Math.max(0, p.relogio[p.vez] - (agora - p.desde)) } : null);
const encerrar = (sala, resultado, motivo) => ({ ...sala, estado: 'fim', partida: { ...sala.partida, resultado, motivo } });
/** Cor do membro no xadrez: o assento 0 joga com as brancas. */
const corDe = (i) => (i === 0 ? 'w' : 'b');

const COMANDOS = {
  entrar(sala, _, { membro, agora }) {
    exigir(sala.estado === 'aberta', 'fechada', 'A partida já começou.');
    if (assentoDe(sala, membro.id) >= 0) return sala;
    exigir(sala.visibilidade === 'publica' || sala.convidados.includes(membro.id) || membro.convidado === true, 'sem-convite', 'Esta sala exige convite.');
    exigir(sala.assentos.length < sala.vagas, 'cheia', 'A sala está cheia.');
    return { ...sala, assentos: [...sala.assentos, { usuario: membro.id, nome: membro.nome, visto: agora }] };
  },
  convidar(sala, { usuario }, { membro }) {
    exigir(sala.anfitriao === membro.id, 'proibido', 'Só quem abriu a sala convida.');
    exigir(typeof usuario === 'string' && usuario.length <= 64 && sala.convidados.length < 20, 'invalido', 'Convite inválido.');
    return sala.convidados.includes(usuario) ? sala : { ...sala, convidados: [...sala.convidados, usuario] };
  },
  sair(sala, _, { membro }) {
    exigir(sala.estado !== 'jogo', 'em-jogo', 'Durante a partida, use a desistência.');
    const assentos = sala.assentos.filter((a) => a.usuario !== membro.id);
    return assentos.length ? { ...sala, assentos, anfitriao: sala.anfitriao === membro.id ? assentos[0].usuario : sala.anfitriao } : { ...sala, assentos, estado: 'fim' };
  },
  iniciar(sala, _, { membro, agora, inteiro }) {
    exigir(sala.anfitriao === membro.id, 'proibido', 'Só quem abriu a sala inicia.');
    exigir(sala.estado === 'aberta' && sala.assentos.length >= 2, 'invalido', 'Faltam jogadores.');
    const partida = sala.jogo === 'xadrez'
      ? { lances: [], tempos: [], vez: 'w', desde: agora, relogio: sala.tempo && { w: sala.tempo.base, b: sala.tempo.base } }
      : { mesa: novaMao(criarMesa({ jogadores: sala.assentos.map((a) => ({ id: a.usuario, nome: a.nome })) }), inteiro), desde: agora };
    // a contagem de ausência começa com a partida, não com a entrada na sala
    return { ...sala, estado: 'jogo', partida, assentos: sala.assentos.map((a) => ({ ...a, visto: agora })) };
  },
  lance(sala, { san }, { i, agora }) {
    exigir(sala.jogo === 'xadrez', 'invalido', 'Comando de outro jogo.');
    const p = sala.partida, cor = corDe(i);
    exigir(p.vez === cor, 'fora-da-vez', 'Não é a sua vez.');
    const relogio = relogiosAgora(p, agora), jogo = new Chess();
    for (const l of p.lances) jogo.move(l);
    if (relogio?.[cor] === 0) return encerrar({ ...sala, partida: { ...p, relogio } }, resultadoPorTempo(jogo.fen(), cor), 'tempo esgotado');
    let feito;
    try { feito = typeof san === 'string' && san.length <= 10 ? jogo.move(san) : null; } catch { feito = null; }
    exigir(feito, 'ilegal', 'Lance ilegal.');
    const nova = { ...sala, partida: { ...p, lances: [...p.lances, feito.san], tempos: [...p.tempos, agora - p.desde], vez: jogo.turn(), desde: agora,
      relogio: relogio && { ...relogio, [cor]: relogio[cor] + sala.tempo.inc } } };
    const fim = fimDeJogo(jogo);
    return fim ? encerrar(nova, fim.resultado, fim.motivo) : nova;
  },
  acao(sala, { jogada, ate }, { i, agora }) {
    exigir(sala.jogo === 'poker', 'invalido', 'Comando de outro jogo.');
    const { mesa } = sala.partida;
    exigir(mesa.fase === 'jogo' && mesa.vez === i, 'fora-da-vez', 'Não é a sua vez.');
    let nova;
    try { nova = agir(mesa, { tipo: jogada, ate }); } catch { nova = null; }
    exigir(nova, 'ilegal', 'Ação não permitida agora.');
    return { ...sala, partida: { ...sala.partida, mesa: nova, desde: agora } };
  },
  proxima(sala, _, { agora, inteiro }) {
    exigir(sala.jogo === 'poker' && sala.partida.mesa.fase === 'fim', 'invalido', 'A mão ainda não terminou.');
    return { ...sala, partida: { ...sala.partida, mesa: novaMao(sala.partida.mesa, inteiro), desde: agora } };
  },
  desistir(sala, _, { i }) {
    exigir(sala.jogo === 'xadrez', 'invalido', 'No poker, desista da mão.');
    return encerrar(sala, corDe(i) === 'w' ? '0-1' : '1-0', 'desistência');
  },
  /** Presença e reconexão: renova o assento e cobra os prazos de quem sumiu. */
  presenca(sala, _, { agora, i }) {
    if (sala.estado !== 'jogo') return sala;
    if (sala.jogo === 'poker') return cobrarVezDoPoker(sala, agora);
    const p = sala.partida, relogio = relogiosAgora(p, agora);
    if (relogio?.[p.vez] === 0) return encerrar({ ...sala, partida: { ...p, relogio } }, resultadoPorTempo(posicaoAtual(p), p.vez), 'tempo esgotado');
    const ausente = sala.assentos.findIndex((a, k) => k !== i && agora - a.visto > PRAZOS.abandono);
    return ausente < 0 ? sala : encerrar(sala, corDe(ausente) === 'w' ? '0-1' : '1-0', 'abandono');
  },
  denunciar(sala, { usuario, motivo }, { membro, agora }) {
    exigir(MOTIVOS_DE_DENUNCIA.includes(motivo) && usuario !== membro.id && assentoDe(sala, usuario) >= 0, 'invalido', 'Denúncia inválida.');
    if (sala.registro.some((r) => r.de === membro.id && r.sobre === usuario)) return sala;
    return { ...sala, registro: [...sala.registro, { tipo: 'denuncia', de: membro.id, sobre: usuario, motivo, quando: agora }] };
  },
};
const SO_EM_JOGO = ['lance', 'acao', 'proxima', 'desistir'];
const SEM_ASSENTO = ['entrar'];

function posicaoAtual(p) {
  const jogo = new Chess();
  for (const l of p.lances) jogo.move(l);
  return jogo.fen();
}
/** Quem não age no prazo passa, se puder; senão, desiste da mão. */
function cobrarVezDoPoker(sala, agora) {
  const { mesa, desde } = sala.partida;
  if (mesa.fase !== 'jogo' || agora - desde <= PRAZOS.acaoPoker) return sala;
  return { ...sala, partida: { ...sala.partida, mesa: agir(mesa, { tipo: acoesLegais(mesa).passar ? 'passar' : 'desistir' }), desde: agora } };
}

/**
 * Aplica um comando. `comando` = { tipo, versao, ...dados }: a versão deve ser a que o cliente viu, o que descarta
 * comandos repetidos ou atrasados. `contexto` = { membro: {id, nome, suspenso, convidado}, agora, flags, inteiro }, montado pelo servidor.
 */
export function aplicar(sala, comando, contexto) {
  const { membro, agora, flags } = contexto;
  exigirRecurso('MULTIPLAYER_ENABLED', flags);
  exigir(!membro.suspenso, 'suspenso', 'O acesso às partidas está suspenso.');
  exigir(Object.hasOwn(COMANDOS, comando?.tipo), 'invalido', 'Comando desconhecido.');
  const i = assentoDe(sala, membro.id);
  exigir(i >= 0 || SEM_ASSENTO.includes(comando.tipo), 'proibido', 'Você não está nesta sala.');
  if (SO_EM_JOGO.includes(comando.tipo)) {
    exigir(sala.estado === 'jogo', 'fora-de-jogo', 'Não há partida em andamento.');
    exigir(comando.versao === sala.versao, 'desatualizado', 'A sala mudou. Sincronize e tente de novo.');
  }
  const nova = COMANDOS[comando.tipo](sala, comando, { ...contexto, i });
  const assentos = nova.assentos.map((a) => (a.usuario === membro.id ? { ...a, visto: agora } : a));
  return { ...nova, assentos, versao: nova === sala ? sala.versao : sala.versao + 1 };
}

/* ---------- O que cada um pode ver ---------- */
/** Visão de um membro: sem cartas alheias, baralho, denúncias ou convidados. null para quem não participa. */
export function visaoDaSala(sala, usuario, agora) {
  const i = assentoDe(sala, usuario);
  if (i < 0) return null;
  const { registro: _r, convidados: _c, anfitriao, partida, assentos, ...publica } = sala;
  return { ...publica, eu: i, anfitriao: anfitriao === usuario, assentos: assentos.map((a) => ({ nome: a.nome, presente: agora - a.visto <= PRAZOS.presenca })),
    partida: !partida ? null : sala.jogo === 'poker' ? { mesa: semIdentidades(visaoDe(partida.mesa, i)), desde: partida.desde } : { lances: partida.lances, vez: partida.vez, relogio: sala.estado === 'jogo' ? relogiosAgora(partida, agora) : partida.relogio, resultado: partida.resultado, motivo: partida.motivo } };
}
const semIdentidades = (mesa) => ({ ...mesa, jogadores: mesa.jogadores.map(({ id: _, ...j }) => j) });
/** Entrada do lobby: só salas públicas, ainda abertas e com lugar. */
export const resumoDaSala = (s) => (s.visibilidade === 'publica' && s.estado === 'aberta' && s.assentos.length < s.vagas
  ? { id: s.id, jogo: s.jogo, vagas: s.vagas, ocupadas: s.assentos.length, tempo: s.tempo, anfitriao: s.assentos[0].nome } : null);

/* ---------- Integridade ---------- */
/**
 * Sinais para revisão humana numa partida de xadrez terminada; nunca punem sozinhos.
 * `precisao` vem de analisarPartida, executada depois do jogo.
 */
export function sinaisDeIrregularidade(sala, i, precisao) {
  const meus = sala.partida.tempos.filter((_, k) => k % 2 === i).slice(8);
  if (meus.length < 12) return [];
  const media = meus.reduce((s, t) => s + t, 0) / meus.length;
  const desvio = Math.sqrt(meus.reduce((s, t) => s + (t - media) ** 2, 0) / meus.length);
  return [...(precisao >= 97 ? ['precisao-incomum'] : []), ...(media > 2000 && desvio / media < .2 ? ['ritmo-uniforme'] : [])];
}
