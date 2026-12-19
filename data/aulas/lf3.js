// Lógica formal III — escolas e debates (etapas 6 e 7 do percurso de Lógica formal).
// Lógica clássica, não clássicas e modal; logicismo, formalismo e intuicionismo; paradoxos; Gödel; lógica, verdade e realidade.
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'lf3-1', titulo: 'Lógica clássica, lógicas não clássicas e lógica modal', duracao: '150 min',
  aprendera: ['Caracterizar a lógica clássica', 'Conhecer lógicas polivalentes, intuicionista e paraconsistente', 'Usar os operadores modais de necessidade e possibilidade', 'Avaliar o que significa haver "várias lógicas"'],
  prereq: ['Lógica formal II (módulo LF2)'],
  explicacao: `
<h3>O problema</h3>
<p>Se a lógica estabelece as regras do raciocínio correto, como pode haver várias lógicas?</p>
<h3>Lógica clássica</h3>
<p>A lógica clássica é a estudada no LF1: bivalente (toda proposição é verdadeira ou falsa), com os princípios de não contradição e do terceiro excluído valendo como teoremas ${tag('fato')}.</p>
<h3>Lógicas não clássicas</h3>
<p>Jan Łukasiewicz propôs por volta de 1920 uma lógica de três valores (verdadeiro, falso, indeterminado) ${tag('fato')}. Lotfi Zadeh introduziu os conjuntos difusos (fuzzy) em 1965, com graus de pertença entre 0 e 1 ${tag('fato')}. A lógica intuicionista, formalizada por Arend Heyting em 1930, rejeita o terceiro excluído como lei geral ${tag('fato')}. As lógicas paraconsistentes, como as de Newton da Costa, impedem que uma contradição torne tudo demonstrável ${tag('fato')}.</p>
<p>Essas propostas modificam aspectos diferentes. Uma semântica polivalente amplia o conjunto de valores possíveis. Em conjuntos difusos, um número representa o grau de pertença segundo uma função escolhida. Atribuir 0,6 à pertença de uma temperatura ao conjunto “quente” não equivale a afirmar que há 60% de chance de que uma medição resulte acima de um limiar. Na primeira leitura, a graduação pertence à forma de aplicar um predicado. Na segunda, calculamos uma probabilidade sobre resultados possíveis. Pergunte o que o número mede antes de interpretar ou comparar os dois modelos.</p>
<p>No raciocínio intuicionista, provar uma disjunção requer uma justificação que permita obter um dos lados. Não devemos interpretar a falta dessa justificação como uma prova da negação da disjunção. Por exemplo, diante de uma conjectura p ainda aberta, a leitura clássica de p ∨ ¬p garante uma disjunção verdadeira, mas não fornece prova de p nem prova de ¬p. O contraste esclarece a exigência construtiva. Ele não demonstra, por si só, que uma proposição específica seja indecidível em um sistema aritmético, o que exigiria um argumento separado sobre aquele sistema.</p>
<p>Para examinar a paraconsistência, imagine dois registros incompatíveis sobre o mesmo exemplar: um indica que está disponível e outro que não está. Uma lógica explosiva permite inferir qualquer fórmula a partir de premissas contraditórias; uma lógica paraconsistente exige que pelo menos algumas dessas inferências falhem. Assim uma divergência de cadastro não basta para concluir que outro exemplar foi emprestado. A mudança trata de quais consequências são autorizadas. Aceitar um método que raciocine com registros conflitantes não obriga o usuário a afirmar que as duas descrições correspondem simultaneamente à mesma situação real.</p>
<h3>Lógica modal</h3>
<p>A lógica modal acrescenta os operadores □ (é necessário que) e ◇ (é possível que). Na semântica relacional clássica da aula, ◇p equivale a ¬□¬p. C. I. Lewis desenvolveu a implicação estrita no início do século XX, e Saul Kripke propôs, por volta de 1959–1963, uma semântica de mundos possíveis ${tag('fato')}.</p>
<h3>Acessibilidade e avaliação local</h3>
<p>Um modelo relacional especifica quais pontos existem, quais pontos cada um acessa e onde as letras proposicionais são verdadeiras. Em w, □p exige que p seja verdadeira em todos os pontos acessíveis a partir de w. Já ◇p exige um ponto acessível em que p seja verdadeira. Se w acessa apenas v, e p é verdadeira em v mas falsa em w, □p é verdadeira em w. Assim □p → p falha ali. O contraexemplo depende de w não acessar a si mesmo. Se acrescentarmos essa ligação, w entra entre os pontos que □p deve verificar e o antecedente se torna falso na atribuição escolhida.</p>
<p>Uma relação reflexiva garante que cada ponto acesse a si mesmo. Nesse tipo de estrutura, se □p for verdadeira num ponto, p também será verdadeira naquele ponto. O resultado explica a validade do esquema T, □p → p, nessa classe de estruturas. Ele não decorre apenas do significado das letras ou de um exemplo favorável. Para verificar a dualidade, observe que negar que todos os pontos acessíveis satisfaçam ¬p equivale, na lógica clássica usada para construir o modelo, a afirmar que algum acessível satisfaz p. Quando não há ponto acessível, □¬p é verdadeira por vacuidade e ◇p é falsa, de modo que a dualidade continua valendo.</p>
<h3>Rivais ou complementares?</h3>
<p>Alguns lógicos sustentam que só uma lógica é correta; outros, que diferentes lógicas servem a diferentes domínios (pluralismo lógico) ${tag('debate')}. Em uma leitura aristotélico-tomista, os cálculos não clássicos podem ser examinados sem abandonar o princípio de não contradição como princípio do ser e do pensar ${tag('interpretacao')}.</p>
<p>Na formulação de Aristóteles, o mesmo predicado não pode pertencer e deixar de pertencer ao mesmo sujeito ao mesmo tempo e sob o mesmo aspecto. Verifique as quatro condições em um exemplo. “A sala está aberta para a equipe às oito” e “a sala está fechada ao público às oito” falam do mesmo lugar e tempo, mas os acessos são diferentes. “A sala abriu às oito e fechou às dez” distingue tempos. Antes de formalizar uma contradição, fixe essas referências. A precisão evita construir uma controvérsia a partir de uma ambiguidade da descrição.</p>
<p>Também convém distinguir três perguntas. A primeira é se um cálculo aceita p ∧ ¬p como premissa sem trivializar a consequência. A segunda é se alguma contradição é verdadeira. A terceira é se o princípio aristotélico descreve o que pode ocorrer na realidade. A primeira diz respeito a um sistema de inferência, a segunda a uma posição sobre verdade e a terceira a uma tese filosófica. Um lógico pode responder afirmativamente à primeira sem aceitar o dialeteísmo. Para defender a leitura aristotélica, apresente a passagem do texto e explique por que sua tese vai além de uma regra técnica de um cálculo.</p>
<p>Uma lógica modal clássica mostra ainda por que os rótulos da classificação não são mutuamente exclusivos. Ela pode preservar a avaliação clássica de ∧, ∨ e ¬ em cada ponto e acrescentar condições relacionais para □ e ◇. Assim “não clássica” pode designar uma mudança nas regras de consequência ou uma extensão da linguagem, dependendo da comparação. Registre em sua ficha o eixo que está usando. Pergunte se mudaram os valores, as regras, a linguagem ou a interpretação de um conectivo. Um mesmo sistema pode combinar mais de uma dessas características.</p>
<p>Compare o esquema T com □p → ◇p. Para o segundo, basta garantir que cada ponto de avaliação tenha algum ponto acessível. Se □p for verdadeira, qualquer acessível escolhido satisfará p; portanto ◇p será verdadeira. Uma relação pode satisfazer essa condição sem ser reflexiva: em dois pontos, deixe cada um acessar exclusivamente o outro. Nesse modelo o segundo esquema é válido para qualquer atribuição às letras, mas T ainda falha em uma atribuição que torne p verdadeira no outro ponto e falsa no atual. O exemplo mostra como duas condições relacionais próximas geram princípios distintos.</p>
<p>Agora retire todos os acessos de um ponto. Nesse ponto, ambas as fórmulas □p e □¬p são verdadeiras, quaisquer que sejam os valores locais de p. Já ◇p e ◇¬p são falsas. Esse resultado decorre do modo de avaliar quantificações sobre uma coleção vazia. Também não estabelece que p e ¬p são ambas verdadeiras no ponto atual. Use o caso para separar validade em uma estrutura de verdade de uma fórmula numa atribuição particular. Se um modelo destinado a representar conhecimento admitir pontos sem acesso, pergunte se essa consequência reflete o fenômeno estudado ou revela uma hipótese que precisa ser acrescentada à relação.</p>`,
  vocabulario: [
    ['Bivalência', 'Princípio de que toda proposição é verdadeira ou falsa.'],
    ['Lógica polivalente', 'Lógica com mais de dois valores de verdade.'],
    ['Lógica intuicionista', 'Lógica que exige construção da prova e rejeita o terceiro excluído como lei geral.'],
    ['Operador modal', '□ (necessário) e ◇ (possível).'],
    ['Mundo possível', 'Situação alternativa usada na semântica modal.'],
  ],
  exemplos: `<p><strong>Possibilidade e necessidade:</strong> faça w acessar v e u. Em v chove em Recife e em u não chove, para uma data fixada na legenda. Em w, a chuva é possível, pois v a satisfaz. Sua ausência também é possível, pois u a satisfaz. A chuva não é necessária, pois u é um contraexemplo à condição universal. O valor de “chove” em w precisa ser declarado separadamente.</p><p><strong>Mudança de relação:</strong> mantenha os mesmos pontos e valores, mas retire o acesso de w a u. A possibilidade de chuva continua verdadeira e a necessidade passa a ser verdadeira. Assim a avaliação modal pode mudar sem modificar a verdade das letras em cada ponto.</p>`,
  contexto: `<p>No Brasil, o trabalho de Newton da Costa é uma porta de entrada para distinguir a história da lógica da análise de um cálculo específico. Ao preparar a ficha, identifique a obra ou o artigo que será examinado e o sistema de que ele trata. Compare a pergunta sobre evitar explosão com a pergunta sobre conservar as inferências empregadas em argumentos comuns. Um exemplo operacional é o conflito entre registros de um acervo: delimite em que ponto há desacordo e o que ainda pode ser inferido de informações não conflitantes.</p><p>A semântica modal oferece uma ponte com a filosofia da linguagem e a matemática das relações. Ao ler “é necessário”, pergunte se o enunciado exprime necessidade lógica, uma norma ou uma conclusão que segue dos dados disponíveis. A mesma forma gráfica pode representar interpretações distintas conforme a relação escolhida para os pontos do modelo. Na atividade, declare a interpretação e compare o resultado com a leitura aristotélica de uma contradição. As duas análises tratam de problemas diferentes e podem ser avaliadas separadamente.</p>`,
  argumento: {
    titulo: 'Por que as lógicas não clássicas não negam a não contradição', tag: 'interpretacao',
    premissas: ['Para construir e estudar qualquer lógica, usamos uma metalinguagem em que distinguimos o que vale do que não vale.', 'Essa distinção supõe que uma coisa não pode valer e não valer ao mesmo tempo e no mesmo sentido.', 'Logo, o princípio de não contradição opera mesmo onde se estudam cálculos que o restringem.'],
    conclusao: 'Logo, as lógicas não clássicas são instrumentos formais que não refutam o primeiro princípio.',
    nota: 'É a leitura aristotélico-tomista; defensores do dialeteísmo, como Graham Priest, a contestam.',
  },
  objecoes: [
    { objecao: 'Se há várias lógicas, a lógica é convenção arbitrária.', tag: 'debate',
      resposta: 'Cada sistema é escolhido por razões: o domínio, o que se quer preservar, as consequências. A escolha não é arbitrária, e há debate racional sobre qual lógica é adequada a cada uso.' },
    { objecao: 'Se □p é verdadeira, p deve ser verdadeira no ponto atual por definição.', tag: 'debate',
      resposta: 'A definição de □ só quantifica sobre pontos acessíveis. O ponto atual entra no teste se houver uma ligação dele consigo mesmo. É a reflexividade que garante essa ligação em todos os pontos.' },
  ],
  aplicacao: `<p>Monte um quadro comparativo das lógicas estudadas. Para cada caso, indique se a diferença está na linguagem, nos valores, na interpretação ou na consequência, e justifique com um exemplo. Em seguida, desenhe dois modelos com os mesmos pontos e valores para p, mas com relações distintas. Calcule □p e ◇p no ponto marcado e explique se o esquema T é garantido pela classe de estruturas que você escolheu. Encerre com um parágrafo que distinga rejeição da explosão, afirmação de uma contradição verdadeira e o princípio formulado na Metafísica de Aristóteles.</p>`,
  fonte: {
    obra: 'Aristóteles, Metafísica, livro IV (Γ), cap. 3', link: null,
    orientacao: `<p>Na <a href="https://classics.mit.edu/Aristotle/metaphysics.4.iv.html">Metafísica IV.3–4</a>, identifique as qualificações de tempo e respeito. Em <a href="https://files.commons.gc.cuny.edu/wp-content/blogs.dir/1358/files/2019/03/Semantical-Considerations-on-Modal-Logic-PUBLIC.pdf#page=2">Semantical Considerations on Modal Logic</a>, localize a definição da estrutura reflexiva. Compare-a com o contraexemplo da aula, que usa uma relação sem reflexividade para testar o esquema T.</p>`,
  },
  perguntas: [
    { p: 'O que caracteriza a lógica clássica?', r: 'Bivalência, não contradição e terceiro excluído.' },
    { p: 'O que rejeita a lógica intuicionista?', r: 'O terceiro excluído como lei geral.' },
    { p: 'Como se define ◇p a partir de □?', r: '¬□¬p.' },
  ],
  exercicios: [
    mc('A lógica de três valores foi proposta por:', ['Łukasiewicz', 'Frege', 'Kripke', 'Boole'], 0, 'Por volta de 1920.'),
    mc('Os conjuntos difusos são de:', ['1920', '1930', '1965', '1987'], 2, 'Zadeh.'),
    mc('□p significa:', ['p é possível', 'p é necessário', 'p é falso', 'p é provável'], 1, 'Modal.'),
    mc('A semântica de mundos possíveis é associada a:', ['Kripke', 'Boole', 'Peano', 'Pedro Hispano'], 0, 'Lógica modal.'),
    mc('A lógica paraconsistente impede que uma contradição:', ['Seja escrita', 'Torne tudo demonstrável', 'Seja falsa', 'Seja verdadeira'], 1, 'Trivialização.'),
    disc('Monte o quadro comparativo das cinco lógicas.', ['Lógicas', 'Diferenças', 'Autores e datas', 'Usos']),
  ],
  resumo: ['Clássica: bivalente.', 'Polivalente (Łukasiewicz) e difusa (Zadeh).', 'Intuicionista (Heyting, 1930).', 'Paraconsistente (Newton da Costa).', 'Modal: □ e ◇; Kripke.'],
  referencias: [
    { texto: 'Aristóteles, Metafísica, livro IV.', livro: 'aristoteles-metafisica' },
    { texto: 'Susan Haack, Filosofia das lógicas (1978).' },
    { texto: 'Newton da Costa, Ensaio sobre os fundamentos da lógica (1980).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o quadro comparativo', 'Ler a fonte indicada'],
  revisao: [['Bivalência', 'V ou F.'], ['□', 'Necessário.'], ['Paraconsistente', 'Sem trivialização.']],
  avancado: {
    texto: `<h3>Os sistemas modais</h3>
<p>Os sistemas modais mais conhecidos (K, T, S4, S5) diferem pelos axiomas aceitos ${tag('fato')}. T acrescenta □p → p (o necessário é verdadeiro); S4 acrescenta □p → □□p; S5 acrescenta ◇p → □◇p ${tag('fato')}. Na semântica de Kripke, K não impõe condição especial. T exige reflexividade; S4 exige reflexividade e transitividade; S5 pode ser caracterizado por relações de equivalência. Em um mundo w, □p requer p em todos os mundos acessíveis a partir de w, e ◇p requer p em pelo menos um ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Susan Haack, Filosofia das lógicas (1978), capítulo sobre lógica modal.' }],
    exercicios: [
      mc('O axioma □p → p caracteriza o sistema:', ['K', 'T', 'Só S5', 'Nenhum'], 1, 'Reflexividade.'),
      mc('S4 acrescenta:', ['□p → □□p', '◇p → p', 'p → □p', '¬p'], 0, 'Transitividade.'),
      mc('Em S5 a acessibilidade é:', ['De equivalência', 'Vazia', 'Só simétrica', 'Aleatória'], 0, 'Kripke.'),
      disc('Explique por que □p → p é plausível e p → □p não é.', ['Axioma T', 'Contraexemplo', 'Explicação', 'Conclusão'])],
  },
}),

aula({
  id: 'lf3-2', titulo: 'Logicismo, formalismo e intuicionismo', duracao: '150 min',
  aprendera: ['Expor as três grandes escolas de fundamentos da matemática', 'Explicar o programa de Hilbert', 'Explicar a crítica intuicionista de Brouwer', 'Avaliar as consequências dos teoremas de Gödel para essas escolas'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>Depois dos paradoxos dos conjuntos, como garantir que a matemática está bem fundada?</p>
<h3>Logicismo</h3>
<p>Frege, Russell e Whitehead sustentaram que a matemática se reduz à lógica: os números e suas leis se definiriam e provariam a partir de noções puramente lógicas ${tag('fato')}. O paradoxo de Russell e a necessidade de axiomas como o do infinito enfraqueceram o projeto ${tag('interpretacao')}.</p>
<p>Uma maneira de examinar a proposta logicista de Russell é começar pela comparação sem contagem. Se cada chave de um conjunto abre um armário distinto e todos os armários escolhidos têm exatamente uma chave, a correspondência estabelece que os conjuntos têm a mesma cardinalidade. No capítulo II da <em>Introdução à filosofia matemática</em>, Russell chama similares as classes que podem ser relacionadas desse modo. A relação é reflexiva pela correspondência de cada objeto consigo mesmo, simétrica pela inversão dos pares e transitiva pela composição de correspondências.</p>
<p>Russell passa da comparação à definição: o número de uma classe reúne as classes similares a ela. Assim, duas classes com objetos diferentes entram no mesmo grupo quando há uma bijeção. A explicação oferece um critério que não começa por atribuir um numeral a cada elemento. Ainda se deve justificar em que sistema se fala de classes e em que condições a coleção empregada na definição pode ser formada. Construir uma correspondência concreta verifica a similaridade do exemplo; não demonstra, isoladamente, que toda a aritmética foi reduzida à lógica.</p>
<h3>Formalismo</h3>
<p>David Hilbert propôs, nos anos 1920, formalizar a matemática em sistemas axiomáticos e provar, por métodos finitários seguros, que esses sistemas são consistentes ${tag('fato')}. É o "programa de Hilbert" ${tag('fato')}.</p>
<p>Uma formalização permite distinguir a escrita de uma teoria da investigação sobre suas provas. Dentro da teoria, usa-se uma regra para passar de fórmulas a outra fórmula. Ao estudar a teoria de fora, podemos contar passos, verificar se cada regra foi aplicada corretamente e perguntar se existe uma derivação de uma contradição. Na discussão do programa, a pergunta decisiva é quais recursos se podem usar nesse segundo nível. Uma teoria mais forte pode ajudar a examinar uma teoria mais fraca, mas suas próprias hipóteses precisam ser declaradas. Isso torna explícito em que sentido o resultado é relativo.</p>
<p>Considere um cálculo com uma premissa p e uma regra que permite repetir a última fórmula. Uma inspeção do primeiro passo e da regra mostra que toda linha de uma derivação nesse cálculo é p. Logo, se ¬p for uma escrita distinta, não pode ser derivada por esse procedimento. Esse é um exemplo deliberadamente simples de demonstração sobre provas: examinamos a forma de todas as derivações sem procurar uma por uma. Ele não estabelece a consistência de um cálculo aritmético. Sistemas mais fortes incluem regras para combinar fórmulas e construir demonstrações que o argumento simples não alcança.</p>
<h3>Intuicionismo</h3>
<p>L. E. J. Brouwer, a partir de sua tese de 1907, sustentou que a matemática é construção mental e que só existe o que se pode construir ${tag('fato')}. Por isso rejeitou provas de existência por redução ao absurdo que não exibem o objeto e o uso irrestrito do terceiro excluído em domínios infinitos ${tag('fato')}.</p>
<p>Em uma interpretação construtiva de uma prova de existência, a resposta precisa fornecer um objeto e uma verificação. Para “existe um inteiro par entre 5 e 8”, ofereça 6 e verifique que é o dobro de 3 e pertence ao intervalo. Em uma coleção finita com teste decidível para cada elemento, também é possível examinar todos os candidatos. O procedimento entrega um testemunho quando encontra um caso, e uma demonstração de que nenhum candidato serve quando esgota a lista. A existência de um teste para cada candidato em um domínio infinito não garante que a busca pelo primeiro caso termine quando nenhum existe.</p>
<p>Considere a diferença entre refutar a hipótese de que um objeto não existe e oferecer uma construção do objeto. Em lógica clássica, certas passagens da dupla negação à afirmação são admitidas em geral. Uma leitura construtiva procura os dados que permitam executar a construção. Ela ainda pode usar argumentos que supõem uma afirmação e derivam contradição para demonstrar sua negação. Assim, a discussão de Brouwer não equivale a proibir qualquer argumento indireto. Identifique se a passagem estudada termina numa negação ou se pretende produzir uma afirmação de existência.</p>
<h3>Gödel</h3>
<p>O segundo teorema da incompletude limita as provas internas de consistência: uma teoria consistente, efetivamente axiomatizada e com aritmética suficiente para as condições usuais de derivabilidade não prova a sentença que expressa sua própria consistência da maneira padrão ${tag('fato')}. A consequência para o programa de Hilbert depende de que os métodos pretendidos possam ser representados dentro da teoria relevante. As três escolas continuam com herdeiros, e há também o platonismo (realismo) matemático, defendido pelo próprio Gödel ${tag('fato')}.</p>
<p>Distinga a teoria estudada e a teoria em que se faz a demonstração sobre ela. Um sistema mais forte pode provar a consistência de outro, mediante hipóteses que precisam ser explicitadas. Isso não fornece automaticamente uma prova da consistência do sistema mais forte. A questão metodológica do programa de Hilbert era quais recursos poderiam ser aceitos na demonstração. Por isso, a impossibilidade de certa prova interna precisa ser separada da possibilidade de provas relativas e de análises de teorias mais fracas.</p>
<h3>Comparar as perguntas das três escolas</h3>
<p>Escolha o enunciado “há um número primo entre seis e dez”. Sete fornece a testemunha: está no intervalo e seus únicos divisores positivos são um e sete. Na perspectiva logicista, pergunte como definir número, intervalo e divisibilidade a partir dos recursos lógicos escolhidos. Na análise metateórica, pergunte em qual sistema se pode formular a afirmação e conferir cada passo da prova. Na perspectiva construtiva, observe o objeto apresentado e o procedimento que confirma a propriedade. O exemplo permite as três análises. A divergência aparece em problemas nos quais uma prova clássica garante uma existência sem oferecer uma construção explícita.</p>
<p>Para testar a diferença, formule um problema sobre uma lista infinita de inteiros com um critério decidível para cada termo. Se um termo satisfizer o critério, existe um procedimento que percorre a lista e eventualmente o encontra. Se nenhum satisfizer, a mesma busca pode continuar indefinidamente. Testar um termo e decidir a existência em toda a lista são perguntas com quantificações diferentes. Uma solução construtiva pode fornecer um limite para a busca, construir o termo por outro método ou demonstrar que nenhum termo serve. Declare qual dessas três formas de evidência foi realmente obtida.</p>
<p>Volte agora à discussão sobre consistência. Em um sistema aritmético, enumerar provas e conferir suas linhas não encerra por si só a investigação sobre a existência de uma prova de contradição. Se houver uma derivação, uma enumeração completa a encontrará. Se não houver, a busca vazia não devolve um certificado. Compare a situação com a procura de um testemunho em uma lista infinita. Os procedimentos são diferentes, mas a distinção entre encontrar um caso positivo e provar ausência de casos é comum aos dois exemplos.</p>
<p>Para situar o platonismo, pergunte se a existência de uma entidade matemática depende de haver uma construção ou uma demonstração disponível. Um realista pode sustentar que a questão tem resposta determinada sem que a conheçamos. Essa posição filosófica não fornece uma regra para aceitar provas mal justificadas. Ao avaliar uma defesa do realismo, procure distinguir as afirmações sobre objetos das afirmações sobre os limites de um sistema de prova.</p>`,
  vocabulario: [
    ['Logicismo', 'Tese de que a matemática se reduz à lógica.'],
    ['Formalismo', 'Tese de que a matemática é estudo de sistemas formais; programa de Hilbert.'],
    ['Intuicionismo', 'Tese de que a matemática é construção mental (Brouwer).'],
    ['Métodos finitários', 'Raciocínios sobre objetos finitos e concretos, considerados seguros por Hilbert.'],
    ['Platonismo matemático', 'Tese de que os objetos matemáticos existem independentemente da mente.'],
  ],
  exemplos: `<p><strong>Prova por casos:</strong> considere S = (√2)<sup>√2</sup>. Se S for racional, a = b = √2 resolve o problema de encontrar dois irracionais cuja potência seja racional. Se S for irracional, tome a = S e b = √2, pois então a<sup>b</sup> = 2. A prova apresentada usa os dois casos sem estabelecer qual deles vale. Distinguir essa demonstração de uma solução que indica um par específico exige ler o caminho da prova.</p><p><strong>Teste finito:</strong> para achar um múltiplo de quatro em {9, 10, 11, 12}, basta testar todos os elementos. Doze fornece o testemunho e 12 = 4 × 3 verifica a propriedade.</p>`,
  contexto: `<p>No Brasil, o Centro de Lógica, Epistemologia e História da Ciência da Unicamp é uma referência para localizar estudos sobre fundamentos. Ao montar uma ficha, indique se o texto consultado é um artigo histórico, um manual de lógica ou uma defesa filosófica. Uma reconstrução moderna pode tornar um argumento mais claro sem reproduzir sua formulação original. Para atribuir uma tese a um autor, localize a edição e a passagem. Para avaliar um exemplo didático, indique por que ele representa bem a tese ou que casos ele deixa de fora.</p><p>A discussão atravessa também a computação. Um procedimento que verifica uma prova fornecida resolve um problema diferente de um procedimento que encontra uma prova para todo enunciado. Um algoritmo que devolve explicitamente um objeto verificável cumpre outra função. Compare essas tarefas com a análise dos fundamentos: definir os objetos, estabelecer o alcance das regras e explicar que informação passa de uma demonstração para a conclusão. A comparação ajuda a situar as escolas sem convertê-las em rótulos mutuamente exclusivos para todos os problemas.</p>`,
  argumento: {
    titulo: 'Por que Gödel atingiu o programa de Hilbert', tag: 'argumento',
    premissas: ['Hilbert queria provar a consistência da matemática dentro de um sistema seguro.', 'O segundo teorema de Gödel mostra que um sistema consistente suficientemente forte não prova a própria consistência.', 'Os métodos finitários são, presumivelmente, representáveis dentro desses sistemas.'],
    conclusao: 'Logo, o programa de Hilbert, na forma original, não pode ser cumprido.',
    nota: 'Versões modificadas do programa continuam sendo estudadas (teoria da prova).',
  },
  objecoes: [
    { objecao: 'O intuicionismo é só uma excentricidade filosófica.', tag: 'debate',
      resposta: 'A lógica intuicionista tem aplicações importantes, por exemplo em computação: provas construtivas correspondem a programas. Pode-se discordar da filosofia de Brouwer e reconhecer a fecundidade técnica do intuicionismo.' },
    { objecao: 'Se uma teoria não prova a própria consistência, então ela é contraditória.', tag: 'debate',
      resposta: 'O teorema usa a consistência como hipótese metateórica. Sob as condições indicadas, o que se limita é uma prova interna da sentença de consistência, e não a possibilidade de a teoria ser consistente.' },
  ],
  aplicacao: `<p>Escreva um quadro de logicismo, formalismo e intuicionismo, distinguindo o problema, a proposta e um limite de cada posição. Acrescente o platonismo e indique em que sentido uma tese sobre objetos difere de uma regra para demonstrar teoremas. Escolha um enunciado de existência, dê um testemunho quando possível e diga como o verificou. Em outro exemplo, separe as afirmações feitas dentro de um cálculo da pergunta metateórica sobre o cálculo. Justifique as distinções com uma passagem da fonte e marque o que pertence à reconstrução da aula.</p>`,
  fonte: {
    obra: 'Bertrand Russell, Introdução à filosofia matemática (1919), cap. 1 e 2', link: null,
    orientacao: `<p>Em <a href="https://cla.csulb.edu/departments/philosophy/wp-content/uploads/2015/11/Russell-1919-Introduction-to-Mathematical-Philosophy-chs.-1-2.pdf#page=17">Russell, Introdução à filosofia matemática, cap. II</a>, verifique a definição de similaridade por correspondência biunívoca. Construa uma correspondência entre duas chaves e dois copos, inverta os pares e explique que pressuposto sobre classes a definição de número exige. VERIFICAÇÃO PENDENTE das passagens de Hilbert e Brouwer.</p>`,
  },
  perguntas: [
    { p: 'O que sustenta o logicismo?', r: 'Que a matemática se reduz à lógica.' },
    { p: 'Qual era o programa de Hilbert?', r: 'Formalizar a matemática e provar sua consistência por métodos finitários.' },
    { p: 'O que rejeita o intuicionismo?', r: 'Provas de existência não construtivas e o terceiro excluído irrestrito em domínios infinitos.' },
  ],
  exercicios: [
    mc('Brouwer é ligado ao:', ['Logicismo', 'Formalismo', 'Intuicionismo', 'Platonismo'], 2, '1907.'),
    mc('O programa de consistência é de:', ['Frege', 'Hilbert', 'Brouwer', 'Russell'], 1, 'Anos 1920.'),
    mc('Gödel defendeu o:', ['Platonismo matemático', 'Intuicionismo', 'Nominalismo', 'Ceticismo'], 0, 'Realismo.'),
    mc('O teorema que atinge Hilbert é o:', ['Primeiro de Gödel', 'Segundo de Gödel', 'De Tarski', 'De Pitágoras'], 1, 'Consistência.'),
    mc('A lista de 23 problemas de Hilbert é de:', ['1879', '1900', '1931', '1936'], 1, 'Congresso.'),
    disc('Monte o quadro das quatro posições sobre os fundamentos da matemática.', ['Teses', 'Autores', 'Dificuldades', 'Avaliação']),
  ],
  resumo: ['Logicismo: Frege, Russell.', 'Formalismo: Hilbert.', 'Intuicionismo: Brouwer.', 'Gödel limita o programa de Hilbert.', 'Platonismo: Gödel.'],
  referencias: [
    { texto: 'Bertrand Russell, Introdução à filosofia matemática (1919).' },
    { texto: 'Stephen Barker, Filosofia da matemática (1964).' },
    { texto: 'Ernest Nagel e James R. Newman, A prova de Gödel (1958).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o quadro', 'Ler a fonte indicada'],
  revisao: [['Logicismo', 'Matemática = lógica.'], ['Hilbert', 'Consistência.'], ['Brouwer', 'Construção.']],
  avancado: {
    texto: `<h3>Provas como programas</h3>
<p>A correspondência de Curry–Howard estabelece um paralelo entre provas na lógica intuicionista e programas tipados: uma proposição corresponde a um tipo, e uma prova a um programa desse tipo ${tag('fato')}. Assistentes de prova como Coq (hoje Rocq) e Lean exploram essa ideia para verificar provas matemáticas por computador ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Morten Sørensen e Paweł Urzyczyn, Lectures on the Curry–Howard Isomorphism (2006).' }],
    exercicios: [
      mc('Na correspondência de Curry–Howard, uma proposição corresponde a um:', ['Tipo', 'Número', 'Circuito', 'Conjunto vazio'], 0, 'Tipos.'),
      mc('Uma prova corresponde a um:', ['Programa', 'Axioma', 'Paradoxo', 'Mundo'], 0, 'Programas.'),
      mc('Lean é um:', ['Assistente de prova', 'Silogismo', 'Paradoxo', 'Sistema modal'], 0, 'Verificação.'),
      disc('Explique por que a lógica intuicionista se ajusta bem à computação.', ['Construção', 'Programas', 'Exemplo', 'Limites'])],
  },
}),

aula({
  id: 'lf3-3', titulo: 'Paradoxos: o mentiroso, o sorites e Russell', duracao: '150 min',
  aprendera: ['Formular os paradoxos clássicos', 'Distinguir paradoxos semânticos e de conjuntos', 'Conhecer soluções propostas', 'Avaliar o que os paradoxos ensinam'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Um paradoxo parte de premissas aparentemente aceitáveis e, por raciocínio aparentemente válido, chega a uma conclusão inaceitável. Onde está o erro?</p>
<h3>O mentiroso</h3>
<p>Atribuído a Eubulides de Mileto (século IV a.C.): "esta frase é falsa" é verdadeira se e só se é falsa ${tag('fato')}. Tarski propôs separar linguagem-objeto e metalinguagem; Kripke (1975) propôs uma teoria em que certas frases ficam sem valor de verdade ${tag('fato')}.</p>
<h3>O sorites</h3>
<p>Também atribuído a Eubulides: um grão de areia não é um monte; acrescentar um grão a algo que não é um monte não faz um monte; logo, nenhuma quantidade de grãos é um monte ${tag('fato')}. O paradoxo mostra o problema dos termos vagos ${tag('interpretacao')}. Propostas incluem lógicas de graus, o supervaloracionismo e o epistemicismo (há um limite preciso, mas não o conhecemos) ${tag('debate')}.</p>
<h3>Russell</h3>
<p>O paradoxo de Russell (LF2) levou a soluções como a teoria dos tipos de Russell e a teoria axiomática dos conjuntos de Zermelo (1908), depois Zermelo–Fraenkel, que restringe a formação de conjuntos ${tag('fato')}.</p>
<p>Em seu artigo de 1908, Russell considera a classe dos objetos que não são membros de si mesmos. Para reconstruir a contradição, suponha que exista um conjunto R com exatamente esses conjuntos como membros. Então, para qualquer x, x ∈ R se e somente se x ∉ x. Substitua x por R. Se R pertencer a R, a condição exige que não pertença. Se não pertencer, satisfaz a condição para pertencer. As duas direções provêm da mesma hipótese de formação. O problema surge quando a propriedade usada para selecionar membros pode definir um conjunto desse alcance.</p>
<p>Uma resposta limita a formação a subconjuntos de um conjunto já dado. Fixe A e separe os x em A que não pertencem a si mesmos. Para o subconjunto B assim formado, vale x ∈ B se e somente se x ∈ A e x ∉ x. Substituir B por x não repete a equivalência anterior, pois agora a pertença a A é outra condição. O raciocínio mostra que B não pode ser membro de A. Ele não torna impossível toda seleção por predicados; mostra por que o conjunto de partida autorizado importa.</p>
<p>Uma resposta por tipos organiza a linguagem de modo que certas expressões não sejam admissíveis. Em um exemplo simplificado, a relação de pertença liga um objeto a uma coleção do tipo apropriado. Escrever x ∈ x tentaria usar o mesmo termo em papéis incompatíveis. Compare as duas estratégias: limitar a existência de conjuntos e limitar a formação de expressões são intervenções em pontos diferentes. Ao avaliar uma solução, indique qual hipótese do argumento original ela remove e quais usos legítimos da linguagem matemática consegue preservar.</p>
<h3>O que ensinam</h3>
<p>Os paradoxos não mostram que a razão é incoerente; mostram que certas noções (verdade, conjunto, termos vagos) exigem cuidado, e foram motor de grandes avanços ${tag('interpretacao')}.</p>
<h3>Reconstruir o mentiroso</h3>
<p>Chame L ao enunciado que diz de si mesmo que não é verdadeiro. Suponha que podemos aplicar a L o mesmo princípio que usamos para frases comuns: afirmar que uma frase é verdadeira equivale a afirmar o que ela diz. Então “L é verdadeira” equivale a “L não é verdadeira”. O raciocínio exige, de um lado, que a linguagem consiga formar a frase autorreferente e, de outro, que a regra sobre verdade se aplique a ela sem restrição. Identificar essas condições permite comparar soluções sem simplesmente declarar que a frase é estranha.</p>
<p>Uma hierarquia desloca para uma metalinguagem o predicado de verdade que avalia frases de uma linguagem anterior. Por exemplo, um comentário em português sobre uma fórmula do cálculo pode atribuir verdade a essa fórmula usando descrições que não pertencem ao próprio cálculo. Se o predicado disponível no nível superior se aplica apenas ao anterior, uma frase do nível superior não pode aplicar a si mesma aquele predicado. A estratégia conserva avaliações ordinárias, mas limita a pretensão de usar um único predicado irrestrito para todas as frases da mesma linguagem. Essa limitação é parte da proposta, não um acidente do exemplo.</p>
<p>Outra resposta considera que, num procedimento de avaliação que começa por frases já decididas sem invocar o próprio predicado de verdade, algumas frases nunca recebem valor. O mentiroso fornece o contraste: tentar decidir seu valor consultando o valor da frase volta ao ponto de partida. A explicação não autoriza concluir que toda frase que fala de si é problemática. Uma frase como “Esta frase tem cinco palavras” pode ser verificada por contagem com uma convenção explícita. A diferença está no tipo de dependência que a frase introduz, e não apenas em mencionar a si mesma.</p>
<h3>Encontrar a premissa universal no sorites</h3>
<p>Escreva M(n) para “n grãos, dispostos do modo fixado no exercício, formam um monte”. A base é ¬M(1). O passo propõe ¬M(n) → ¬M(n + 1) para todo n. Com a base e o passo, a indução obtém ¬M(n) para cada n positivo. O conflito aparece se também aceitamos M(N) para algum N grande. A sensação de que um grão tem pouca importância em casos ordinários não basta para justificar o passo universal. Declare o que acontece quando todas as etapas intermediárias precisam obedecer à mesma regra.</p>
<p>Uma estratégia admite várias maneiras precisas de delimitar o predicado vago, compatíveis com o uso. Em cada escolha há um último caso negativo antes da passagem a um caso positivo, embora o limite varie conforme a escolha. Assim, a generalização de tolerância falha em cada delimitação, mas apontar um único par de números que constitua a passagem em todas elas pode ser impossível. Outra estratégia sustenta que há um limite preciso desconhecido. As respostas concordam em recusar a passagem universal e discordam sobre o que sustenta a fronteira. Para compará-las, indique que pressuposto cada uma aceita sobre o uso da palavra.</p>
<p>Os três paradoxos podem terminar em incompatibilidades, mas uma intervenção aplicada indiscriminadamente perderia a causa de cada caso. A separação entre níveis de linguagem trata da regra de verdade no mentiroso. A restrição de compreensão trata da formação de conjuntos em Russell. A revisão da tolerância trata das passagens entre casos no sorites. Para decidir se uma solução é informativa, reconstrua primeiro a derivação e explique o que a mudança preserva. Use um caso ordinário que ainda funcione como controle e um caso limítrofe que revele a dificuldade restante.</p>
<p>Considere agora duas frases distintas: a primeira afirma que a segunda é verdadeira, e a segunda afirma que a primeira é falsa. Cada frase menciona apenas a outra, mas juntas geram um ciclo. Se a primeira for verdadeira, a segunda é verdadeira e então a primeira é falsa. Se a primeira for falsa, a segunda diz algo verdadeiro e isso torna verdadeira a primeira. Essa construção mostra por que bloquear apenas uma frase que contenha seu próprio nome não resolve o problema de dependência.</p>
<p>Compare essa dupla com duas frases das quais a primeira relata o resultado de uma contagem e a segunda afirma que o relato é verdadeiro. Dentro da convenção adotada, a contagem permite avaliar a primeira sem consultar a segunda. A avaliação segue numa direção e termina num dado independente. Ao representar o exemplo com setas, use cada seta para indicar qual afirmação precisa ser avaliada antes de outra. Explique se o caminho termina ou retorna ao ponto de partida.</p>`,
  vocabulario: [
    ['Paradoxo', 'Raciocínio aparentemente correto que chega a conclusão inaceitável.'],
    ['Paradoxo semântico', 'Paradoxo que envolve verdade, referência ou significado.'],
    ['Termo vago', 'Termo sem fronteira precisa de aplicação (monte, calvo, alto).'],
    ['Teoria dos tipos', 'Hierarquia que impede um conjunto de conter a si mesmo.'],
    ['ZF', 'Teoria axiomática dos conjuntos de Zermelo–Fraenkel.'],
  ],
  exemplos: `<p><strong>O calvo:</strong> o exemplo simplifica o predicado para depender só da contagem de fios. Parta de um caso com muitos fios que o grupo classifique como não calvo. A hipótese de tolerância diz que, em qualquer caso assim classificado, a perda de um fio jamais muda a classe. Aplicar isso repetidamente estende a classificação até zero fios. A hipótese de tolerância é mais forte do que uma observação sobre um caso comum.</p><p><strong>Um predicado com fronteira explícita:</strong> se uma regra atribui uma categoria a quantidades maiores ou iguais a dez, passar de nove a dez muda a categoria. O passo do sorites tem um contraexemplo imediato.</p>`,
  contexto: `<p>No Brasil, relacione os paradoxos ao estudo de lógicas não clássicas apresentado em LF3-1. Uma estratégia paraconsistente investiga como raciocinar sob premissas conflitantes sem tornar toda conclusão derivável. Uma estratégia de restrição procura identificar a hipótese que permite gerar a contradição. Para comparar as duas, pergunte se o problema exige tratar informações conflitantes que já existem ou construir uma linguagem em que certo argumento deixe de ser formulável. As perguntas podem coexistir sem ter a mesma resposta.</p><p>Na prática de classificação, uma biblioteca pode precisar decidir se um livro é curto para uma atividade. Um critério de páginas definido antecipadamente torna a decisão operacional reprodutível. Esse critério pode variar entre atividades e não precisa reproduzir toda a aplicação ordinária da palavra “curto”. O exemplo separa uma convenção administrativa de uma tese geral sobre vagueza. Para um contraste histórico, use a passagem de Russell e identifique por que fixar um número de páginas não ofereceria solução para um problema de formação de conjuntos.</p>`,
  argumento: {
    titulo: 'Por que os paradoxos não destroem a lógica', tag: 'argumento',
    premissas: ['Um paradoxo mostra que um conjunto de premissas leva a algo inaceitável.', 'Logo, ao menos uma premissa ou regra usada deve ser revista.', 'Identificar e corrigir essa premissa é progresso do conhecimento, não sua ruína.'],
    conclusao: 'Logo, os paradoxos são ocasião de aprofundamento, não prova de que a lógica falha.',
    nota: 'A história de Russell, Zermelo e Tarski ilustra isso.',
  },
  objecoes: [
    { objecao: 'O sorites prova que não existem montes nem calvos.', tag: 'debate',
      resposta: 'Essa conclusão (niilismo sobre termos vagos) foi defendida por poucos. A maioria prefere rever a premissa indutiva ou a lógica clássica para termos vagos. Que há montes e calvos é mais certo do que qualquer premissa do argumento.' },
    { objecao: 'Proibir o mentiroso equivale a proibir toda autorreferência.', tag: 'debate',
      resposta: 'Uma restrição pode atingir apenas a aplicação do predicado de verdade à linguagem que o contém. Frases que se descrevem por contagem ou propriedades gráficas não exigem a mesma atribuição de verdade.' },
  ],
  aplicacao: `<p>Escolha dois paradoxos e escreva as premissas numeradas. Sublinhe a condição que permite a passagem decisiva. Proponha uma intervenção e reescreva o argumento com a condição modificada, assinalando onde a derivação original deixa de funcionar. Acrescente um caso ordinário em que a estratégia conserve o uso desejado e uma objeção que mostre um custo da mudança. Em Russell, cite o item do texto e confira a substituição; no sorites, indique a base e o passo universal; no mentiroso, identifique a frase e a regra de verdade. Compare o alcance dos dois diagnósticos.</p>`,
  fonte: {
    obra: 'R. M. Sainsbury, Paradoxos (1988), capítulos sobre o sorites e o mentiroso', link: null,
    orientacao: `<p>Em <a href="https://en.wikisource.org/wiki/Page:Mathematical_Logic_as_Based_on_the_Theory_of_Types_-_Bertrand_Russell_(1908).pdf/2">Russell, Mathematical Logic as Based on the Theory of Types (1908), item 2</a>, localize a definição da classe e reconstrua a substituição que gera o paradoxo. Em Sainsbury, procure as premissas do sorites e do mentiroso (VERIFICAÇÃO PENDENTE da edição citada). Para Curry, identifique os papéis da autorreferência e do condicional.</p>`,
  },
  perguntas: [
    { p: 'O que é um paradoxo?', r: 'Raciocínio aparentemente correto que chega a conclusão inaceitável.' },
    { p: 'Qual problema mostra o sorites?', r: 'O dos termos vagos.' },
    { p: 'Que solução deu Zermelo ao paradoxo de Russell?', r: 'Uma teoria axiomática que restringe a formação de conjuntos.' },
  ],
  exercicios: [
    mc('O mentiroso é paradoxo:', ['Semântico', 'De conjuntos', 'Moral', 'Físico'], 0, 'Verdade.'),
    mc('O sorites envolve termos:', ['Vagos', 'Lógicos', 'Numéricos exatos', 'Próprios'], 0, 'Monte.'),
    mc('A teoria axiomática de Zermelo é de:', ['1879', '1902', '1908', '1931'], 2, 'Conjuntos.'),
    mc('Os medievais chamavam o mentiroso de:', ['Insolubilia', 'Sophismata naturalia', 'Barbara', 'Suppositio'], 0, 'Tradição.'),
    mc('O epistemicismo diz que há um limite preciso:', ['Que conhecemos', 'Que não conhecemos', 'Inexistente', 'Convencional'], 1, 'Sorites.'),
    disc('Formule dois paradoxos com uma solução e uma objeção para cada um.', ['Formulação', 'Soluções', 'Objeções', 'Avaliação']),
  ],
  resumo: ['Paradoxo: premissas boas, conclusão má.', 'Mentiroso: Tarski, Kripke.', 'Sorites: termos vagos.', 'Russell: tipos e ZF.', 'Motor de avanços.'],
  referencias: [
    { texto: 'R. M. Sainsbury, Paradoxos (1988).' },
    { texto: 'Alfred Tarski, "A concepção semântica da verdade" (1944).' },
    { texto: 'Susan Haack, Filosofia das lógicas (1978).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a análise dos paradoxos', 'Ler a fonte indicada'],
  revisao: [['Mentiroso', '"Esta frase é falsa".'], ['Sorites', 'Monte.'], ['ZF', 'Conjuntos.']],
  avancado: {
    texto: `<h3>O paradoxo de Curry</h3>
<p>Considere a frase C: "se C é verdadeira, então a Lua é de queijo". Escreva T(C) para a afirmação de que C é verdadeira, e Q para a conclusão sobre a Lua. O argumento pressupõe que T(C) possa ser trocada pelo conteúdo de C, isto é, T(C) → Q. Suponha T(C). A troca fornece T(C) → Q; por modus ponens, segue Q. Ao descarregar a hipótese, obtemos T(C) → Q. Pela troca no sentido inverso, obtemos T(C). Aplicando novamente modus ponens, segue Q. Como Q pode ser qualquer sentença, esse conjunto de princípios trivializa a teoria ${tag('fato')}. O paradoxo de Curry não usa negação, o que mostra que soluções que só restringem a negação não bastam ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'R. M. Sainsbury, Paradoxos (1988), capítulo sobre o mentiroso e paradoxos aparentados.' }],
    exercicios: [
      mc('O paradoxo de Curry usa:', ['Negação', 'Só condicional e regras básicas', 'Quantificadores modais', 'Probabilidade'], 1, 'Sem negação.'),
      mc('A conclusão de Curry pode ser:', ['Qualquer frase', 'Só frases verdadeiras', 'Só negações', 'Nenhuma'], 0, 'Trivialização.'),
      mc('As regras usadas incluem:', ['Modus ponens e prova condicional', 'Só silogismo', 'Só indução', 'Nenhuma'], 0, 'LF1.'),
      disc('Explique por que o paradoxo de Curry é importante para quem propõe lógicas paraconsistentes.', ['Curry', 'Paraconsistência', 'Problema', 'Resposta'])],
  },
}),

aula({
  id: 'lf3-4', titulo: 'Gödel, verdade e realidade: o alcance da lógica', duracao: '150 min',
  aprendera: ['Avaliar interpretações filosóficas dos teoremas de Gödel', 'Discutir o argumento sobre mente e máquina', 'Relacionar lógica, verdade e ser', 'Defender o lugar da lógica no conhecimento'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>A lógica é só um jogo de símbolos, ou diz algo sobre a realidade? E o que os resultados de Gödel dizem sobre a mente humana?</p>
<h3>Interpretações de Gödel</h3>
<p>Os teoremas de Gödel são resultados matemáticos precisos ${tag('fato')}. Seu uso fora da matemática — para dizer que "tudo é relativo" ou que "a verdade é inalcançável" — é em geral abusivo ${tag('interpretacao')}. Torkel Franzén, em Gödel\'s Theorem: An Incomplete Guide to Its Use and Abuse (2005), catalogou esses abusos ${tag('fato')}.</p>
<h3>Mente e máquina</h3>
<p>J. R. Lucas (1961) e Roger Penrose (1989) argumentaram que, como reconhecemos a verdade da fórmula de Gödel de qualquer sistema consistente, a mente humana não é um sistema formal ${tag('fato')}. Críticos respondem que não sabemos se nosso sistema é consistente, e o debate continua ${tag('debate')}.</p>
<h3>Lógica e ser</h3>
<p>Para Aristóteles, o princípio de não contradição é lei do ser antes de ser lei do pensamento: é impossível que o mesmo pertença e não pertença ao mesmo, ao mesmo tempo e no mesmo sentido (Metafísica IV, 3) ${tag('fato')}. Na tradição tomista, a lógica estuda os entes de razão, mas esses se fundam no real que a inteligência conhece ${tag('interpretacao')}.</p>
<h3>Lógica e fé</h3>
<p>A tradição católica afirma que a fé não contradiz a razão, pois o mesmo Deus é autor de ambas ${tag('doutrina')}. A lógica é, nessa visão, serva da verdade, e a coerência é exigência da razão também no estudo da fé ${tag('interpretacao')}.</p>
<h3>Separar sentenças, provas e interpretações</h3>
<p>Uma prova formal é uma sequência que satisfaz regras de formação e de inferência a partir de determinados axiomas. A verdade de uma sentença é avaliada numa interpretação. Na aritmética, a interpretação usual tem por domínio os números naturais e atribui às operações seus significados usuais. Dizer que uma sentença é demonstrável em uma teoria indica que há uma derivação segundo suas regras. Dizer que é verdadeira na interpretação usual descreve outra propriedade. Quando as regras preservam a verdade e todos os axiomas são verdadeiros nessa interpretação, as sentenças demonstráveis são verdadeiras nela. A volta requer uma justificação própria.</p>
<p>Um exemplo simples é uma linguagem com uma única letra p e nenhuma premissa que fixe seu valor. Há interpretações em que p é verdadeira e interpretações em que é falsa. Disso se segue que p não é consequência lógica da ausência de premissas. No entanto, podemos escolher uma interpretação particular na qual p seja verdadeira. O exemplo introduz a distinção entre verdade em um modelo e validade geral, mas não ilustra, por si só, o teorema de Gödel. Neste último, entram a aritmética, a possibilidade de codificar demonstrações e hipóteses específicas sobre o sistema.</p>
<h3>O alcance dos resultados de Gödel</h3>
<p>No artigo de 1931, o teorema VI dá uma condição sobre uma classe de fórmulas e constrói uma sentença que o sistema não decide sob as hipóteses adotadas. Uma ideia central é tratar expressões e sequências de prova como objetos codificáveis por números. Assim certas afirmações sobre provas passam a ser expressas aritmeticamente. A sentença construída está ligada a uma afirmação sobre sua própria demonstrabilidade. O argumento exige que a codificação e a relação de prova atendam a condições precisas; ele não decorre apenas de escrever uma frase autorreferente.</p>
<p>“Incompleto” nesse contexto diz respeito a uma teoria que não decide todas as sentenças de sua linguagem. “Completo” no sentido semântico de um cálculo significa que toda consequência dos axiomas, verdadeira em todos os seus modelos, pode ser demonstrada pelo cálculo. Uma sentença pode ser verdadeira na interpretação usual e falsa em outro modelo dos mesmos axiomas. Nesse caso, não é verdadeira em todos eles. Assim a completude do cálculo e a incompletude de uma teoria formal não são teses contraditórias. Identifique em cada enunciado se “completo” descreve um cálculo de inferência ou uma teoria com axiomas determinados.</p>
<p>Acrescentar uma sentença independente como novo axioma pode decidir aquela questão, mas muda a teoria. Se o novo sistema satisfizer as hipóteses pertinentes, o teorema ainda se aplica a ele. Isso não impede o progresso matemático: permite localizar o custo e o alcance de ampliar uma teoria. Do mesmo modo, uma prova externa de consistência pode apoiar a comparação entre sistemas, mas depende dos recursos do sistema em que foi construída. Confundir uma prova relativa com uma garantia sem hipóteses desfaz exatamente a distinção que vimos nos fundamentos.</p>
<h3>Mente e máquina: examinar a premissa adicional</h3>
<p>Uma reconstrução do argumento contra uma explicação mecanicista fixaria um sistema S e perguntaria se ele captura todas as inferências de um agente. Em seguida, tentaria usar uma sentença associada a S para obter algo que o agente reconhece e S não demonstra. O passo exige explicar por que o agente está autorizado a afirmar o que precisa sobre S. A conclusão condicional “se S tem as propriedades requeridas, segue tal resultado” não fornece automaticamente uma verificação dessas propriedades. É possível ainda que a descrição inicial do agente por S seja apenas parcial.</p>
<p>Uma objeção útil separa duas afirmações: podemos descrever a construção de uma sentença para um sistema apresentado sob hipóteses estabelecidas, e podemos reconhecer a verdade pertinente sempre que alguém proponha um sistema que nos modele. A segunda é mais forte. O argumento filosófico deve esclarecer a ponte entre elas. Debater essa ponte exige evidências sobre o raciocínio humano e uma definição de modelo computacional. A aula permite reconstruir o argumento sem converter a disputa filosófica em consequência automática de um resultado aritmético.</p>
<h3>Da defesa aristotélica à análise da linguagem</h3>
<p>Em <em>Metafísica</em> IV.4, Aristóteles propõe que o interlocutor diga algo significativo. O pedido funciona como ponto de partida para refutar uma negação irrestrita do princípio. O raciocínio não precisa começar exigindo que o interlocutor aceite precisamente a proposição que está em disputa. A comparação com Tarski ajuda a separar os objetivos: uma defesa do princípio do ser e do discurso tem alcance filosófico, enquanto uma definição semântica esclarece quando uma sentença recebe verdade numa linguagem interpretada. Pode haver relações entre as duas investigações sem que uma substitua a outra.</p>
<p>Na redação final, apresente uma pretensão limitada e uma objeção que a atinja. É possível defender que a coerência é indispensável ao raciocínio sem alegar que a lógica responde sozinha a toda pergunta sobre o mundo. Um argumento condicional pode ser formalmente correto e depender de premissas históricas ou científicas falsas. Uma discussão católica de fé e razão exige identificar o nível da afirmação e a autoridade de sua fonte, além de conferir a inferência. Ao revisar um texto, marque separadamente a passagem citada, a proposição defendida e o argumento que estabelece a ligação entre ambas.</p>
<p>No esquema de Tarski, a frase citada na primeira parte fica como objeto de avaliação. Na segunda parte, o conteúdo é afirmado sem aspas. Por exemplo, dizer que “dois é par” é verdadeira equivale a dizer que dois é par, na interpretação indicada. Essa equivalência esclarece o que uma explicação da verdade precisa respeitar. Para decidir o caso concreto, ainda é preciso conhecer a definição de par e verificar que dois satisfaz essa definição. O esquema não oferece um algoritmo universal para decidir toda sentença. Ele ajuda a distinguir o predicado de verdade das razões que temos para aceitar uma afirmação particular.</p>`,
  vocabulario: [
    ['Abuso de Gödel', 'Uso dos teoremas fora de seu alcance preciso.'],
    ['Argumento de Lucas–Penrose', 'Argumento de que a mente não é um sistema formal.'],
    ['Lei do ser', 'Princípio que vale para a realidade, não só para o pensamento.'],
    ['Realismo lógico', 'Tese de que as leis lógicas se fundam no ser.'],
    ['Coerência', 'Ausência de contradição num conjunto de afirmações.'],
  ],
  exemplos: `<p><strong>Um abuso:</strong> “Gödel provou que nenhum sistema pode ser completo; logo, a Constituição brasileira é incompleta e tudo é interpretação.” A passagem troca uma propriedade de teorias formais por uma tese sobre interpretação jurídica. Mesmo que se estabeleça uma lacuna em um texto jurídico, ainda é preciso um argumento daquele domínio.</p><p><strong>Uma distinção:</strong> em lógica proposicional clássica, p ∨ ¬p é válida em todas as atribuições e pode ser demonstrada em um cálculo clássico completo. A incompletude discutida no artigo de Gödel não afirma que um cálculo proposicional deixa de demonstrar essa fórmula. O tipo de sistema e a noção de completude precisam acompanhar a citação.</p>`,
  contexto: `<p>No Brasil, imagine uma discussão em sala sobre a confiabilidade de respostas geradas por sistemas de inteligência artificial. Um erro aritmético observado é um dado sobre a resposta específica. Para concluir algo sobre todos os sistemas possíveis, seria necessário apresentar outro argumento, com hipóteses adequadas. De modo semelhante, conseguir conferir uma resposta não autoriza uma tese geral sobre a mente humana. A comparação introduz uma prática de avaliação de evidências: indique se a conclusão é sobre uma resposta, um sistema particular ou uma classe de sistemas.</p><p>Na leitura interdisciplinar, compare essa cautela com a discussão filosófica de Aristóteles. Um artigo sobre aritmética, um tratado de metafísica e uma afirmação doutrinária respondem a problemas distintos. Num ensaio, identifique a fonte apropriada para cada tese e explicite a premissa que permite aproximar duas áreas. Quando uma premissa adicional for discutível, inclua uma objeção que trate dela diretamente. Assim, a relação entre as disciplinas se torna discutível por critérios públicos.</p>`,
  argumento: {
    titulo: 'Por que o princípio de não contradição é inegável', tag: 'argumento',
    premissas: ['Quem nega o princípio de não contradição pretende dizer algo determinado.', 'Dizer algo determinado é excluir o seu contrário.', 'Logo, quem nega o princípio o usa ao negá-lo.'],
    conclusao: 'Logo, o princípio de não contradição não pode ser negado com coerência.',
    nota: 'É a defesa "elênctica" (por refutação) de Aristóteles em Metafísica IV.',
  },
  objecoes: [
    { objecao: 'Os dialeteístas mostram que algumas contradições são verdadeiras.', tag: 'debate',
      resposta: 'Graham Priest e outros defendem que frases como o mentiroso são verdadeiras e falsas. Críticos respondem que essa posição ainda distingue aceitar e rejeitar, e que a defesa aristotélica se aplica a esse nível. O debate é técnico e permanece aberto entre especialistas.' },
    { objecao: 'A incompletude torna inútil provar teoremas em um sistema aritmético.', tag: 'debate',
      resposta: 'A incompletude sob as hipóteses indicadas delimita o que o sistema decide. As demonstrações que o sistema oferece continuam a poder ser verificadas pelas regras aplicáveis.' },
  ],
  aplicacao: `<p>Escreva um ensaio curto respondendo se a lógica diz algo sobre a realidade. Formule uma tese e cite uma passagem de Aristóteles e outra de Tarski. Indique qual trecho tem alcance filosófico e qual fornece uma distinção semântica. Use uma alegação sobre Gödel como teste: escreva as hipóteses matemáticas relevantes e diga o que falta para defender a aplicação filosófica. Apresente uma objeção à sua tese e responda à sua premissa mais forte. Na revisão, marque separadamente as frases acerca de verdade, validade e demonstrabilidade.</p>`,
  fonte: {
    obra: 'Aristóteles, Metafísica, livro IV (Γ), caps. 3–4', link: null,
    orientacao: `<p>Na <a href="https://classics.mit.edu/Aristotle/metaphysics.4.iv.html">Metafísica IV.4</a>, compare exigir do adversário uma afirmação existencial e pedir que diga algo significativo. Em <a href="https://www.uhu.es/francisco.moreno/gii_mac/docs/Godel_paper_1931.pdf#page=14">Gödel (1931), teorema VI</a>, identifique a hipótese de ω-consistência da formulação original. Em <a href="https://inters.org/files/tarski1944.pdf">Tarski (1944)</a>, localize o exemplo que distingue a frase citada do que ela afirma. VERIFICAÇÃO PENDENTE das passagens de Lucas, Penrose e Franzén.</p>`,
  },
  perguntas: [
    { p: 'O que é um abuso de Gödel?', r: 'Usar os teoremas fora de seu alcance, como em textos não formais.' },
    { p: 'O que sustentam Lucas e Penrose?', r: 'Que a mente humana não é um sistema formal.' },
    { p: 'Como Aristóteles defende a não contradição?', r: 'Por refutação: quem a nega a usa ao negá-la.' },
  ],
  exercicios: [
    mc('O argumento de Lucas é de:', ['1931', '1961', '1989', '2005'], 1, 'Mente e máquina.'),
    mc('Para Aristóteles, a não contradição é lei:', ['Só do pensamento', 'Do ser e do pensamento', 'Convencional', 'Gramatical'], 1, 'Metafísica IV.'),
    mc('O livro de Franzén trata de:', ['Usos e abusos de Gödel', 'Silogística', 'Lógica modal', 'Boole'], 0, '2005.'),
    mc('A defesa elênctica é feita por:', ['Refutação', 'Indução', 'Experimento', 'Autoridade'], 0, 'Aristóteles.'),
    mc('Dialeteísmo é a tese de que:', ['Há contradições verdadeiras', 'Não há verdade', 'Tudo é necessário', 'Só há dois valores'], 0, 'Priest.'),
    disc('Escreva o ensaio "A lógica diz algo sobre a realidade?".', ['Tese', 'Aristóteles', 'Tarski', 'Objeção e resposta']),
  ],
  resumo: ['Gödel: resultado preciso; cuidado com abusos.', 'Lucas–Penrose: debate aberto.', 'Não contradição: lei do ser.', 'Defesa por refutação.', 'Fé e razão não se contradizem.'],
  referencias: [
    { texto: 'Aristóteles, Metafísica, livro IV.', livro: 'aristoteles-metafisica' },
    { texto: 'Torkel Franzén, Gödel\'s Theorem: An Incomplete Guide to Its Use and Abuse (2005).' },
    { texto: 'Roger Penrose, A mente nova do rei (1989).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o ensaio', 'Ler a fonte indicada'],
  revisao: [['Abuso', 'Fora do alcance.'], ['Lucas–Penrose', 'Mente ≠ sistema formal.'], ['Elêntica', 'Por refutação.']],
  avancado: {
    texto: `<h3>Verdade e demonstrabilidade</h3>
<p>Gödel mostrou que, para sistemas do tipo considerado, a verdade aritmética não coincide com a demonstrabilidade no sistema ${tag('fato')}. Tarski mostrou que a verdade aritmética não é definível na própria aritmética ${tag('fato')}. Esses resultados distinguem duas limitações sob hipóteses precisas: a insuficiência da prova em uma teoria efetiva e a indefinibilidade da verdade aritmética na própria linguagem. A conclusão filosófica de que isso favorece o realismo precisa de argumento adicional ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Torkel Franzén, Gödel\'s Theorem: An Incomplete Guide to Its Use and Abuse (2005).' }],
    exercicios: [
      mc('Para sistemas do tipo de Gödel, verdade e demonstrabilidade:', ['Coincidem', 'Não coincidem', 'São a mesma noção', 'Não se aplicam'], 1, 'Incompletude.'),
      mc('Tarski mostrou que a verdade aritmética não é:', ['Definível na própria aritmética', 'Existente', 'Útil', 'Bivalente'], 0, 'Indefinibilidade.'),
      mc('Muitos leram esses resultados como apoio ao:', ['Realismo', 'Ceticismo radical', 'Convencionalismo', 'Nominalismo'], 0, 'Interpretação.'),
      disc('Explique por que "verdadeiro" e "demonstrável" não são sinônimos.', ['Definições', 'Gödel', 'Tarski', 'Consequência'])],
  },
}),

avaliacao('lf3-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>Questões objetivas sobre as escolas e os debates da lógica, e duas discursivas de síntese.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4.</li><li>Releia seus quadros comparativos.</li><li>Releia seu ensaio.</li></ul>`,
[
  disc('Compare a lógica clássica com duas lógicas não clássicas e com o intuicionismo de Brouwer, indicando o que cada uma aceita ou rejeita e por quê.', ['Caracteriza o cálculo clássico e identifica a regra usada no exemplo', 'Compara dois sistemas não clássicos pelo que muda nas regras, nos valores ou na linguagem', 'Distingue prova construtiva de existência de um argumento que não exibe testemunho', 'Usa um exemplo verificável e formula uma comparação com alcance explícito']),
  disc('Formule um paradoxo, discuta duas soluções e conclua, com Aristóteles, sobre a relação entre lógica e realidade.', ['Apresenta premissas e localiza a inferência que gera a dificuldade', 'Identifica a hipótese modificada por cada solução e um limite de cada proposta', 'Cita uma passagem localizável e explica as qualificações do princípio aristotélico', 'Deriva uma conclusão proporcional e responde a pelo menos uma objeção']),
]),
];
