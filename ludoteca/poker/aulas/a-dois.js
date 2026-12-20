// O jogo a dois, que encerra todo torneio. Sempre com fichas virtuais, nunca dinheiro.
import { mc, numero } from '../../formas.js';

const exato = { natureza: 'exato' };
const conta = (f, margem) => ({ ...exato, margem, confere: { tipo: 'conta', f } });

export default [
  {
    id: 'p-a-dois', titulo: 'O jogo a dois', minutos: 45, area: 'adversarios', prerequisitos: ['p-big-blind', 'p-fichas-curtas', 'p-icm'],
    objetivos: ['Conhecer a ordem das ações quando restam dois.', 'Ampliar as faixas com base em contas, e não em coragem.', 'Adaptar-se a um único adversário sem concluir depressa.'],
    teoria: [
      { titulo: 'Posição e blinds', natureza: 'exato', texto: ['Com dois jogadores, o botão põe o small blind. Ele fala primeiro antes do flop e por último em todas as outras rodadas. Tem, portanto, a posição na parte mais cara da mão.', 'Cada um paga um blind em toda mão: 1,5 big blind a cada duas. Com 15 big blinds, sem jogar, restam vinte mãos. Esperar cartas boas é um plano que se esgota depressa.'] },
      { titulo: 'Quase toda mão é jogável', natureza: 'simulacao', texto: ['Contra duas cartas quaisquer, Q♥ 5♦ vence perto de 50% das vezes; K♦ 7♣, 55%; A♥ 2♣, 55%; 5♠ 5♦, 61%. Até 7♣ 2♦ vence 35%. Uma mão média a nove é uma mão boa a dois.', 'Do botão, aumentar para 2 big blinds custa mais 1,5 para ganhar 1,5: basta que o outro desista metade das vezes, mesmo sem contar as mãos que você ainda vence. Por isso o botão joga a grande maioria das mãos.'] },
      { titulo: 'A dois não há pressão de colocação', natureza: 'modelo', texto: ['Quando restam dois, a pior colocação possível já está garantida para ambos. O que sobra é a diferença entre o primeiro e o segundo, e o valor das fichas volta a ser proporcional. As decisões se calculam em fichas, como no começo do torneio.', 'É o contrário da fase anterior. Quem continua jogando com a prudência de antes entrega blinds sem perceber.'] },
    ],
    pratica: { titulo: 'Quatro mãos seguidas', introducao: 'Vocês têm 25 big blinds cada um.', passos: [{ mao: 'Qh 5d', texto: 'No botão. A nove, seria desistência imediata. A dois, aumente para 2: se ele desiste metade das vezes, já empata, e você terá posição.' }, { mao: 'Js 8s', texto: 'No big blind, contra um aumento para 2. Paga 1 para disputar 4: precisa de 25%. Contra a metade melhor das mãos, vence perto de 45%. Pague.' }, { mao: '7c 2d', texto: 'No big blind, contra o mesmo aumento. Vence perto de 30% no papel, mas sem posição e sem projetos realiza muito menos. Desista sem pena: ampliar a faixa não é jogar tudo.' }, { mao: 'Js 8s', mesa: 'Jd 6c 3h', texto: 'O mesmo J8 no flop. A nove, um par de valetes com carta média pede cautela. A dois, é uma mão forte: aposte por valor.' }] },
    erros: ['Esperar cartas de mesa cheia.', 'Esquecer que o botão fala primeiro antes do flop.', 'Mudar toda a estratégia por causa de três mãos.'],
    resumo: 'Posição no botão, faixas largas, contas em fichas e paciência para conhecer o adversário.',
    exercicios: [
      numero('duracao', 'A dois, com 12 big blinds e sem jogar nenhuma mão, quantas mãos restam, em média?', 16, 'mãos', 'Cada mão custa, em média, 0,75 big blind: 12 ÷ 0,75 = 16.', conta('12 / .75', .5)),
      numero('roubo', 'No botão, com 0,5 já posto, você aumenta para 3. Que frequência de desistência empata, sem contar as vezes em que vence depois, em %?', 62.5, '%', 'Arrisca mais 2,5 para ganhar 1,5: 2,5 ÷ 4 = 62,5%. Compare com os 50% do aumento para 2.', conta('100 * 2.5 / 4', .8)),
      numero('defesa', 'O botão aumenta para 3. De que chance o big blind precisa para pagar, em %?', 33.3, '%', 'Paga 2 para disputar 3 + 1 + 2 = 6: 33,3%.', conta('100 * 2 / 6', .7)),
      numero('as', 'Você não tem ás. Qual é a chance de o único adversário ter ao menos um, em %?', 15.5, '%', '1 − C(46, 2) ÷ C(50, 2) = 15,5%. Um ás qualquer vale muito mais a dois do que a nove.', conta('100 * (1 - C(46, 2) / C(50, 2))', .8)),
      mc('ordem', 'A dois, quem fala primeiro depois do flop?', ['O botão', 'O big blind', 'Quem aumentou', 'Quem tem mais fichas'], 1, 'O botão fala primeiro só antes do flop. Depois, tem a vantagem de falar por último.'),
      mc('leitura', 'Nas cinco primeiras mãos, o adversário aumentou sempre no botão. O que concluir?', ['Que ele blefa sempre', 'Que talvez aumente muito, o que a dois é normal; convém defender um pouco mais e continuar observando', 'Que só tem mãos fortes', 'Nada, e nunca se deve adaptar'], 1, 'São duas ou três oportunidades no botão. É um indício, e coincide com a boa estratégia.'),
    ],
    reflexao: { pergunta: 'Você chegou a dois com metade das fichas do adversário, que aumenta em quase todo botão. Escreva um plano para as próximas vinte mãos: o que muda na sua defesa, e em que momento apostaria tudo?', criterios: ['Calculei quantos big blinds e quantas mãos tenho.', 'Escolhi mãos concretas para resistir, e não “mais mãos”.', 'Previ o que faria se ele mudasse de conduta.'], modelo: 'Tenho 15 big blinds: vinte mãos sem jogar. Contra aumentos frequentes, pago com cartas ligadas e figuras do mesmo naipe e aposto tudo com ases, pares e reis bons, porque ele não pode pagar com a maioria do que abre. No meu botão, aumento para 2 com quase tudo. Se ele passar a desistir menos, deixo de apostar tudo com ases fracos e espero ser pago por mãos piores.' },
    dominio: ['Ajustar a faixa de abertura ao número de jogadores.', 'Explicar por que a pressão de colocação some quando restam dois.'],
    fontes: ['harrington', 'acevedo', 'malmuth'],
  },
];
