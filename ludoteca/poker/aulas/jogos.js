// Teoria dos jogos, jogos resolvidos e limites dos solvers. Tudo o que é dito sobre o poker de Kuhn é conferido em teoria.js.
import { mc, numero } from '../../formas.js';

const exato = { natureza: 'exato' };
const conta = (f, margem) => ({ ...exato, margem, confere: { tipo: 'conta', f } });
const kuhn = (pergunta, margem) => ({ ...exato, margem, confere: { tipo: 'kuhn', pergunta } });

export default [
  {
    id: 'p-matriz', titulo: 'Jogos em matriz e estratégias mistas', minutos: 45, area: 'jogos', prerequisitos: ['p-equilibrio', 'p-esperanca'],
    objetivos: ['Ler um jogo em forma de tabela.', 'Entender por que pode ser preciso sortear a própria ação.', 'Calcular uma mistura que deixa o adversário indiferente.'],
    teoria: [
      { titulo: 'O jogo em tabela', natureza: 'exato', texto: ['Dois jogadores escolhem ao mesmo tempo, e a tabela diz quanto o primeiro ganha do segundo. O que um ganha o outro perde: é um jogo de soma zero. O poker entre dois, sem taxas, também é.', 'Em pedra, papel e tesoura, qualquer escolha fixa é derrotada por outra. A única estratégia que não pode ser explorada é sortear as três com a mesma chance.'] },
      { titulo: 'Indiferença', natureza: 'exato', texto: ['Suponha a tabela: se os dois escolhem A, o primeiro ganha 2; se os dois escolhem B, ganha 1; se diferem, perde 1. Que chance p de jogar A o protege?', 'Contra A ele ganha 2p − (1 − p) = 3p − 1. Contra B, −p + (1 − p) = 1 − 2p. As duas se igualam em p = 2/5, e o valor é 1/5. Nada do que o segundo faça tira dele esse 0,2 por jogo, em média.'] },
      { titulo: 'O que o teorema garante', texto: ['Von Neumann provou, em 1928, que todo jogo finito de dois jogadores e soma zero tem um valor e estratégias, talvez mistas, que o garantem a cada lado. Nash estendeu em 1950 a ideia de equilíbrio a jogos com mais jogadores, mas ali a garantia se perde: jogar a sua parte de um equilíbrio não protege contra o que os outros dois façam.', 'Por isso, quando se diz que uma estratégia “não pode ser explorada”, deve-se perguntar: em que jogo, e com quantos jogadores?'] },
    ],
    pratica: { titulo: 'O blefe como mistura', introducao: 'River, pote de 100, aposta de 100. Veja o jogo pelos olhos de quem decide pagar com uma mão média.', passos: [{ mesa: 'Ks 9s 4d 2c 7h', texto: 'Se o apostador nunca blefa, pagar perde 100 sempre: a resposta é desistir.' }, { mesa: 'Ks 9s 4d 2c 7h', texto: 'Se blefa metade das vezes, pagar ganha 200 ou perde 100: média de +50. A resposta é pagar sempre.' }, { mesa: 'Ks 9s 4d 2c 7h', texto: 'Com um terço de blefes: 1/3 × 200 − 2/3 × 100 = 0. Pagar e desistir valem o mesmo, e nenhuma resposta o explora.' }] },
    erros: ['Achar que misturar é agir sem critério.', 'Alternar com regularidade em vez de sortear.', 'Estender a três jogadores uma garantia que só vale para dois.'],
    resumo: 'Em jogos de soma zero entre dois, há uma mistura que garante um valor. Ela é achada igualando o que o adversário ganha em cada resposta.',
    exercicios: [
      numero('mistura', 'Tabela do primeiro jogador: A contra A, +3; B contra B, +1; escolhas diferentes, −1. Com que chance, em %, ele deve jogar A?', 33.3, '%', '3p − (1 − p) = −p + (1 − p) dá 4p − 1 = 1 − 2p, logo p = 1/3.', conta('100 / 3', .6)),
      numero('valor', 'Na mesma tabela, qual é o valor do jogo para o primeiro jogador? Use até duas casas.', .33, 'por jogo', 'Com p = 1/3: 4/3 − 1 = 1/3.', conta('4 / 3 - 1', .01)),
      mc('soma', 'O que caracteriza um jogo de soma zero?', ['Ninguém ganha', 'O que um ganha é exatamente o que o outro perde', 'O resultado é sempre empate', 'Não há estratégia'], 1, 'Os interesses são opostos, e por isso proteger-se e limitar o adversário são a mesma tarefa.'),
      mc('sorteio', 'Por que sortear, em vez de alternar blefe e valor?', ['Porque é mais divertido', 'Porque um padrão pode ser percebido e explorado', 'Porque as regras exigem', 'Porque sortear ganha mais sempre'], 1, 'A mistura só protege se for imprevisível.'),
      mc('tres', 'Numa mesa de três, seguir a sua parte de um equilíbrio de Nash:', ['Garante não perder em média', 'Não oferece a mesma garantia de um jogo de dois', 'É impossível', 'Garante ganhar'], 1, 'O teorema do valor é para dois jogadores e soma zero.'),
    ],
    reflexao: { pergunta: 'Você joga par ou ímpar com alguém que escolhe “par” 70% das vezes. O que faz, e o que arrisca ao fazê-lo?', criterios: ['Propus o desvio que explora.', 'Reconheci que o desvio também pode ser explorado.', 'Disse quando voltaria à mistura.'], modelo: 'Escolho sempre a jogada que vence o “par” e ganho 70% das vezes. Arrisco que ele perceba e mude, e então eu é que passo a ser previsível. Mantenho o desvio enquanto os dados o sustentarem e volto a 50% quando começar a perder mais do que o acaso explica.' },
    dominio: ['Resolver uma tabela dois por dois por indiferença.', 'Explicar a garantia do equilíbrio e os seus limites.'],
    fontes: ['neumann', 'nash', 'chen'],
  },
  {
    id: 'p-kuhn', titulo: 'O poker de Kuhn: um jogo resolvido', minutos: 50, area: 'jogos', prerequisitos: ['p-matriz'], laboratorio: 'kuhn',
    objetivos: ['Conhecer um poker pequeno com solução exata.', 'Ver o blefe e o pagamento surgirem da conta.', 'Medir quanto custa afastar-se do equilíbrio.'],
    teoria: [
      { titulo: 'As regras', natureza: 'modelo', texto: ['Harold Kuhn publicou em 1950 um poker de três cartas: valete, dama e rei. Cada um dos dois jogadores põe uma ficha e recebe uma carta. O primeiro passa ou aposta uma ficha. Se passa, o segundo pode passar, e mostram-se as cartas, ou apostar. Quem enfrenta a aposta paga ou desiste.', 'É pequeno o bastante para ser resolvido por inteiro e grande o bastante para exigir blefe.'] },
      { titulo: 'A solução', natureza: 'exato', texto: ['O segundo jogador, com o rei, aposta e paga sempre. Com a dama, paga um terço das vezes. Com o valete, depois de um passe, blefa um terço.', 'O primeiro tem uma família de soluções. Blefa com o valete numa frequência a, entre 0 e 1/3; aposta o rei três vezes mais, 3a; com a dama passa e, se enfrenta aposta, paga a + 1/3.', 'Em todas, o primeiro perde em média 1/18 de ficha por mão. Falar antes custa, mesmo jogando com perfeição: é a desvantagem de posição, medida.'] },
      { titulo: 'O que se aprende', texto: ['O blefe vem com a pior carta, não com a média: a dama ganha mais passando. Quem paga o faz com a mão média, porque só ela vence blefes e perde para valor. E as frequências vêm do tamanho da aposta em relação ao pote.', 'São ideias que sobrevivem no jogo completo. Os números, não: um terço e um dezoito avos pertencem a este jogo de três cartas.'] },
    ],
    pratica: { titulo: 'Por que a dama não aposta', introducao: 'Use Q para a dama. Você fala primeiro e o adversário joga bem.', passos: [{ mao: 'Qh', texto: 'Se apostar com a dama, o rei paga sempre e o valete desiste sempre. Você perde duas fichas ou ganha uma, e nunca faz uma mão pior pagar.' }, { mao: 'Qh', texto: 'Se passar, o valete às vezes blefa, e então você pode pagar e ganhar duas.' }, { mao: 'Qh', texto: 'A carta média prefere o showdown barato. É o mesmo motivo por que, no Hold’em, pares médios costumam passar no river.' }] },
    erros: ['Levar as frequências de Kuhn para o Hold’em.', 'Blefar com a mão média.', 'Achar que o primeiro jogador erra por perder em média.'],
    resumo: 'Num jogo pequeno vê-se por inteiro o que no grande só se aproxima: blefe com o pior, valor com o melhor, dúvida com o meio.',
    exercicios: [
      numero('valor', 'Quanto o primeiro jogador perde em média, em centésimos de ficha por mão, quando os dois jogam no equilíbrio?', 5.6, 'centésimos', '1/18 = 0,0556.', kuhn('valor', .2)),
      numero('explorar', 'O segundo jogador nunca blefa com o valete e no resto segue o equilíbrio. Qual é o melhor resultado médio do primeiro, em centésimos de ficha por mão?', 5.6, 'centésimos', 'O primeiro passa a desistir com a dama quando enfrenta aposta, e sai de −1/18 para +1/18.', kuhn('sem-blefe', .2)),
      numero('rei', 'O primeiro jogador blefa com o valete 20% das vezes. Com que frequência, em %, deve apostar o rei?', 60, '%', 'Três vezes a frequência do blefe: 60%.', kuhn('rei', .6)),
      mc('media', 'Com qual carta o primeiro jogador nunca aposta no equilíbrio?', ['Valete', 'Dama', 'Rei', 'Todas apostam'], 1, 'Apostando a dama, só o rei paga. A carta média prefere passar.'),
      mc('posicao', 'O que mostra o valor −1/18 para quem fala primeiro?', ['Que joga mal', 'Que falar antes é desvantagem mesmo com jogo perfeito', 'Que as cartas são viciadas', 'Que não se deve blefar'], 1, 'O segundo decide sabendo mais. A diferença é o preço da posição neste jogo.'),
    ],
    reflexao: { pergunta: 'No laboratório, faça o segundo jogador pagar sempre com a dama. O que muda na melhor resposta do primeiro, e por quê?', criterios: ['Descrevi a mudança no blefe do primeiro.', 'Liguei a mudança à frequência de pagamento.', 'Comparei o ganho com o do equilíbrio.'], modelo: 'Se a dama paga sempre, blefar com o valete nunca funciona, e a melhor resposta é não blefar e apostar sempre o rei, que agora é pago também pela dama. O resultado do primeiro sai de −1/18 para +1/18. Pagar demais é punido sem blefe algum, só com valor.' },
    dominio: ['Enunciar a estratégia de equilíbrio dos dois jogadores.', 'Prever a melhor resposta a um desvio antes de usar o laboratório.'],
    fontes: ['kuhn', 'chen'],
  },
  {
    id: 'p-polarizacao', titulo: 'Faixas polarizadas e indiferença', minutos: 50, area: 'jogos', prerequisitos: ['p-kuhn', 'p-tamanhos'],
    objetivos: ['Reconhecer uma faixa polarizada e uma faixa média.', 'Calcular blefes e pagamentos para um tamanho dado.', 'Medir o que a aposta acrescenta.'],
    teoria: [
      { titulo: 'Um modelo de river', natureza: 'modelo', texto: ['Suponha que, no river, você tenha metade das vezes a melhor mão e metade das vezes a pior, e que ele tenha sempre uma mão média. A sua faixa está polarizada; a dele é só um apanhador de blefes: vence os blefes, perde para o resto.', 'O modelo ignora aumentos, cartas bloqueadas e mãos intermediárias. Serve para ver o mecanismo sem ruído.'] },
      { titulo: 'As duas indiferenças', natureza: 'exato', texto: ['Com pote P e aposta B, ele fica indiferente se os blefes forem B/(P + 2B) das suas apostas. Você fica indiferente entre blefar e não blefar se ele pagar P/(P + B) das vezes.', 'Com aposta do pote: um terço de blefes, metade de pagamentos. Como você tem tantas mãos ruins quanto boas, aposta todas as boas e metade das ruins.'] },
      { titulo: 'Quanto vale a aposta', natureza: 'exato', texto: ['Sem apostar, você venceria metade das vezes: 50 fichas num pote de 100. Apostando o pote com essas frequências, as boas rendem 150 em média e as ruins, 0: 75 fichas. A aposta acrescentou metade do valor sem mudar uma carta.', 'O ganho não vem de enganar, e sim de ele não saber de que lado você está. Quem tem a faixa polarizada lucra com a aposta; quem tem a faixa média prefere que ninguém aposte.'] },
    ],
    pratica: { titulo: 'Escolher os blefes', introducao: 'River, pote de 100, e você decide apostar 75. Tem 16 combinações de valor.', passos: [{ mesa: 'Kh Td 6h 3c 2s', texto: 'Parte de blefes: 75 ÷ 250 = 30%. Se 16 são 70% do total, o total é cerca de 23, e cabem 7 blefes.' }, { mesa: 'Kh Td 6h 3c 2s', texto: 'Candidatos: projetos de copas que falharam e mãos como Q♠ J♠. Nenhuma venceria no showdown.' }, { mesa: 'Kh Td 6h 3c 2s', texto: 'Preferência às que têm uma carta que reduz as mãos com que ele pagaria, como uma dama ou um valete, que tiram combinações de KQ e KJ sem formar par com a mesa. Um par médio, que pode vencer passando, não é bom blefe.' }] },
    erros: ['Usar a proporção do river no flop, onde blefes ainda podem melhorar.', 'Blefar com mãos que ganhariam no showdown.', 'Aplicar o modelo quando ele também tem mãos muito fortes.'],
    resumo: 'Melhor e pior apostam; o meio passa. O tamanho fixa a proporção de blefes e a de pagamentos.',
    exercicios: [
      numero('blefes', 'Aposta de 75 num pote de 100, no river. Que parte das apostas, em %, deve ser blefe para deixá-lo indiferente?', 30, '%', '75 ÷ 250 = 30%.', conta('100 * 75 / (100 + 2 * 75)', .6)),
      numero('pagar', 'Contra a mesma aposta, quantas vezes em cem ele deve pagar para deixar o blefe indiferente?', 57.1, '%', '100 ÷ 175 = 57,1%.', conta('100 * 100 / 175', .6)),
      numero('valor', 'No modelo da aula, com pote de 100 e aposta de 100, quantas fichas em média cabem a quem tem a faixa polarizada?', 75, 'fichas', 'Metade das vezes, mão boa: 50% × 100 + 50% × 200 = 150. Na outra metade, 0. Média: 75.', conta('.5 * (.5 * 100 + .5 * 200) + .5 * 0', .6)),
      numero('dobro', 'Se a aposta for o dobro do pote, que parte das apostas, em %, pode ser blefe?', 40, '%', '200 ÷ 500 = 40%.', conta('100 * 200 / 500', .6)),
      mc('meio', 'No river você tem um par médio que vence blefes e perde para valor. Sem aposta à sua frente, o habitual é:', ['Apostar grande', 'Passar e decidir se enfrentar aposta', 'Desistir', 'Apostar tudo'], 1, 'Se apostar, só mãos melhores pagam. É a dama de Kuhn.'),
    ],
    reflexao: { pergunta: 'Pense num river em que você blefou. A sua faixa, naquele ponto, tinha mãos fortes suficientes para sustentar o blefe?', criterios: ['Listei mãos fortes possíveis com a mesma linha.', 'Estimei a proporção entre valor e blefe.', 'Concluí se o blefe era demais, de menos ou adequado.'], modelo: 'Exemplo: “Passei no flop e apostei alto no river. Com mão forte eu teria apostado no flop, logo quase não havia valor na minha faixa: talvez 3 combinações contra 12 de blefe. Deviam ser 70 para 30; eram 20 para 80. Contra alguém atento, um blefe ruim.”' },
    dominio: ['Calcular as duas frequências para qualquer tamanho.', 'Dizer por que uma mão serve ou não como blefe.'],
    fontes: ['chen', 'acevedo'],
  },
  {
    id: 'p-cfr', titulo: 'Como um programa aprende um equilíbrio', minutos: 45, area: 'jogos', prerequisitos: ['p-kuhn', 'p-simulacao'], laboratorio: 'cfr',
    objetivos: ['Entender a ideia de arrependimento.', 'Ver uma estratégia convergir.', 'Saber o que “resolvido” quer dizer.'],
    teoria: [
      { titulo: 'Arrependimento', natureza: 'modelo', texto: ['Depois de jogar, pergunte quanto teria ganho com cada outra ação. A diferença é o arrependimento por não a ter escolhido. Some os arrependimentos e, na próxima vez, escolha cada ação na proporção do que se acumulou de positivo.', 'Em jogos de dois jogadores e soma zero, se os dois fazem isso, a média das estratégias usadas se aproxima de um equilíbrio. A média, não a última.'] },
      { titulo: 'O método', natureza: 'modelo', texto: ['Zinkevich e colegas mostraram em 2007 como fazer a conta em jogos com informação oculta, decisão por decisão: a minimização de arrependimento contrafactual. Quase todos os solvers de poker derivam dela.', 'No laboratório, o programa começa no poker de Kuhn sem saber nada. Depois de dez rodadas ainda pode ser explorado em 18 centésimos de ficha; depois de mil, em pouco mais de 1; depois de dez mil, em 0,3.'] },
      { titulo: 'Medir a distância', natureza: 'exato', texto: ['A medida de qualidade é a exploração possível: quanto ganharia um adversário que conhecesse a sua estratégia e respondesse da melhor maneira. Zero é equilíbrio.', 'Em jogos pequenos ela se calcula por inteiro. No Hold’em sem limite completo, com as fichas usuais, não: nem se guarda a estratégia inteira, e por isso se trabalha com versões reduzidas.'] },
    ],
    pratica: { titulo: 'Uma rodada de arrependimento', introducao: 'Pedra, papel e tesoura. Você jogou pedra, ele jogou papel, e cada jogo vale 1.', passos: [{ texto: 'Resultado: −1. Com papel, seria 0; com tesoura, +1.' }, { texto: 'Arrependimentos: pedra 0, papel 1, tesoura 2.' }, { texto: 'Próxima estratégia: papel um terço, tesoura dois terços. Depois de muitas rodadas contra alguém que também se corrige, a média das suas estratégias tende a um terço para cada.' }] },
    erros: ['Achar que a última estratégia é a resposta.', 'Dizer que o programa “entende” o adversário.', 'Esquecer que a garantia é para dois jogadores.'],
    resumo: 'O programa acumula arrependimentos, e a média das suas estratégias converge. O que se mede é quanto ainda pode ser explorado.',
    exercicios: [
      numero('proporcao', 'Arrependimentos acumulados: passar 2, apostar 6. Com que chance, em %, se aposta na próxima rodada?', 75, '%', '6 ÷ 8 = 75%.', conta('100 * 6 / 8', .6)),
      numero('negativo', 'Arrependimentos: passar −3, apostar 5. Com que chance, em %, se aposta?', 100, '%', 'Só contam os positivos: 5 ÷ 5.', conta('100 * 5 / 5', .6)),
      mc('media', 'O que converge para o equilíbrio?', ['A última estratégia usada', 'A média das estratégias ao longo das rodadas', 'A primeira estratégia', 'O resultado de cada mão'], 1, 'A estratégia do momento pode oscilar sem parar; a média se estabiliza.'),
      mc('exploracao', 'Uma estratégia tem exploração possível igual a zero. Isso significa que:', ['Ganha de todos', 'Nenhuma resposta tira dela mais do que o valor do jogo', 'Nunca perde uma mão', 'É a que mais ganha contra iniciantes'], 1, 'É proteção, não lucro máximo.'),
    ],
    reflexao: { pergunta: 'Compare a regra do arrependimento com o seu exame depois de um erro. Em que se parecem, e em que o programa não serve de modelo?', criterios: ['Achei uma semelhança real.', 'Achei um limite da comparação.', 'Distingui corrigir uma ação de julgar uma pessoa.'], modelo: 'Parecem-se em perguntar, depois do fato, o que outra escolha teria dado, e em mudar pouco a pouco. Mas o programa conhece todos os desfechos e só soma números; eu vejo um desfecho só e preciso julgar com o que sabia. E arrependimento, na vida moral, é dor por um mal, não contabilidade.' },
    dominio: ['Calcular a próxima mistura a partir dos arrependimentos.', 'Explicar o que significa “quase resolvido”.'],
    fontes: ['zinkevich', 'bowling', 'kuhn'],
  },
  {
    id: 'p-solvers', titulo: 'O que os solvers dizem e o que não dizem', minutos: 45, area: 'jogos', prerequisitos: ['p-cfr', 'p-polarizacao'],
    objetivos: ['Distinguir três marcos da pesquisa em poker.', 'Listar as suposições por trás de uma solução.', 'Ler uma saída de solver sem idolatria.'],
    teoria: [
      { titulo: 'Três marcos', texto: ['Em 2015, Bowling e colegas anunciaram que o Hold’em com limite, entre dois jogadores, estava essencialmente resolvido: a estratégia deles poderia ser explorada em menos de um milésimo de big blind por mão.', 'Em 2017 o programa Libratus venceu quatro profissionais no jogo sem limite entre dois, em 120 mil mãos; o artigo saiu na Science. Em 2019, o Pluribus venceu profissionais em mesas de seis. Nenhum dos dois é uma solução do jogo: são estratégias muito fortes, sem prova de equilíbrio. Para seis jogadores, como se viu, o próprio equilíbrio não daria garantia.'] },
      { titulo: 'O que se põe na máquina', natureza: 'modelo', texto: ['Um solver comercial recebe faixas iniciais, tamanhos de aposta permitidos e fichas de cada lado, e devolve um equilíbrio aproximado daquele jogo reduzido. Mude uma entrada e a resposta muda.', 'Quando a frequência indicada é mista, as ações costumam valer quase o mesmo. Discutir se são 62% ou 58% é discutir ruído.'] },
      { titulo: 'O uso correto', texto: ['Pergunte pelo motivo, não pela frequência: que mãos apostam, quais passam, o que têm em comum? Uma regra que você entende vale mais do que cem tabelas.', 'Nesta escola não há solver de Hold’em. Os adversários do computador seguem regras simples e faixas aproximadas, e a análise compara chance e preço por simulação. São instrumentos de treino. O único jogo que o site resolve de fato é o de Kuhn.'] },
    ],
    pratica: { titulo: 'Ler uma recomendação', introducao: 'Um solver diz: nesta mesa, aposte um terço do pote com quase toda a faixa.', passos: [{ mesa: 'As 7d 2c', texto: 'Primeira pergunta: que faixas foram supostas? Quem aumentou antes do flop tem mais ases. A recomendação nasce dessa vantagem.' }, { mesa: 'As 7d 2c', texto: 'Segunda: por que tão pouco? Porque a mesa quase não tem projetos, e uma aposta pequena já incomoda as mãos médias.' }, { mesa: 'As 7d 2c', texto: 'Terceira: vale contra quem paga tudo? Não igualmente. Contra ele, aposte mais com valor e blefe menos. O solver supôs um adversário que se defende bem.' }] },
    erros: ['Chamar de “ótimo” o que é ótimo só para as entradas dadas.', 'Decorar frequências sem o motivo.', 'Tratar um adversário heurístico como se fosse um solver.'],
    resumo: 'Solução é sempre de um jogo definido. Pergunte pelas entradas, procure o motivo e desconfie das casas decimais.',
    exercicios: [
      mc('limite', 'Que versão do Hold’em foi considerada essencialmente resolvida em 2015?', ['Sem limite, seis jogadores', 'Com limite, dois jogadores', 'Sem limite, dois jogadores', 'Todas'], 1, 'Bowling e colegas, na Science, sobre o jogo com limite entre dois.'),
      mc('pluribus', 'O Pluribus venceu profissionais em mesas de seis. Isso prova que:', ['O jogo de seis está resolvido', 'A estratégia era muito forte, sem que haja prova de equilíbrio', 'Não existe acaso', 'Ele lia as cartas'], 1, 'Vencer na prática e resolver o jogo são afirmações diferentes.'),
      mc('entrada', 'Dois solvers discordam sobre a mesma mesa. A primeira coisa a verificar é:', ['Qual custa mais', 'Se receberam as mesmas faixas, tamanhos e fichas', 'Qual é mais novo', 'Qual tem mais casas decimais'], 1, 'Entradas diferentes definem jogos diferentes.'),
      mc('site', 'O que a análise deste site calcula?', ['O equilíbrio do Hold’em', 'Uma estimativa da sua chance, por simulação, comparada com o preço', 'A carta do adversário', 'A jogada perfeita'], 1, 'É uma primeira revisão, com faixas supostas e margem de erro.'),
    ],
    reflexao: { pergunta: 'Alguém afirma: “o solver manda apostar aqui”. Escreva três perguntas que você faria antes de concordar.', criterios: ['Perguntei pelas entradas.', 'Perguntei pela diferença de valor entre as ações.', 'Perguntei se o adversário real se parece com o suposto.'], modelo: 'Que faixas e que tamanhos foram permitidos? Quanto se perde ao passar em vez de apostar: muito ou quase nada? O adversário desta mesa se defende como o do modelo? Sem essas respostas, “o solver manda” é argumento de autoridade.' },
    dominio: ['Enunciar as suposições de uma solução apresentada por outro.', 'Traduzir uma saída de solver em um motivo.'],
    fontes: ['bowling', 'libratus', 'pluribus', 'acevedo'],
  },
  {
    id: 'p-exploracao', titulo: 'Explorar e expor-se', minutos: 50, area: 'adversarios', prerequisitos: ['p-bayes', 'p-kuhn'], laboratorio: 'kuhn',
    objetivos: ['Deduzir a melhor resposta a um desvio conhecido.', 'Medir o ganho e o risco de se afastar do centro.', 'Graduar o ajuste pela evidência.'],
    teoria: [
      { titulo: 'A regra do oposto', natureza: 'modelo', texto: ['Contra quem paga demais, blefe menos e aposte por valor com mais mãos. Contra quem desiste demais, blefe mais. Contra quem quase nunca blefa, desista das mãos médias quando ele aposta. Cada ajuste faz mais daquilo que o erro dele torna barato.'] },
      { titulo: 'Quanto rende', natureza: 'exato', texto: ['O poker de Kuhn permite medir. Se o segundo jogador nunca blefa, o primeiro sai de −1/18 para +1/18 de ficha por mão apenas mudando a resposta. O equilíbrio, contra o mesmo adversário, continuaria a render −1/18: protege, mas não cobra o erro.'] },
      { titulo: 'Quanto custa', natureza: 'modelo', texto: ['Todo desvio abre uma porta. Se você deixa de pagar com mãos médias porque ele “nunca blefa”, e ele começa a blefar, é você quem passa a perder. O ajuste deve ser proporcional à confiança: pequeno com poucos dados, maior com muitos, e reversível.', 'Contra vários adversários, explorar um pode expor você a outro. E contra alguém que não conhece, o centro é o melhor ponto de partida.'] },
    ],
    pratica: { titulo: 'Graduar o ajuste', introducao: 'Em quarenta rivers, ele pagou 33 apostas do tamanho do pote. A referência seria metade.', passos: [{ mesa: 'Ac Jd 8s 5h 3c', texto: 'Frequência: 82%. Margem de cerca de 12 pontos: de 70% a 94%. Mesmo o limite de baixo está longe de 50%.' }, { mesa: 'Ac Jd 8s 5h 3c', texto: 'Um blefe do tamanho do pote precisa funcionar metade das vezes; funciona 18%. Corte quase todos.' }, { mao: 'Ad 9d', mesa: 'Ac Jd 8s 5h 3c', texto: 'E aposte por valor com mãos que antes passariam, como par de ases com acompanhante médio. Se ele passar a desistir, desfaça o ajuste.' }] },
    erros: ['Ajustar ao máximo com dez observações.', 'Esquecer de voltar ao centro quando o adversário muda.', 'Atribuir ao adversário o erro que se gostaria que ele cometesse.'],
    resumo: 'Faça mais do que o erro dele torna barato, na medida da evidência, e conserve o caminho de volta.',
    exercicios: [
      numero('ganho', 'No poker de Kuhn, quanto o primeiro jogador melhora, em centésimos de ficha por mão, ao passar do equilíbrio para a melhor resposta contra quem nunca blefa?', 11.1, 'centésimos', 'De −5,6 para +5,6: 11,1 centésimos, ou 1/9 de ficha.', kuhn('melhora', .3)),
      numero('blefe', 'Ele desiste no river 70% das vezes. Você blefa 100 num pote de 100, sem chance se for pago. Qual é o valor esperado, em fichas?', 40, 'fichas', '70% × 100 − 30% × 100 = 40.', conta('.7 * 100 - .3 * 100', .6)),
      mc('paga', 'Ele paga demais. O ajuste correto é:', ['Blefar mais', 'Apostar por valor com mais mãos e blefar menos', 'Passar sempre', 'Apostar menor com mãos fortes'], 1, 'Quem paga demais financia as mãos de valor e torna o blefe caro.'),
      mc('risco', 'Qual é o risco de desistir sempre que um jogador “que nunca blefa” aposta?', ['Nenhum', 'Ele pode começar a blefar, e você não perceberá de imediato', 'As regras proíbem', 'O pote fica maior'], 1, 'Você não vê as mãos de que desistiu. O erro pode durar.'),
      mc('novo', 'Diante de um adversário totalmente desconhecido, o ponto de partida razoável é:', ['Supor que blefa muito', 'Supor que nunca blefa', 'Uma estratégia próxima do centro, ajustada aos poucos', 'Imitar o que ele fizer'], 2, 'Sem evidência não há o que explorar, e o centro limita a perda.'),
    ],
    reflexao: { pergunta: 'Escolha um adversário do computador e proponha um ajuste. Em que evidência ele se apoia, quanto você vai se afastar e o que o fará voltar?', criterios: ['Citei uma quantidade de observações.', 'O tamanho do ajuste é proporcional a ela.', 'Defini uma condição de retorno.'], modelo: 'Exemplo: “Em 25 rivers, Bento pagou 19. Vou deixar de blefar contra ele no river, mas não vou apostar por valor com qualquer par. Se ele desistir em cinco das próximas dez apostas, volto a blefar um pouco.”' },
    dominio: ['Deduzir o ajuste a partir do desvio, sem tabela.', 'Propor ajustes com evidência, medida e retorno.'],
    fontes: ['chen', 'sklansky', 'kuhn'],
  },
];
