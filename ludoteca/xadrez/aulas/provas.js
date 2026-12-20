// Questões próprias da prova de cada nível; as demais são sorteadas das aulas (progresso.js).
import { casas, lance, mc } from '../../formas.js';

export const PROVAS = {
  x1: [
    casas('av-torre', 'k7/8/8/8/1R2n3/8/8/7K w - - 0 1', 'b4', 'b1 b2 b3 b5 b6 b7 b8 a4 c4 d4 e4', 'Marque todas as casas para onde a torre de b4 pode ir.', 'Em e4 ela captura o cavalo e para.'),
    lance('av-mate', '3k4/8/3K4/8/8/8/8/Q7 w - - 0 1', ['Qa8#'], 'Dê mate em um lance.', 'O rei branco cobre c7, d7 e e7; a dama domina a oitava fila.'),
    lance('av-solta', '4k3/8/2b5/8/8/8/2R5/4K3 w - - 0 1', ['Rxc6'], 'Ganhe material.', 'O bispo de c6 estava sem defesa.'),
    mc('av-roque', 'Em qual caso o roque pequeno das brancas é ilegal?', ['A torre de h1 está atacada', 'A casa f1 está atacada por um bispo preto', 'O rei já esteve em xeque, mas não se moveu', 'A casa b1 está atacada'], 1, 'O rei não pode passar por casa atacada. Torre atacada e xeque anterior já resolvido não impedem.'),
    mc('av-empate', 'Quem está sem lance legal e não está em xeque:', ['Perde', 'Passa a vez', 'Empata', 'Escolhe continuar ou não'], 2, 'É o afogamento.'),
  ],
  x2: [
    lance('av-garfo', '4k1q1/8/8/3N4/8/8/8/4K3 w - - 0 1', ['Nf6+'], 'Ganhe a dama.', 'O cavalo ataca rei e dama.'),
    lance('av-cravada', '3k4/3q4/8/8/8/8/5PPP/R4RK1 w - - 0 1', ['Rad1|Rfd1'], 'Crave a dama contra o rei.', 'Com a outra torre protegendo, a dama custa só uma torre.'),
    mc('av-centro', 'Qual par de lances iniciais segue melhor os princípios da abertura?', ['a4 e h4', 'e4 e Cf3', 'f3 e g4', 'e3 e Dh5'], 1, 'Ocupa o centro e desenvolve uma peça que prepara o roque.'),
    mc('av-absoluta', 'Uma cravada é absoluta quando:', ['A peça de trás é o rei', 'A peça cravada é a dama', 'Há duas peças cravando', 'A peça cravada não tem defesa'], 0, 'Sair da linha exporia o próprio rei, o que é ilegal.'),
    mc('av-abrigo', 'Por que evitar avançar sem motivo os peões do roque?', ['Porque peões não voltam, e as casas deixadas ficam sem defesa de peão', 'Porque a regra proíbe', 'Porque a torre perde o movimento', 'Porque o rei não pode mais rocar'], 0, 'Toda fraqueza de peão é permanente.'),
  ],
  x3: [
    lance('av-tres', 'r5rk/5p1p/5R2/4B3/8/8/7P/7K w - - 0 1', ['Ra6+', 'f6', 'Bxf6+', 'Rg7', 'Rxa8#'], 'Dê mate em três lances.', 'A torre sai com xeque descoberto do bispo; a cravada de g7 permite o mate na oitava.'),
    mc('av-candidatos', 'Ao calcular, que lances examinar primeiro?', ['Os de peão', 'Xeques, capturas e ameaças', 'Os que melhoram o rei', 'Os mais comuns na abertura'], 1, 'São os que mais limitam as respostas.'),
    mc('av-quadrado', 'As brancas jogam. O rei preto alcança o peão?', ['Sim', 'Não', 'Só se tiver a oposição', 'Só se o rei branco se afastar'], 1, 'Depois de h5, o quadrado vai da coluna e à h. De c6, o rei só chega à coluna d e fica fora.', { fen: '8/8/2k5/8/7P/8/8/K7 w - - 0 1' }),
    mc('av-passado', 'Qual é, em geral, o melhor bloqueador de um peão passado?', ['Dama', 'Torre', 'Cavalo', 'Rei, sempre'], 2, 'Parado diante do peão, o cavalo continua atacando casas ao redor, e custa pouco.'),
    mc('av-setima', 'Por que a sétima fila é forte para a torre?', ['Porque ataca peões ainda na casa inicial e limita o rei', 'Porque ali ela não pode ser capturada', 'Porque dobra o valor da torre pela regra', 'Porque impede o roque'], 0, 'Peões na casa inicial não se defendem entre si de um ataque lateral.'),
  ],
  x4: [
    mc('av-lucena', 'Na posição de Lucena, para que serve a torre na quarta fila?', ['Para dar mate', 'Para se interpor aos xeques e fazer a ponte', 'Para atacar o rei defensor', 'Para proteger a primeira fila'], 1, 'Ela encerra a série de xeques quando o rei se aproxima.'),
    lance('av-atracao', '6k1/5ppp/8/8/8/8/1r3PPP/3RR1K1 w - - 0 1', ['Rd8#|Re8#'], 'Dê mate em um lance.', 'A torre preta saiu da defesa, e o corredor ficou aberto.'),
    mc('av-ataque', 'Antes de sacrificar junto ao rei, a verificação mais importante é:', ['Se a abertura é conhecida', 'Se há mais atacantes do que defensores na região, com lances forçados', 'Se o adversário tem pouco tempo', 'Se os peões estão dobrados'], 1, 'Sem superioridade local, o ataque se esgota.'),
    mc('av-profilaxia', 'Um lance profilático é o que:', ['Ganha material', 'Impede antecipadamente o plano do adversário', 'Dá xeque', 'Repete a posição'], 1, 'O termo, no xadrez, vem de Nimzowitsch.'),
    mc('av-torre-ativa', 'Num final de torres com um peão a menos, a melhor regra prática é:', ['Defender o peão restante com a torre na frente', 'Trocar torres logo', 'Buscar atividade para a torre', 'Levar o rei ao canto'], 2, 'Torre ativa compensa muitas vezes um peão; torre passiva perde.'),
  ],
  x5: [
    lance('av-zugzwang', '8/8/2k5/1p6/1Pp1K3/2P5/8/8 w - - 3 55', ['Ke5', 'Kd7', 'Kd5'], 'Tome a oposição e deixe as pretas sem bons lances.', 'O rei preto tem de ceder passagem, e o peão de b5 cai.', { origem: '00qb9' }),
    mc('av-passar', 'Uma posição é zugzwang quando:', ['O lado a jogar perde material de qualquer modo', 'O lado a jogar se prejudica só porque é obrigado a mover', 'Não há lances legais', 'O rei não pode rocar'], 1, 'O teste é imaginar que se pudesse passar a vez. Se passar também perde, a causa é outra.'),
    mc('av-dois-bispos', 'No duplo sacrifício de bispos, que peça precisa chegar depressa ao ataque depois da dama?', ['O cavalo da ala da dama', 'Uma torre, pela terceira fila', 'O rei', 'O segundo cavalo'], 1, 'Sem a torre, a dama sozinha não dá mate.'),
    mc('av-promocao', 'Quando se promove a torre em vez de dama?', ['Quando a dama causaria afogamento', 'Quando faltam peças na caixa', 'Quando a torre dá xeque', 'Nunca'], 0, 'É o recurso do estudo de Saavedra.'),
    mc('av-fora-de-jogo', 'Em Botvinnik–Capablanca, o que custou às pretas ganhar o peão de a4?', ['A dama', 'O roque', 'Um cavalo longe da defesa do rei', 'A coluna e, apenas'], 2, 'O cavalo ficou em b3 enquanto a partida se decidia no outro lado.'),
  ],
  x6: [
    lance('av-caca', '4r1k1/p1p3pp/8/5p2/3P1Qb1/q1P1B1PP/P2R1P2/1K5R b - - 2 21', ['Rb8+', 'Kc2', 'Rb2+', 'Kd3', 'Qa6+', 'c4', 'Qa3#'], 'Calcule até o mate antes do primeiro lance.', 'A torre empurra o rei para o centro, e a dama dá a volta por a6 para chegar com mate.', { origem: '0MLpv' }),
    mc('av-recusar', 'O adversário oferece uma torre. Que lance não pode faltar entre os candidatos?', ['O que recusa a oferta', 'O mais agressivo', 'O que troca damas, sempre', 'O que repete a posição'], 0, 'Na partida de Wijk aan Zee, recusar mantinha a luta; aceitar perdia.'),
    mc('av-relogio', 'Em que decisão convém gastar mais tempo?', ['Uma recaptura única', 'Uma troca que leva a um final de peões', 'O roque numa abertura conhecida', 'Um lance forçado'], 1, 'Ela não tem volta e pode ser calculada até o fim.'),
    mc('av-depois-do-erro', 'Logo depois de cometer um erro, o mais útil é:', ['Compensar com um ataque imediato', 'Avaliar a posição atual como se fosse nova', 'Jogar depressa para mudar o assunto', 'Calcular o que teria acontecido'], 1, 'O erro se estuda depois da partida.'),
    mc('av-programa', 'O que deve decidir a divisão do seu tempo de estudo?', ['O que mais agrada', 'As dificuldades que os exercícios e as partidas mostram', 'A abertura da moda', 'O número de aulas restantes'], 1, 'O diagnóstico dá a dose.'),
  ],
};
