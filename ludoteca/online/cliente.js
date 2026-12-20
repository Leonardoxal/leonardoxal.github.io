// Cliente das partidas entre membros. DESLIGADO: nenhuma tela o importa, e com a chave desligada ele não abre conexão.
// O transporte é injetado: `enviar(corpo)` chama a função do Supabase; `assinar(sala, aviso)` escuta o canal e devolve o cancelamento.
import { exigirRecurso } from './servidor.js';
import { FLAGS } from '../flags.js';

const PULSO = 20_000;
const ESPERAS = [1000, 2000, 5000, 10_000, 20_000]; // ms entre tentativas de reconexão
const SEM_REPETICAO = ['desativado', 'suspenso', 'proibido'];

/**
 * Liga-se a uma sala e a mantém em dia. O canal só avisa que algo mudou: o estado vem sempre do servidor, na visão de quem pede.
 * @returns {{ comandar: (comando: object) => Promise<object>, fechar: () => void }}
 */
export function conectar({ sala, enviar, assinar, aoMudar, aoCair, flags = FLAGS, agendar = setTimeout, cancelar = clearTimeout }) {
  exigirRecurso('MULTIPLAYER_ENABLED', flags);
  let atual = null, aberta = true, falhas = 0, relogio = null;
  const receber = (visao) => {
    // respostas podem chegar fora de ordem: uma versão antiga não substitui a nova
    if (!aberta || (atual && visao.versao < atual.versao)) return atual;
    falhas = 0;
    atual = visao;
    aoMudar(visao);
    return visao;
  };
  const sincronizar = async () => {
    cancelar(relogio);
    try {
      receber(await enviar({ tipo: 'presenca', sala }));
      if (aberta) relogio = agendar(sincronizar, PULSO);
    } catch (e) {
      if (!aberta) return;
      const definitivo = SEM_REPETICAO.includes(e.codigo);
      aoCair?.({ erro: e, definitivo });
      if (definitivo) fechar(); else relogio = agendar(sincronizar, ESPERAS[Math.min(falhas++, ESPERAS.length - 1)]);
    }
  };
  const desligar = assinar(sala, sincronizar);
  function fechar() { aberta = false; cancelar(relogio); desligar(); }
  sincronizar();
  return {
    async comandar(comando) {
      try { return receber(await enviar({ ...comando, sala, versao: atual?.versao })); } catch (e) {
        if (e.codigo === 'desatualizado') await sincronizar();
        throw e;
      }
    },
    fechar,
  };
}
