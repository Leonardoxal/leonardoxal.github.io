// Novo aumento antes do flop e relação entre fichas e pote. Sempre com fichas virtuais, nunca dinheiro.
import { mc, numero } from '../../formas.js';

const exato = { natureza: 'exato' };
const conta = (f, margem) => ({ ...exato, margem, confere: { tipo: 'conta', f } });

export default [
  {
    id: 'p-novo-aumento', titulo: 'O novo aumento antes do flop', minutos: 45, area: 'adversarios', prerequisitos: ['p-big-blind', 'p-combinatoria', 'p-blefe'],
    objetivos: ['Calcular quantas desistências pagam um novo aumento.', 'Usar cartas bloqueadoras para escolher blefes.', 'Responder a quem aumenta de novo contra você.'],
    teoria: [
      { titulo: 'O que se ganha', natureza: 'exato', texto: ['Alguém aumenta para 2,5 big blinds. Com os blinds, há 4 no pote. Você aumenta de novo, para 8, sem ter nada posto: arrisca 8 para ganhar 4. Se nunca vencesse quando pago, precisaria de 8 ÷ 12 = 66,7% de desistências.', 'Na prática, a sua mão ainda vence algumas vezes quando é paga, e o número exigido cai. Por isso se preferem, como blefe, mãos que jogam bem depois, e não as piores de todas.'] },
      { titulo: 'Cartas que bloqueiam', natureza: 'exato', texto: ['Suponha que ele só continue com AA, KK, QQ e AK: 6 + 6 + 6 + 16 = 34 combinações. Se você tem um ás, AA cai para 3 e AK para 12: total de 27, um quinto a menos. O ás na sua mão torna a desistência mais provável.', 'A♠ 5♠ é o exemplo clássico: tira combinações fortes dele e, contra K♥ K♦, ainda vence 33,6% das vezes.'] },
      { titulo: 'Valor, e contra quem', natureza: 'simulacao', texto: ['Contra as 5% melhores mãos, A♥ K♦ vence perto de 47%; T♥ T♣, 38%; K♦ Q♦, 34%; A♥ J♣, 32%. Contra as 20% melhores, os mesmos números passam a cerca de 60%, 59%, 50% e 53%. A ordem das mãos é a da fórmula de Chen, que é aproximada.', 'O novo aumento por valor depende, portanto, das mãos com que ele paga. Contra quem só continua com as melhores, TT deixa de ser valor, AK fica perto da igualdade, e pagar o primeiro aumento é melhor.'] },
    ],
    pratica: { titulo: 'Três respostas a um aumento', introducao: 'O penúltimo assento aumenta para 2,5 big blinds. Você está no botão, com cem.', passos: [{ mao: 'As 5s', texto: 'Blefe possível: bloqueia AA e AK, e tem flush e sequência por fazer. Só funciona contra quem desiste. Contra quem paga tudo, é melhor só pagar ou desistir.' }, { mao: 'Kd Qd', texto: 'Boa demais para virar blefe, fraca contra a faixa que continua. Pagar com posição mantém no pote as mãos piores que ela domina.' }, { mao: 'Ah Kd', texto: 'Aumente. Está bem contra a faixa com que ele abriu e bloqueia AA e KK. Se só for paga pelas melhores mãos, fica perto da igualdade, e o ganho vem das desistências. Se ele aumentar outra vez, a conta recomeça com uma faixa mais estreita.' }] },
    erros: ['Aumentar de novo como blefe contra quem nunca desiste.', 'Usar para isso mãos médias que renderiam mais pagando.', 'Esquecer que, depois do novo aumento, a faixa que resta é muito mais forte.'],
    resumo: 'Conte as desistências necessárias, prefira blefes que bloqueiam e meça o valor contra a faixa que paga.',
    exercicios: [
      numero('botao', 'Há 4 big blinds no pote, e você aumenta para 8 sem ter nada posto. Que frequência de desistência empata, se nunca vencer quando pago, em %?', 66.7, '%', '8 ÷ (8 + 4) = 66,7%.', conta('100 * 8 / 12', .8)),
      numero('do-blind', 'Mesmo pote de 4, mas você está no big blind, com 1 já posto, e aumenta para 10. Que frequência empata, em %?', 69.2, '%', 'Arrisca mais 9 para ganhar 4: 9 ÷ 13 = 69,2%. O 1 já está no pote.', conta('100 * 9 / 13', .8)),
      numero('bloqueio', 'Ele continua só com AA, KK e AK. Você tem um ás. Quantas combinações restam?', 21, 'combinações', 'AA: 3. KK: 6. AK: 3 × 4 = 12. Total: 21, contra 28 sem o bloqueio.', conta('C(3, 2) + C(4, 2) + 3 * 4', .1)),
      numero('pagar', 'Você aumentou para 2,5, e o botão aumentou para 8; os blinds, 0,5 e 1, desistiram. De que chance precisa para pagar, em %?', 31.4, '%', 'Paga 5,5 para disputar 2,5 + 8 + 1,5 + 5,5 = 17,5: 31,4%.', conta('100 * 5.5 / 17.5', .7)),
      mc('qual', 'Qual destas mãos serve melhor como blefe num novo aumento?', ['7♦ 2♣', 'A♠ 4♠', 'J♥ J♣', 'K♦ J♣'], 1, 'Bloqueia AA e AK e tem recursos quando é paga. JJ é forte demais para virar blefe, e 72 nada bloqueia nem melhora.'),
      mc('paga-tudo', 'O adversário nunca desiste diante de um novo aumento. O ajuste correto é:', ['Blefar mais', 'Aumentar só por valor, com uma faixa mais larga de mãos boas', 'Nunca aumentar', 'Aumentar com tudo'], 1, 'Sem desistências, o blefe perde. Em troca, mãos boas recebem pagamento de mãos piores.'),
    ],
    reflexao: { pergunta: 'Você aumentou com esta mão no botão para 2,5, o small blind desistiu, e o big blind aumentou de novo para 10. O que precisa saber antes de decidir entre pagar e desistir?', mao: 'Qs Js', criterios: ['Calculei o preço.', 'Descrevi duas faixas possíveis para ele.', 'Considerei a posição e as fichas que restam.'], modelo: 'Pago mais 7,5 para disputar 20,5: 36,6%. Se ele só faz isso com pares altos e AK, não chego lá com folga, e desisto. Se também blefa com ases baixos do mesmo naipe, QJ está bem, tenho posição e muitas fichas para ganhar quando acerto. Sem observações, sigo o meio: pago contra tamanho menor e desisto contra este.' },
    dominio: ['Calcular a desistência necessária para qualquer novo aumento.', 'Justificar um blefe antes do flop pelas cartas que ele bloqueia.'],
    fontes: ['acevedo', 'harrington', 'chen'],
  },
  {
    id: 'p-pote-grande', titulo: 'Fichas e pote: quando já não se volta atrás', minutos: 40, area: 'decisao', prerequisitos: ['p-novo-aumento', 'p-tamanhos'],
    objetivos: ['Calcular a relação entre fichas e pote no flop.', 'Saber que mãos merecem todas as fichas em cada caso.', 'Planejar desde antes do flop o tamanho do pote.'],
    teoria: [
      { titulo: 'A relação', natureza: 'exato', texto: ['Divida as fichas que restam, do menor dos dois, pelo pote no flop. Com cem big blinds, um aumento para 2,5 pago pelo big blind deixa 5,5 no pote, com o small blind que desistiu, e 97,5 atrás: relação de 17,7.', 'Se dois jogadores fora dos blinds chegaram a 8 cada um, com um novo aumento, o pote tem 17,5 e restam 92: 5,3. Com um terceiro aumento, para 20, o pote é de 41,5 e restam 80: 1,9. A mesma mão passa a valer coisas diferentes.'] },
      { titulo: 'O preço de ir até o fim', natureza: 'exato', texto: ['Se ele aposta tudo no flop, você paga s para disputar 1 + 2s, sendo s a relação. Com s = 1, precisa de 33,3%; com 2, de 40%; com 5, de 45,5%; com 17, de 48,6%.', 'Com relação baixa, um par alto costuma ter chance bastante. Com relação alta, quem aposta tudo costuma ter muito mais do que um par. O preço muda pouco; a faixa dele muda muito.'] },
      { titulo: 'Escolher a mão para o pote', natureza: 'modelo', texto: ['Cartas altas e pares grandes gostam de relação baixa: fazem um par bom e querem terminar logo. Pares pequenos e cartas ligadas do mesmo naipe gostam de relação alta: acertam pouco, mas ganham muito quando acertam.', 'É uma orientação, e não uma regra. Serve para decidir, antes do flop, se convém aumentar o pote ou mantê-lo pequeno.'] },
    ],
    pratica: { titulo: 'O mesmo flop, dois potes', introducao: 'Você tem A♠ Q♠. O flop vem Q♦ 8♥ 3♣.', passos: [{ mao: 'As Qs', mesa: 'Qd 8h 3c', texto: 'Relação de 5, num pote com novo aumento. Duas apostas um pouco maiores que o pote, ou três de cerca de 60%, põem tudo. Com par alto e a melhor carta ao lado, está bem chegar lá contra a maioria.' }, { mao: 'As Qs', mesa: 'Qd 8h 3c', texto: 'Relação de 17, num pote simples. Aposte por valor, mas o plano é um pote médio. Seriam precisas três apostas maiores que o pote para pôr tudo, e quem as paga tem, muitas vezes, dois pares ou trinca.' }, { mao: 'As Qs', mesa: 'Qd 8h 3c', texto: 'Se no segundo caso ele aumentar duas vezes, reveja. Não é que AQ tenha piorado: é que a faixa dele ficou estreita.' }] },
    erros: ['Decidir no turn se a mão vale todas as fichas, quando a conta já podia ser feita no flop.', 'Pôr cem big blinds no meio com um par só, contra quem não blefa.', 'Pagar um novo aumento com par pequeno e poucas fichas atrás.'],
    resumo: 'Divida fichas por pote no flop. Baixa: pares altos bastam. Alta: um par pede cautela.',
    exercicios: [
      numero('relacao', 'O pote no flop é de 12 big blinds, e restam 60 a cada um. Qual é a relação entre fichas e pote?', 5, 'vezes', '60 ÷ 12 = 5.', conta('60 / 12', .1)),
      numero('novo', 'Vocês começaram com 40 big blinds. Você aumentou, o botão aumentou para 8, você pagou, e os blinds, 0,5 e 1, desistiram. Qual é a relação no flop?', 1.83, 'vezes', 'Pote de 17,5; restam 32: 1,83.', conta('32 / 17.5', .05)),
      numero('tudo', 'Com relação 3, ele aposta tudo no flop. De que chance você precisa, em %?', 42.9, '%', '3 ÷ 7 = 42,9%.', conta('100 * 3 / 7', .6)),
      numero('tres', 'Relação 13 e três rodadas. Que fração constante do pote põe todas as fichas, em %?', 100, '%', '1 + 2 × 13 = 27; a raiz cúbica é 3; (3 − 1) ÷ 2 = 1: o pote inteiro em cada rodada.', conta('100 * (Math.cbrt(1 + 26) - 1) / 2', 1)),
      mc('par-pequeno', 'Com qual relação o par de quatros rende mais, na tentativa da trinca?', ['1', '3', '15', 'É indiferente'], 2, 'Acerta uma vez em oito e meia. Só fichas abundantes atrás pagam as tentativas perdidas.'),
      mc('plano', 'Relação 1,5 no flop, e você tem um par alto. Ele aposta meio pote. Sem outra informação, o plano é:', ['Pagar e desistir no turn', 'Estar disposto a pôr todas as fichas', 'Desistir já', 'Pagar e pedir para ver as cartas'], 1, 'Pagar agora e desistir depois, com o pote já tão grande, costuma ser o pior dos caminhos.'),
    ],
    reflexao: { pergunta: 'Reveja uma mão jogada neste site em que o pote ficou grande. Qual era a relação no flop? A decisão de pôr as fichas foi tomada ali ou só no fim?', criterios: ['Calculei a relação com os números da mão.', 'Disse em que momento a decisão aconteceu.', 'Escrevi o que teria planejado.'], modelo: 'Exemplo: “O pote era de 60, e eu tinha 300: relação 5. Paguei no flop e no turn com par médio, sem plano, e desisti no river diante da última aposta. Entreguei boa parte das fichas sem ver o fim. Com relação 5 e par médio, o plano devia ser pagar uma vez e parar.”' },
    dominio: ['Calcular a relação antes de agir no flop.', 'Dizer, para cada mão, até onde ela quer ir.'],
    fontes: ['acevedo', 'harrington', 'chen'],
  },
];
