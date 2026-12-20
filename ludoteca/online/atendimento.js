// Pedidos do multiplayer, do lado do servidor. DESLIGADO: ver flags.js e docs/LUDOTECA-MULTIPLAYER.md.
// O banco é injetado, para que a mesma lógica rode na função do Supabase e nos testes. Contrato do banco:
//   ler(id) → sala|null · criar(sala, hash) · gravar(sala, versaoAnterior) → bool · hashDoConvite(id) · publicas() → salas
//   membro(id) → {id,nome,suspenso,pontos,partidas}|null · pontuar(id, classificacao)
//   fila() · entrarNaFila(item) · retirarDaFila([ids]) → bool · criarTorneio(t) · torneio(id) · avisar(salaId, versao)
import { aplicar, criarSala, ErroLudoteca, exigirRecurso, resumoDaSala, visaoDaSala } from './servidor.js';
import { atualizarClassificacao, parear, rodadas, tabela } from './competicao.js';
import { ativa } from '../flags.js';

const PLACAR = { '1-0': 1, '1/2-1/2': .5, '0-1': 0 };
const recusar = (codigo, mensagem) => { throw new ErroLudoteca(codigo, mensagem); };

async function abrirSala(opcoes, dono, ctx, outro) {
  const { banco, agora, flags } = ctx;
  const convite = ctx.sortear();
  let sala = criarSala({ ...opcoes, id: ctx.sortear() }, dono, agora, flags);
  if (outro) sala = { ...aplicar(sala, { tipo: 'entrar' }, { ...ctx, membro: { ...outro, convidado: true } }), classificada: true };
  await banco.criar(sala, await ctx.hash(convite));
  return { sala, convite };
}

const PEDIDOS = {
  async lobby(_, { banco }) { return { salas: (await banco.publicas()).map(resumoDaSala).filter(Boolean) }; },
  async criar({ jogo, visibilidade, vagas, tempo }, ctx) {
    const { sala, convite } = await abrirSala({ jogo, visibilidade, vagas, tempo }, ctx.membro, ctx);
    return { ...visaoDaSala(sala, ctx.membro.id, ctx.agora), convite };
  },
  async fila({ tempo }, ctx) {
    const { banco, membro, agora, flags } = ctx;
    exigirRecurso('MATCHMAKING_ENABLED', flags);
    await banco.entrarNaFila({ usuario: membro.id, pontos: membro.pontos, desde: agora, tempo: JSON.stringify(tempo ?? null) });
    const par = parear(await banco.fila(), agora, flags).find((p) => p.includes(membro.id));
    // retirar os dois de uma vez é o que impede dois pedidos simultâneos de formar o mesmo par
    if (!par || !(await banco.retirarDaFila(par))) return { esperando: true };
    const outro = await banco.membro(par.find((id) => id !== membro.id));
    const { sala } = await abrirSala({ jogo: 'xadrez', tempo: tempo ?? null }, membro, ctx, outro);
    const iniciada = aplicar(sala, { tipo: 'iniciar' }, ctx);
    await banco.gravar(iniciada, sala.versao);
    return visaoDaSala(iniciada, membro.id, agora);
  },
  async 'criar-torneio'({ participantes, tempo }, ctx) {
    exigirRecurso('TOURNAMENTS_ENABLED', ctx.flags);
    if (!Array.isArray(participantes) || !participantes.every((p) => typeof p === 'string')) recusar('invalido', 'Participantes inválidos.');
    const calendario = rodadas(participantes, ctx.flags); // confere a quantidade antes de consultar o banco
    const membros = new Map(await Promise.all(participantes.map(async (id) => [id, await ctx.banco.membro(id)])));
    if ([...membros.values()].some((m) => !m || m.suspenso)) recusar('invalido', 'Há participante sem acesso às partidas.');
    const jogos = [];
    for (const [rodada, pares] of calendario.entries()) {
      for (const [brancas, pretas] of pares.filter((p) => !p.includes(null))) {
        const { sala } = await abrirSala({ jogo: 'xadrez', tempo: tempo ?? null }, membros.get(brancas), ctx, membros.get(pretas));
        jogos.push({ rodada: rodada + 1, sala: sala.id, brancas, pretas });
      }
    }
    const torneio = { id: ctx.sortear(), organizador: ctx.membro.id, participantes, jogos, criado: ctx.agora };
    await ctx.banco.criarTorneio(torneio);
    return { id: torneio.id, jogos: jogos.length };
  },
  async torneio({ id }, { banco, membro, flags }) {
    exigirRecurso('TOURNAMENTS_ENABLED', flags);
    const t = typeof id === 'string' ? await banco.torneio(id) : null;
    if (!t || !(t.organizador === membro.id || t.participantes.includes(membro.id))) recusar('proibido', 'Torneio não encontrado.');
    const salas = await Promise.all(t.jogos.map((j) => banco.ler(j.sala)));
    const nomes = new Map(await Promise.all(t.participantes.map(async (p) => [p, (await banco.membro(p))?.nome ?? 'Membro'])));
    const feitos = t.jogos.flatMap((j, k) => (salas[k]?.partida?.resultado ? [{ ...j, placar: PLACAR[salas[k].partida.resultado] }] : []));
    return { tabela: tabela(t.participantes, feitos).map(({ participante, ...r }) => ({ nome: nomes.get(participante), ...r })),
      jogos: t.jogos.map((j, k) => ({ rodada: j.rodada, brancas: nomes.get(j.brancas), pretas: nomes.get(j.pretas), resultado: salas[k]?.partida?.resultado ?? null,
        ...([j.brancas, j.pretas].includes(membro.id) ? { sala: j.sala } : {}) })) };
  },
};

