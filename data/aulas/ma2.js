// Matemática II — formação histórica e grandes autores (etapas 4 e 5 do percurso de Matemática).
// Da Antiguidade à Idade Média; da Revolução científica ao século XX; Euclides, Descartes e Pascal; Euler, Gauss, Cantor, Hilbert e Poincaré.
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'ma2-1', titulo: 'Da Antiguidade à Idade Média: Egito, Grécia, Índia e o mundo islâmico', duracao: '150 min',
  aprendera: ['Situar a matemática egípcia e babilônica', 'Explicar a novidade grega da demonstração', 'Conhecer a origem do zero e dos numerais indo-arábicos', 'Situar o quadrívio e a matemática medieval'],
  prereq: ['Matemática I (módulo MA1)'],
  explicacao: `
<h3>O problema</h3>
<p>De onde vêm os números que escrevemos, as fórmulas que usamos e a própria ideia de demonstrar?</p>
<h3>Egito e Mesopotâmia</h3>
<p>O papiro de Rhind traz problemas de aritmética e geometria práticas. O guia consultado do British Museum apresenta um dos rolos com data aproximada de 1550 a.C. ${tag('fato')}. Os babilônios usavam um sistema de base 60, herdado em nossa contagem de minutos e graus, e tábuas como a Plimpton 322 trazem ternos ligados ao que chamamos teorema de Pitágoras ${tag('fato')}.</p>
<h3>Grécia</h3>
<p>O corpus grego preservado inclui tratados que organizam demonstrações sistemáticas. Compará-los aos problemas documentados em papiros e tábuas exige considerar gêneros e condições de preservação ${tag('interpretacao')}. Tales e Pitágoras são figuras fundadoras, embora pouco se saiba com segurança sobre suas obras ${tag('fato')}. Euclides (c. 300 a.C.) organizou os Elementos; Arquimedes (c. 287–212 a.C.) calculou áreas e volumes por métodos que antecipam o cálculo; Apolônio estudou as cônicas; Diofanto, problemas aritméticos ${tag('fato')}.</p>
<h3>Índia e mundo islâmico</h3>
<p>Na Índia desenvolveu-se a numeração posicional decimal com o zero; Brahmagupta (628) deu regras de cálculo com zero e negativos ${tag('fato')}. Al-Khwarizmi (século IX), em Bagdá, escreveu tratados de álgebra e de aritmética indiana; de seu nome vem "algoritmo" ${tag('fato')}.</p>
<h3>Idade Média latina</h3>
<p>Boécio transmitiu a aritmética pitagórica no quadrívio ${tag('fato')}. Leonardo de Pisa (Fibonacci), no Liber abaci (1202), difundiu os numerais indo-arábicos na Europa ${tag('fato')}. Nicole Oresme (século XIV) representou graficamente qualidades variáveis, antecipando gráficos de funções ${tag('fato')}.</p>
<h3>O que cada documento permite concluir</h3>
<p>Compare um problema seguido de passos de cálculo, uma tábua numérica e uma proposição geométrica. Os três podem conter matemática correta, mas pedem leituras distintas. Num problema resolvido, procure os dados iniciais, as operações e um modo de verificar a resposta. Numa tábua, procure relações entre colunas, valores faltantes e hipóteses alternativas para a classificação das entradas. Numa proposição, identifique o que o autor admite e de quais resultados anteriores depende. Esse procedimento evita atribuir a um documento o propósito do outro. A ausência de uma prova escrita no material preservado, por exemplo, não demonstra que a comunidade que o produziu fosse incapaz de justificar cálculos.</p>
<p>O guia do British Museum caracteriza o Papiro Matemático de Rhind como um conjunto de problemas com procedimentos e soluções. Isso sustenta a leitura do objeto como material de aprendizagem, mas não permite reconstruir toda a vida escolar egípcia. Quando preparar a linha do tempo, distinga a data aproximada do exemplar conservado, a data de sua fonte quando identificável e a época em que o método pode ter sido usado. São perguntas diferentes. Se duas fontes datam o objeto de forma distinta, anote qual objeto está sendo datado e que convenção cronológica foi adotada. Antes de indicar um inventor ou uma primeira ocorrência, verifique se a fonte sustenta essa afirmação.</p>
<p>Para experimentar a diferença entre método e verificação, imagine dividir igualmente sete pães entre quatro pessoas. Uma decomposição em porções é 1 + 1/2 + 1/4 para cada pessoa. A verificação multiplica esse quinhão por quatro e recupera sete pães. O exemplo é uma reconstrução didática, não a transcrição de um problema do papiro. Uma justificativa geral requer explicar por que multiplicar o quinhão pelo número de pessoas recompõe o total em qualquer divisão exata. Assim, um resultado que funciona num caso particular pode servir de ponto de partida para investigar uma regra, sem que o exemplo isolado constitua sua demonstração.</p>
<h3>Posição, base e interpretação</h3>
<p>Na numeração posicional, o valor depende do algarismo e de sua posição. Em base dez, 205 vale 2 × 100 + 0 × 10 + 5. Em uma notação sexagesimal moderna, escreva explicitamente que o par ordenado de dígitos 2 e 5 vale 2 × 60 + 5, ou 125 em base dez, quando as posições são unidades inteiras consecutivas. Para representar 120 na mesma convenção, a posição das unidades precisa estar indicada. O exercício ajuda a distinguir o uso de um marcador de posição e a discussão de propriedades do zero como número. Essas distinções modernas orientam a leitura; não devem ser projetadas automaticamente sobre a escrita de todos os documentos antigos.</p>
<p>Considere agora os números 3, 4 e 5. É possível confirmar com uma multiplicação curta que 3² + 4² = 5². O cálculo determina uma relação entre os três valores. Por si só, não demonstra que quem inscreveu números semelhantes numa tábua os tenha calculado por um procedimento específico, nem que usasse as mesmas palavras e figuras que usamos hoje. Para investigar o propósito de uma tábua como a Plimpton 322, compare outras linhas, a disposição das colunas, marcas de escrita e estudos especializados. A conclusão aritmética tem evidência própria; a interpretação histórica precisa de evidência adicional sobre o documento.</p>
<h3>Da verificação numérica à prova de Euclides</h3>
<p>Nos <em>Elementos</em>, I.47, a figura inicial é um triângulo com ângulo reto em A. Euclides constrói quadrados nos três lados e usa uma reta por A para dividir o quadrado maior em dois paralelogramos. Na parte da prova referente a um cateto, compare os triângulos ABD e FBC. Dois pares de lados se igualam como lados dos quadrados construídos, e os ângulos compreendidos são iguais. Pela proposição I.4, os triângulos têm a mesma área. Em seguida, I.41 relaciona cada triângulo à metade do paralelogramo ou quadrado correspondente. Ao duplicar duas áreas iguais, obtêm-se áreas iguais. A segunda metade segue um raciocínio análogo.</p>
<p>Trace a figura na ordem indicada pelo texto. Pinte o primeiro paralelogramo e o quadrado que lhe corresponde, depois repita com o outro lado. Anote onde se usa o ângulo reto e onde as paralelas importam. O ângulo sustenta igualdades necessárias na construção, enquanto as paralelas justificam a duplicação por I.41. Ao somar as duas partes da área maior, a conclusão vale para o triângulo especificado pelas hipóteses, sem depender da escolha de medidas 3, 4 e 5. Se a conclusão for enunciada para um triângulo qualquer, procure qual hipótese deixou de ser satisfeita. Assim se aprende a ler o alcance de uma prova antes de reutilizar seu resultado.</p>
<h3>Transmissão e alterações de finalidade</h3>
<p>Uma linha do tempo adequada distingue a elaboração de um procedimento, sua circulação e sua incorporação em outro programa de estudos. Quando incluir a numeração indo-arábica, separe problemas de notação posicional, regras para cálculo e obras de transmissão. O título de um tratado e sua data são um começo, mas precisam vir acompanhados de uma indicação do conteúdo efetivamente consultado. Uma tradução ou adaptação pode alterar exemplos, linguagem e objetivos, mesmo quando preserva uma ideia matemática. Não é preciso escolher entre imaginar uma descoberta isolada e afirmar uma cadeia de influência sem documentos. Registre os vínculos sustentados por fontes e deixe os demais como hipóteses a verificar.</p>
<p>No livro I de Boécio, o quadrívio é apresentado como via de formação intelectual. A prioridade da aritmética é defendida pela dependência que o autor encontra nas outras artes. Para seguir o argumento, compare a relação entre número e figura com a relação entre proporção e intervalo musical. Um triângulo envolve uma contagem de lados; dizer “três” não determina uma figura. De modo semelhante, uma proporção pode ajudar a descrever um intervalo, mas a afirmação de que a aritmética deve iniciar o percurso exige uma premissa sobre a ordem do aprendizado. Localize essa passagem no texto latino e distinga a relação matemática da tese pedagógica que Boécio defende.</p>
<p>O conjunto sugere uma maneira de apresentar a história da matemática sem reduzir cada tradição a um rótulo. Para cada marco, pergunte que problema foi formulado, qual material chegou até nós e que tipo de inferência é possível fazer a partir dele. Se o documento mostra um procedimento de cálculo, teste-o num caso. Se apresenta uma demonstração, rastreie hipóteses e proposições. Se organiza um ensino, pergunte por que os conteúdos estão nessa ordem e quais alternativas seriam possíveis. A linha do tempo ganha explicação quando relaciona mudanças de prática e de finalidade, sem tratar diferenças de gênero documental como uma escala simples de progresso.</p>`,
  vocabulario: [
    ['Base 60', 'Sistema sexagesimal babilônico.'],
    ['Numeração posicional', 'Sistema em que o valor do algarismo depende da posição.'],
    ['Quadrívio', 'Aritmética, geometria, música e astronomia no ensino medieval.'],
    ['Algoritmo', 'Procedimento passo a passo; palavra derivada de al-Khwarizmi.'],
    ['Método de exaustão', 'Técnica grega de aproximar áreas por figuras inscritas.'],
  ],
  exemplos: `<p><strong>Arquimedes e o círculo.</strong> Compare os limites racionais 3 + 10/71 e 3 + 1/7. Para conferir a ordem, compare 10 × 7 com 71, sem arredondar. Como 70 é menor que 71, a primeira fração é menor que a segunda. Essa conta verifica a ordem dos limites; a justificativa geométrica de que eles contêm π é outro passo.</p><p><strong>Do caso à prova.</strong> Calcule 5² + 12² e compare com 13². Depois identifique na proposição I.47 a hipótese que permite aplicar a prova a qualquer triângulo da classe estudada. A conta mostra um exemplo, e a leitura da prova mostra por que o resultado não depende desses comprimentos.</p>`,
  contexto: `<p>O Papiro Matemático de Rhind, conservado no British Museum, permite observar um gênero de documento em que problemas e procedimentos de cálculo aparecem em sequência. O guia da exposição descreve partes dedicadas a aritmética, tabelas, áreas e volumes. Nos <em>Elementos</em>, a proposição I.47 remete a construções e resultados apresentados antes no mesmo livro. A comparação mostra como a organização material e textual muda entre um registro de problemas e um tratado demonstrativo. Para transformar essa diferença em uma afirmação sobre o ensino de cada sociedade, seriam necessários outros documentos.</p><p>No Brasil, a etnomatemática associada a Ubiratan D'Ambrosio fornece uma questão para o leitor: quais práticas ficam de fora quando um único gênero, como o tratado escrito, serve de medida para todas as atividades matemáticas? Use a pergunta para comparar documentos sem abandonar o critério de evidência. A obra de D'Ambrosio indicada na bibliografia requer leitura em edição identificada. Para esta aula, a tarefa mínima é distinguir o que cada fonte permite afirmar e o que depende de pesquisa adicional.</p>`,
  argumento: {
    titulo: 'Por que a demonstração grega foi uma revolução', tag: 'interpretacao',
    premissas: ['Egípcios e babilônios tinham regras corretas para muitos problemas.', 'Os gregos passaram a perguntar por que as regras valem e a deduzi-las de princípios.', 'Essa passagem transformou a matemática em ciência demonstrativa.'],
    conclusao: 'Logo, a demonstração grega marca uma mudança qualitativa na história da matemática.',
    nota: 'Historiadores discutem quanto os gregos deveram aos egípcios e babilônios.',
  },
  objecoes: [
    { objecao: 'A Idade Média nada contribuiu para a matemática.', tag: 'debate',
      resposta: 'A Idade Média latina preservou e ensinou o quadrívio, recebeu a matemática árabe e produziu contribuições como as de Fibonacci e Oresme. Os mundos islâmico e indiano, no mesmo período, foram muito criativos. A imagem de uma "idade das trevas" matemática não resiste aos fatos.' },
    { objecao: 'Uma tábua com números que satisfazem uma identidade basta para reconstruir a intenção de quem a produziu.', tag: 'debate',
      resposta: 'A identidade é verificável por cálculo. Para atribuir uma finalidade à tábua, procure evidências externas, compare a estrutura das entradas e confronte interpretações concorrentes. Uma descoberta aritmética não determina sozinha a conclusão histórica.' },
  ],
  aplicacao: `<p>Monte oito marcos com data, lugar, documento, prática e fonte. Em dois deles, diferencie a época atribuída à elaboração do método e a data do exemplar disponível. Acrescente um cálculo verificável e identifique uma prova com hipótese expressa. Para um vínculo de transmissão, diga qual documento sustenta a conexão ou escreva VERIFICAÇÃO PENDENTE. Ao final compare dois marcos de gêneros diferentes, explicando o que cada fonte permite afirmar e qual inferência dependeria de outra evidência. Não atribua autoria individual quando a fonte documentar apenas uma tradição.</p>`,
  fonte: {
    obra: 'Boécio, A instituição aritmética, livro I, abertura, edição Friedlein', link: { url: 'https://la.wikisource.org/wiki/De_Arithmetica_(ed._Friedlein)/Liber_primus', rotulo: 'Texto latino' },
    orientacao: `<p>Na abertura do livro I, localize os argumentos que relacionam número, figura e intervalos musicais. Reconstrua a inferência que coloca a aritmética primeiro e diga se ela depende apenas de uma relação matemática ou também de uma tese de formação. Compare esse tipo de argumento com a demonstração geométrica de Euclides I.47.</p>`,
  },
  perguntas: [
    { p: 'O que herdamos da base 60 babilônica?', r: 'A divisão de horas em minutos e segundos e dos graus.' },
    { p: 'Onde se desenvolveu a numeração posicional com zero?', r: 'Na Índia.' },
    { p: 'Que obra difundiu os numerais indo-arábicos na Europa?', r: 'O Liber abaci de Fibonacci (1202).' },
  ],
  exercicios: [
    mc('O papiro de Rhind é de cerca de:', ['3000 a.C.', '1650 a.C.', '300 a.C.', '628 d.C.'], 1, 'Egito.'),
    mc('"Algoritmo" deriva do nome de:', ['Euclides', 'al-Khwarizmi', 'Brahmagupta', 'Boécio'], 1, 'Bagdá.'),
    mc('Arquimedes situou π entre:', ['3 e 4', '3 10/71 e 3 1/7', '3,2 e 3,3', '2 e 3'], 1, 'Polígonos.'),
    mc('O Liber abaci é de:', ['628', '820', '1202', '1350'], 2, 'Fibonacci.'),
    mc('A etnomatemática foi desenvolvida por:', ['Ubiratan D\'Ambrosio', 'Malba Tahan', 'Artur Avila', 'Elon Lages Lima'], 0, 'Brasil.'),
    disc('Monte a linha do tempo com oito marcos.', ['Marcos', 'Datas', 'Contribuições', 'Ordem']),
  ],
  resumo: ['Egito e Babilônia: regras práticas.', 'Grécia: demonstração.', 'Índia: zero e posição.', 'Islã: álgebra.', 'Idade Média: quadrívio, Fibonacci, Oresme.'],
  referencias: [
    { texto: 'Boécio, A instituição aritmética.', livro: 'boecio-quadrivio' },
    { texto: 'Euclides, Elementos, I.47, edição Heath (1908).', link: { url: 'https://www.maths.tcd.ie/~dwilkins/Euclid/Elements_Heath1908/BookI/EuclidElementsBk01Prop47_Heath1908.php' } },
    { texto: 'British Museum, guia de exposição, seção Textbook maths, objetos EA10057–58.', link: { url: 'https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf#page=73' } },
    { texto: 'Carl B. Boyer, História da matemática (1968).' },
    { texto: 'Ubiratan D\'Ambrosio, Etnomatemática (2001).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Iniciar a linha do tempo', 'Ler a fonte indicada'],
  revisao: [['Base 60', 'Babilônia.'], ['Zero', 'Índia.'], ['1202', 'Fibonacci.']],
  avancado: {
    texto: `<h3>A sequência de Fibonacci</h3>
<p>No Liber abaci aparece o problema dos coelhos, que gera 1, 1, 2, 3, 5, 8, 13, ..., em que cada termo é a soma dos dois anteriores ${tag('fato')}. A razão entre termos consecutivos tende a φ = (1 + √5)/2 ≈ 1,618, a razão áurea ${tag('fato')}. Muitas afirmações populares sobre a razão áurea na arte e na natureza são exageradas ou sem fundamento ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Carl B. Boyer, História da matemática (1968), capítulo sobre a Europa medieval.' }],
    exercicios: [
      mc('O termo seguinte de 1, 1, 2, 3, 5, 8 é:', ['11', '13', '12', '15'], 1, '5 + 8.'),
      mc('φ vale aproximadamente:', ['1,414', '1,618', '3,1416', '2,718'], 1, 'Razão áurea.'),
      mc('A razão entre termos consecutivos de Fibonacci tende a:', ['φ', 'π', 'e', '2'], 0, 'Limite.'),
      disc('Mostre que φ satisfaz x² = x + 1 e explique a ligação com a regra de Fibonacci.', ['Equação', 'Verificação', 'Ligação', 'Cautela'])],
  },
}),

aula({
  id: 'ma2-2', titulo: 'Da Revolução científica ao século XX: cálculo, rigor e abstração', duracao: '150 min',
  aprendera: ['Situar a geometria analítica e o cálculo', 'Conhecer a origem da probabilidade', 'Explicar a busca de rigor no século XIX', 'Situar as geometrias não euclidianas e a matemática no Brasil'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>Como a matemática se tornou a linguagem da física moderna e, depois, uma ciência de estruturas abstratas?</p>
<h3>Século XVII</h3>
<p>Descartes, na Geometria (1637), e Fermat ligaram álgebra e geometria por coordenadas ${tag('fato')}. A correspondência de Pascal e Fermat (1654) sobre jogos de azar fundou o cálculo de probabilidades ${tag('fato')}. Newton e Leibniz desenvolveram o cálculo diferencial e integral de modo independente; Leibniz publicou primeiro (1684), e houve longa disputa de prioridade ${tag('fato')}.</p>
<p>Na carta de 29 de julho de 1654, Pascal considera uma disputa até três vitórias, interrompida quando um jogador já venceu duas partidas e o outro venceu uma. Se o primeiro ganhar a próxima, recebe as 64 pistolas do prêmio. Se perder, o placar empata e a posição simétrica vale 32 para cada jogador. Supondo iguais as chances na próxima partida, a cota do primeiro é (64 + 32)/2 = 48. A do outro é 16. A demonstração depende da simetria e do critério acordado para dividir o prêmio em caso de interrupção. Não é apenas uma divisão em proporção às partidas já disputadas.</p>
<p>O exemplo da seção seguinte reconstitui o mesmo placar com sequências de resultados. As sequências que terminam depois que o vencedor já foi determinado são ficções do modelo para completar a contagem, não partidas que precisariam ocorrer. Se as rodadas forem independentes, mas a chance de vitória de A for 1/3, a chance de B vencer as duas restantes será (2/3)² = 4/9, e A vencerá com chance de 5/9. As quatro sequências já não terão o mesmo peso. Compare o cálculo com uma divisão ingênua em quatro partes iguais e identifique a hipótese que deixa de valer.</p>
<h3>Século XVIII</h3>
<p>Euler foi o matemático mais produtivo do século, com contribuições em análise, teoria dos números e mecânica ${tag('fato')}.</p>
<h3>Século XIX: rigor</h3>
<p>Gauss publicou as Disquisitiones arithmeticae (1801) ${tag('fato')}. Cauchy e Weierstrass deram definições rigorosas de limite e continuidade ${tag('fato')}. Lobachevsky e Bolyai, por volta de 1830, construíram geometrias em que o quinto postulado de Euclides não vale; Riemann (1854) generalizou a noção de espaço ${tag('fato')}.</p>
<h3>Século XX</h3>
<p>Cantor e a teoria dos conjuntos, a crise dos fundamentos, Gödel e Turing (estudados em Lógica formal) marcaram o século ${tag('fato')}. O grupo Bourbaki, a partir de 1935, reescreveu a matemática em termos de estruturas ${tag('fato')}.</p>
<h3>Brasil</h3>
<p>O Instituto de Matemática Pura e Aplicada (IMPA) foi criado em 1952 ${tag('fato')}. Artur Avila recebeu a Medalha Fields em 2014, o primeiro latino-americano a recebê-la ${tag('fato')}.</p>
<h3>O que muda ao transformar uma figura em equação</h3>
<p>Num exemplo moderno, fixe a origem e uma unidade de comprimento. Um círculo de raio dois pode ser descrito por x² + y² = 4. Cada par de coordenadas que satisfaz a equação indica um ponto à distância dois da origem. O enunciado geométrico e o algébrico podem ser confrontados aplicando a relação que liga a distância aos dois deslocamentos. Se mudarmos a origem para (1, 0), a equação do mesmo conjunto de pontos muda com as coordenadas. O exercício mostra por que convém declarar o sistema de referência. A notação usada aqui é uma reconstrução didática moderna; comparar o procedimento com o texto de Descartes exige consultar a edição indicada na bibliografia.</p>
<p>O procedimento também ajuda a verificar se uma manipulação algébrica preserva o problema geométrico. Da equação y² = 4 − x², surgem duas possibilidades para y quando o segundo membro é positivo. Se tomarmos apenas a raiz positiva, obtemos somente a semicircunferência superior, incluindo nas extremidades os pontos em que y vale zero. Para representar a figura inteira, precisamos das duas soluções e do domínio −2 ≤ x ≤ 2. Nesta passagem, a álgebra não dispensa o desenho: desenho e cálculo permitem descobrir por que restringir as soluções sem declarar a condição alteraria o objeto. Esse cuidado prepara a leitura dos exemplos de variação e limite.</p>
<h3>Da inclinação média à inclinação instantânea</h3>
<p>Considere f(x) = x². A inclinação média entre x = a e x = a + h é a diferença dos valores dividida por h, para h diferente de zero. Expandindo o quadrado, a diferença é 2ah + h², e o quociente simplifica para 2a + h. Quando h se aproxima de zero, a inclinação média se aproxima de 2a. A substituição direta de h = 0 no quociente original daria uma divisão sem definição. A etapa de simplificar para h não nulo e só depois tomar o limite separa uma igualdade algébrica válida de uma inferência sobre aproximação. Trata-se de uma apresentação moderna, sem atribuir a Newton ou Leibniz essa ordem exata de raciocínio.</p>
<p>É possível justificar o passo de limite neste caso sem depender de um desenho. A diferença entre 2a + h e 2a tem valor absoluto igual a |h|. Dada uma tolerância positiva para a diferença de inclinação, basta restringir |h| a menos que essa tolerância, mantendo h não nulo. A justificativa diz o que deve ser controlado e por quê. Experimentos com h igual a um décimo ou um centésimo evidenciam a direção da aproximação, mas a relação |h| permite verificar todas as escolhas suficientemente pequenas. Ao ler a história do cálculo, separe a descoberta de procedimentos de trabalho, seus usos em problemas físicos e os critérios de justificação que foram formulados e debatidos posteriormente.</p>
<h3>Uma questão de rigor em torno dos números</h3>
<p>Há números racionais arbitrariamente próximos uns dos outros, mas isso não garante que toda separação entre duas classes de racionais seja determinada por um racional. Em <em>Continuidade e números irracionais</em>, §IV, Dedekind parte da necessidade de ampliar o domínio racional para tratar a continuidade aritmeticamente. O exemplo da raiz quadrada de dois é útil para entender o problema. Compare racionais positivos cujo quadrado é menor que dois e os cujo quadrado é maior que dois. A separação pode ser descrita sem escrever uma expansão decimal infinita. Para obter a classe inferior inteira, inclua também zero e os racionais negativos. O procedimento distingue a descrição da separação e a afirmação de que ela corresponde a um número.</p>
<p>Para verificar que nenhum racional tem quadrado igual a dois, suponha que p/q, em termos irredutíveis, tenha essa propriedade. Segue que p² = 2q², então p é par. Ao escrever p = 2k, resulta q² = 2k², o que torna q par. Isso contradiz a hipótese de que a fração estava reduzida. A prova informa por que uma aproximação racional, por mais precisa que seja, não resolve a questão de existência dentro do domínio racional. Ela não substitui a construção de Dedekind, mas ajuda a formular o problema que a construção enfrenta. Em sua linha do tempo, registre isso como um exemplo do tipo de trabalho conceitual associado à fundamentação da análise.</p>
<h3>Abstração e história institucional</h3>
<p>Ao comparar geometrias, uma afirmação pode ser verdadeira num sistema de hipóteses e falhar em outro. Por isso é importante escrever de que postulados depende uma demonstração. Uma eventual aplicação física exige depois examinar como se interpreta o modelo e que observações o sustentam. Esse passo é distinto de verificar a coerência de uma dedução dentro da matemática. Também a história de uma instituição se apoia em outro tipo de evidência. A cronologia do IMPA registra sua criação em 1952, a formação de pesquisadores e eventos como o congresso de 2018. Compare datas de textos, resultados e instituições sem tratá-las como marcos intercambiáveis. A linha do tempo deve explicar qual prática mudou e de que fonte vem a atribuição.</p>`,
  vocabulario: [
    ['Geometria analítica', 'Estudo de figuras por meio de coordenadas e equações.'],
    ['Cálculo', 'Estudo das taxas de variação (derivadas) e acumulações (integrais).'],
    ['Rigor', 'Exigência de definições precisas e demonstrações completas.'],
    ['Geometria não euclidiana', 'Geometria em que o quinto postulado de Euclides não vale.'],
    ['Medalha Fields', 'Prêmio internacional para matemáticos com até 40 anos.'],
  ],
  exemplos: `<p><strong>O problema das partidas:</strong> dois jogadores interrompem um jogo antes do fim; como dividir o prêmio de modo justo? Pascal e Fermat resolveram calculando as chances de cada um vencer se o jogo continuasse. Por exemplo, se A precisa de uma vitória e B de duas, com rodadas independentes e equiprováveis, projete duas rodadas: AA, AB, BA e BB. Só BB dá a vitória a B. A divisão proporcional às chances seria de três quartos para A e um quarto para B. Esta é uma reconstrução didática com hipóteses explícitas, não uma transcrição da correspondência.</p><p><strong>Inclinação e erro:</strong> para f(x) = x² em a = 3, calcule a inclinação média com h = 1/10 e com h = −1/10. Os valores são 6,1 e 5,9. Escreva por que, nos dois casos, o erro em relação à inclinação limite é 0,1 e use a expressão geral para justificar o resultado sem arredondamento.</p>`,
  contexto: `<p>No século XVII, problemas de movimento, figuras e decisões sob incerteza tornaram produtivo o uso combinado de álgebra, geometria e contagem. Uma carta pode mostrar como um autor avalia uma dificuldade particular, sem registrar todos os métodos disponíveis na época. Na leitura da troca entre Pascal e Fermat, convém distinguir a situação discutida, a solução formulada naquele texto e o modo como a atividade moderna a reconstrói. No século XIX, textos sobre número e continuidade mostram outra preocupação: formular condições que expliquem por que definições e operações são válidas no domínio em que se trabalha.</p><p>No Brasil, a história institucional publicada pelo IMPA registra a fundação em 1952 e conecta a formação de pesquisadores à expansão da pesquisa. A medalha de Artur Avila em 2014 e a realização do Congresso Internacional de Matemáticos de 2018 são marcos distintos dessa trajetória. Indique o que a fonte confirma sobre cada evento e evite usar uma premiação individual como medida suficiente de toda a produção matemática brasileira.</p>`,
  argumento: {
    titulo: 'Por que o século XIX buscou rigor', tag: 'argumento',
    premissas: ['O cálculo de Newton e Leibniz usava infinitésimos de modo intuitivo e às vezes contraditório.', 'Isso gerou resultados duvidosos com séries e funções estranhas.', 'Definições precisas de limite e continuidade resolveram as dificuldades.'],
    conclusao: 'Logo, a busca de rigor respondeu a problemas reais da própria matemática.',
    nota: 'O bispo George Berkeley criticou os infinitésimos em O analista (1734).',
  },
  objecoes: [
    { objecao: 'As geometrias não euclidianas mostram que Euclides estava errado.', tag: 'debate',
      resposta: 'Elas mostram que o quinto postulado não é consequência dos outros e que há geometrias coerentes sem ele. A geometria euclidiana continua correta como sistema e adequada para espaços pequenos; a relatividade geral usa geometria não euclidiana para o espaço-tempo.' },
    { objecao: 'Se as aproximações de uma calculadora sempre concordam, a demonstração já está feita.', tag: 'debate',
      resposta: 'As aproximações ajudam a testar uma conjectura. Para demonstrar, é preciso controlar o erro em todos os casos pertinentes ou deduzir o resultado das hipóteses. O exemplo de √2 distingue aproximar por racionais e provar que nenhum racional tem exatamente esse quadrado.' },
  ],
  aplicacao: `<p>Complete a linha do tempo com oito marcos, dois deles brasileiros. Para cada um, escreva data, problema, procedimento, fonte e limite do que ela sustenta. Desenvolva dois exemplos: em um marco, mostre um cálculo com hipótese explícita; em outro, explique como uma definição ou demonstração restringe o alcance do resultado. Identifique se consultou um texto do período ou uma descrição posterior. Termine apontando uma comparação que ainda não pode fazer com as fontes reunidas. Se houver dúvida sobre prioridade ou data, registre a pendência em vez de escolher uma atribuição sem evidência.</p>`,
  fonte: {
    obra: 'Blaise Pascal, carta a Fermat de 29 de julho de 1654, problema das partidas', link: { url: 'https://fr.wikisource.org/wiki/%C5%92uvres_de_Blaise_Pascal/Lettre_de_Pascal_%C3%A0_Fermat_%2829_juillet_1654%29/Lettre', rotulo: 'Texto da carta em francês' },
    orientacao: `<p>Localize o caso em que o primeiro jogador venceu duas partidas e o segundo venceu uma. Identifique no texto os resultados de 64 e 32 pistolas para o primeiro jogador. Refaça a divisão e explique em que ponto entra a hipótese de chances iguais. Compare o raciocínio condicionado ao próximo resultado com a enumeração das sequências indicada no exemplo. O triângulo aritmético é uma leitura complementar, distinta deste argumento da carta.</p>`,
  },
  perguntas: [
    { p: 'Quem fundou a geometria analítica?', r: 'Descartes e Fermat.' },
    { p: 'Onde nasceu o cálculo de probabilidades?', r: 'Na correspondência de Pascal e Fermat (1654).' },
    { p: 'O que é uma geometria não euclidiana?', r: 'Uma geometria em que o quinto postulado de Euclides não vale.' },
  ],
  exercicios: [
    mc('A Geometria de Descartes é de:', ['1637', '1654', '1684', '1801'], 0, 'Discurso.'),
    mc('Leibniz publicou o cálculo em:', ['1637', '1684', '1687', '1734'], 1, 'Prioridade.'),
    mc('As Disquisitiones arithmeticae são de:', ['Euler', 'Gauss', 'Cauchy', 'Riemann'], 1, '1801.'),
    mc('O IMPA foi criado em:', ['1934', '1952', '1985', '2014'], 1, 'Brasil.'),
    mc('Artur Avila recebeu a Medalha Fields em:', ['2010', '2014', '2018', '2022'], 1, 'Primeiro latino-americano.'),
    disc('Complete a linha do tempo com oito marcos e dois marcos brasileiros.', ['Marcos', 'Datas', 'Brasil', 'Contribuições']),
  ],
  resumo: ['Descartes e Fermat: coordenadas.', 'Pascal e Fermat: probabilidade.', 'Newton e Leibniz: cálculo.', 'Século XIX: rigor e não euclidianas.', 'IMPA (1952); Avila (2014).'],
  referencias: [
    { texto: 'René Descartes, A geometria (1637).', livro: 'descartes-ensaios' },
    { texto: 'Blaise Pascal, Tratado do triângulo aritmético (1654).', livro: 'pascal-triangulo' },
    { texto: 'Richard Dedekind, Continuidade e números irracionais, §IV, tradução inglesa.', link: { url: 'https://tildesites.geneseo.edu/~johannes/dedekind.pdf#page=1' } },
    { texto: 'Instituto de Matemática Pura e Aplicada, Breve história.', link: { url: 'https://impa.br/sobre/historia/' } },
    { texto: 'Carl B. Boyer, História da matemática (1968).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Completar a linha do tempo', 'Ler a fonte indicada'],
  revisao: [['1637', 'Geometria analítica.'], ['1654', 'Probabilidade.'], ['1952', 'IMPA.']],
  avancado: {
    texto: `<h3>A crítica de Berkeley</h3>
<p>Em O analista (1734), Berkeley observou que Newton tratava as quantidades evanescentes ora como não nulas (para dividir por elas) ora como nulas (para desprezá-las), chamando-as de "fantasmas de quantidades que partiram" ${tag('fato')}. A crítica era logicamente justa ${tag('interpretacao')}. A resposta definitiva veio com a definição de limite por ε e δ no século XIX ${tag('fato')}.</p>`,
    leituras: [{ texto: 'George Berkeley, O analista (1734).' }],
    exercicios: [
      mc('Berkeley criticou o uso de:', ['Infinitésimos', 'Números negativos', 'Coordenadas', 'Primos'], 0, 'Fantasmas.'),
      mc('O analista é de:', ['1687', '1734', '1801', '1854'], 1, 'Berkeley.'),
      mc('A resposta veio com a definição de limite por:', ['ε e δ', 'Exaustão', 'Silogismo', 'Indução'], 0, 'Século XIX.'),
      disc('Explique a objeção de Berkeley com um exemplo de derivada calculada com infinitésimos.', ['Exemplo', 'Ambiguidade', 'Objeção', 'Solução moderna'])],
  },
}),

aula({
  id: 'ma2-3', titulo: 'Euclides, Descartes e Pascal: método e espírito geométrico', duracao: '150 min',
  aprendera: ['Expor a estrutura dos Elementos', 'Explicar o quinto postulado', 'Explicar a ideia da Geometria de Descartes', 'Expor as reflexões de Pascal sobre o método geométrico'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Três autores pensaram não só resultados, mas o próprio método da matemática. O que eles ensinam?</p>
<h3>Euclides</h3>
<p>Os Elementos têm treze livros: geometria plana, proporções, aritmética e geometria espacial ${tag('fato')}. O livro I parte de 23 definições, 5 postulados e noções comuns, e termina com o teorema de Pitágoras (I, 47) e sua recíproca (I, 48) ${tag('fato')}. O quinto postulado (das paralelas) é mais complexo que os outros, e por séculos tentou-se demonstrá-lo ${tag('fato')}.</p>
<h3>Descartes</h3>
<p>Na Geometria (1637), Descartes associou curvas a equações, permitindo resolver problemas geométricos por álgebra ${tag('fato')}. No Discurso do método, a matemática aparece como modelo de certeza para o método ${tag('fato')}.</p>
<p>No início do livro I, páginas 297–298 da edição de 1637, Descartes escolhe um segmento para servir de unidade. Dados segmentos de comprimentos a e b nessa unidade, ele descreve a construção de um quarto segmento, de comprimento x, tal que x/a = b/1. Assim x = ab. Se a = 3 e b = 2, a construção pode ser conferida com dois triângulos semelhantes: a razão entre os lados correspondentes é dois e o segmento procurado mede seis unidades. O produto de dois números pode, desse modo, voltar a representar um comprimento. A unidade adotada explicita a passagem entre a operação algébrica e a construção geométrica.</p>
<p>Uma aplicação moderna usa coordenadas para traduzir as condições de um problema. Na interseção de uma reta com uma circunferência, satisfazer só uma das equações deixa o problema incompleto. Substituir a condição da reta na equação do círculo dá candidatos; conferir cada par nas duas equações mostra que são pontos de interseção. Separe a tradução geométrica, o cálculo e a verificação. Esses passos ajudam a ler Descartes sem atribuir à edição de 1637 a notação cartesiana hoje usual.</p>
<h3>Pascal</h3>
<p>Em Do espírito geométrico, Pascal observa que seria ideal definir todos os termos e provar todas as proposições, mas isso é impossível: há termos primitivos e princípios que se conhecem por luz natural ${tag('fato')}. Nos Pensamentos distingue o "espírito de geometria" do "espírito de fineza" ${tag('fato')}.</p>
<h3>Lição comum</h3>
<p>O método demonstrativo é poderoso, mas repousa em princípios não demonstrados; a inteligência que os apreende vai além do cálculo ${tag('interpretacao')}.</p>
<h3>Construir e justificar são passos diferentes</h3>
<p>Em I.1, o terceiro postulado permite traçar os círculos de centros A e B com raio igual ao segmento inicial. A construção toma um ponto C em que os círculos se cortam. A definição de círculo permite concluir que AC e BC são iguais a AB. A noção comum sobre grandezas iguais a uma mesma grandeza leva à igualdade entre AC e BC. Liste separadamente cada autorização de construção, cada igualdade e a regra que a justifica. O desenho ajuda a localizar C, mas é preciso perguntar que condições garantem a existência de uma interseção. Traçar dois círculos por si só não garante que eles se cruzem.</p>
<p>Na primeira seção de <em>Do espírito geométrico</em>, Pascal ilustra o uso da definição de número par. Para seguir sua regra de substituir mentalmente o termo por sua definição, considere a proposição “A soma de dois números pares é par”. Se os dois números são 2m e 2n com m e n inteiros, a soma é 2(m + n). Como m + n é inteiro, a soma satisfaz a mesma definição. A palavra “par” abrevia uma condição; a conclusão depende de verificar que a condição vale para a soma. A definição sozinha não é a prova. A comparação com Euclides permite perguntar que passos dependem de definições e quais requerem outra premissa.</p>
<h3>A hipótese das paralelas e o que uma prova exige</h3>
<p>O quinto postulado, em sua forma euclidiana, começa com duas retas cortadas por uma transversal. Se, de um lado da transversal, a soma dos dois ângulos internos for menor que dois ângulos retos, as duas retas, prolongadas, encontram-se desse lado. A hipótese trata de ângulos, enquanto a conclusão trata de um encontro que pode ocorrer longe do trecho desenhado. O enunciado escolar de unicidade da paralela por um ponto exterior é outra formulação, equivalente sob as hipóteses geométricas usuais. Ao comparar formulações, explicite os demais pressupostos: a equivalência depende das regras com que se trabalha.</p>
<p>Considere agora duas atividades. A primeira é verificar com dois esquadros que, numa figura desenhada, uma reta corta outras duas formando ângulos internos de 80° e 90° de um lado. A segunda é deduzir, com o quinto postulado, que as retas se encontram nesse lado. O instrumento fornece medidas aproximadas. A dedução trabalha com a hipótese expressa exatamente e com 80° + 90° = 170°, abaixo de 180°. Uma figura desenhada em escala pequena pode deixar o ponto de encontro fora da folha, embora a conclusão siga das hipóteses. Isso explica por que a leitura da imagem e o encadeamento de razões cumprem papéis diferentes.</p>
<p>Para investigar uma alegada demonstração do postulado, tome uma afirmação intermediária e pergunte se ela introduz a propriedade que se quer demonstrar. Por exemplo, empregar como premissa que a soma dos ângulos internos de todo triângulo é igual a dois ângulos retos requer justificação. Na geometria euclidiana, a proposição I.32 demonstra essa igualdade por meio de uma construção com paralela; invocar a igualdade sem justificativa independente cria um risco de circularidade. Para documentar a dependência, organize o raciocínio como uma lista de proposições em que cada linha cite as anteriores de que realmente depende.</p>
<h3>Quando uma equação resolve a questão da figura</h3>
<p>Retome o círculo de raio cinco. Para a família de retas horizontais y = t, a substituição resulta em x² = 25 − t². Há duas soluções reais distintas quando 25 − t² é positivo, uma quando é zero e nenhuma quando é negativo. Para t = 3 aparecem as abscissas −4 e 4; para t = 5 só aparece x = 0. Essa classificação reúne casos que um desenho isolado não mostra. Uma nova figura para t = 6 pode ilustrar o caso exterior, mas quem justifica por que nenhum ponto funciona é a impossibilidade de um quadrado real ser negativo.</p>
<p>O procedimento admite leitura nos dois sentidos. Dada a figura, uma unidade e os eixos permitem escrever as equações. Dadas as soluções, reconstruímos os pontos nas coordenadas escolhidas e verificamos as condições iniciais. Uma manipulação que elevasse ambos os lados ao quadrado poderia produzir candidatos que não satisfazem a relação original. Por isso convém distinguir equivalência de implicação ao fazer contas. Tomar a raiz positiva sem indicar o significado da variável também pode eliminar uma solução: um comprimento geométrico é não negativo, enquanto uma abscissa pode ser negativa. O controle da linguagem determina o alcance de cada cálculo.</p>
<h3>Definições, princípios e prova em Pascal</h3>
<p>Uma definição nominal fixa como uma expressão será empregada. Ao chamar de par o inteiro que é o dobro de um inteiro, estabelecemos o significado do termo. Para saber se 14 satisfaz a condição, apresentamos 7 como testemunha. Para provar que todo múltiplo de quatro é par, escrevemos 4n como 2(2n) e justificamos que 2n é inteiro. Por fim, para examinar a afirmação inversa, 6 é par e não é múltiplo de quatro. Os três passos produzem evidências distintas: uma instância, uma demonstração geral e um contraexemplo a uma generalização.</p>
<p>Substituir palavras por suas definições ajuda a evitar que um termo mude de sentido durante o argumento. Ainda assim, cada definição usa algumas expressões cujo emprego já deve ser compreendido. Se todo termo precisasse de um conjunto novo de termos previamente definidos, a explicação não começaria. Do lado das proposições há outra questão: saber o significado de uma frase é diferente de estabelecer sua verdade. A reflexão de Pascal pede que se identifique em que momento se esclarece o vocabulário e em que momento se oferecem razões para aceitar uma conclusão. Seu apelo à luz natural pertence à posição filosófica do autor e merece ser examinado como tal.</p>
<p>Uma ficha comparativa pode reunir a autorização para traçar o círculo, a escolha de uma unidade de comprimento e a definição de par. No primeiro caso, temos uma regra de construção; no segundo, uma escolha de referência para relacionar comprimentos e números; no terceiro, uma convenção sobre o uso de uma palavra. A partir dessas peças, o leitor pode descrever o que é dado, o que se constrói e o que efetivamente se demonstra. Esse contraste explica por que as três leituras são relevantes para avaliar uma demonstração contemporânea.</p>`,
  vocabulario: [
    ['Postulado', 'Princípio pedido como ponto de partida.'],
    ['Noção comum', 'Princípio geral, como "o todo é maior que a parte".'],
    ['Quinto postulado', 'Postulado das paralelas de Euclides.'],
    ['Termo primitivo', 'Termo aceito sem definição.'],
    ['Espírito de fineza', 'Capacidade de captar muitos princípios sutis de uma só vez (Pascal).'],
  ],
  exemplos: `<p><strong>Coordenadas:</strong> a circunferência de centro (0, 0) e raio 5 é x² + y² = 25. Para saber se a reta y = 3 a corta, basta resolver x² + 9 = 25: x = ±4. Um problema geométrico foi traduzido em um cálculo. Os pares (4, 3) e (−4, 3) verificam a condição da reta. Em ambos, as somas dos quadrados são 16 + 9 = 25.</p><p><strong>Da definição à conclusão:</strong> para decidir se a diferença de dois pares é par, escreva 2m − 2n = 2(m − n). A conclusão depende de m − n ser inteiro. Se uma das parcelas for 2n + 1, a mesma substituição evidencia por que o argumento já não dá uma diferença par.</p>`,
  contexto: `<p>No Brasil, a tradução de Irineu Bicudo, publicada em 2009, fornece um ponto de partida para ler o vocabulário euclidiano em português. Na aula, coteje a formulação traduzida com a numeração tradicional das proposições e mantenha a indicação da edição usada. Ao comparar uma tradução com uma versão digital, verifique se termos como postulado, noção comum e definição designam a mesma parte do livro. A divisão permite reconstruir as razões explicitadas pelo texto e reconhecer o que o desenho deixa implícito.</p><p>A Geometria, publicada com o Discurso do método em 1637, trata da resolução de problemas por relações algébricas entre segmentos. Em Pascal, a reflexão sobre o método acompanha o exame das definições e primeiros princípios. A comparação reúne objetos e gêneros diferentes: a organização de proposições num tratado, um procedimento de resolução e um ensaio sobre as condições do raciocínio. Comece pelas passagens indicadas e identifique, para cada uma, a operação realizada pelo leitor.</p>`,
  argumento: {
    titulo: 'Por que nem tudo pode ser demonstrado', tag: 'argumento',
    premissas: ['Toda demonstração parte de proposições anteriores.', 'Se toda proposição exigisse demonstração, haveria regresso infinito ou círculo.', 'Nenhum dos dois produz conhecimento.'],
    conclusao: 'Logo, há princípios conhecidos sem demonstração.',
    nota: 'É a tese de Aristóteles nos Analíticos posteriores, retomada por Pascal.',
  },
  objecoes: [
    { objecao: 'Se os princípios não são demonstrados, a matemática é arbitrária.', tag: 'debate',
      resposta: 'Para Aristóteles e Pascal, os primeiros princípios são conhecidos por evidência, não escolhidos arbitrariamente. Na visão formalista moderna, os axiomas são escolhidos, mas não arbitrariamente: devem ser consistentes e fecundos. Em nenhum dos casos a matemática é arbitrária.' },
    { objecao: 'A figura já mostra que os círculos se cruzam. Por que pedir uma justificativa adicional?', tag: 'debate',
      resposta: 'A figura sugere uma interseção para o caso mostrado. A proposição exige justificar a construção para todo segmento inicial admissível; a igualdade dos raios e a posição dos centros são dados a incorporar ao raciocínio.' },
  ],
  aplicacao: `<p>Faça o exercício da etapa: ficha de leitura do livro I dos Elementos (definições, postulados, noções comuns e as proposições 1, 4 e 47), conforme o método do Degrau 0. Transcreva em suas palavras um postulado e uma noção comum. Em I.1, anote cada passagem da construção e da prova em colunas separadas, indicando onde o ponto de interseção entra. Em seguida, escreva uma demonstração de quatro linhas sobre números pares e marque o momento em que a definição é aplicada. Entregue com a identificação das passagens e uma pergunta fundamentada que o seu próprio texto deixa em aberto.</p>`,
  fonte: {
    obra: 'Euclides, Elementos, livro I; Blaise Pascal, Do espírito geométrico', link: null,
    orientacao: `<p>Na <a href="https://mathcs.clarku.edu/~djoyce/java/elements/bookI/propI1.html">proposição I.1 dos Elementos</a>, trace os círculos de centros nas extremidades do segmento dado. Distinga o postulado que permite traçá-los da afirmação de que eles se encontram. Na <a href="https://fr.wikisource.org/wiki/De_l%E2%80%99esprit_g%C3%A9om%C3%A9trique_et_de_l%E2%80%99art_de_persuader">primeira seção de Do espírito geométrico</a>, localize a definição de número par e aplique a regra de substituir o termo pela definição. No <a href="https://fr.wikisource.org/wiki/Page:Descartes_-_Discours_de_la_m%C3%A9thode,_%C3%A9d._1637.djvu/381">livro I da Geometria, p. 298</a>, identifique a escolha da unidade e a proporção que representa a multiplicação. Refaça a construção com comprimentos 3 e 2.</p>`,
  },
  perguntas: [
    { p: 'Como termina o livro I dos Elementos?', r: 'Com o teorema de Pitágoras (I, 47) e sua recíproca (I, 48).' },
    { p: 'O que fez Descartes na Geometria?', r: 'Associou curvas a equações, resolvendo problemas geométricos por álgebra.' },
    { p: 'Por que, para Pascal, não se pode definir tudo?', r: 'Porque haveria regresso infinito; há termos primitivos.' },
  ],
  exercicios: [
    mc('Os Elementos têm:', ['5 livros', '13 livros', '23 livros', '47 livros'], 1, 'Estrutura.'),
    mc('O teorema de Pitágoras é a proposição:', ['I, 1', 'I, 47', 'IX, 20', 'V, 5'], 1, 'Livro I.'),
    mc('O postulado das paralelas é o:', ['Primeiro', 'Terceiro', 'Quinto', 'Décimo'], 2, 'Euclides.'),
    mc('O espírito de fineza é de:', ['Descartes', 'Pascal', 'Euclides', 'Gauss'], 1, 'Pensamentos.'),
    mc('A reta y = 3 corta x² + y² = 25 em x =', ['±3', '±4', '±5', '0'], 1, 'x² = 16.'),
    disc('Faça a ficha de leitura do livro I dos Elementos.', ['Definições', 'Postulados', 'Proposições', 'Avaliação']),
  ],
  resumo: ['Elementos: 13 livros.', 'Quinto postulado.', 'Descartes: curvas e equações.', 'Pascal: termos primitivos.', 'Princípios não demonstrados.'],
  referencias: [
    { texto: 'Euclides, Elementos, trad. Irineu Bicudo (2009).' },
    { texto: 'Blaise Pascal, Do espírito geométrico.', livro: 'pascal-espirito-geometrico' },
    { texto: 'René Descartes, A geometria (1637).', livro: 'descartes-ensaios' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a ficha de leitura', 'Ler as fontes indicadas'],
  revisao: [['I, 47', 'Pitágoras.'], ['Quinto', 'Paralelas.'], ['Pascal', 'Primitivos.']],
  avancado: {
    texto: `<h3>Hilbert e as lacunas de Euclides</h3>
<p>Na proposição I, 1, Euclides toma um ponto de interseção sem justificar a sua existência por um postulado explícito de interseção ${tag('fato')}. Nos Fundamentos da geometria (1899), Hilbert separa grupos de axiomas e explicita condições de ordem e continuidade ${tag('fato')}. A questão para o leitor é identificar que premissas permitem demonstrar a existência de um triângulo equilátero no sistema de referência escolhido. O exemplo mostra como o rigor pode crescer preservando resultados antigos ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'David Hilbert, Fundamentos da geometria (1899).' }],
    exercicios: [
      mc('A lacuna de I, 1 é supor que:', ['Dois círculos se cortam', 'Há retas', 'Os ângulos somam 180°', 'Há primos'], 0, 'Interseção.'),
      mc('Os Fundamentos da geometria são de:', ['1854', '1899', '1931', '1637'], 1, 'Hilbert.'),
      mc('Hilbert acrescentou axiomas de:', ['Ordem e continuidade', 'Probabilidade', 'Moral', 'Conjuntos apenas'], 0, 'Sistema.'),
      disc('Explique por que a lacuna em Euclides não torna falso o teorema da proposição I, 1.', ['Lacuna', 'Axiomas novos', 'Validade', 'Conclusão'])],
  },
}),

