// Funcionalidades coletivas da Ludoteca, desligadas na interface. O servidor tem as suas próprias chaves
// (supabase/functions/ludoteca e a tabela ludo_config): ligar só aqui não abre nada.
// Antes de mudar qualquer valor, siga docs/LUDOTECA-MULTIPLAYER.md.
export const FLAGS = Object.freeze({
  MULTIPLAYER_ENABLED: false,
  TOURNAMENTS_ENABLED: false,
  MATCHMAKING_ENABLED: false,
  COMMUNITY_RANKING_ENABLED: false,
});

/** Torneio, pareamento e ranking dependem do multiplayer: sozinhos, continuam desligados. */
export const ativa = (nome, flags = FLAGS) => flags.MULTIPLAYER_ENABLED === true && flags[nome] === true;
