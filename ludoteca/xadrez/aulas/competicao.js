// Tempo, psicologia competitiva e método de estudo. `origem` indica o problema do banco aberto do Lichess (CC0).
import { lance, mc } from '../../formas.js';

export default [
  {
    id: 'x-tempo', titulo: 'Administrar o relógio', minutos: 35, area: 'competicao', prerequisitos: ['x-calculo'],
    objetivos: ['Distribuir o tempo conforme a importância da decisão.', 'Reconhecer os momentos críticos.', 'Evitar o apuro de tempo e jogar com método quando ele vier.'],
    teoria: [
      { titulo: 'Tempo é recurso', texto: ['Trinta minutos para quarenta lances são quarenta e cinco segundos por lance, em média. Mas a média não serve: há lances que pedem cinco segundos e outros que pedem cinco minutos. O erro comum é gastar igual em todos, ou gastar muito numa escolha entre dois lances bons.'] },
      { titulo: 'O momento crítico', texto: ['Pare e pense quando a decisão não tem volta: troca de damas, entrada num final, avanço de peão central, sacrifício. Pare também quando o adversário faz algo inesperado, quando você sente que está ganhando e quando o plano acabou.', 'Nos outros lances, use a vez do adversário para pensar em planos, e a sua, para verificar variantes.'] },
      { titulo: 'Quando falta tempo', texto: ['Com pouco tempo, simplifique as perguntas: qual é a ameaça dele? O meu lance perde algo? Prefira lances que melhoram a posição sem criar complicações, a não ser que esteja perdido. E lembre que o apuro começou muito antes, nos lances em que você hesitou sem proveito.'] },
    ],
    pratica: { titulo: 'Um momento crítico', introducao: 'Torre contra torre, um peão a mais. A troca das torres é irreversível: aqui vale parar.', fen: '3r4/4k3/6K1/3R4/5P2/8/8/8 w - - 0 1', lances: [['Rxd8', 'Antes deste lance valia a pena gastar minutos: o resultado da partida fica decidido por ele.'], ['Kxd8'], ['Kf7', 'Agora não há o que pensar. O caminho foi calculado antes da troca.'], ['Kd7'], ['f5', 'Os lances seguintes saem em segundos. O tempo foi gasto onde importava.']] },
    erros: ['Gastar cinco minutos entre dois lances equivalentes.', 'Jogar depressa porque o adversário está com pouco tempo.', 'Relaxar quando a partida parece ganha.'],
    resumo: 'Pouco tempo no que é fácil, muito no que não tem volta, e atenção dobrada quando parece ganho.',
    exercicios: [
      mc('critico', 'Em qual destes lances vale mais a pena parar?', ['Retomar uma peça com a única recaptura possível', 'Decidir se troca damas e entra num final de peões', 'Rocar numa abertura conhecida', 'Sair de um xeque com um único lance legal'], 1, 'A decisão é irreversível e pode ser calculada até o fim.'),
      mc('iguais', 'Depois de três minutos, dois lances parecem igualmente bons. O que fazer?', ['Pensar mais três', 'Escolher um, verificar que não perde nada e jogar', 'Procurar um terceiro', 'Oferecer empate'], 1, 'Se não há diferença visível, o tempo vale mais do que ela.'),
      mc('adversario', 'O adversário tem um minuto, e você, quinze. O melhor é:', ['Jogar tão depressa quanto ele', 'Manter o seu ritmo e criar problemas que exijam pensar', 'Esperar que o tempo dele acabe sem fazer nada', 'Oferecer empate'], 1, 'A vantagem de tempo só existe se for usada para jogar melhor.'),
      lance('parar', 'r4q1k/1p4pp/1n2Q1pN/p3P3/Pbp1P3/8/1P2p1PP/5RK1 w - - 0 26', ['Rxf8+', 'Rxf8', 'Qg8+', 'Rxg8', 'Nf7#'], 'Tomar e retomar parece óbvio. Pare: há algo melhor do que ganhar a dama?', 'Depois de Txf8+ Txf8, o mate sufocado. Quem joga a recaptura no automático não o vê.', { origem: '01oma' }),
      lance('verificar', 'r5k1/pppb2p1/1bnp1q2/6N1/8/2NQ2B1/PP4PP/7K w - - 0 20', ['Qh7+', 'Kf8', 'Qh8+', 'Ke7', 'Nd5#'], 'Dois cavalos e a dama junto ao rei. Use o tempo necessário para ver até o fim.', 'Cada xeque tira uma casa, e o cavalo de c3, que parecia longe, dá o mate.', { origem: '016rF' }),
    ],
    reflexao: { pergunta: 'Na sua última partida longa, em que lance você gastou mais tempo? Era o momento mais importante?', criterios: ['Identifiquei o lance e o tempo aproximado.', 'Comparei com o momento decisivo da partida.', 'Propus uma regra simples para a próxima.'], modelo: 'Exemplo: “Gastei quatro minutos escolhendo entre Te1 e Td1 no lance 12 e vinte segundos na troca de damas do lance 24, que perdeu um peão. Regra: antes de trocar damas, parar e contar os peões.”' },
    dominio: ['Terminar partidas sem apuro de tempo na maioria das vezes.', 'Nomear, depois da partida, os dois ou três momentos críticos.'],
    fontes: ['webb', 'kotov', 'lichess'],
  },
  {
    id: 'x-mente', titulo: 'A cabeça durante a partida', minutos: 35, area: 'competicao', prerequisitos: ['x-tempo'],
    objetivos: ['Retomar a concentração depois de um erro.', 'Reconhecer as ilusões mais comuns de quem está ganhando ou perdendo.', 'Manter uma rotina de decisão.'],
    teoria: [
      { titulo: 'Depois do erro', texto: ['Quem perde uma peça costuma errar de novo logo em seguida, porque continua pensando no lance anterior. A posição nova, porém, é um problema novo. Pare, levante os olhos do tabuleiro e avalie do zero, como se tivesse acabado de chegar.'] },
      { titulo: 'Ganhando e perdendo', texto: ['Quem está ganhando tende a relaxar e a recusar o jogo simples. Quem está perdendo tende a apressar o fim. Os dois deixam de olhar a posição e passam a olhar o resultado.', 'Trate a partida ganha como uma tarefa a executar e a partida perdida como um exercício de resistência.'] },
      { titulo: 'A rotina', texto: ['A mesma sequência em todo lance: o que ele ameaça, quais são os meus candidatos, o que acontece depois do escolhido. A rotina protege justamente quando a cabeça não ajuda.', 'E uma palavra sobre a derrota: ela faz parte do aprendizado e não diz quem você é. Cumprimente, reveja e durma bem.'] },
    ],
    pratica: { titulo: 'Recomeçar do zero', introducao: 'As pretas têm dama e bispo e parecem seguras. As brancas acabaram de perder material. Quem só pensa na perda não vê o que existe.', fen: '2r2r1k/7n/p6q/1p1nNb2/7P/3P2Q1/PPP2P2/1K4RR w - - 1 31', lances: [['Qg8+', 'Avaliada do zero, a posição mostra um rei preso entre as próprias peças.'], ['Rxg8', 'A captura é forçada e tira a última casa de fuga.'], ['Nf7#', 'Mate. Um lance antes, a posição parecia só inferior.']] },
    erros: ['Jogar o lance seguinte a um erro sem pausa.', 'Abandonar a rotina quando a posição parece fácil.', 'Medir o próprio valor pelo último resultado.'],
    resumo: 'Posição nova, problema novo. A mesma rotina em todo lance, ganhando ou perdendo.',
    exercicios: [
      mc('erro', 'Você acaba de perder um cavalo por descuido. O que fazer primeiro?', ['Atacar logo para compensar', 'Parar e avaliar a posição atual do zero', 'Abandonar', 'Repassar como o erro aconteceu'], 1, 'A análise do erro é para depois da partida. Agora há uma posição para jogar.'),
      mc('ganhando', 'Com uma torre a mais, qual atitude costuma custar a vitória?', ['Trocar peças', 'Deixar de perguntar o que o adversário ameaça', 'Jogar com calma', 'Pôr o rei em segurança'], 1, 'O adversário só tem truques. Basta não deixar de procurá-los.'),
      lance('recurso', '5r1k/6p1/3p1pPp/pp1B1P1Q/3pP2P/3p1K2/PPr4q/6R1 w - - 2 30', ['Qxh6+', 'gxh6', 'g7+', 'Kh7', 'gxf8=N+', 'Kh8', 'Rg8#'], 'Seu rei corre perigo. Antes de defendê-lo, faça a rotina: xeques, capturas, ameaças.', 'A dama abre a coluna, e o peão promove a cavalo, com xeque. Só uma varredura completa dos xeques encontra isso.', { origem: '5Lk7m' }),
      lance('calma', 'Q7/8/3B4/2p5/1rkn4/K7/8/8 b - - 2 54', ['Nb5+', 'Ka2', 'Nc3+', 'Ka1', 'Rb1#'], 'Dama e bispo contra torre e cavalo, e a vez é sua. Não se impressione com o material.', 'O rei branco está sozinho no canto. Torre e cavalo coordenados valem mais do que a dama e o bispo distantes.', { origem: '00dt1' }),
      mc('derrota', 'Qual é o melhor uso de uma derrota?', ['Esquecê-la logo', 'Anotar o primeiro erro decisivo e o pensamento que levou a ele', 'Jogar outra partida em seguida para compensar', 'Culpar a abertura'], 1, 'O pensamento por trás do erro volta a aparecer. O lance exato, quase nunca.'),
    ],
    reflexao: { pergunta: 'Escreva a sua rotina de decisão em três perguntas e diga em que situação você costuma abandoná-la.', criterios: ['São no máximo três perguntas, curtas.', 'A primeira trata do adversário.', 'Reconheci uma situação concreta de abandono.'], modelo: 'Exemplo: “O que ele quer? Quais são os meus xeques, capturas e ameaças? O que deixo sem defesa? Abandono a rotina quando ganho uma peça: começo a jogar em cinco segundos.”' },
    dominio: ['Manter a rotina numa partida inteira, inclusive ganhando.', 'Não encadear dois erros graves seguidos.'],
    fontes: ['webb', 'lasker', 'lichess'],
  },
  {
    id: 'x-alto-rendimento', titulo: 'Um programa de estudo exigente', minutos: 50, area: 'competicao', prerequisitos: ['x-mente', 'x-estudos'],
    objetivos: ['Montar uma semana de treino a partir dos próprios erros.', 'Treinar cálculo com qualidade, e não com pressa.', 'Conhecer os limites do que o estudo promete.'],
    teoria: [
      { titulo: 'O que se sabe sobre treino', texto: ['Chase e Simon, em 1973, mostraram que mestres lembram posições reais muito melhor do que iniciantes, mas quase perdem a vantagem em posições embaralhadas. A diferença está nos padrões guardados, e não numa memória extraordinária.', 'Ericsson e colegas descreveram em 1993 a prática deliberada: tarefa difícil, objetivo preciso, correção imediata. Roediger e Karpicke, e Cepeda e colegas, em 2006, deram apoio sólido a lembrar em vez de reler e a espaçar as sessões. Nada disso garante um nível: idade, tempo disponível e aptidão também contam.'] },
      { titulo: 'A semana', texto: ['Uma divisão razoável: um terço em cálculo e tática difícil; um terço em partidas próprias, analisadas primeiro sem motor; um terço em finais, estruturas e partidas clássicas. E uma partida longa por semana, para ter o que analisar.', 'Ajuste pelo diagnóstico. Se os indicadores mostram finais fracos, aumente essa parte até que melhorem.'] },
      { titulo: 'O cálculo exigente', texto: ['Escolha posições em que você erra de um terço à metade. Escreva a solução completa, com a melhor defesa, antes de conferir. Dez minutos sem mover peças numa só posição valem mais do que trinta problemas resolvidos por palpite.', 'E uma palavra honesta: este percurso dá uma base séria. O título de mestre exige anos de torneios, treinador e muitas horas. Nenhum curso o entrega.'] },
    ],
    pratica: { titulo: 'Uma posição, cálculo completo', introducao: 'As pretas jogam. Escreva a linha inteira antes de avançar.', fen: 'r5k1/1r2pR1p/3p4/6PQ/4N2P/qP6/P1P5/1K1R4 b - - 0 26', lances: [['Rxb3+', 'O rei branco também está exposto, e é a vez das pretas.'], ['cxb3'], ['Qxa2+'], ['Kc1'], ['Rc8+', 'A segunda torre entra com xeque.'], ['Nc3', 'Interpor em c5 não mudaria nada: a torre captura com mate do mesmo modo.'], ['Rxc3#', 'Cada lance foi xeque. Se um deles não fosse, as brancas dariam mate primeiro.']] },
    erros: ['Resolver por palpite e chamar isso de treino.', 'Analisar com o motor antes de pensar.', 'Estudar só o que já agrada.'],
    resumo: 'Padrões, cálculo escrito, partidas próprias, espaçamento. O diagnóstico decide a dose.',
    exercicios: [
      lance('ataque-duplo', '5r1k/1Q6/p2pB1pp/3Pp3/3pP3/3P2PP/PP4R1/5qbK b - - 4 30', ['Bf2+', 'Kh2', 'Bxg3+', 'Rxg3', 'Rf2+', 'Rg2', 'Rxg2#'], 'Calcule até o mate antes do primeiro lance.', 'O bispo abre a linha da dama, e a torre chega a f2. Todos os lances são forçados.', { origem: '0BAXi' }),
      lance('coluna-h', '6r1/ppq2p1k/8/5R2/1B1NP1r1/8/P5p1/R2Q2K1 b - - 0 30', ['Qh2+', 'Kxh2', 'g1=Q+', 'Qxg1', 'Rh4#'], 'Dois sacrifícios e um mate. Escreva a linha.', 'A dama atrai o rei, a promoção atrai a dama branca, e a torre dá mate pela coluna aberta.', { origem: '0Oib2' }),
      lance('dois-desvios', 'q7/4P2k/3P2p1/1p2Rp1p/pB3P1P/P5P1/5P1K/2r5 w - - 3 43', ['Be1', 'Qe8', 'd7', 'Qxd7', 'e8=Q', 'Qxe8', 'Rxe8'], 'Primeiro a segurança, depois os peões.', 'Be1 defende contra as ameaças na primeira fila. Os dois passados então custam a dama às pretas.', { origem: '0CJYV' }),
      mc('dose', 'Que dificuldade serve melhor ao treino de cálculo?', ['Problemas que você sempre acerta', 'Problemas que você erra entre um terço e metade das vezes', 'Problemas que nunca resolve', 'Tanto faz'], 1, 'É uma regra prática: fácil demais não exige, difícil demais não corrige.'),
      mc('padroes', 'O que o estudo de Chase e Simon sugere sobre a memória dos mestres?', ['Que é superior em tudo', 'Que se apoia em padrões de posições reais', 'Que não importa', 'Que nasce pronta'], 1, 'Com peças postas ao acaso, a vantagem quase desaparece.'),
      mc('primeiro', 'Depois de uma partida, qual é a ordem melhor?', ['Motor, depois as suas ideias', 'As suas ideias por escrito, depois o motor', 'Só o motor', 'Só a abertura'], 1, 'O motor corrige um raciocínio. Se não houver raciocínio, não há o que corrigir.'),
    ],
    reflexao: { pergunta: 'Abra a página Desempenho e monte a sua semana: dias, duração, tema de cada sessão e como saberá, em um mês, se funcionou.', criterios: ['O tema principal vem dos meus indicadores ou erros.', 'Há análise de partida própria sem motor.', 'A medida é verificável e o tempo é compatível com os meus deveres.'], modelo: 'Exemplo: “Segunda e quinta, 40 minutos de cálculo escrito. Terça, finais de torre, que estão em 55%. Sábado, uma partida de meia hora e análise sem motor; domingo não. Em um mês, finais de torre acima de 75% nas revisões, e não na primeira tentativa.”' },
    dominio: ['Cumprir o programa por um mês e ajustá-lo pelos indicadores.', 'Escrever soluções completas, com a melhor defesa.'],
    fontes: ['chasesimon', 'ericsson', 'roediger', 'cepeda', 'aagaard', 'lichess'],
  },
];
