// Finais de dama e de bispos de cores opostas. Problemas do banco aberto do Lichess (CC0), com o id em `origem`, conferidos com o Stockfish.
import { lance, mc } from '../../formas.js';

export default [
  {
    id: 'x-finais-dama', titulo: 'Finais de dama', minutos: 45, area: 'finais', prerequisitos: ['x-dama-final', 'x-conversao'],
    objetivos: ['Dar ao rei um abrigo contra o xeque perpétuo.', 'Trocar as damas no momento em que o final de peões está ganho.', 'Usar xeques que terminam em ganho, e não em repetição.'],
    teoria: [
      { titulo: 'O perigo é o perpétuo', texto: ['Num final de damas, um peão a mais pode não bastar, porque a dama do outro dá xeques sem fim. Antes de avançar, pergunte onde o seu rei se esconde: atrás dos próprios peões, perto do rei adversário ou numa casa em que a interposição da dama também dê xeque.'] },
      { titulo: 'O passado vale mais', texto: ['A dama sozinha escolta um peão até a promoção, o que nenhuma outra peça faz tão bem. Por isso, aqui, o peão mais avançado costuma pesar mais do que o número de peões. Dois peões a menos e um na sétima podem ser vantagem.'] },
      { titulo: 'Trocar com xeque', texto: ['O modo mais seguro de acabar com os xeques é trocar as damas. Procure xeques que obriguem o rei a uma casa onde a sua dama possa oferecer-se com novo xeque. Antes, calcule o final de peões: a troca não tem volta.'] },
    ],
    pratica: { titulo: 'Oferecer a dama com xeque', introducao: 'A dama branca está em h6 e poderia incomodar. As pretas têm dois peões passados na ala da dama.', fen: '6k1/pp3p2/7Q/8/3P4/6P1/q4PP1/6K1 b - - 0 28', lances: [['Qb1+', 'Primeiro o xeque, para pôr o rei numa casa pior.'], ['Kh2', 'O rei entra na coluna h.'], ['Qh7', 'A dama branca está cravada contra o rei: a troca é forçada.'], ['Qxh7+'], ['Kxh7', 'Final de peões: os dois passados de a e b estão longe do rei branco. As pretas ganham.']] },
    erros: ['Avançar o peão com o rei exposto.', 'Dar xeques sem um objetivo.', 'Trocar damas sem calcular a corrida de peões.'],
    resumo: 'Abrigue o rei, empurre o passado e troque as damas quando o final de peões estiver contado.',
    exercicios: [
      lance('troca', '8/p2k1p1p/6q1/3p4/3Q4/4P1P1/5P1P/6K1 b - - 2 34', ['Qb1+', 'Kg2', 'Qe4+', 'Qxe4', 'dxe4'], 'As pretas têm um passado distante em a7. Force a troca.', 'O primeiro xeque leva o rei à diagonal; o segundo obriga a troca. O peão de a decide, porque o rei branco está longe.', { origem: '4eaw1' }),
      lance('mate', '8/6k1/2Q4p/PP3pp1/8/6PK/1q6/8 b - - 0 60', ['g4+', 'Kh4', 'Qh2#'], 'As brancas têm dois peões passados. Não há tempo a perder.', 'O peão dá xeque e tira a casa g4. Em finais de dama, o rei exposto vale mais do que os peões.', { origem: '3aPXj' }),
      lance('espeto', '8/7p/4Q3/2pP2pk/2P2q2/7P/6K1/8 w - - 4 49', ['Qg4+', 'Kg6', 'Qxf4'], 'Ofereça a dama.', 'Se as pretas tomam, o peão de h retoma com xeque, e o de d5 não pode ser detido. Se fogem, perdem a dama.', { origem: '1Tnzg' }),
      lance('afastar', '8/8/2p2q2/p5pk/8/3QK3/P5P1/8 w - - 4 45', ['Qh7+', 'Qh6', 'g4+', 'Kxg4', 'Qxh6'], 'A dama preta consegue interpor-se. E depois?', 'O peão afasta o rei, único defensor da dama. É o desvio, aplicado a um final.', { origem: '57myo' }),
      lance('rei-aberto', '8/8/p2P3k/6p1/1P3q1p/2PQ2PP/7K/8 b - - 0 54', ['Qf2+', 'Kh1', 'hxg3', 'Qxg3', 'Qxg3'], 'O peão branco de d6 está perto de promover. Quem chega antes?', 'Com o peão em g3, o mate em h2 ou g2 é inevitável, e a dama branca tem de se entregar.', { origem: '0LGm1' }),
      mc('abrigo', 'Você tem um peão a mais em d7, pronto para promover, e ele começa a dar xeques. Para onde levar o rei?', ['Para o canto mais distante, sempre', 'Para onde um xeque dele possa ser respondido com a interposição da sua dama, de preferência também com xeque', 'Para a frente do peão', 'Para o centro'], 1, 'A troca de damas encerra a defesa. Por isso o rei às vezes caminha na direção do rei adversário.'),
    ],
    reflexao: { pergunta: 'Nesta posição, por que as pretas não podem simplesmente avançar os peões da ala da dama? O que a troca resolve?', fen: '6k1/pp3p2/7Q/8/3P4/6P1/q4PP1/6K1 b - - 0 28', criterios: ['Mostrei que xeques ou contra-ataque as brancas teriam.', 'Contei a corrida no final de peões.', 'Generalizei para as minhas partidas.'], modelo: 'Se avançam, as brancas dão xeques a partir de g5 e d8 e empurram o peão de d. O rei preto está pouco protegido. Trocadas as damas, o rei branco fica em h2, longe de a e b, e o peão de d sozinho é detido pelo rei preto. A lição: antes de empurrar, veja se uma troca elimina a única arma do outro.' },
    dominio: ['Escolher o abrigo do rei antes de avançar o passado.', 'Calcular a troca de damas até o resultado do final de peões.'],
    fontes: ['muller', 'dvoretsky', 'shereshevsky', 'lichess'],
  },
  {
    id: 'x-bispos-opostos', titulo: 'Bispos de cores opostas', minutos: 45, area: 'finais', prerequisitos: ['x-finais-menores', 'x-finais-peoes'],
    objetivos: ['Defender com bloqueio na cor do seu bispo.', 'Ganhar com dois passados afastados ou com a entrada do rei.', 'Usar a mesma assimetria no ataque, com mais peças.'],
    teoria: [
      { titulo: 'O bloqueio', fen: '8/8/4k3/3b4/3P1K2/4B3/8/8 w - - 0 1', legenda: 'O bispo e o rei pretos dominam d5. O bispo branco nunca chegará lá.', texto: ['O defensor escolhe uma casa da cor do seu bispo no caminho do peão e fica ali. O atacante não tem como disputá-la. Por isso um peão a mais, e às vezes dois, não ganham.', 'O material importa menos do que de costume. Importam a distância entre os passados e a atividade do rei.'] },
      { titulo: 'Como se ganha', texto: ['Com dois passados bem afastados, o rei e o bispo defensores não cobrem os dois lados. Em geral, quanto mais colunas entre eles, melhor para quem ataca. O outro caminho é o rei: se ele rompe o bloqueio por casas da sua cor, o peão volta a andar.', 'Muitas vezes vale entregar um peão para que o rei passe. O bispo adversário não recuperará a casa perdida.'] },
      { titulo: 'Com mais peças, ao contrário', texto: ['Se ainda há damas ou torres, a mesma assimetria favorece quem tem a iniciativa: ele ataca em casas que o bispo adversário não defende. É uma das situações em que o empate aparente esconde o maior perigo.', 'Daí a regra de conduta: em dificuldade, troque tudo até ficarem só os bispos; atacando, evite essas trocas.'] },
    ],
    pratica: { titulo: 'O rei acompanha o passado', introducao: 'As pretas têm um passado em e5. O bispo branco controla as casas escuras do caminho; o rei preto usará as claras.', fen: '2b5/8/8/3kp1K1/p5p1/P3B1P1/7P/8 b - - 1 45', lances: [['Ke4', 'O rei entra por uma casa clara e ataca o bispo.'], ['Bc5'], ['Kf3', 'Passa pela frente do seu próprio peão e abre o caminho.'], ['Kf6', 'O rei branco tenta alcançar o peão.'], ['e4', 'Chega tarde: o peão anda com o rei à frente, e o bispo branco não disputa as casas claras.']] },
    erros: ['Pôr os peões defensivos na cor do bispo adversário, onde ele os ataca.', 'Contar com o empate quando ainda há torres.', 'Guardar um peão a mais em vez de abrir caminho ao rei.'],
    resumo: 'Defesa: bloqueio na sua cor. Ataque: passados distantes, rei ativo e, se possível, outras peças no tabuleiro.',
    exercicios: [
      lance('desviar-rei', '8/2pb4/1p6/3p1k1p/P2P1Bp1/1P4K1/2P4P/8 b - - 1 34', ['h4+', 'Kxh4', 'Kxf4'], 'O bispo branco só tem um defensor.', 'O peão desvia o rei, e o bispo cai. Material a mais resolve o que a cor do bispo complicava.', { origem: '0tG9M' }),
      lance('abrir-passagem', '8/p3k3/1p2P3/1P1P1Kp1/P6p/7B/8/2b5 w - - 13 61', ['d6+', 'Kxd6', 'Kf6'], 'O rei preto bloqueia e7. Entregue um peão para tirá-lo dali.', 'O rei branco chega a f6, e e7 já não se impede. O bispo preto é da cor de e7, mas o próprio rei, em d6, lhe fecha a diagonal.', { origem: '4ihAu' }),
      lance('infiltrar', '8/5p2/2p1p2B/pkP1Pb1P/2p2P2/2P2K2/1P6/8 b - - 0 51', ['Ka4', 'Ke3', 'Kb3'], 'As pretas não precisam de lances de bispo. Quem deve trabalhar?', 'O rei entra por casas claras, que o bispo branco não vê, e ganha o peão de b2.', { origem: '3U83m' }),
      lance('canto', '7k/7P/1p3KbB/3p4/3P4/1p6/8/8 w - - 0 55', ['Kxg6', 'b2', 'Bg7#'], 'O peão de b3 vai promover. Você tem tempo de tomar o bispo?', 'Sim: com o rei preto no canto, o mate chega primeiro. Até nos finais, conte os lances do mate.', { origem: '5IB13' }),
      mc('trocas', 'Você está atacando, com damas e bispos de cores opostas. O adversário oferece a troca das damas. Em geral:', ['Aceite: os bispos opostos favorecem quem ataca também no final', 'Evite: sem damas, a mesma assimetria passa a favorecer a defesa', 'É indiferente', 'Aceite se tiver um peão a mais, sempre'], 1, 'É a diferença mais importante da aula. A troca muda o sinal da assimetria.'),
      mc('distancia', 'Dois passados a mais. Em que caso o ganho costuma ser mais fácil?', ['Unidos e já bloqueados na cor do bispo defensor', 'Afastados por várias colunas', 'Dobrados na mesma coluna', 'Ambos na coluna da torre'], 1, 'Rei e bispo defensores não conseguem bloquear os dois.'),
    ],
    reflexao: { pergunta: 'Você tem um peão a menos, torres e bispos de cores opostas. Escreva que trocas procura e onde poria os seus peões.', criterios: ['Distingui a troca das torres da troca dos bispos.', 'Disse em que cor ficam os meus peões e por quê.', 'Indiquei o risco enquanto as torres ainda existem.'], modelo: 'Procuro trocar as torres, porque com elas o outro pode criar uma segunda ameaça em casas que o meu bispo não vê. Os bispos ficam. Ponho os peões na cor do meu bispo, para que o dele não os ataque e o meu os defenda. Enquanto houver torres, cuido do rei: é ali que a cor oposta pode dar mate.' },
    dominio: ['Construir um bloqueio sem ajuda.', 'Decidir trocas pela presença ou ausência de peças pesadas.'],
    fontes: ['dvoretsky', 'muller', 'shereshevsky', 'lichess'],
  },
];