aula({
  id: 'ma2-4', titulo: 'Euler, Gauss, Cantor, Hilbert e Poincaré', duracao: '150 min',
  aprendera: ['Conhecer contribuições de Euler e Gauss', 'Expor as ideias centrais de Cantor', 'Explicar o papel dos problemas de Hilbert', 'Expor a visão de Poincaré sobre intuição e convenção'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Quem são os autores que deram forma à matemática moderna, e o que pensavam sobre ela?</p>
<h3>Euler</h3>
<p>Leonhard Euler (1707–1783) resolveu o problema das pontes de Königsberg (1736), origem da teoria dos grafos, e popularizou as notações e, π, i e f(x) ${tag('fato')}. A identidade e^{iπ} + 1 = 0 relaciona cinco constantes fundamentais ${tag('fato')}.</p>
<h3>Gauss</h3>
<p>Carl Friedrich Gauss (1777–1855) mostrou, em 1796, que o polígono regular de 17 lados é construtível com régua e compasso ${tag('fato')}. As Disquisitiones arithmeticae (1801) organizaram a teoria dos números ${tag('fato')}.</p>
<h3>Cantor</h3>
<p>Georg Cantor (1845–1918) criou a teoria dos conjuntos e mostrou que há infinitos de tamanhos diferentes ${tag('fato')}. Enfrentou forte oposição; Hilbert diria que ninguém nos expulsará do paraíso que Cantor criou ${tag('fato')}.</p>
<h3>Hilbert</h3>
<p>David Hilbert (1862–1943) discutiu dez problemas em sua conferência de Paris em 1900; o texto publicado apresentou 23, que orientaram pesquisas em diferentes áreas ${tag('fato')}.</p>
<h3>Poincaré</h3>
<p>Henri Poincaré (1854–1912), em A ciência e a hipótese (1902), defendeu que certos axiomas da geometria são convenções escolhidas por comodidade, e valorizou a intuição na descoberta ${tag('fato')}. A conjectura de Poincaré caracteriza a esfera tridimensional: toda variedade de dimensão três, fechada e simplesmente conexa, é homeomorfa à esfera S³. Grigori Perelman apresentou a solução em preprints de 2002–2003 ${tag('fato')}.</p>
<h3>Euler: escolher o que o modelo conserva</h3>
<p>O problema das pontes pergunta se existe uma caminhada que cruza cada ponte uma única vez. Para estudá-lo, associe um vértice a cada região terrestre e uma aresta a cada ponte. Distâncias e ângulos desaparecem do modelo porque nenhuma condição do problema os menciona. Duas pontes entre as mesmas regiões, porém, precisam aparecer como duas arestas distintas. O desenho simplificado pode ser mudado sem alterar o problema, desde que conserve quais regiões cada ponte liga. Essa distinção entre forma do mapa e incidência é uma primeira lição sobre a construção de um modelo matemático.</p>
<p>Conte as incidências nas quatro regiões: três têm grau três e uma tem grau cinco. A soma 3 + 3 + 3 + 5 = 14 conta duas extremidades por ponte, conferindo o total de sete. No percurso pretendido, cada entrada numa região intermediária corresponde a uma saída por outra ponte. Assim os únicos graus ímpares possíveis são os das duas extremidades de um percurso aberto. Como os quatro graus são ímpares, a existência do percurso está excluída. A argumentação dispensa a enumeração de todos os passeios e explica a obstrução em qualquer desenho da mesma rede.</p>
<h3>Gauss: traduzir uma construção em operações</h3>
<p>Em um círculo unitário, os vértices de um polígono regular de n lados podem ser descritos pelos ângulos que são múltiplos de 2π/n. O primeiro vértice após (1, 0) tem abscissa cos(2π/n). Se esse comprimento puder ser construído, uma perpendicular no ponto correspondente do eixo horizontal encontra a circunferência, e a corda até (1, 0) pode ser repetida em torno do círculo. É preciso escolher a interseção no semiplano desejado. Para n = 4, a abscissa zero dá um exemplo simples dessa tradução, que ajuda a formular a pergunta mais difícil para n = 17.</p>
<p>Reta com reta produz um problema linear ao exprimirmos as condições de incidência em coordenadas. Interseções com uma circunferência podem exigir uma equação quadrática. Isso explica por que somar, multiplicar, dividir e extrair raízes quadradas são operações pertinentes à construtibilidade clássica. Para um polígono regular, escrever uma aproximação decimal do cosseno permite desenhar uma figura aproximada, mas é a decomposição em operações construtíveis que sustenta uma construção exata. A descoberta de Gauss mostra como uma pergunta de desenho pode depender de propriedades aritméticas; o caso de 17 lados é uma oportunidade para ler a articulação entre as áreas.</p>
<h3>Cantor: confrontar qualquer lista proposta</h3>
<p>Os inteiros positivos e os pares positivos podem ser colocados em correspondência bijetiva associando n a 2n. Cada inteiro positivo produz um par e cada par é obtido uma única vez. Mesmo sendo um subconjunto próprio, o conjunto dos pares tem a mesma cardinalidade. A comparação por correspondência distingue tamanho de inclusão e evita a tentação de medir conjuntos infinitos pela aparência dos primeiros elementos. A questão seguinte é se essa possibilidade sempre se repete, ou se há conjuntos que escapam a qualquer enumeração por inteiros positivos.</p>
<p>Imagine uma lista supostamente completa de sequências infinitas de zeros e uns. Construa uma sequência nova trocando o primeiro símbolo da primeira linha, o segundo da segunda linha e assim por diante. Se a primeira linha começa com zero, comece com um. Se a segunda linha tem um na segunda posição, ponha zero nessa posição. Seja qual for a linha n, a sequência construída difere dela na posição n. Portanto a lista dada falha. A demonstração vale para qualquer lista candidata e usa sequências em vez de expansões decimais, evitando a ambiguidade de representar um mesmo real de mais de uma maneira.</p>
<h3>Hilbert: distinguir um exemplo de um método geral</h3>
<p>O décimo problema de Hilbert pede um procedimento geral para decidir se uma equação polinomial com coeficientes inteiros admite solução inteira. Resolver x² = 9 encontrando 3 e −3 é um caso positivo. Mostrar que x² = 2 não tem raiz inteira por comparação dos quadrados vizinhos é um caso negativo. Nenhuma das duas técnicas, considerada isoladamente, resolve a pergunta sobre a existência de um procedimento válido para todos os polinômios possíveis. A resposta negativa obtida no século XX limita a existência do método geral, mas deixa espaço para critérios que funcionam em famílias restritas de equações.</p>
<p>Compare a força de duas perguntas: existe solução para este problema e existe um procedimento que sempre encerra com a resposta correta para problemas dessa classe? A primeira pode ser resolvida apresentando um exemplo favorável ou demonstrando uma impossibilidade específica. Na segunda, testar casos indefinidamente não basta. Uma busca encontra uma solução quando ela aparece, mas sua demora não certifica a inexistência. A diferença ajuda a compreender por que problemas de decisão são problemas sobre a estrutura da demonstração, além de serem problemas sobre números.</p>
<h3>Poincaré: interpretação e teste</h3>
<p>No capítulo III de <em>A ciência e a hipótese</em>, Poincaré pergunta como interpretar concretamente uma geometria não euclidiana. A possibilidade de dar significado a seus objetos permite investigar as relações internas dessa geometria. Aplicá-la à experiência exige também dizer o que réguas, raios de luz e operações de medição representam no modelo. Uma observação confronta esse conjunto de hipóteses. Assim, o fato de uma geometria admitir interpretação matemática, o fato de ela simplificar uma descrição e a adequação empírica de uma teoria que a emprega são três questões que podem receber respostas distintas.</p>
<p>A conjectura topológica oferece um segundo cuidado com a linguagem. Dizer que uma variedade é fechada significa aqui que é compacta e sem bordo. Ser simplesmente conexa exige, além de conexidade por caminhos, que todo laço possa ser contraído continuamente a um ponto. A conclusão é uma classificação por homeomorfismo, isto é, por uma transformação contínua com inversa contínua. A classificação preserva propriedades topológicas sem exigir que distâncias ou curvaturas num modelo sejam preservadas. Ela deve ser lida em termos da estrutura que o enunciado especifica.</p>
<p>Para comparar os cinco trabalhos, registre o que cada argumento precisa preservar. A paridade dos graus é invariante ao redesenhar um grafo com as mesmas incidências. A abscissa exata é indispensável à construção do polígono. A sequência diagonal precisa diferir de cada linha em uma posição identificável. No problema de decisão, o procedimento teria de funcionar para toda entrada. No problema topológico, a equivalência pedida é contínua nos dois sentidos. A comparação ajuda a evitar que uma analogia entre métodos seja tomada como uma prova.</p>`,
  vocabulario: [
    ['Grafo', 'Conjunto de vértices ligados por arestas.'],
    ['Construtível', 'Que pode ser construído com régua e compasso.'],
    ['Teoria dos números', 'Estudo das propriedades dos inteiros.'],
    ['Convencionalismo', 'Tese de que certos axiomas são convenções úteis.'],
    ['Conjectura de Poincaré', 'Caracterização da esfera tridimensional, demonstrada por Perelman.'],
  ],
  exemplos: `<p><strong>As pontes de Königsberg:</strong> era possível passear pela cidade cruzando cada uma das sete pontes exatamente uma vez? Euler reduziu a cidade a um grafo e mostrou que não: um tal passeio exige que no máximo dois vértices tenham grau ímpar. Em cada vértice intermediário, a chegada emparelha uma aresta com a saída. Apenas as extremidades podem ter uma aresta sem par. As quatro regiões de Königsberg tinham grau ímpar, o que exclui o passeio. Compare com uma rede formada por três regiões em linha e duas pontes, uma entre cada par adjacente. Os graus são 1, 2 e 1. Partindo de uma extremidade da linha e terminando na outra, a caminhada usa cada ponte exatamente uma vez. A região intermediária ilustra o emparelhamento de entrada e saída.</p>`,
  contexto: `<p><strong>No mundo:</strong> sete Problemas do Milênio foram propostos pelo Instituto Clay em 2000; a conjectura de Poincaré é o único resolvido até hoje ${tag('fato')}. <strong>No Brasil:</strong> a teoria dos grafos pode ser estudada a partir de problemas de logística, redes e planejamento urbano. Imagine um mapa simplificado de uma cidade no Brasil e converta cruzamentos em vértices e trechos de rua em arestas. Indique se há ruas de mão única, quais trechos precisam ser percorridos e se cruzar o mesmo trecho novamente é permitido. Essas decisões mudam o problema formal e devem ser anotadas antes de comparar respostas.</p><p>As listas de Hilbert e do Instituto Clay também oferecem um exercício de leitura histórica. Registre separadamente a data em que uma questão foi formulada, a data de circulação do trabalho que a resolve e a data de reconhecimento institucional. Na conjectura de Poincaré essas datas exercem funções diferentes. Um resumo que apenas enumere nomes perde a diferença entre apresentar uma pergunta, construir uma prova e divulgar a verificação de uma solução.</p>`,
  argumento: {
    titulo: 'Por que problemas bem formulados fazem avançar a ciência', tag: 'argumento',
    premissas: ['Um problema bem formulado delimita o que se sabe e o que falta saber.', 'Os problemas de Hilbert concentraram esforços de gerações de matemáticos.', 'Muitas teorias novas nasceram da tentativa de resolvê-los.'],
    conclusao: 'Logo, formular bons problemas é parte essencial do trabalho científico.',
    nota: 'O décimo problema de Hilbert foi resolvido negativamente em 1970 (Matiyasevich).',
  },
  objecoes: [
    { objecao: 'Se os axiomas são convenções, a matemática não diz nada verdadeiro.', tag: 'debate',
      resposta: 'Poincaré não disse que toda a matemática é convenção: considerava a aritmética e a indução fundadas na intuição. E mesmo convenções são escolhidas por razões, como a simplicidade e a adequação à experiência. A tese é discutida até hoje.' },
    { objecao: 'Uma lista infinita sempre pode ser ampliada para incluir a sequência esquecida por Cantor.', tag: 'debate',
      resposta: 'Pode-se incluir aquela sequência particular. A lista ampliada, se ainda for enumerada pelos inteiros positivos, tem uma nova diagonal que determina outra sequência ausente. O argumento se aplica à nova enumeração inteira.' },
  ],
  aplicacao: `<p>Faça uma ficha biográfica e intelectual de dois dos cinco autores: datas, obras principais, resultado mais conhecido e uma tese sobre a natureza da matemática ou um comentário fundamentado sobre o método utilizado. Em cada ficha, identifique uma passagem, diga o que ela permite concluir e distinga a explicação do autor de uma reconstrução moderna. Para Euler, explicite as incidências e seus graus. Para Cantor, mostre o início da construção diagonal numa lista inventada e explique por que a prova geral independe das linhas exibidas. Use essas atividades como modelo de precisão nas demais fichas.</p>`,
  fonte: {
    obra: 'Henri Poincaré, A ciência e a hipótese (1902), parte II (o espaço)', link: null,
    orientacao: `<p>No <a href="https://fr.wikisource.org/wiki/La_Science_et_l%E2%80%99Hypoth%C3%A8se/Chapitre_3">capítulo III da edição de 1917, p. 49–67</a>, compare os axiomas propriamente geométricos com as proposições gerais de análise. Depois localize a passagem dedicada à interpretação das geometrias não euclidianas e explique como a possibilidade de interpretar uma geometria difere da escolha de um modelo físico. Compare com o <a href="https://www.claymath.org/millennium/poincare-conjecture/">enunciado apresentado pelo Instituto Clay</a>: a caracterização topológica de S³ e a escolha de axiomas geométricos são problemas diferentes.</p>`,
  },
  perguntas: [
    { p: 'Que problema deu origem à teoria dos grafos?', r: 'O das pontes de Königsberg (Euler, 1736).' },
    { p: 'Que polígono Gauss mostrou construtível em 1796?', r: 'O de 17 lados.' },
    { p: 'Quem demonstrou a conjectura de Poincaré?', r: 'Grigori Perelman (2002–2003).' },
  ],
  exercicios: [
    mc('e^{iπ} + 1 =', ['0', '1', 'i', 'π'], 0, 'Identidade de Euler.'),
    mc('Os 23 problemas de Hilbert são de:', ['1801', '1900', '1931', '2000'], 1, 'Paris.'),
    mc('A ciência e a hipótese é de:', ['Cantor', 'Poincaré', 'Hilbert', 'Gauss'], 1, '1902.'),
    mc('Em Königsberg, o passeio é impossível porque:', ['Há mais de dois vértices de grau ímpar', 'Há pontes demais', 'O rio é largo', 'Há só uma ilha'], 0, 'Euler.'),
    mc('O único Problema do Milênio resolvido é:', ['P vs NP', 'Hipótese de Riemann', 'Conjectura de Poincaré', 'Navier–Stokes'], 2, 'Perelman.'),
    disc('Faça as fichas de dois autores.', ['Datas e obras', 'Resultado', 'Tese', 'Fontes']),
  ],
  resumo: ['Euler: grafos, notações.', 'Gauss: 17-ágono, Disquisitiones.', 'Cantor: infinitos.', 'Hilbert: 23 problemas.', 'Poincaré: convenção e intuição.'],
  referencias: [
    { texto: 'Henri Poincaré, A ciência e a hipótese (1902).' },
    { texto: 'Georg Cantor, Contribuições à fundamentação da teoria dos números transfinitos (1895–1897).' },
    { texto: 'Carl B. Boyer, História da matemática (1968).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar as fichas', 'Ler a fonte indicada'],
  revisao: [['1736', 'Königsberg.'], ['1900', 'Hilbert.'], ['Perelman', 'Poincaré.']],
  avancado: {
    texto: `<h3>A fórmula de Euler para poliedros</h3>
<p>Para todo poliedro convexo, V − A + F = 2, em que V é o número de vértices, A o de arestas e F o de faces ${tag('fato')}. O cubo tem 8 − 12 + 6 = 2 ${tag('fato')}. A história das demonstrações e contraexemplos dessa fórmula é o tema de Provas e refutações (1976), de Imre Lakatos ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Imre Lakatos, Provas e refutações (1976).' }],
    exercicios: [
      mc('Para o tetraedro (4 vértices, 6 arestas, 4 faces), V − A + F =', ['0', '2', '4', '6'], 1, 'Euler.'),
      mc('Um prisma triangular tem V = 6, F = 5; então A =', ['9', '8', '11', '7'], 0, '6 − A + 5 = 2.'),
      mc('Provas e refutações é de:', ['Lakatos', 'Pólya', 'Hilbert', 'Euler'], 0, '1976.'),
      disc('Verifique a fórmula de Euler em três poliedros e explique o que acontece com um poliedro com "buraco".', ['Verificações', 'Contraexemplo', 'Condição de convexidade', 'Conclusão'])],
  },
}),

avaliacao('ma2-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>Questões objetivas sobre a história da matemática e seus grandes autores, e duas discursivas de síntese.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4.</li><li>Releia sua linha do tempo.</li><li>Releia a ficha dos Elementos.</li></ul>`,
[
  disc('Trace a história da matemática em oito marcos, da Babilônia ao século XX, incluindo um marco brasileiro, explicando a contribuição de cada um.', ['Marcos', 'Datas', 'Contribuições', 'Brasil']),
  disc('Compare Euclides, Pascal e Poincaré sobre o estatuto dos primeiros princípios da matemática.', ['Euclides', 'Pascal', 'Poincaré', 'Síntese']),
]),
];
