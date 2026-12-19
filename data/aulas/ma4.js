// Matemática IV — estudos avançados (etapa 8 do percurso de Matemática).
// Álgebra e estruturas; geometria euclidiana e não euclidianas; funções, limites e cálculo; probabilidade.
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'ma4-1', titulo: 'Álgebra: sistemas, polinômios e estruturas', duracao: '150 min',
  aprendera: ['Resolver sistemas lineares', 'Operar com polinômios', 'Definir grupo e reconhecer exemplos', 'Situar Abel e Galois'],
  prereq: ['Matemática III (módulo MA3)'],
  explicacao: `
<h3>O problema</h3>
<p>A álgebra começou resolvendo equações. Como chegou a estudar estruturas abstratas, como os grupos?</p>
<h3>Sistemas lineares</h3>
<p>Um sistema como x + y = 10, x − y = 2 se resolve por adição (2x = 12, x = 6, y = 4) ou por substituição ${tag('fato')}. Um sistema linear pode ter uma solução, nenhuma ou infinitas ${tag('fato')}.</p>
<p>Para justificar a eliminação, mantenha a primeira equação e substitua a segunda pela soma das duas. Qualquer solução antiga satisfaz a soma. Reciprocamente, quem satisfaz a primeira e a soma também satisfaz a segunda, que pode ser recuperada por subtração. Ao resolver 2x = 12, ainda precisamos recuperar y na equação mantida. Descartar ambas as equações iniciais e guardar só a soma perderia informação: x = 6 com y = 1 satisfaz a soma, mas não satisfaz o sistema. A reversibilidade explica por que certas manipulações preservam todas as soluções.</p>
<p>Compare x + 2y = 4 com 2x + 4y = 8. Ao subtrair o dobro da primeira equação da segunda, obtemos 0 = 0. A segunda equação é redundante e cada y real determina x = 4 − 2y. Se o segundo membro da segunda equação for 9, a mesma operação produz 0 = 1. Dessa vez as duas equações são incompatíveis. No plano, o primeiro par descreve retas coincidentes e o segundo, retas paralelas distintas. Essa interpretação supõe que cada equação realmente descreve uma reta; uma equação como 0x + 0y = 1 não tem reta associada.</p>
<p>O domínio também integra o enunciado. As equações 2x + 2y = 1 e x − y = 0 têm a solução real x = y = 1/4. Elas não admitem solução inteira. Num problema que usa x e y para contar pessoas, a solução fracionária indica incompatibilidade com as restrições de contagem. Num problema de misturas, as mesmas frações podem corresponder a volumes admissíveis. Antes de interpretar uma solução, escreva a unidade, o domínio e as restrições de sinal ou de capacidade impostas pela situação.</p>
<h3>Polinômios</h3>
<p>Sobre um corpo de coeficientes, pode-se somar e multiplicar polinômios e dividir por um polinômio não nulo, obtendo quociente e resto ${tag('fato')}. Se r é raiz de p(x), então p(x) é divisível por (x − r) ${tag('fato')}. Há fórmulas por radicais para as equações de grau 2, 3 e 4; as de grau 3 e 4 foram publicadas por Cardano na Ars magna (1545) ${tag('fato')}.</p>
<p>O grau do resto é menor que o grau do divisor, salvo quando o resto é zero. Para dividir p(x) por x − r, escreva p(x) = (x − r)q(x) + c, com c constante. Avaliar em x = r dá p(r) = c. Portanto, p(r) = 0 é equivalente a c = 0, o que demonstra as duas direções do teorema do fator. Em x³ − 3x + 2, a substituição de 1 dá 0 e o quociente é x² + x − 2. Como esse quociente também se anula em 1, obtemos (x − 1)²(x + 2). A raiz 1 aparece com multiplicidade dois, embora corresponda a um único valor de x.</p>
<p>A divisão usa a possibilidade de dividir pelo coeficiente dominante do divisor. Sobre os racionais, dividir x por 2x dá quociente 1/2 e resto zero. Se exigirmos coeficientes inteiros, esse quociente não é permitido, e um resto constante não pode resolver a igualdade x = 2xq + c com q inteiro. Essa limitação explica por que o enunciado menciona um corpo. A hipótese tem efeito observável num exemplo, por isso deve aparecer antes do cálculo e na justificativa de seu alcance.</p>
<h3>Abel e Galois</h3>
<p>Niels Abel mostrou (1824) que não há fórmula geral por radicais para a equação de grau 5 ${tag('fato')}. Évariste Galois, morto em 1832 aos 20 anos, relacionou a solubilidade de uma equação a um grupo de permutações de suas raízes ${tag('fato')}.</p>
<p>A palavra <em>geral</em> delimita o teorema de Abel: uma única fórmula por radicais deveria dar conta das equações de quinto grau a partir de seus coeficientes. Equações particulares podem ter todas as raízes expressáveis dessa forma. Por exemplo, x⁵ − x = x(x² − 1)(x² + 1). Suas cinco raízes complexas são 0, ±1 e ±√(−1). A fatoração resolve integralmente esse caso e deixa intacta a impossibilidade de uma fórmula geral.</p>
<p>Para compreender a ligação entre permutações e relações algébricas, considere as duas raízes de x² − 2 sobre os racionais. A troca de √2 por −√2 conserva a relação x² = 2. Em expressões da forma a + b√2, com a e b racionais, essa troca conserva somas e produtos e fixa todo número racional. Aplicá-la duas vezes devolve a expressão inicial. O exemplo permite identificar a identidade e o inverso no grupo de duas transformações. Nas equações de grau maior, a exigência de preservar as relações sobre o corpo de coeficientes restringe as permutações relevantes.</p>
<p>Se trocarmos o corpo de base pelos reais, a mesma permutação deixa de ser permitida: a transformação teria de fixar todo real, inclusive √2. Portanto, a expressão do polinômio sozinha não determina o grupo sem a informação sobre os coeficientes admitidos como conhecidos. Essa é uma aplicação concreta da distinção feita no início da aula entre calcular num domínio e interpretar o resultado em outro.</p>
<h3>Grupos</h3>
<p>Um grupo é um conjunto com uma operação interna associativa, um elemento neutro e inversos para todos os elementos ${tag('fato')}. Exemplos: os inteiros com a adição; as rotações de um quadrado; as simetrias de uma figura ${tag('fato')}. A álgebra moderna estuda estruturas (grupos, anéis, corpos) que aparecem em muitos contextos ${tag('fato')}.</p>
<p>Para estudar as rotações do quadrado, identifique cada transformação pelo ângulo e pelo centro fixo. Compor 90° com 270° devolve 360°, que atua como 0°. A soma dos ângulos pode ser reduzida ao resto da divisão por 360°, o que garante que o resultado continua entre as quatro rotações permitidas. A ordem da composição não altera o resultado nesse exemplo. Para o conjunto formado também pelas reflexões, a ordem pode importar. Fixe a convenção de ler a composição da direita para a esquerda. Se R é a rotação de 90° e S a reflexão no eixo horizontal, RS leva (1, 0) a (0, 1), enquanto SR leva o mesmo ponto a (0, −1).</p>
<p>A associatividade tem outro significado. Ela afirma que, ao compor três transformações na mesma ordem, tanto faz agrupar as duas primeiras ou as duas últimas. Para qualquer ponto, os dois agrupamentos aplicam a mesma sequência de funções. Já a comutatividade permitiria trocar a ordem das etapas, o que o exemplo com a reflexão impede. As duas propriedades podem ser ensinadas com os mesmos objetos, desde que a posição de cada operação esteja identificada. Uma verificação em um ponto basta para demonstrar que duas transformações são diferentes. Para mostrar que são iguais em todo o plano, é preciso um argumento que cubra todos os pontos.</p>
<p>A abstração permite provar resultados comuns a operações diferentes. Se a é um elemento de um grupo e ax = ay, componha à esquerda com o inverso de a. A associatividade permite reunir o inverso e a; o neutro então desaparece e resta x = y. O cancelamento vale para rotações e para adição de inteiros porque utiliza as mesmas hipóteses. Já a multiplicação dos inteiros com zero não admite esse argumento: 0 vezes 1 e 0 vezes 2 são iguais, embora 1 e 2 sejam distintos. O contraexemplo mostra exatamente onde a existência do inverso faz diferença.</p>`,
  vocabulario: [
    ['Sistema linear', 'Conjunto de equações de primeiro grau com várias incógnitas.'],
    ['Polinômio', 'Expressão como aₙxⁿ + ... + a₁x + a₀.'],
    ['Resolução por radicais', 'Fórmula com operações básicas e raízes.'],
    ['Grupo', 'Conjunto com operação associativa, neutro e inversos.'],
    ['Simetria', 'Transformação que deixa uma figura invariante.'],
  ],
  exemplos: `<p><strong>O grupo das rotações do quadrado:</strong> rotações de 0°, 90°, 180° e 270°. Compor duas rotações dá outra rotação do conjunto; 0° é o neutro; o inverso de 90° é 270°. São quatro elementos com uma operação que satisfaz as leis de grupo.</p><p><strong>Divisão e verificação:</strong> para dividir x² + 3x + 1 por x + 1, verifique que (x + 1)(x + 2) − 1 reproduz o dividendo. O quociente é x + 2 e o resto é −1. Substituir x = −1 no dividendo confirma o resto. Como o resultado é diferente de zero, x + 1 não é fator desse polinômio.</p>`,
  contexto: `<p>Uma comparação entre Abel e Galois deve separar duas perguntas históricas. A memória de Abel de 1824 nomeia a impossibilidade para a equação geral. O texto de Galois examina condições de resolubilidade associadas ao grupo da equação. O vocabulário moderno de automorfismos ajuda a reconstruir exemplos simples. Para atribuir ao autor uma formulação específica, use a edição e a proposição indicadas. O aluno pode conferir a diferença entre o que o texto histórico afirma e o que a aula reconstrói com notação atual.</p><p>No Brasil, use como situação de modelagem a organização de um acervo escolar. Se duas encomendas contêm quantidades diferentes de cadernos e fichários, seus totais permitem montar duas equações para os preços unitários. Registre se os totais incluem entrega e se as duas compras foram feitas com os mesmos preços. Um sistema pode ser consistente e ainda representar mal o problema se uma dessas hipóteses falhar. A verificação exige tanto substituir nas equações quanto confrontar as condições que deram origem a elas.</p>`,
  argumento: {
    titulo: 'Por que abstrair estruturas', tag: 'argumento',
    premissas: ['Os inteiros com a adição, as rotações do quadrado e as permutações obedecem às mesmas leis.', 'Um teorema provado só com essas leis vale para todos os exemplos.', 'Logo, estudar a estrutura economiza trabalho e revela unidade.'],
    conclusao: 'Logo, a abstração algébrica é um ganho de conhecimento, não só de generalidade.',
    nota: 'É o espírito da álgebra moderna, consolidado no século XX.',
  },
  objecoes: [
    { objecao: 'A álgebra abstrata é um jogo sem relação com problemas reais.', tag: 'debate',
      resposta: 'A teoria de Galois nasceu de um problema concreto (resolver equações), e os grupos descrevem simetrias de cristais e moléculas. A abstração vem de problemas e volta a eles.' },
    { objecao: 'Se os dois lados foram divididos pelo mesmo número, toda solução continua válida.', tag: 'debate',
      resposta: 'Isso exige um divisor não nulo e que a operação seja permitida no domínio. Dividir x(x − 1) = 0 por x elimina a solução x = 0; a divisão só vale no ramo em que x é não nulo.' },
  ],
  aplicacao: `<p>Resolva três sistemas com primeira equação x + y = 6 e com segunda equação, respectivamente, x − y = 2, 2x + 2y = 13 e 2x + 2y = 12. Em cada caso, registre qual operação reversível usou, classifique a solução e confira o resultado nas equações originais. Depois construa a tabela de composição das três rotações de um triângulo equilátero em torno do centro. Marque o neutro e os inversos. Justifique a associatividade pela composição de funções e explique por que a tabela é suficiente para verificar que o conjunto é fechado.</p>`,
  fonte: {
    obra: 'Niels Henrik Abel, Mémoire sur les équations algébriques (1824); Évariste Galois, Mémoire sur les conditions de résolubilité des équations par radicaux, proposição I', link: null,
    orientacao: `<p>Na <a href="https://books.google.com/books/about/M%C3%A9moire_sur_les_%C3%A9quations_alg%C3%A9briques.html?id=pBHnokTVjboC">folha de rosto da memória de Abel de 1824</a>, localize a expressão que limita o resultado à equação geral. Explique por que resolver x⁵ − x = 0 por fatoração não contraria o teorema. Na <a href="https://fr.wikisource.org/wiki/%C5%92uvres_math%C3%A9matiques/7">proposição I da memória de Galois</a>, identifique a relação entre funções conhecidas das raízes e invariância pelas substituições do grupo. No exemplo da aula, verifique que a soma e o produto das duas raízes de x² − 2 permanecem iguais sob a troca.</p>`,
  },
  perguntas: [
    { p: 'Quantas soluções pode ter um sistema linear?', r: 'Uma, nenhuma ou infinitas.' },
    { p: 'O que Abel provou em 1824?', r: 'Que não há fórmula geral por radicais para a equação de grau 5.' },
    { p: 'O que é um grupo?', r: 'Conjunto com operação associativa, elemento neutro e inversos.' },
  ],
  exercicios: [
    mc('x + y = 10 e x − y = 2 dão:', ['x = 6, y = 4', 'x = 4, y = 6', 'x = 5, y = 5', 'x = 8, y = 2'], 0, 'Adição.'),
    mc('Se 2 é raiz de p(x), p(x) é divisível por:', ['x + 2', 'x − 2', 'x²', '2x'], 1, 'Fator.'),
    mc('A Ars magna é de:', ['1545', '1637', '1824', '1832'], 0, 'Cardano.'),
    mc('O inverso da rotação de 90° no quadrado é:', ['90°', '180°', '270°', '0°'], 2, '90 + 270 = 360.'),
    mc('Os inteiros com a multiplicação:', ['Formam grupo', 'Não formam grupo (faltam inversos)', 'Não têm neutro', 'Não são associativos'], 1, '2 não tem inverso inteiro.'),
    disc('Resolva os três sistemas e verifique o grupo do triângulo.', ['Sistemas', 'Classificação', 'Tabela', 'Leis de grupo']),
  ],
  resumo: ['Sistemas: 1, 0 ou ∞ soluções.', 'Polinômios e raízes.', 'Cardano (1545).', 'Abel (1824) e Galois.', 'Grupos e simetrias.'],
  referencias: [
    { texto: 'Richard Courant e Herbert Robbins, O que é matemática? (1941).' },
    { texto: 'Carl B. Boyer, História da matemática (1968).' },
    { texto: 'Elon Lages Lima, Curso de análise, vol. 1 (1976).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Resolver a lista', 'Ler a fonte indicada'],
  revisao: [['Abel', 'Grau 5.'], ['Galois', 'Grupos.'], ['Grupo', 'Neutro e inversos.']],
  avancado: {
    texto: `<h3>Os problemas clássicos de construção</h3>
<p>Os gregos não conseguiram, com régua e compasso, duplicar o cubo, trissectar um ângulo qualquer nem quadrar o círculo ${tag('fato')}. No século XIX provou-se que essas construções são impossíveis: as duas primeiras por razões algébricas (Wantzel, 1837), a terceira porque π é transcendente (Lindemann, 1882) ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Richard Courant e Herbert Robbins, O que é matemática? (1941), capítulo III.' }],
    exercicios: [
      mc('A impossibilidade de quadrar o círculo decorre de π ser:', ['Transcendente', 'Racional', 'Inteiro', 'Primo'], 0, 'Lindemann.'),
      mc('Wantzel provou a impossibilidade em:', ['1837', '1882', '1545', '1900'], 0, 'Duplicação e trissecção.'),
      mc('Duplicar o cubo exige construir:', ['∛2', '√2', 'π', '2'], 0, 'Lado.'),
      disc('Explique por que "impossível" em matemática é um resultado demonstrado, não uma falta de engenho.', ['Problemas', 'Provas', 'Sentido de impossível', 'Conclusão'])],
  },
}),

aula({
  id: 'ma4-2', titulo: 'Geometria: Euclides, trigonometria e geometrias não euclidianas', duracao: '150 min',
  aprendera: ['Demonstrar o teorema de Pitágoras', 'Usar seno, cosseno e tangente', 'Explicar a soma dos ângulos do triângulo', 'Comparar geometrias euclidiana, esférica e hiperbólica'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>A geometria de Euclides é a única possível? E como medir o que não podemos alcançar?</p>
<h3>Pitágoras</h3>
<p>Num triângulo retângulo, a² + b² = c² ${tag('fato')}. Uma prova: num quadrado de lado a + b, quatro triângulos de catetos a, b deixam livre um quadrado de lado c; logo (a + b)² = 4·ab/2 + c², e daí a² + b² = c² ${tag('fato')}.</p>
<h3>Soma dos ângulos</h3>
<p>Na geometria euclidiana, os ângulos internos de um triângulo somam 180°; a prova usa o quinto postulado (paralelas) ${tag('fato')}.</p>
<p>Em I.32 dos <em>Elementos</em>, prolongue BC além de C até D e passe por C uma reta CE paralela a AB. Pela proposição I.29, o ângulo ACE é igual a BAC, e ECD é igual a ABC. Logo, o ângulo externo ACD é a soma dos dois ângulos internos não adjacentes a ele. Some ACB aos dois membros. Como ACD e ACB juntos formam um ângulo raso, resulta a soma de 180°. Para localizar a hipótese decisiva, volte a I.29: Euclides supõe desiguais os ângulos alternos, obtém uma soma interna menor que dois retos e invoca o quinto postulado para deduzir que as retas se encontrariam, contrariando o paralelismo. Desenhar uma paralela não basta para justificar as igualdades angulares.</p>
<h3>Trigonometria</h3>
<p>No triângulo retângulo: sen θ = oposto/hipotenusa, cos θ = adjacente/hipotenusa, tg θ = oposto/adjacente ${tag('fato')}. Eratóstenes (século III a.C.) estimou a circunferência da Terra comparando as sombras em Siena e Alexandria ${tag('fato')}.</p>
<h3>Não euclidianas</h3>
<p>Na geometria esférica (sobre a superfície de uma esfera), as geodésicas completas são grandes círculos, não há paralelas, e os ângulos de um triângulo esférico usual somam mais de 180° ${tag('fato')}. Na geometria hiperbólica (Lobachevsky, Bolyai), por um ponto exterior a uma reta passam infinitas retas que não a interceptam, e a soma é menor que 180° ${tag('fato')}. A relatividade geral de Einstein (1915) descreve o espaço-tempo com geometria curva ${tag('fato')}.</p>
<h3>Justificar a figura de Pitágoras</h3>
<p>Recorte quatro triângulos retângulos congruentes, cada um de catetos a e b. Disponha um ângulo reto em cada canto de um quadrado de lado a + b. Cada lado externo fica dividido nos comprimentos a e b. As hipotenusas delimitam a figura central. Como os quatro triângulos são congruentes, os quatro lados do centro medem c. Resta provar que os seus ângulos são retos. Em cada ponto onde duas hipotenusas se encontram sobre um lado externo, os ângulos agudos dos dois triângulos somam 90°, pois são complementares. Junto com o ângulo central, completam 180°. Portanto o centro é um quadrado.</p>
<p>Agora subtraia da área do quadrado externo as quatro áreas iguais a ab/2. O resultado é (a + b)² − 2ab = a² + b². A figura central tem área c², o que conclui a prova. O desenho oferece uma forma de organizar as parcelas; a igualdade depende da construção, da congruência, dos ângulos e da decomposição da área. Em I.47 dos <em>Elementos</em>, Euclides emprega outra figura, com quadrados sobre os três lados. Localize as duas demonstrações e compare que áreas cada uma decompõe ou iguala. O mesmo teorema comporta argumentos com etapas diferentes.</p>
<h3>Da razão geométrica à medida indireta</h3>
<p>Por que o seno de um ângulo em um triângulo retângulo é uma função do ângulo? Se aumentarmos o triângulo sem alterar o ângulo, os triângulos são semelhantes. Os lados correspondentes são multiplicados pelo mesmo fator, que desaparece no quociente. O cateto oposto e o adjacente dependem de qual ângulo agudo foi escolhido. Trocar o ângulo pode trocar os papéis dos lados. A hipotenusa, que fica oposta ao ângulo reto, mantém sua função. Escreva as três medidas no desenho antes de escolher a razão.</p>
<p>Para medir uma altura no terreno, situe o observador em relação à base. Se a distância horizontal for 20 metros e o ângulo com a horizontal for 30°, o desnível entre o olho e o topo é 20 vezes a tangente de 30°. O valor aproximado é 11,54 metros. Se o olho estiver a 1,60 metro do solo e o terreno for plano, some 1,60 para obter 13,14 metros. Se a distância de 20 metros for medida ao longo de uma encosta, não a trate como a distância horizontal sem justificativa. O cálculo depende das medições identificadas pelo desenho.</p>
<p>No método associado a Eratóstenes, o ângulo sugerido pelas sombras é convertido em uma fração de volta, com hipóteses sobre os raios solares e a posição das cidades. Se um arco corresponde a um quinquagésimo da circunferência, multiplique o comprimento do arco por cinquenta para estimar a volta inteira. A relação matemática não determina sozinha a exatidão da distância nem das hipóteses astronômicas. Diferencie a reconstrução idealizada do método de afirmações sobre os valores históricos, as unidades e o relato preservado.</p>
<h3>O que muda quando muda a superfície</h3>
<p>Uma trajetória num plano e uma trajetória restrita à superfície de uma esfera obedecem a problemas diferentes. Entre dois pontos da esfera não antipodais, o menor arco do grande círculo que os contém fornece o trajeto geodésico mais curto. Um grande círculo é obtido cortando a esfera por um plano que contém o centro. Planos diferentes desse tipo se encontram numa reta que passa pelo centro. Ela toca a esfera em dois pontos antipodais. Assim, dois grandes círculos distintos se encontram. Essa justificativa usa a geometria ambiente para explicar uma propriedade da geometria da superfície.</p>
<p>Escolha dois meridianos com diferença de longitude de 90°. Do polo Norte, desça por um até o Equador, caminhe até o outro meridiano e volte ao polo. Cada cruzamento com o Equador é ortogonal. No polo, as duas tangentes formam o ângulo de 90° entre os meridianos. O triângulo tem três ângulos retos e soma 270°. Num desenho plano, um triângulo com os mesmos três ângulos não é possível. A comparação depende de medir os ângulos na própria superfície, entre as tangentes aos lados, em vez de medi-los numa projeção arbitrária do globo.</p>
<p>No plano hiperbólico, é possível usar um disco aberto como modelo. Os pontos da borda ficam fora do espaço. Os diâmetros e os arcos de círculos ortogonais à borda representam retas hiperbólicas. Dois arcos que parecem aproximar-se da mesma região da borda podem não se cruzar dentro do disco. É preciso identificar onde a interseção ocorreria antes de classificá-los. Nesse modelo, as distâncias hiperbólicas seguem uma regra diferente da régua no papel. Os ângulos entre os arcos, porém, podem ser lidos pelas tangentes. Essas regras explicam por que um modelo desenhado no plano pode representar outra geometria.</p>
<p>Escolher uma geometria para um problema aplicado requer declarar a escala, o que conta como distância e a tolerância admitida. Em pequenas regiões de uma esfera, o plano tangente pode aproximar medidas da superfície. Numa rota muito longa, o erro da mesma aproximação pode importar. A demonstração euclidiana conserva sua validade para o plano, e o triângulo de grandes círculos conserva sua soma de 270°. A tarefa prática é identificar qual modelo representa as medições relevantes e estimar a consequência de simplificar. Um controle consiste em comparar a corda e o arco entre os mesmos extremos. Para ângulo central θ em radianos, seus comprimentos são, respectivamente, 2R sen(θ/2) e Rθ. A razão tende a um quando θ diminui.</p>`,
  vocabulario: [
    ['Hipotenusa', 'Lado oposto ao ângulo reto.'],
    ['Seno', 'Razão entre cateto oposto e hipotenusa.'],
    ['Geometria esférica', 'Geometria na superfície da esfera, sem paralelas.'],
    ['Geometria hiperbólica', 'Geometria com infinitas paralelas por um ponto.'],
    ['Curvatura', 'Medida de quanto um espaço se afasta do plano euclidiano.'],
  ],
  exemplos: `<p><strong>Um triângulo na Terra idealizada:</strong> parta do polo Norte, desça até o Equador, ande um quarto da volta ao longo do Equador e suba de volta ao polo. Os três ângulos são retos e a soma é 270°. Se percorrer apenas um sexto da volta no Equador, os dois ângulos no Equador continuam retos e o ângulo no polo passa a 60°. A soma diminui para 240°.</p><p><strong>Uma medida plana:</strong> com catetos 3 e 4, a hipotenusa mede 5. Dobre ambos os catetos; a hipotenusa mede 10. As razões trigonométricas dos ângulos correspondentes continuam iguais, pois cada lado foi multiplicado pelo mesmo fator.</p>`,
  contexto: `<p>No Brasil, imagine o levantamento de um terreno para instalar uma rampa. Uma modelagem plana fornece uma relação entre projeção horizontal, comprimento inclinado e desnível. Registre as unidades e a referência usada para indicar o ângulo. Se duas medições independentes discordarem, examine antes a posição do instrumento e se ambas mediram a mesma grandeza. Esse controle permite discutir o erro sem trocar inadvertidamente distância horizontal por comprimento sobre a rampa.</p><p>Para uma rota entre regiões muito afastadas, uma carta plana introduz outra questão. A projeção pode alterar distâncias e ângulos, e seus efeitos dependem de como o globo foi representado. A pergunta sobre a menor rota na superfície pertence a um modelo de geometrias curvas. A pergunta sobre o comprimento de uma linha na carta pertence ao sistema de representação. Compare uma rota local com uma rota que cruza um oceano e diga que simplificações aceitaria em cada situação. Use o contraste para relacionar o teorema demonstrado, seu modelo e o uso de uma aproximação.</p>`,
  argumento: {
    titulo: 'Por que a geometria euclidiana continua válida', tag: 'argumento',
    premissas: ['A geometria euclidiana é um sistema consistente, se a aritmética o é.', 'Em regiões pequenas, espaços curvos são aproximadamente planos.', 'A engenharia e a vida cotidiana operam nessas escalas.'],
    conclusao: 'Logo, a geometria euclidiana permanece correta como sistema e útil como aproximação.',
    nota: 'Qual geometria descreve o espaço físico em grande escala é questão empírica.',
  },
  objecoes: [
    { objecao: 'Se há várias geometrias, nenhuma é verdadeira.', tag: 'debate',
      resposta: 'Cada geometria é verdadeira de seus modelos: a esférica descreve a superfície da esfera, a euclidiana o plano. Qual descreve o espaço físico é questão para a física. A pluralidade de sistemas não elimina a verdade; exige precisar sobre o que se fala.' },
    { objecao: 'Como a esfera pode ser desenhada no espaço euclidiano, cada triângulo esférico deve ter soma de 180°.', tag: 'debate',
      resposta: 'Os lados do triângulo esférico são arcos na superfície. O teorema euclidiano se refere a segmentos retos de um plano. Trocar os arcos pelas cordas produz outra figura, com ângulos medidos entre outros lados.' },
  ],
  aplicacao: `<p>Demonstre Pitágoras pela figura dos quatro triângulos, justificando por que o centro é um quadrado. Calcule o desnível de uma árvore a 20 m de distância horizontal sob ângulo de 30° em relação ao nível dos olhos. Explique como obter a altura se o olho estiver acima da base. Num globo, desenhe dois triângulos com um vértice no polo e os demais no Equador, usando diferenças de longitude distintas. Identifique os ângulos e compare as somas. Na redação, separe as propriedades usadas no plano das propriedades específicas da superfície esférica.</p>`,
  fonte: {
    obra: 'Euclides, Elementos, livro I, proposições 29, 32 e 47', link: null,
    orientacao: `<p>Em <a href="https://mathcs.clarku.edu/~djoyce/java/elements/bookI/propI32.html">I.32</a>, marque as duas igualdades angulares usadas para decompor o ângulo externo. Em <a href="https://mathcs.clarku.edu/~djoyce/java/elements/bookI/propI29.html">I.29</a>, identifique a passagem que invoca o quinto postulado. Depois, em <a href="https://www.maths.tcd.ie/~dwilkins/Euclid/Elements_Heath1908/BookI/EuclidElementsBk01Prop47_Heath1908.php">I.47</a>, na tradução de Heath, identifique os quadrados sobre os lados e compare sua função com a do quadrado central da montagem de quatro triângulos.</p>`,
  },
  perguntas: [
    { p: 'Qual o enunciado de Pitágoras?', r: 'Num triângulo retângulo, a² + b² = c².' },
    { p: 'Quanto somam os ângulos de um triângulo esférico?', r: 'Mais de 180°.' },
    { p: 'Que postulado a soma de 180° exige?', r: 'O quinto postulado (das paralelas).' },
  ],
  exercicios: [
    mc('Catetos 3 e 4 dão hipotenusa:', ['5', '6', '7', '12'], 0, '9 + 16 = 25.'),
    mc('sen θ =', ['Oposto/hipotenusa', 'Adjacente/hipotenusa', 'Oposto/adjacente', 'Hipotenusa/oposto'], 0, 'Definição.'),
    mc('Na geometria hiperbólica, a soma dos ângulos é:', ['Maior que 180°', 'Menor que 180°', 'Igual a 180°', '360°'], 1, 'Lobachevsky.'),
    mc('Desnível do topo em relação aos olhos, a 20 m na horizontal e sob ângulo de 30° (tg ≈ 0,577):', ['≈ 11,5 m', '≈ 20 m', '≈ 34,6 m', '≈ 5,8 m'], 0, '20 × 0,577.'),
    mc('Eratóstenes estimou:', ['A circunferência da Terra', 'π', 'A distância à Lua apenas', 'A idade da Terra'], 0, 'Sombras.'),
    disc('Faça a demonstração, o cálculo e o desenho da aplicação.', ['Pitágoras', 'Trigonometria', 'Triângulo esférico', 'Explicações']),
  ],
  resumo: ['Pitágoras demonstrado.', 'Soma 180° usa o quinto postulado.', 'Seno, cosseno, tangente.', 'Esférica: > 180°.', 'Hiperbólica: < 180°.'],
  referencias: [
    { texto: 'Euclides, Elementos, livro I.' },
    { texto: 'David Hilbert, Fundamentos da geometria (1899).' },
    { texto: 'Richard Courant e Herbert Robbins, O que é matemática? (1941).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a aplicação', 'Ler a fonte indicada'],
  revisao: [['a² + b² = c²', 'Pitágoras.'], ['Esférica', '> 180°.'], ['Hiperbólica', '< 180°.']],
  avancado: {
    texto: `<h3>Área e excesso esférico</h3>
<p>Numa esfera de raio R, a área de um triângulo esférico é R² vezes o excesso (a soma dos ângulos, em radianos, menos π) ${tag('fato')}. Assim, quanto maior o triângulo, maior o excesso ${tag('fato')}. No triângulo polo–Equador–Equador do exemplo, o excesso é π/2, e a área é πR²/2, um oitavo da superfície da esfera ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Richard Courant e Herbert Robbins, O que é matemática? (1941), capítulo sobre geometria não euclidiana.' }],
    exercicios: [
      mc('A área da esfera é:', ['4πR²', 'πR²', '2πR', 'R³'], 0, 'Fórmula.'),
      mc('O triângulo de três ângulos retos ocupa da esfera:', ['1/8', '1/4', '1/2', '1/16'], 0, 'πR²/2 ÷ 4πR².'),
      mc('Triângulos esféricos muito pequenos têm soma:', ['Próxima de 180°', 'Próxima de 360°', 'Exatamente 270°', 'Zero'], 0, 'Quase planos.'),
      disc('Calcule a área de um triângulo esférico com ângulos de 90°, 90° e 60° numa esfera de raio 1.', ['Excesso', 'Radianos', 'Área', 'Verificação'])],
  },
}),

aula({
  id: 'ma4-3', titulo: 'Funções, limites e cálculo', duracao: '150 min',
  aprendera: ['Entender a noção de limite', 'Calcular derivadas simples', 'Interpretar a integral como área', 'Enunciar o teorema fundamental do cálculo'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Como medir a velocidade num instante, se a velocidade é distância dividida por tempo e num instante não passa tempo nenhum?</p>
<h3>Limite</h3>
<p>Dizemos que f(x) tende a L quando x tende a a se f(x) fica tão perto de L quanto quisermos, tomando x suficientemente perto de a ${tag('fato')}. Cauchy e Weierstrass tornaram essa ideia rigorosa com ε e δ ${tag('fato')}.</p>
<h3>Derivada</h3>
<p>A derivada f′(a) é o limite de [f(a + h) − f(a)]/h quando h → 0: a taxa instantânea de variação, ou a inclinação da tangente ${tag('fato')}. Para f(x) = x²: [(a + h)² − a²]/h = 2a + h, que tende a 2a ${tag('fato')}. Regra geral: a derivada de xⁿ é nxⁿ⁻¹ ${tag('fato')}.</p>
<h3>Integral</h3>
<p>Para uma função contínua no intervalo, a integral definida é a área com sinal, obtida como limite de somas. Trechos abaixo do eixo horizontal contribuem negativamente. Para calcular a área geométrica total, integre o valor absoluto ${tag('fato')}. A área sob y = x² entre 0 e 1 é 1/3, pois uma primitiva é x³/3. A quadratura da parábola, de Arquimedes, trata da área de um segmento delimitado por uma parábola e uma corda ${tag('fato')}.</p>
<h3>Teorema fundamental</h3>
<p>Se f é contínua em [a, b] e F é uma primitiva de f, então a integral de f de a até b é F(b) − F(a) ${tag('fato')}. É o centro do cálculo de Newton e Leibniz ${tag('fato')}.</p>
<h3>O limite controla uma vizinhança inteira</h3>
<p>Na definição precisa, para toda tolerância ε positiva na saída, deve existir uma distância δ positiva na entrada, de modo que 0 &lt; |x − a| &lt; δ implique |f(x) − L| &lt; ε. A ordem importa. Primeiro recebemos a tolerância; depois escolhemos a distância que funciona para todos os pontos da vizinhança no domínio, excluído a. Uma tabela pode sugerir o limite, mas examina só algumas entradas. Uma demonstração oferece uma desigualdade que cobre todas as entradas admitidas. Também não precisamos determinar o valor de f no próprio a para falar do limite.</p>
<p>Considere x² perto de x = 2. Queremos tornar |x² − 4| menor que ε. A fatoração dá |x − 2||x + 2|. Se |x − 2| &lt; 1, o segundo fator é menor que 5. Escolha δ como o menor entre 1 e ε/5. Então cada entrada a menos de δ unidades de 2 produz um erro menor que ε. A restrição inicial serve para controlar o fator que ainda depende de x; a restrição final entrega a precisão pedida. Mudar o valor da função apenas em x = 2 deixaria esse limite intacto, mas poderia quebrar a continuidade.</p>
<p>Como teste em sentido contrário, considere a função igual a zero para x negativo e a um para x positivo. Ao aproximar x de zero por valores negativos, a saída é zero. Pelo outro lado ela é um. Nenhuma tolerância estritamente menor que meio pode cercar os dois valores em torno do mesmo candidato. Como todo intervalo centrado em zero contém entradas de ambos os lados, o limite bilateral falha. Definir qualquer valor para a função exatamente em zero não altera esse resultado.</p>
<h3>Taxas médias e taxas instantâneas</h3>
<p>No modelo d(t) = 5t², entre t = 3 e t = 3 + h a diferença de posições é 30h + 5h² metros. Para h diferente de zero, divida por h segundos. A taxa média é 30 + 5h metros por segundo. Ao reduzir h, os termos de erro encolhem e obtemos 30 metros por segundo. Para t = 3, tanto intervalos anteriores quanto posteriores são permitidos no modelo quando h é pequeno. Em t = 0, se o experimento começou ali, só existe observação posterior. A derivada no extremo deve então ser interpretada pelo limite lateral correspondente.</p>
<p>Uma função pode ser contínua sem ter derivada. Em f(x) = |x| e a = 0, o quociente das diferenças vale 1 à direita e −1 à esquerda. O gráfico tem um vértice, e os dois limites de inclinação não coincidem. A continuidade controla os valores, que se aproximam de zero pelos dois lados. A derivabilidade controla o quociente de dois incrementos, uma exigência mais forte. Para justificar uma taxa instantânea em um modelo empírico, indique em que intervalo a hipótese de suavidade é plausível e o que aconteceria se houvesse uma mudança abrupta.</p>
<h3>Acumulação e área</h3>
<p>Para aproximar a integral de uma função num intervalo, divida o domínio em subintervalos. Em cada trecho, multiplique a largura por um valor da função naquele trecho. Em y = 2x entre zero e três, três retângulos de largura um com alturas nas pontas esquerdas dão valores 0, 2 e 4, somando 6. Com alturas nas pontas direitas, obtemos 2, 4 e 6, somando 12. O triângulo de área 9 está entre essas aproximações. Com n partes iguais, a diferença entre as duas somas vale 18/n e tende a zero. A integração é compatível com o cálculo geométrico.</p>
<p>Os sinais têm interpretação. Se f(x) = x em [−1, 1], a área abaixo do eixo vale meio em magnitude e a área acima também vale meio. A integral é zero, porque as contribuições se cancelam. A área geométrica total é um, que se obtém integrando |x|. Se a função representar velocidade ao longo de uma reta, a primeira conta fornece deslocamento líquido; a segunda fornece distância percorrida. Declare qual dessas grandezas foi pedida antes de substituir valores nas fórmulas.</p>
<h3>Por que a acumulação deriva na taxa</h3>
<p>Se A(x) acumula a integral de uma função contínua f desde um ponto fixo até x, a diferença A(x + h) − A(x) acumula apenas o pequeno trecho entre x e x + h. Dividir por h dá a média de f nesse trecho, com a orientação tratada da mesma maneira para h negativo. Por continuidade, os valores da função em todo o trecho se aproximam de f(x). Assim a média também se aproxima de f(x), que é A′(x). Essa é a ideia da primeira parte do teorema fundamental e explica por que a integral acumulada fornece uma primitiva.</p>
<p>Se F for outra primitiva, a diferença F − A tem derivada zero no intervalo e por isso é constante. Ao calcular F(b) − F(a), essa constante se cancela. Para f(x) = 2x, a primitiva x² dá 9 − 0 = 9. O resultado pode ser conferido pelos retângulos ou pela área do triângulo. As três apresentações respondem a perguntas complementares: de onde vem a aproximação, por que o cálculo é exato e se o número obtido é compatível com a figura.</p>
<p>Considere ainda uma vazão líquida que, no modelo, vale 4 − t litros por minuto entre zero e seis minutos. A função é positiva até o minuto quatro e negativa depois dele. A primitiva 4t − t²/2 fornece variação total de seis litros. Separando os intervalos no ponto em que a vazão se anula, o volume cresce oito litros no primeiro trecho e diminui dois no segundo. O volume final requer conhecer também o volume inicial. A integral do valor absoluto da vazão mede dez litros de movimentação líquida somada em magnitude por trecho, mas não distingue entradas e saídas simultâneas que já tenham sido compensadas na vazão informada.</p>`,
  vocabulario: [
    ['Limite', 'Valor do qual f(x) se aproxima quando x se aproxima de a.'],
    ['Derivada', 'Taxa instantânea de variação.'],
    ['Tangente', 'Reta que toca a curva num ponto com a mesma inclinação.'],
    ['Integral', 'Área sob o gráfico, como limite de somas.'],
    ['Primitiva', 'Função F cuja derivada é f.'],
  ],
  exemplos: `<p><strong>Queda livre:</strong> um corpo cai d(t) = 5t² metros em t segundos (aproximação com g ≈ 10 m/s²). A velocidade é a derivada: v(t) = 10t. Em t = 3 s, v = 30 m/s. A derivada responde à pergunta do problema inicial. Em um segundo, de t = 3 a t = 4, a velocidade média é 35 m/s, enquanto entre t = 2 e t = 3 é 25 m/s. Ambas se referem a intervalos. Para recuperar a velocidade instantânea, diminua a duração e mantenha uma extremidade em t = 3. O modelo prevê que as diferenças em relação a 30 diminuam proporcionalmente à duração.</p>`,
  contexto: `<p>No Brasil, o <em>Curso de análise</em> de Elon Lages Lima apresenta a passagem da intuição sobre limites para condições que podem ser demonstradas. Como atividade de leitura, compare uma explicação verbal, um exemplo algébrico e a definição formal. Identifique se cada frase informa o valor de uma função, a tendência de seus valores ou a taxa de variação. O mesmo símbolo pode comparecer em mais de uma dessas perguntas, e a distinção evita interpretar um limite como mera substituição.</p><p>Considere o acompanhamento do volume de água num reservatório. A vazão líquida é uma taxa em litros por minuto. O volume muda em litros durante um intervalo. Se a vazão variar, a multiplicação da vazão inicial pela duração fornece uma aproximação, cuja adequação depende da variação durante o intervalo. Um modelo contínuo permite integrar a taxa para prever a mudança de volume. Confronte a previsão com observações e registre se bombeamento, chuva ou retirada de água precisam aparecer no modelo. A interpretação depende tanto das unidades quanto de escolher a grandeza medida.</p>`,
  argumento: {
    titulo: 'Por que o teorema fundamental é fundamental', tag: 'argumento',
    premissas: ['Calcular áreas por somas infinitas é, em geral, muito difícil.', 'Achar uma primitiva costuma ser bem mais fácil.', 'O teorema fundamental troca o primeiro problema pelo segundo.'],
    conclusao: 'Logo, o teorema fundamental transformou problemas de área, volume e acumulação em cálculos acessíveis.',
    nota: 'Antes dele, cada área exigia um engenho particular, como o de Arquimedes.',
  },
  objecoes: [
    { objecao: 'O cálculo é só uma técnica; não diz nada sobre a natureza.', tag: 'debate',
      resposta: 'O cálculo é técnica, mas sua adequação às leis do movimento (Newton) mostra que a variação contínua tem estrutura matemática. Que isso revele algo da natureza ou apenas do nosso modo de descrevê-la é questão filosófica discutida em MA3.' },
    { objecao: 'Se a derivada é zero num instante, o objeto fica parado em todo um intervalo.', tag: 'debate',
      resposta: 'A derivada em um ponto descreve a taxa naquele instante. Para x(t) = t², a derivada é zero em t = 0 e diferente de zero nos demais instantes. Uma derivada nula em todo um intervalo, sob as hipóteses usuais do valor médio, permite concluir que a função é constante ali.' },
  ],
  aplicacao: `<p>Calcule as derivadas de x³, 5x² + 3x e 7. Justifique a derivada da constante pelo quociente das diferenças. Calcule a área sob y = 2x entre 0 e 3 por uma primitiva e pela área do triângulo. Identifique por que as duas respostas coincidem neste caso. Depois formule uma explicação do teorema fundamental distinguindo o que significa derivar uma acumulação e o que significa avaliar uma integral pelos extremos. Como verificação final, compare a área geométrica e a integral de y = 2x num intervalo que atravesse a origem.</p>`,
  fonte: {
    obra: 'Elon Lages Lima, Curso de análise, vol. 1, capítulos sobre limites e derivadas', link: null,
    orientacao: `<p>Na <a href="https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit">seção 2.5 de Calculus Volume 1</a>, marque a ordem dos quantificadores na definição. Na <a href="https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus">seção 5.3</a>, identifique qual parte do teorema garante uma primitiva e qual permite calcular a integral pelos extremos.</p>`,
  },
  perguntas: [
    { p: 'O que é a derivada?', r: 'A taxa instantânea de variação, limite do quociente das diferenças.' },
    { p: 'Qual a derivada de xⁿ?', r: 'nxⁿ⁻¹.' },
    { p: 'O que diz o teorema fundamental?', r: 'Que a integral de f de a a b é F(b) − F(a), se F′ = f.' },
  ],
  exercicios: [
    mc('A derivada de x³ é:', ['3x²', 'x²', '3x', 'x⁴/4'], 0, 'nxⁿ⁻¹.'),
    mc('A derivada de uma constante é:', ['0', '1', 'A constante', 'Infinita'], 0, 'Não varia.'),
    mc('A área sob y = x² de 0 a 1 é:', ['1/2', '1/3', '1', '2'], 1, 'x³/3.'),
    mc('Se d(t) = 5t², v(3) =', ['15', '30', '45', '10'], 1, 'v = 10t.'),
    mc('A área sob y = 2x de 0 a 3 é:', ['6', '9', '3', '18'], 1, 'Triângulo 3 × 6 / 2.'),
    disc('Faça os cálculos da aplicação e explique o teorema fundamental.', ['Derivadas', 'Área', 'Duas formas', 'Explicação']),
  ],
  resumo: ['Limite.', 'Derivada: taxa instantânea.', 'xⁿ ↦ nxⁿ⁻¹.', 'Integral: área.', 'Teorema fundamental.'],
  referencias: [
    { texto: 'Elon Lages Lima, Curso de análise, vol. 1 (1976).' },
    { texto: 'Isaac Newton, Princípios matemáticos da filosofia natural (1687).' },
    { texto: 'Richard Courant e Herbert Robbins, O que é matemática? (1941).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Resolver a aplicação', 'Ler a fonte indicada'],
  revisao: [['f′', 'Taxa.'], ['∫', 'Área.'], ['TFC', 'F(b) − F(a).']],
  avancado: {
    texto: `<h3>O número e</h3>
<p>O número e ≈ 2,718 é o limite de (1 + 1/n)ⁿ quando n cresce ${tag('fato')}. A função eˣ é a única (a menos de constante) igual à própria derivada ${tag('fato')}. Por isso aparece em crescimento populacional, juros compostos contínuos e decaimento radioativo ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Elon Lages Lima, Curso de análise, vol. 1 (1976), capítulo sobre a função exponencial.' }],
    exercicios: [
      mc('A derivada de eˣ é:', ['eˣ', 'xeˣ⁻¹', '1', 'ln x'], 0, 'Propriedade.'),
      mc('(1 + 1/n)ⁿ tende a:', ['e', '1', '∞', '2'], 0, 'Limite.'),
      mc('e vale aproximadamente:', ['2,718', '3,142', '1,618', '1,414'], 0, 'Euler.'),
      disc('Explique por que juros compostos com capitalização cada vez mais frequente levam ao número e.', ['Juros', 'Limite', 'e', 'Exemplo'])],
  },
}),

aula({
  id: 'ma4-4', titulo: 'Probabilidade: contar, condicionar e decidir', duracao: '150 min',
  aprendera: ['Calcular probabilidades em espaços equiprováveis', 'Usar combinações', 'Calcular probabilidade condicional e aplicar Bayes', 'Conhecer a lei dos grandes números'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Como raciocinar com rigor sobre o incerto?</p>
<h3>Definição clássica</h3>
<p>Num espaço com casos igualmente prováveis, P(A) = casos favoráveis / casos possíveis ${tag('fato')}. Num dado, P(par) = 3/6 = 1/2 ${tag('fato')}.</p>
<h3>Contagem</h3>
<p>Regra do produto: com m escolhas e depois n, há m·n resultados ${tag('fato')}. O número de modos de escolher k entre n, sem ordem, é C(n, k) = n!/(k!(n − k)!), e aparece no triângulo de Pascal ${tag('fato')}.</p>
<h3>Condicional e Bayes</h3>
<p>Quando P(B) &gt; 0, P(A | B) = P(A ∩ B)/P(B): a probabilidade de A sabendo que B ocorreu ${tag('fato')}. Para P(A) &gt; 0 e P(B) &gt; 0, o teorema de Bayes relaciona as condicionais: P(A | B) = P(B | A)·P(A)/P(B) ${tag('fato')}. É essencial para interpretar exames médicos ${tag('fato')}.</p>
<h3>Lei dos grandes números</h3>
<p>Jakob Bernoulli, na Ars conjectandi (1713), mostrou que em ensaios independentes com probabilidade fixa, a frequência relativa se aproxima dessa probabilidade em probabilidade quando cresce o número de repetições ${tag('fato')}. Isso não significa que resultados passados "compensem" os futuros: a moeda não tem memória ${tag('fato')}.</p>
<h3>Definir resultados antes de contar</h3>
<p>Em dois dados honestos e independentes, diferencie o primeiro do segundo. O par (1, 6) é um resultado distinto de (6, 1), embora ambos tenham soma sete. Os 36 pares têm probabilidade 1/36. Já as onze somas possíveis, de 2 a 12, têm probabilidades diferentes: há só um par que soma dois, mas há seis que somam sete. Dividir um pelo número de somas daria uma resposta errada porque trocaria o espaço amostral sem conservar a equiprobabilidade. Liste os pares favoráveis para reconhecer onde a distinção aparece.</p>
<p>Se a ordem não importa, determine quantas ordenações dão o mesmo resultado final. Escolher três pessoas entre dez gera 10 × 9 × 8 listas ordenadas sem repetição. Cada grupo de três aparece em 3 × 2 × 1 listas. Dividir dá 120 grupos. Se a primeira pessoa fosse presidente e a segunda secretária, trocar os nomes de posição mudaria o resultado. Nesse caso, dividir por todas as ordenações apagaria informação requerida. Antes de escolher uma fórmula, descreva dois resultados candidatos e pergunte se eles são distintos para o problema.</p>
<h3>Condicionar muda o conjunto de referência</h3>
<p>Em um baralho de 52 cartas, a probabilidade de o primeiro resultado ser um ás é 4/52. Sabendo que ele saiu e ficou fora do baralho, ainda existem 51 cartas, das quais três são ases. Portanto a probabilidade de dois ases consecutivos é (4/52)(3/51) = 1/221. Repor a carta e embaralhar restauraria a proporção inicial. Em ambos os casos a multiplicação decorre da definição de probabilidade condicional; a diferença está no valor do segundo fator. A independência permite trocar esse fator pela probabilidade sem a informação anterior.</p>
<p>Para interpretar um teste, mantenha separados dois denominadores. A sensibilidade mede a fração de positivos entre os doentes. O valor preditivo positivo mede a fração de doentes entre todos os positivos. O numerador em ambos é a interseção dos eventos, mas o total muda. Monte uma tabela com duas linhas, doentes e não doentes, e duas colunas, positivos e negativos. Com prevalência de 1%, sensibilidade de 99% e taxa de falso positivo de 1%, em 10 000 pessoas temos 99 positivos entre 100 doentes e 99 entre 9 900 não doentes. A chance de doença entre positivos nesse modelo é 99/198 = 1/2.</p>
<p>O exemplo depende de aplicar as taxas aos grupos realmente representados na população. Se o exame for avaliado em outra amostra com prevalência diferente, preservar sensibilidade e especificidade é uma hipótese a justificar. Um teste escolhido para um grupo de alto risco pode produzir um valor preditivo diferente daquele obtido na população geral. Essa é uma propriedade do modelo de probabilidade, e decisões concretas também exigem estimativas confiáveis e consideração das consequências de cada erro.</p>
<h3>O que a lei dos grandes números controla</h3>
<p>Imagine repetir muitas vezes um experimento formado por n lançamentos. Em cada repetição, anote a fração de caras. Para uma moeda honesta em lançamentos independentes, quando n cresce a probabilidade de essa fração ficar mais de um desvio fixado acima ou abaixo de 1/2 tende a zero. O desvio deve ser escolhido antes da comparação. Por exemplo, pode-se perguntar se a fração fica fora do intervalo de 45% a 55%. A lei trata dessa chance; não exige exatamente o mesmo número de caras e coroas nem vantagem futura para coroas após uma sequência de caras.</p>
<p>A diferença entre contagem absoluta e relativa explica como desvios podem persistir sem contradizer a lei. Em cem lançamentos, uma diferença de quatro entre o número de caras e a metade representa quatro pontos percentuais. Em dez mil, uma diferença de quarenta representa 0,4 ponto percentual. O segundo desvio absoluto é maior, mas a proporção está mais próxima de metade. Os números são exemplos possíveis, não previsões; a comparação esclarece qual grandeza a afirmação matemática controla.</p>
<h3>Um jogo interrompido</h3>
<p>No problema de divisão estudado por Pascal, suponha dois jogadores de igual chance por rodada. A precisa de mais uma vitória, B precisa de duas. Em no máximo duas rodadas a disputa termina. Para contar com resultados equiprováveis, liste também uma segunda rodada hipotética quando A ganharia logo na primeira. As quatro sequências são AA, AB, BA e BB. A vence nas três primeiras, B apenas na última. Uma divisão proporcional às chances atribui três quartos a A. A hipótese sobre a segunda rodada serve à contagem e não afirma que ela seria jogada depois de decidido o vencedor.</p>
<p>Compare esse jogo com um procedimento que enumere somente as três histórias terminais A, BA e BB. As histórias não têm pesos iguais: A tem probabilidade de 1/2, BA de 1/4 e BB de 1/4. A regra de contar casos favoráveis continua correta no espaço de sequências de duas rodadas. No espaço de histórias terminais, a soma dos pesos é indispensável. Essa comparação liga o problema histórico ao cuidado tomado no exemplo dos dados, pois dois espaços igualmente legítimos podem exigir métodos de cálculo distintos.</p>
<h3>Testar as hipóteses do cálculo</h3>
<p>Se A tiver chance p de vencer cada rodada e as rodadas forem independentes, B precisa ganhar as duas e tem chance (1 − p)². A chance de A é o complemento 1 − (1 − p)². Substituir p = 1/2 recupera três quartos. Se p = 0 ou p = 1, recuperamos os casos em que o vencedor já está determinado. Esses valores de controle verificam aspectos da fórmula. Se a chance na segunda rodada depender do primeiro resultado, obtenha a probabilidade de BB multiplicando a chance inicial de B pela chance condicional de B na segunda rodada. A identidade do complemento ainda vale.</p>
<p>Em geral, dividir a interseção por P(B) normaliza os pesos após restringir a atenção a B. A soma das probabilidades condicionais de A e do complemento de A deve ser um. No exemplo do exame com prevalência de 1%, os 198 positivos se repartem em dois grupos de 99. Se um cálculo der a ambos 99% do total, houve confusão entre os denominadores. Para conferir uma solução, identifique a população de referência e confirme que as duas parcelas somam o total observado antes de interpretar qualquer porcentagem.</p>`,
  vocabulario: [
    ['Espaço amostral', 'Conjunto de todos os resultados possíveis.'],
    ['Evento', 'Subconjunto do espaço amostral.'],
    ['Combinação', 'Escolha de k elementos entre n, sem ordem.'],
    ['Probabilidade condicional', 'Probabilidade de A sabendo que B ocorreu.'],
    ['Lei dos grandes números', 'A frequência tende à probabilidade com muitas repetições.'],
  ],
  exemplos: `<p><strong>O exame raro:</strong> uma doença atinge 1 em 1000 pessoas; um exame acerta 99% dos doentes e dá falso positivo em 1% dos sadios. De 100 000 pessoas, esperamos 100 doentes (99 positivos) e 99 900 sadios (999 positivos). Entre 1098 positivos esperados, só 99 estão doentes: cerca de 9% no modelo.</p><p><strong>Controle do denominador:</strong> se o teste nunca der falso positivo, e houver algum positivo, todo positivo estará entre os doentes no mesmo modelo. O total de positivos será igual ao total de verdadeiros positivos. Compare essa hipótese com reduzir a prevalência mantendo a taxa de falso positivo em um por cento: nesse caso os positivos entre não doentes podem dominar o total.</p>`,
  contexto: `<p>No Brasil, a tabela oficial da Caixa dá 1 em 50 063 860 para acertar a sena com seis dezenas. Confira a contagem supondo que todos os conjuntos de seis dezenas tenham a mesma chance de sorteio. A ordem em que as bolas saem é irrelevante para essa regra. Para conferir um cálculo desse tipo, pergunte o que conta como resultado, o que conta como sucesso e se a mesma hipótese de equiprobabilidade valeria com outro mecanismo de sorteio. Nenhuma compra é necessária para o exercício.</p><p>O problema de Pascal pertence a outro ambiente. Os jogadores combinaram uma disputa e querem atribuir valores a posições ainda não decididas. Contar caminhos de uma partida sob hipóteses explícitas é diferente de prever a próxima jogada concreta. Em aplicações contemporâneas, siga a mesma ordem: evidencie os dados de entrada, declare as hipóteses de independência e diga qual evento a porcentagem descreve. Se novas informações mudarem o conjunto de referência, refaça a conta antes de comparar porcentagens.</p>`,
  argumento: {
    titulo: 'Por que a falácia do jogador é falácia', tag: 'argumento',
    premissas: ['Lançamentos de uma moeda honesta são independentes.', 'Eventos independentes não são afetados por resultados anteriores.', 'Logo, depois de cinco caras, a probabilidade de coroa continua 1/2.'],
    conclusao: 'Logo, esperar "compensação" é erro de raciocínio.',
    nota: 'A lei dos grandes números fala de frequências em longo prazo, não de compensação no curto prazo.',
  },
  objecoes: [
    { objecao: 'A probabilidade é só ignorância nossa; no mundo tudo é determinado.', tag: 'debate',
      resposta: 'Há interpretações diferentes: probabilidade como frequência, como grau de crença racional, como propensão física. Na física quântica há debate sobre indeterminismo real. O cálculo de probabilidades funciona em todas essas leituras, que diferem sobre o que ele significa.' },
    { objecao: 'Duas retiradas do mesmo baralho têm sempre a mesma chance de dar ás; logo basta multiplicar 4/52 por 4/52.', tag: 'debate',
      resposta: 'Sem saber o primeiro resultado, cada posição tem a mesma probabilidade marginal. Para obter dois ases, a segunda retirada deve ser avaliada sob a condição de que o primeiro ás saiu, o que altera a composição do baralho.' },
  ],
  aplicacao: `<p>Calcule a probabilidade de soma sete com dois dados e C(10, 3) sem consultar a solução. Justifique cada denominador com a descrição de um resultado elementar. Refaça a tabela do exame com prevalência de 1 em 100 e confronte o resultado com a fórmula de Bayes. Escolha outra taxa de falso positivo e explique como e por que o valor preditivo muda. Por fim, obtenha C(60, 6) contando primeiro as listas ordenadas e compare o valor com a tabela da Caixa. Apresente hipóteses, cálculo e uma verificação em cada item.</p>`,
  fonte: {
    obra: 'Blaise Pascal, Tratado do triângulo aritmético (1654), uso do triângulo para as partidas', link: null,
    orientacao: `<p>No <a href="https://fr.wikisource.org/wiki/Trait%C3%A9_du_triangle_arithm%C3%A9tique">Tratado do triângulo aritmético</a>, localize a seção de divisão entre dois jogadores e identifique como Pascal relaciona a partilha ao que cada jogador poderia esperar se continuasse. Confira separadamente a linha de seis dezenas na <a href="https://loterias.caixa.gov.br/Paginas/Mega-Sena.aspx">tabela oficial da Caixa</a>.</p>`,
  },
  perguntas: [
    { p: 'Qual a definição clássica de probabilidade?', r: 'Casos favoráveis divididos por casos possíveis, se igualmente prováveis.' },
    { p: 'Para que serve o teorema de Bayes?', r: 'Para inverter probabilidades condicionais, como interpretar um exame positivo.' },
    { p: 'O que diz a lei dos grandes números?', r: 'Que a frequência relativa tende à probabilidade com muitas repetições.' },
  ],
  exercicios: [
    mc('P(soma 7) com dois dados:', ['1/6', '1/12', '7/36', '1/36'], 0, '6 de 36.'),
    mc('C(5, 2) =', ['10', '20', '5', '25'], 0, '5·4/2.'),
    mc('Após cinco caras, P(coroa) com moeda honesta:', ['1/2', 'Maior que 1/2', 'Menor que 1/2', '1'], 0, 'Independência.'),
    mc('A Ars conjectandi é de:', ['Pascal', 'Jakob Bernoulli', 'Fermat', 'Laplace'], 1, '1713.'),
    mc('No exemplo do exame raro, P(doente | positivo) ≈', ['99%', '9%', '50%', '1%'], 1, 'Bayes.'),
    disc('Faça os cálculos da aplicação.', ['Dados', 'Combinação', 'Bayes', 'Mega-Sena']),
  ],
  resumo: ['Favoráveis/possíveis.', 'Regra do produto; C(n, k).', 'Condicional.', 'Bayes.', 'Lei dos grandes números (1713).'],
  referencias: [
    { texto: 'Blaise Pascal, Tratado do triângulo aritmético (1654).', livro: 'pascal-triangulo' },
    { texto: 'Jakob Bernoulli, Ars conjectandi (1713).' },
    { texto: 'Richard Courant e Herbert Robbins, O que é matemática? (1941).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Resolver a aplicação', 'Ler a fonte indicada'],
  revisao: [['C(n,k)', 'n!/(k!(n−k)!).'], ['Bayes', 'Inverte.'], ['Jogador', 'Sem memória.']],
  avancado: {
    texto: `<h3>A aposta de Pascal</h3>
<p>Nos Pensamentos, Pascal argumenta que, diante da incerteza sobre Deus, apostar que Ele existe tem expectativa infinitamente maior, pois o ganho possível é infinito e a perda finita ${tag('fato')}. O argumento usa a noção de esperança matemática (probabilidade vezes ganho) ${tag('fato')}. Críticos discutem a escolha entre muitas divindades possíveis e o valor de uma crença "apostada"; Pascal o apresenta a quem já busca e como passo para disposições ${tag('debate')}.</p>`,
    leituras: [{ texto: 'Blaise Pascal, Pensamentos, fragmento "Infinito–nada".' }],
    exercicios: [
      mc('A esperança matemática é:', ['Probabilidade vezes ganho', 'Só a probabilidade', 'Só o ganho', 'A média dos dados'], 0, 'Definição.'),
      mc('Na aposta, o ganho possível é considerado:', ['Infinito', 'Nulo', 'Igual à perda', 'Negativo'], 0, 'Pascal.'),
      mc('Uma crítica clássica à aposta é:', ['A multiplicidade de divindades possíveis', 'Erro de aritmética', 'Que Pascal não sabia probabilidade', 'Nenhuma'], 0, 'Debate.'),
      disc('Reconstrua a aposta de Pascal como cálculo de esperança e discuta uma objeção.', ['Reconstrução', 'Cálculo', 'Objeção', 'Resposta'])],
  },
}),

avaliacao('ma4-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>Questões objetivas de álgebra, geometria, cálculo e probabilidade, e duas discursivas.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4.</li><li>Refaça um sistema, uma derivada e um cálculo de Bayes.</li><li>Refaça a prova de Pitágoras.</li></ul><p>No item (a) da primeira discursiva, escreva o sistema 2 × 2 que escolheu e verifique a solução nas duas equações. No baralho, explicite como a primeira retirada muda tanto o número de ases quanto o total de cartas. Na segunda discursiva, indique onde o paralelismo sustenta a demonstração da soma dos ângulos.</p>`,
[
  disc('Resolva: (a) um sistema linear 2 × 2; (b) a derivada de 4x³ − 2x; (c) a área sob y = x² entre 0 e 2; (d) a probabilidade de tirar dois ases seguidos de um baralho de 52 cartas sem reposição. Justifique cada passo.', ['Álgebra', 'Derivada', 'Integral', 'Probabilidade']),
  disc('Demonstre o teorema de Pitágoras e explique por que a soma dos ângulos de um triângulo depende do quinto postulado, dando exemplos de geometrias não euclidianas.', ['Demonstração', 'Quinto postulado', 'Não euclidianas', 'Clareza']),
]),
];
