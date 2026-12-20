// Questões próprias da prova de cada nível; as demais são sorteadas das aulas (progresso.js).
import { mc, numero } from '../../formas.js';

export const PROVAS = {
  p1: [
    mc('av-ordem', 'Qual destas combinações é a mais forte?', ['Flush', 'Sequência', 'Full house', 'Trinca'], 2, 'O full house supera o flush, que supera a sequência.'),
    mc('av-mesa', 'Quem vence?', ['A primeira mão', 'A segunda mão', 'Empate'], 2, 'A sequência do dez ao ás está toda na mesa, e ninguém a supera.', { mesa: 'Ah Kd Qs Jc Th', confere: { tipo: 'compara', maos: ['9c 9d', 'Ac 2s'] } }),
    mc('av-acoes', 'Há uma aposta na sua frente. Qual ação não é permitida?', ['Pagar', 'Passar', 'Aumentar', 'Desistir'], 1, 'Só se passa quando não há nada a pagar.'),
    mc('av-julgar', 'Para avaliar uma decisão no poker, observa-se:', ['Se a mão foi ganha', 'O que se sabia no momento e o resultado médio da escolha', 'O tamanho do pote', 'A reação do adversário'], 1, 'O resultado de uma mão isolada diz pouco.'),
    numero('av-aumento', 'O big blind é 20 e ninguém aumentou. Qual é o menor total para aumentar?', 40, 'fichas', 'O aumento mínimo é de um big blind: 20 + 20.'),
  ],
  p2: [
    numero('av-outs', 'Quantas cartas transformam este par em trinca de damas ou em dois pares com o valete?', 5, 'cartas', 'Duas damas fazem trinca, e três valetes fazem dois pares.', { mao: 'Qh Js', mesa: 'Qd 8c 3s', confere: { tipo: 'cartas', valores: 'QJ' } }),
    mc('av-regra4', 'Quando usar a multiplicação por 4?', ['Sempre no flop', 'Quando você verá turn e river sem pagar mais', 'Só no turn', 'No river'], 1, 'Se houver nova aposta no turn, o preço muda, e a chance relevante é a de uma carta.'),
    mc('av-posicao', 'Em qual posição se deve jogar a menor parte das mãos?', ['Botão', 'Meio', 'Início', 'Antes do botão'], 2, 'Há mais jogadores por falar, e você decide com menos informação.'),
    mc('av-dominacao', 'K T está dominada por:', ['9 9', 'K Q', 'A 2', '8 7 do mesmo naipe'], 1, 'Com um rei na mesa, as duas formam o mesmo par, e a dama desempata.'),
    numero('av-total', 'Quantas combinações diferentes de duas cartas um baralho permite?', 1326, 'combinações', '52 × 51 ÷ 2.'),
  ],
  p3: [
    numero('av-preco', 'O pote tem 90, e o adversário aposta 30. Qual é a chance mínima, em %, para pagar?', 20, '%', '30 ÷ 150 = 20%.', { margem: .5, confere: { tipo: 'preco', pote: 90, aposta: 30 } }),
    numero('av-blefe', 'O pote tem 75, e você blefa 25. Quantas vezes, em %, precisa funcionar?', 25, '%', '25 ÷ 100 = 25%.', { margem: .5, confere: { tipo: 'blefe', pote: 75, aposta: 25 } }),
    mc('av-turn', 'Turn: pote de 100, aposta de 100, e você tem 9 outs, sem ganhos futuros. O melhor é:', ['Pagar', 'Desistir', 'Pagar, se já pôs muito', 'Tanto faz'], 1, 'Nove em 46 são cerca de 20%, e o preço pede 33%.'),
    mc('av-valor', 'Você quer apostar no river. Que pergunta deve responder antes?', ['Quantas fichas me restam?', 'Que mãos piores pagariam?', 'Quantas mãos já joguei?', 'Quem deu as cartas?'], 1, 'Sem mãos piores que paguem, só resta a aposta como blefe.'),
    mc('av-multi', 'Por que blefar contra três adversários costuma ser ruim?', ['Porque é proibido', 'Porque basta um pagar para o blefe falhar', 'Porque o pote é menor', 'Porque a posição muda'], 1, 'As chances de desistência se multiplicam e caem depressa.'),
  ],
  p4: [
    numero('av-combos', 'Você tem A K. Quantas combinações de AK restam para o adversário, sem cartas na mesa?', 9, 'combinações', 'Três ases vezes três reis.'),
    numero('av-defesa', 'O adversário aposta o tamanho do pote. Que fração mínima das mãos, em %, você precisa defender?', 50, '%', 'Pote ÷ (pote + aposta) = 1/2.', { margem: .5, confere: { tipo: 'defesa', pote: 100, aposta: 100 } }),
    mc('av-faixa', 'Qual é a melhor forma de descrever a mão do adversário?', ['A mais provável', 'A pior para você', 'O conjunto de mãos com que ele agiria assim, com seus pesos', 'A última que ele mostrou'], 2, 'A decisão se calcula contra o conjunto inteiro.'),
    mc('av-equilibrio', 'Uma estratégia de equilíbrio garante:', ['O maior ganho contra qualquer um', 'Que o adversário não possa explorá-la', 'A vitória em toda sessão', 'Que o blefe nunca seja pago'], 1, 'O maior ganho contra um adversário fraco vem de explorá-lo.'),
    mc('av-sorte', 'Depois de perder cinco disputas como favorito, a chance de ganhar a próxima como favorito:', ['Aumenta', 'Diminui', 'Continua a mesma', 'Depende do naipe'], 2, 'Cada sorteio é independente dos anteriores.'),
  ],
  p5: [
    numero('av-indiferenca', 'Tabela do primeiro jogador: A contra A, +1; B contra B, +1; escolhas diferentes, −1. Com que chance, em %, ele deve jogar A?', 50, '%', '2p − 1 = 1 − 2p, logo p = 1/2.', { natureza: 'exato', margem: .5, confere: { tipo: 'conta', f: '100 / 2' } }),
    mc('av-kuhn', 'No poker de Kuhn, com que carta o segundo jogador às vezes blefa?', ['Valete', 'Dama', 'Rei', 'Nenhuma'], 0, 'O blefe vem com a pior carta, que nunca venceria no showdown.'),
    numero('av-polar', 'River, pote de 100, aposta de 50. Que parte das apostas, em %, pode ser blefe para deixar o adversário indiferente?', 25, '%', '50 ÷ 200 = 25%.', { natureza: 'exato', margem: .5, confere: { tipo: 'conta', f: '100 * 50 / (100 + 2 * 50)' } }),
    mc('av-monte-carlo', 'Quadruplicar o número de sorteios de uma simulação:', ['Divide a margem por quatro', 'Divide a margem por dois', 'Elimina o erro', 'Corrige a faixa suposta'], 1, 'A margem cai com a raiz do número de sorteios, e nada diz sobre as suposições.'),
    mc('av-garantia', 'A garantia de não ser explorado vale em que jogos?', ['Em todos', 'Nos de dois jogadores e soma zero', 'Só nos de seis jogadores', 'Nos que têm dinheiro'], 1, 'Com mais jogadores, seguir a sua parte de um equilíbrio não dá essa proteção.'),
  ],
  p6: [
    numero('av-arrependimento', 'Arrependimentos acumulados: desistir −2, pagar 3, aumentar 1. Com que chance, em %, se paga na próxima rodada?', 75, '%', 'Só os positivos contam: 3 ÷ 4.', { natureza: 'exato', margem: .5, confere: { tipo: 'conta', f: '100 * 3 / 4' } }),
    mc('av-solucao', 'A saída de um solver é uma solução aproximada:', ['Do Hold’em inteiro', 'Do jogo definido pelas faixas, apostas e fichas informadas', 'Do adversário real', 'De qualquer mesa'], 1, 'Mudando as entradas, muda o jogo resolvido.'),
    mc('av-oposto', 'Contra quem desiste demais no river, o ajuste é:', ['Blefar mais, na medida da evidência', 'Nunca blefar', 'Só pagar', 'Apostar apenas com a melhor mão'], 0, 'O erro dele torna o blefe barato. A evidência dá o tamanho do ajuste.'),
    mc('av-libratus', 'Vencer profissionais, como fez o Libratus, prova que o programa:', ['Resolveu o Hold’em sem limite', 'Tinha uma estratégia muito forte', 'Via as cartas', 'Não dependia de cálculo'], 1, 'Resolver o jogo é outra afirmação, e ela não foi demonstrada.'),
    mc('av-progresso', 'Que medida de um mês diz mais sobre o seu progresso?', ['O saldo de fichas', 'A parte das decisões que se sustentam na revisão', 'O maior pote ganho', 'O número de sessões'], 1, 'O saldo curto é quase todo acaso.'),
  ],
};
