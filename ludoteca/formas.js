// Construtores dos dados de aula, comuns às duas escolas.
//
// Aula: { id, titulo, minutos, area, prerequisitos[], objetivos[], teoria[], pratica, erros[], resumo, exercicios[], reflexao, dominio[], fontes[] }
// - area: chave de AREAS do currículo; liga a aula aos indicadores e às recomendações.
// - reflexao: { pergunta, fen? | mao?, mesa?, criterios[], modelo }: o estudante escreve o raciocínio antes de ver o modelo.
// - dominio: o que se deve conseguir fazer sem ajuda. A regra numérica (80% e duas confirmações) é igual para todas.
// - teoria[].natureza e exercicio.natureza (poker): 'exato', 'simulacao' ou 'modelo'.
//
// Exercícios: mc (escolha), casas (marcar casas), lance (jogar no tabuleiro) e numero (resposta numérica com margem).
// Em `linha`, os lances do estudante alternam com as respostas; "a|b" aceita alternativas, e qualquer mate vale quando a
// solução é mate. `porRegra`: o enunciado pede um lance determinado, que pode não ser o único bom.
// Nos dados de xadrez os lances usam a notação do chess.js (K Q R B N); nos textos e na tela, a portuguesa (R D T B C).
// `confere` (poker) declara a conta do gabarito, refeita por app/tests/ludoteca.test.mjs.
export const mc = (id, enunciado, opcoes, correta, explicacao, extra) => ({ id, tipo: 'mc', enunciado, opcoes, correta, explicacao, ...extra });
export const lance = (id, fen, linha, enunciado, explicacao, extra) => ({ id, tipo: 'lance', fen, linha, enunciado, explicacao, ...extra });
export const casas = (id, fen, origem, lista, enunciado, explicacao) => ({ id, tipo: 'casas', fen, origem, casas: lista.split(' '), enunciado, explicacao });
export const numero = (id, enunciado, resposta, unidade, explicacao, extra) => ({ id, tipo: 'numero', enunciado, resposta, unidade, explicacao, ...extra });
export const INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/** Troca os ids do plano de cada nível pelas aulas e junta a prova. Um id sem aula é erro: nada de aula vazia no percurso. */
export function montarNiveis(plano, aulas, provas) {
  const porId = new Map(aulas.map((a) => [a.id, a]));
  return plano.map((n) => ({ ...n, avaliacao: provas[n.id], aulas: n.aulas.map((id) => {
    if (!porId.has(id)) throw new Error(`Aula do plano sem conteúdo: ${id}`);
    return porId.get(id);
  }) }));
}