/** Xadrez classificado que acabou agora: atualiza os dois. A trava de versão garante que só um pedido chegue aqui. */
async function classificar(antes, depois, { banco, flags }) {
  if (!ativa('COMMUNITY_RANKING_ENABLED', flags) || !depois.classificada || antes.estado !== 'jogo' || depois.estado !== 'fim') return;
  const [a, b] = await Promise.all(depois.assentos.map((s) => banco.membro(s.usuario)));
  if (!a || !b) return;
  const [na, nb] = atualizarClassificacao(a, b, PLACAR[depois.partida.resultado], flags);
  await Promise.all([banco.pontuar(a.id, na), banco.pontuar(b.id, nb)]);
}

async function comandar({ sala: id, convite, ...comando }, ctx) {
  const { banco, membro, agora } = ctx;
  const sala = typeof id === 'string' ? await banco.ler(id) : null;
  if (!sala) recusar('inexistente', 'Sala não encontrada.');
  const convidado = comando.tipo === 'entrar' && typeof convite === 'string' && (await ctx.hash(convite)) === (await banco.hashDoConvite(id));
  const nova = aplicar(sala, comando, { ...ctx, membro: { ...membro, convidado } });
  if (!(await banco.gravar(nova, sala.versao))) recusar('desatualizado', 'A sala mudou. Sincronize e tente de novo.');
  await classificar(sala, nova, ctx);
  if (nova.versao !== sala.versao) await banco.avisar(id, nova.versao);
  return visaoDaSala(nova, membro.id, agora) ?? { id, saiu: true };
}

/**
 * Atende um pedido já autenticado. `ctx` = { membro, banco, agora, flags, sortear: () => string, hash: (texto) => Promise<string> }.
 * As chaves são conferidas antes de qualquer leitura do banco.
 */
export async function atender(corpo, ctx) {
  exigirRecurso('MULTIPLAYER_ENABLED', ctx.flags);
  if (!ctx.membro) recusar('proibido', 'Acesso restrito aos membros autorizados.');
  if (ctx.membro.suspenso) recusar('suspenso', 'O acesso às partidas está suspenso.');
  if (!corpo || typeof corpo.tipo !== 'string') recusar('invalido', 'Pedido inválido.');
  return Object.hasOwn(PEDIDOS, corpo.tipo) ? PEDIDOS[corpo.tipo](corpo, ctx) : comandar(corpo, ctx);
}
