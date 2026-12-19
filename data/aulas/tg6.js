// Teologia VI — Escolástica teológica (fase teológica, degrau 2).
// Anselmo; Tomás e a sacra doctrina; Boaventura e a tradição franciscana; Escoto, Ockham e Salamanca.
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'tg6-1', titulo: 'Santo Anselmo: a fé que busca entender', duracao: '150 min',
  aprendera: ['Explicar o lema "fides quaerens intellectum"', 'Reconstruir o argumento do Proslógio', 'Conhecer a objeção de Gaunilo e a crítica de Tomás', 'Situar Anselmo como "pai da escolástica"'],
  prereq: ['Teologia V (tg5) e Patrística (m2b): distinguir fé, argumento e interpretação'],
  explicacao: `
<h3>O problema</h3>
<p>Se a fé recebe a verdade por autoridade, que papel resta à razão?</p>
<h3>Anselmo</h3>
<p>Anselmo (1033–1109), monge da abadia de Bec e depois arcebispo de Cantuária, é frequentemente chamado de pai da escolástica ${tag('fato')}. O título original do Proslógio era "fides quaerens intellectum", a fé que busca compreender ${tag('fato')}. Ele escreve: "Não busco compreender para crer, mas creio para compreender" ${tag('fato')}.</p>
<p>O prefácio explica a origem do livro ${tag('fato')}. Depois de publicar o Monológio, Anselmo considerou que ele era uma cadeia de muitos argumentos e começou a procurar "um único argumento" que bastasse por si para mostrar que Deus existe e é o sumo bem. Escreve "na pessoa de alguém que contempla a Deus e procura compreender o que crê", e por isso deu ao livro o título A fé que busca compreender; só depois o chamou Proslógio, isto é, "discurso" ou "alocução". O primeiro capítulo é uma oração, e o argumento do segundo começa dirigindo-se a Deus: "dá-me, Senhor, que eu compreenda que és como cremos" ${tag('fato')}. A forma não é decoração. Mostra que, para Anselmo, a razão trabalha dentro da fé, e não fora dela.</p>
<h3>Crer para compreender</h3>
<p>A frase do cap. 1 tem uma segunda parte que costuma ser esquecida: "pois também creio nisto: que, se não crer, não compreenderei" ${tag('fato')}. Anselmo não diz que a razão é inútil, nem que a fé dispensa argumentos. Diz que a fé é a condição de quem busca entender as coisas de Deus, e que o entendimento é o que a fé deseja. Essa ordem aproxima-o de Agostinho (m2-9) e separa-o de duas posições opostas: a de quem quer provar tudo antes de crer, e a de quem crê sem desejar compreender. No Por que Deus se fez homem, o mesmo método aparece de outro modo: discutir a Encarnação "como se nada se soubesse de Cristo", para mostrar que ela convinha. A ordem de exposição pode partir da razão; a ordem de vida do autor parte da fé.</p>
<h3>O argumento do Proslógio</h3>
<p>Deus é "aquilo de que nada maior se pode pensar". Mesmo o insensato que nega Deus entende essa expressão, e portanto Deus existe no intelecto. Mas o que existe também na realidade é maior do que o que existe só no intelecto. Logo, aquilo de que nada maior se pode pensar existe também na realidade (Proslógio, caps. 2–3) ${tag('argumento')}.</p>
<p>Os capítulos 2 a 4 contêm três passos distintos ${tag('fato')}. O cap. 2 distingue "uma coisa estar no entendimento" e "entender que a coisa existe": o insensato do Sl 14,1, ao ouvir a expressão, a entende, e por isso ela está no seu entendimento, embora ele não entenda que exista. O argumento conclui que, se aquilo de que nada maior se pode pensar estivesse só no entendimento, poder-se-ia pensar algo maior, a saber, o mesmo existindo também na realidade, o que é contraditório. O cap. 3 dá um segundo passo, mais forte: pode-se pensar algo que não pode ser pensado como não existente, e isso é maior do que o que pode ser pensado como não existente; logo, Deus existe de tal modo que "não pode sequer ser pensado como não existente". O cap. 4 responde à pergunta óbvia: como o insensato disse no coração o que não se pode pensar? Anselmo distingue pensar a palavra e entender a coisa. Segundo as palavras, pode-se pensar que Deus não existe; segundo a coisa entendida, não. Assim como quem entende o que são fogo e água não pode pensar que o fogo seja água, embora possa dizê-lo.</p>
<h3>Maior do que se pode pensar</h3>
<p>O argumento não termina no cap. 4. No cap. 15, Anselmo dá um passo que impede uma leitura racionalista do livro: "não és apenas aquilo de que nada maior se pode pensar, mas és algo maior do que se pode pensar" ${tag('fato')}. A razão é a mesma do argumento: como se pode pensar que exista algo assim, se Deus não fosse esse ser, poder-se-ia pensar algo maior do que ele. O cap. 16 continua com a "luz inacessível" em que Deus habita. A definição que serve para provar a existência não pretende, portanto, compreender a essência. No cap. 2, Anselmo pretende demonstrar a existência de Deus. No cap. 15, afirma que Deus excede o que a criatura pode conceber. As duas afirmações têm objetos distintos: estabelecer que algo existe e compreender plenamente o que ele é. A fé que busca entender chega a entender que não compreende.</p>
<h3>Objeções</h3>
<p>O monge Gaunilo respondeu, em Em defesa do insensato, com o exemplo de uma ilha perfeitíssima ${tag('fato')}. Tomás de Aquino recusou o argumento, observando que nem todos entendem "Deus" desse modo e que do conceito não se passa à existência real (Suma Teológica I, q. 2, a. 1, ad 2) ${tag('fato')}. Kant chamou esse tipo de prova de "ontológica" e a criticou ${tag('fato')}. Descartes, Leibniz e, no século XX, Plantinga e Gödel propuseram versões ${tag('fato')}.</p>
<p>A objeção de Gaunilo, no n. 6 da sua resposta, é uma paródia ${tag('fato')}. Diz-se que no oceano há uma ilha, chamada "perdida" pela dificuldade de encontrá-la, mais rica que todas as terras. Se alguém concluísse que ela existe porque a entendo e porque é mais excelente existir na realidade do que só no entendimento, eu pensaria que ele zomba de mim, ou que eu seria o tolo por aceitar. Gaunilo acrescenta, antes, que seria preciso provar primeiro que tal ser existe em algum lugar. A resposta de Anselmo, no cap. III da réplica, é precisa: se alguém encontrar qualquer coisa, existente ou só pensada, "exceto aquilo de que nada maior se pode pensar", à qual se possa adaptar o raciocínio, "eu a encontrarei e lhe darei a sua ilha perdida, para não se perder mais" ${tag('fato')}. O argumento, diz ele, só se aplica ao que não pode ser pensado como não existente; uma ilha, por mais perfeita, sempre pode.</p>
<p>A crítica de Tomás (I, q. 2, a. 1, ad 2) é de outro tipo ${tag('fato')}. Ele não diz que o argumento seja inválido por paródia, mas que a sua premissa sobre o entendimento não vale para todos: "talvez nem todo aquele que ouve este nome, Deus, entenda que significa algo de que nada maior se pode pensar, pois alguns creram que Deus fosse corpo". E, mesmo concedido que todos entendam assim, não se segue que entendam que existe na realidade, mas só na mente; nem se pode argumentar que exista na realidade, a menos que se admita que existe na realidade algo de que nada maior se pode pensar, o que precisamente não admitem os que negam a Deus. O contexto é a pergunta do artigo: se a existência de Deus é evidente por si para nós. Tomás responde que é evidente em si, mas não para nós, e por isso precisa ser demonstrada pelos efeitos (a. 2–3), tema da próxima aula.</p>
<h3>Ponto Brasil: um debate de seminário</h3>
<p>Considere um caso hipotético. Num seminário de filosofia no Brasil, um estudante afirma que o argumento de Anselmo é um truque de palavras, como mostra a ilha de Gaunilo. Outro responde que o argumento é uma prova completa, que dispensa todas as outras. Avalie as duas posições com o Proslógio 2–4, a réplica a Gaunilo e Tomás, I, q. 2, a. 1, ad 2, e diga qual premissa você considera decisiva. O caso não descreve pessoas reais.</p>`,
  vocabulario: [
    ['Fides quaerens intellectum', 'A fé que busca compreender.'],
    ['Argumento ontológico', 'Prova da existência de Deus a partir do conceito de Deus.'],
    ['Insensato', 'O que diz no coração "Deus não existe" (Sl 14,1).'],
    ['Escolástica', 'Método teológico e filosófico das escolas medievais.'],
    ['Razões necessárias', 'Argumentos que Anselmo busca para mostrar a conveniência da fé.'],
    ['Paródia lógica', 'Mesmo esquema de argumento aplicado a outro objeto para mostrar que prova demais (a ilha de Gaunilo).'],
    ['Evidente por si', 'Proposição cujo predicado está incluído no sujeito; Tomás distingue evidente em si e evidente para nós (I, q. 2, a. 1).'],
  ],
  exemplos: `<p><strong>O método do Cur Deus homo:</strong> Anselmo propõe discutir a Encarnação "como se nada se soubesse de Cristo", para mostrar por razões que ela convinha. Não pretende substituir a fé, mas mostrar a quem não crê que a fé não é irracional.</p><p><strong>Fogo e água:</strong> posso dizer "o fogo é água", mas quem entende as duas coisas não pode pensar isso segundo a coisa. Anselmo (Proslógio 4) usa a comparação para mostrar como o insensato diz o que não pode pensar: diz as palavras sem entender a coisa.</p><p><strong>A ilha que não se aplica:</strong> um aluno aplica o argumento ao "maior jogador de futebol possível". Anselmo responderia como a Gaunilo: um jogador sempre pode ser pensado como não existente; o argumento vale só para aquilo de que nada maior se pode pensar.</p>`,
  contexto: `<p><strong>No mundo:</strong> Anselmo foi declarado Doutor da Igreja em 1720 ${tag('fato')}. <strong>No Brasil:</strong> o argumento ontológico aparece em programas de filosofia da religião nas universidades e nos seminários ${tag('interpretacao')}.</p><p>A aula abre o módulo da escolástica, depois de a fase teológica ter estudado os Padres, Agostinho e Boécio (m2b). Anselmo escreve no fim do século XI, numa abadia beneditina, antes das universidades; a escolástica, no sentido técnico, ainda não existia, e o título de "pai" é uma reconstrução posterior. O que ele lega é um estilo: argumentar com rigor sobre a fé, dentro da fé. Os textos foram conferidos em tradução inglesa (Medieval Sourcebook, Fordham, para o Proslógio, Gaunilo e a réplica; New Advent para a Suma). As versões modernas do argumento (Descartes, Leibniz, Plantinga, Gödel) e a crítica de Kant são indicadas como contexto e não foram conferidas nesta revisão, assim como a data de 1720.</p>`,
  argumento: {
    titulo: 'O argumento do Proslógio', tag: 'argumento',
    premissas: ['Deus é aquilo de que nada maior se pode pensar.', 'Aquilo de que nada maior se pode pensar existe ao menos no intelecto.', 'Existir na realidade é maior do que existir só no intelecto.'],
    conclusao: 'Logo, aquilo de que nada maior se pode pensar existe também na realidade.',
    nota: 'A premissa 3 é a mais discutida: Kant objeta que existir não é um predicado que aumenta o conceito. Tomás ataca outra premissa, a 2, ao observar que nem todos entendem "Deus" assim e que estar na mente não é estar na realidade. O cap. 3 do Proslógio oferece uma versão diferente, baseada no que não pode ser pensado como não existente, que alguns intérpretes consideram mais forte.',
  },
  objecoes: [
    { objecao: 'Pelo mesmo raciocínio, provaríamos a existência de uma ilha perfeitíssima (Gaunilo).', tag: 'debate',
      resposta: 'Anselmo respondeu que o argumento só vale para aquilo de que nada maior se pode pensar, e não para algo que é apenas o maior de um tipo. A ilha perfeita sempre pode ser pensada como não existente sem contradição. O debate sobre se a resposta funciona continua.' },
    { objecao: 'Nem todos entendem "Deus" como aquilo de que nada maior se pode pensar, e o que está na mente não está por isso na realidade (Tomás).', tag: 'debate',
      resposta: 'Um defensor de Anselmo pode responder que a definição não pretende descrever o que todos pensam, mas o que se deve pensar ao pensar Deus com rigor, e que o cap. 3 não depende de passar da mente à realidade de modo simples. Tomás, porém, mantém que a existência de Deus não é evidente para nós e precisa ser demonstrada pelos efeitos. A divergência é sobre o ponto de partida da teologia natural.' },
    { objecao: 'Um argumento escrito como oração não pode ser filosofia.', tag: 'debate',
      resposta: 'A forma de oração não altera a estrutura lógica, que Gaunilo, Tomás e Kant examinaram sem aceitá-la como oração. O que a forma mostra é o lugar do argumento na vida de quem o escreve: a fé que busca entender. A objeção confunde o gênero do texto com a validade do raciocínio.' },
  ],
  aplicacao: `<p>Leia os capítulos 2 a 4 do Proslógio e a resposta de Gaunilo. Escreva um diálogo entre os dois e termine com seu próprio juízo.</p><p>No diálogo, Gaunilo deve usar a ilha (n. 6) e Anselmo a sua réplica (cap. III), incluindo a frase sobre a ilha "para não se perder mais". Acrescente Tomás como terceiro interlocutor, com I, q. 2, a. 1, ad 2. No juízo final, diga qual premissa do argumento você considera decisiva e por quê, e o que o argumento prova se essa premissa for aceita.</p>`,
  fonte: {
    obra: 'Santo Anselmo, Proslógio, capítulos 2 a 4', link: { url: 'https://sourcebooks.fordham.edu/basis/anselm-proslogium.asp', rotulo: 'Proslógio (Medieval Sourcebook, inglês)' },
    orientacao: `<p>Observe que o argumento está dentro de uma oração dirigida a Deus (cap. 1).</p><p>Separe os três passos: cap. 2 (estar no entendimento e na realidade), cap. 3 (não poder ser pensado como não existente), cap. 4 (pensar a palavra e entender a coisa). Depois leia Gaunilo, n. 6, a réplica de Anselmo, cap. III, e a Suma I, q. 2, a. 1, ad 2: cada crítica atinge qual passo?</p>`,
  },
  perguntas: [
    { p: 'O que significa fides quaerens intellectum?', r: 'A fé que busca compreender.' },
    { p: 'Como Anselmo define Deus no Proslógio?', r: 'Aquilo de que nada maior se pode pensar.' },
    { p: 'Qual o exemplo de Gaunilo?', r: 'A ilha perfeitíssima.' },
  ],
  exercicios: [
    mc('Anselmo foi arcebispo de:', ['Cantuária', 'Paris', 'Milão', 'Colônia'], 0, 'Inglaterra.'),
    mc('O nome "argumento ontológico" vem de:', ['Kant', 'Tomás', 'Gaunilo', 'Agostinho'], 0, 'Crítica.'),
    mc('Tomás:', ['Recusou o argumento', 'Adotou-o', 'Ignorou-o', 'Inventou-o'], 0, 'I, q. 2, a. 1, ad 2.'),
    mc('"Creio para compreender" é de:', ['Anselmo', 'Tertuliano', 'Pascal', 'Lutero'], 0, 'Proslógio 1.'),
    mc('Anselmo foi declarado Doutor da Igreja em:', ['1720', '1567', '1871', '1932'], 0, 'Data.'),
    disc('Escreva o diálogo entre Anselmo e Gaunilo e seu juízo. Use Gaunilo, n. 6, a réplica de Anselmo, cap. III, e Tomás, I, q. 2, a. 1, ad 2, e diga qual premissa considera decisiva.', ['Reconstrói o argumento em seus passos (Proslógio 2–4)', 'Apresenta a objeção da ilha com fidelidade', 'Expõe a resposta de Anselmo e a crítica de Tomás', 'Juízo que identifica a premissa decisiva']),
    disc('Caso fictício: uma pesquisadora compreende a descrição de um arquivo perfeito e afirma que isso basta para demonstrar sua existência; um colega responde que nenhum argumento sem observação pode estabelecer coisa alguma. Reconstrua as duas posições com Proslógio 2–4 e Suma I, q. 2, a. 1, ad 2. Aponte uma premissa que precisaria de defesa adicional e um limite da comparação.', ['Distingue compreender descrição e estabelecer existência', 'Reconstrói posições sem atribuí-las integralmente aos autores', 'Relaciona a crítica a uma premissa com passagens localizadas', 'Limita a analogia e não deriva rejeição de toda razão a priori de um caso']),
  ],
  resumo: ['Fé que busca entender.', 'Nada maior se pode pensar.', 'Gaunilo: a ilha.', 'Tomás e Kant: críticas.', 'Pai da escolástica.'],
  referencias: [
    { texto: 'Santo Anselmo, Proslógio.', link: { url: 'https://sourcebooks.fordham.edu/basis/anselm-proslogium.asp', rotulo: 'Proslógio (Medieval Sourcebook, inglês)' } },
    { texto: 'Santo Anselmo, Por que Deus se fez homem.', livro: 'anselmo-cur-deus' },
    { texto: 'Santo Tomás de Aquino, Suma Teológica, I, q. 2.', livro: 'suma-i', link: { url: 'https://www.newadvent.org/summa/1002.htm', rotulo: 'Suma I, q. 2 (New Advent, inglês)' } },
    { texto: 'Gaunilo, Em defesa do insensato, e Anselmo, Réplica a Gaunilo.', link: { url: 'https://sourcebooks.fordham.edu/basis/anselm-gaunilo.asp', rotulo: 'Gaunilo e a réplica (Medieval Sourcebook, inglês)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o diálogo', 'Ler a fonte indicada', 'Distinguir os três passos de Proslógio 2–4', 'Mostrar que Gaunilo e Tomás atacam premissas diferentes'],
  revisao: [['Fides quaerens', 'Compreender.'], ['Gaunilo', 'Ilha.'], ['Kant', 'Ontológico.'], ['Proslógio 4', 'Pensar a palavra e entender a coisa: fogo e água.'], ['Tomás, I, q. 2, a. 1', 'Evidente em si, não para nós; demonstrar pelos efeitos.']],
  avancado: {
    texto: `<h3>O Monológio</h3>
<p>Antes do Proslógio, Anselmo escreveu o Monológio, uma cadeia de argumentos sobre Deus a partir dos graus de bondade e de ser nas coisas ${tag('fato')}. Insatisfeito com a complexidade, buscou um argumento único, o do Proslógio ${tag('fato')}. A passagem mostra a busca escolástica de rigor e simplicidade ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Santo Anselmo, A concepção virginal e o pecado original.', livro: 'anselmo-concepcao' }],
    exercicios: [
      mc('O Monológio argumenta a partir dos:', ['Graus de bondade', 'Milagres', 'Profecias', 'Sonhos'], 0, 'Método.'),
      mc('O Proslógio busca um argumento:', ['Único', 'Empírico', 'Histórico', 'Estatístico'], 0, 'Prefácio.'),
      mc('O Monológio é:', ['Anterior ao Proslógio', 'Posterior', 'De Tomás', 'Perdido'], 0, 'Ordem.'),
      disc('Compare o método do Monológio e do Proslógio.', ['Monológio', 'Proslógio', 'Diferença', 'Juízo'])],
  },
}),

aula({
  id: 'tg6-2', titulo: 'Santo Tomás e a sacra doctrina', duracao: '150 min',
  aprendera: ['Explicar por que a teologia é ciência segundo Tomás', 'Explicar a relação entre graça e natureza', 'Conhecer a estrutura da Suma Teológica', 'Situar as cinco vias'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>A teologia é uma ciência ou apenas piedade organizada?</p>
<h3>A sacra doctrina</h3>
<p>Na primeira questão da Suma Teológica, Tomás pergunta se, além das disciplinas filosóficas, é necessária outra doutrina; responde que sim, porque o homem é ordenado a um fim que excede a razão (I, q. 1, a. 1) ${tag('fato')}. A sacra doctrina é ciência porque procede de princípios conhecidos à luz de uma ciência superior, a de Deus e dos bem-aventurados, como a música procede de princípios da aritmética (a. 2) ${tag('fato')}.</p>
<p>O artigo 1 tem duas razões, e a segunda é a mais surpreendente ${tag('fato')}. A primeira já foi dita: o homem é dirigido a Deus como a um fim que ultrapassa a razão, e precisa conhecer esse fim para orientar a vida. A segunda vale até para as verdades sobre Deus que a razão poderia alcançar: elas seriam conhecidas "só por poucos, depois de muito tempo e com mistura de muitos erros", e por isso também precisavam ser reveladas. A tese não diminui a razão; descreve as suas condições reais. O mesmo argumento aparece no Catecismo, §38, estudado em m1.</p>
<p>No artigo 2, a analogia é precisa ${tag('fato')}. Há ciências que procedem de princípios conhecidos pela luz natural do intelecto, como a aritmética e a geometria; e há ciências que procedem de princípios conhecidos à luz de uma ciência superior, como a ótica procede da geometria e a música da aritmética. "Assim como o músico aceita por autoridade os princípios ensinados pelo matemático", a teologia aceita os princípios revelados por Deus. A comparação mostra o que Tomás entende por ciência: não um saber que demonstra tudo, mas um saber que procede com ordem a partir de princípios, mesmo recebidos. Um músico não deixa de saber música porque não demonstra a teoria dos números.</p>
<h3>Objeto e certeza</h3>
<p>Dois artigos intermediários completam a definição ${tag('fato')}. No artigo 7, Tomás diz que Deus é o objeto desta ciência, e explica o que isso significa: o objeto de uma faculdade é aquilo sob cujo aspecto tudo é referido a ela, como o homem e a pedra são objeto da vista enquanto coloridos. Na sacra doctrina, "todas as coisas são tratadas sob o aspecto de Deus", ou porque são o próprio Deus, ou porque se referem a ele como princípio e fim. A teologia pode, portanto, falar da criação, do homem e da moral sem deixar de ser teologia; o que a define é o ponto de vista, não a lista de assuntos. No artigo 5, Tomás afirma que ela é mais nobre que as outras ciências especulativas pela certeza, porque procede da luz do conhecimento divino, que não erra, e pela dignidade do objeto. A primeira objeção pergunta como pode ser mais certa se tantos duvidam dos artigos de fé. A resposta usa uma imagem de Aristóteles: o que é mais certo em si pode parecer menos certo a nós pela fraqueza do intelecto, "como a coruja é ofuscada pela luz do sol". A dúvida diz algo sobre quem conhece, não sobre a verdade conhecida.</p>
<h3>Como a teologia argumenta</h3>
<p>O artigo 8 pergunta se a sacra doctrina argumenta, e a resposta define o seu método ${tag('fato')}. Como as outras ciências não argumentam para provar os seus princípios, mas a partir deles, a teologia não prova os artigos de fé, mas argumenta a partir deles, "como o Apóstolo, da ressurreição de Cristo, argumenta a ressurreição geral (1Cor 15)". Com quem nega os princípios, a teologia pode discutir se ele admite alguma verdade revelada; com hereges, argumenta pela Escritura; com quem nega um artigo, a partir de outro. "Se o adversário nada crê da revelação divina", não há meio de provar os artigos de fé, "mas só de responder às suas objeções". E acrescenta: como a fé repousa na verdade infalível, e o contrário de uma verdade nunca pode ser demonstrado, os argumentos contra a fé "não podem ser demonstrações, mas dificuldades que podem ser respondidas". A conclusão de Tomás depende da premissa de que a Revelação comunica uma verdade infalível. Para quem não aceita essa premissa, responder a uma objeção pode mostrar que ela não demonstra a falsidade de um artigo, sem com isso demonstrar a verdade do artigo.</p>
<h3>Graça e natureza</h3>
<p>Tomás afirma que "a graça não destrói a natureza, mas a aperfeiçoa" (I, q. 1, a. 8, ad 2) ${tag('fato')}. Por isso a teologia usa a filosofia como serva, não como rival ${tag('interpretacao')}.</p>
<p>O contexto da frase define o seu alcance ${tag('fato')}. Tomás diz que a teologia usa a razão humana "não para provar a fé, pois assim terminaria o mérito da fé, mas para esclarecer outras coisas" propostas nesta doutrina; e, "como a graça não destrói a natureza, mas a aperfeiçoa, a razão natural deve servir à fé, como a inclinação natural da vontade serve à caridade". A imagem da "serva" não é desprezo: a vontade natural não é anulada pela caridade, mas elevada por ela. A mesma lógica aparece em q. 2, a. 2, ad 1: a existência de Deus e verdades semelhantes não são artigos de fé, mas "preâmbulos dos artigos", porque "a fé pressupõe o conhecimento natural, como a graça pressupõe a natureza" ${tag('fato')}.</p>
<h3>A Suma</h3>
<p>A Suma Teológica tem três partes: Deus e a criação (I); o movimento da criatura racional para Deus (II, dividida em I-II e II-II); Cristo, caminho para Deus (III) ${tag('fato')}. Cada artigo segue o método da questão disputada: objeções, sed contra, resposta e respostas às objeções ${tag('fato')}.</p>
<h3>As cinco vias</h3>
<p>Na questão 2, artigo 3, Tomás apresenta cinco vias para mostrar que Deus existe: pelo movimento, pela causa eficiente, pelo contingente e necessário, pelos graus de perfeição e pelo governo das coisas ${tag('fato')}. Leão XIII, na encíclica Aeterni Patris (1879), recomendou o estudo de Tomás ${tag('fato')}.</p>
<p>As vias vêm depois de duas decisões de método. No artigo 1, Tomás nega que a existência de Deus seja evidente para nós, contra o argumento de Anselmo (tg6-1). No artigo 2, distingue demonstração pela causa, "a priori", e pelo efeito, "a posteriori": quando o efeito nos é mais conhecido do que a causa, partimos do efeito, e assim a existência de Deus pode ser demonstrada pelos efeitos ${tag('fato')}. As cinco vias são, portanto, argumentos a posteriori. A primeira, "a mais manifesta", parte do movimento: "é certo e evidente aos sentidos que algumas coisas no mundo se movem" ${tag('fato')}. O artigo 3 também começa pelas duas objeções mais fortes, o mal e a suficiência das causas naturais, e responde a ambas: à primeira, com Agostinho, que Deus não permitiria o mal se não fosse capaz de tirar dele um bem; à segunda, que a natureza e a vontade, por serem mutáveis e falíveis, remetem a um primeiro princípio imóvel e necessário ${tag('fato')}.</p>
<h3>Ponto Brasil: teologia na universidade</h3>
<p>Considere um caso hipotético. Num conselho universitário brasileiro, um professor afirma que a teologia não pode estar na universidade porque parte de premissas aceitas pela fé. Outro responde que ela é tão científica quanto a física, porque também demonstra tudo. Avalie as duas posições com a Suma I, q. 1, a. 2 e 8, e diga o que a analogia da música prova e o que não prova. O caso não descreve instituição real nem trata de normas de reconhecimento de cursos.</p>`,
  vocabulario: [
    ['Sacra doctrina', 'A doutrina sagrada fundada na Revelação.'],
    ['Ciência subalternada', 'Ciência que recebe seus princípios de outra superior.'],
    ['Artigo', 'Unidade da Suma: questão, objeções, sed contra, resposta, soluções.'],
    ['Sed contra', 'Argumento de autoridade contrário às objeções.'],
    ['Cinco vias', 'Argumentos de Tomás para a existência de Deus (I, q. 2, a. 3).'],
    ['Preâmbulos da fé', 'Verdades sobre Deus acessíveis à razão, pressupostas pela fé (I, q. 2, a. 2, ad 1).'],
    ['Demonstração a posteriori', 'Prova que parte dos efeitos, mais conhecidos para nós, até a causa (I, q. 2, a. 2).'],
  ],
  exemplos: `<p><strong>Ler um artigo da Suma:</strong> no artigo sobre a existência de Deus, Tomás começa com duas objeções fortes: o problema do mal e a suficiência das causas naturais. Só depois responde. Um bom estudante aprende com isso a enunciar a posição contrária com a máxima força antes de refutá-la.</p><p><strong>O músico e o matemático:</strong> um estudante de música aplica proporções sem demonstrá-las; confia no que o matemático demonstrou. Tomás (I, q. 1, a. 2) diz que a teologia está para a ciência de Deus como a música para a aritmética. A analogia não diz que a teologia seja menos rigorosa; diz de onde vêm os seus princípios.</p><p><strong>Discutir com quem não crê:</strong> um ateu pede que se prove a Trindade por argumentos. O artigo 8 responde que, com quem nada admite da revelação, não se provam os artigos de fé, mas se respondem as objeções; nenhuma delas pode ser demonstração contra a verdade.</p>`,
  contexto: `<p><strong>No mundo:</strong> Tomás (1225–1274) foi canonizado em 1323 e declarado Doutor da Igreja em 1567 ${tag('fato')}. <strong>No Brasil:</strong> a Suma Teológica foi traduzida integralmente ao português, em edições publicadas por editoras como a Loyola ${tag('fato')}.</p><p>A aula continua o módulo da escolástica. Tomás escreve no século XIII, quando as universidades de Paris e Oxford já existem e as obras de Aristóteles circulam inteiras no Ocidente latino, com comentários árabes e judaicos. A Suma ficou inacabada na terceira parte, e o seu método de artigos herda as questões disputadas das aulas universitárias. A Fides et ratio (n. 43) destaca em Tomás o diálogo com o pensamento árabe e hebreu do seu tempo e a harmonia entre razão e fé. Os textos foram conferidos em tradução inglesa (New Advent) e a encíclica no site do Vaticano; as datas biográficas e a história da redação seguem os manuais e não foram conferidas em fonte primária nesta revisão.</p>`,
  argumento: {
    titulo: 'Por que a teologia é ciência (Tomás)', tag: 'argumento',
    premissas: ['Uma ciência procede de princípios evidentes em si ou recebidos de uma ciência superior.', 'A teologia procede de princípios revelados, conhecidos na ciência de Deus.', 'Assim como a música recebe princípios da aritmética, a teologia recebe os seus de Deus.'],
    conclusao: 'Logo, a teologia é ciência subalternada à ciência de Deus.',
    nota: 'Suma Teológica I, q. 1, a. 2. A primeira premissa usa o conceito aristotélico de ciência como saber ordenado a partir de princípios, não o conceito moderno de ciência experimental. Quem adota este último pode aceitar a lógica do argumento e negar que a conclusão interesse ao seu conceito.',
  },
  objecoes: [
    { objecao: 'Uma ciência que parte de princípios aceitos pela fé não é ciência, porque não os demonstra.', tag: 'debate',
      resposta: 'Tomás admite que a teologia não demonstra seus princípios, assim como nenhuma ciência demonstra os seus; ela argumenta a partir deles e defende-os contra objeções (I, q. 1, a. 8). A discussão sobre o estatuto científico da teologia continua na filosofia da ciência e na universidade moderna.' },
    { objecao: 'Se a razão é "serva" da fé, a filosofia perde a sua autonomia.', tag: 'debate',
      resposta: 'Em I, q. 1, a. 8, ad 2, a razão serve à fé como a vontade natural serve à caridade: elevada, não anulada. A Fides et ratio, n. 49, acrescenta que a Igreja não propõe uma filosofia própria, porque a filosofia deve proceder segundo os seus métodos. A autonomia de método é afirmada; o que se nega é que a razão seja a medida última da verdade revelada.' },
    { objecao: 'As cinco vias pressupõem a física de Aristóteles, hoje superada.', tag: 'debate',
      resposta: 'A primeira via parte do movimento como passagem da potência ao ato, conceito metafísico, não de uma teoria física particular. A objeção tem força contra exemplos físicos usados por Tomás; o debate é se a estrutura metafísica sobrevive sem eles, tema estudado em m1-6.' },
  ],
  aplicacao: `<p>Leia a Suma Teológica I, q. 1, a. 1–2 e a. 8. Faça um esquema de cada artigo: pergunta, objeções, sed contra, resposta e soluções.</p><p>No esquema do artigo 8, destaque as três situações de discussão (com quem admite algo da revelação, com quem nega um artigo, com quem nada admite) e o que a teologia pode fazer em cada uma. No artigo 1, marque as duas razões da revelação. Termine com uma objeção sua a um dos artigos e a resposta que Tomás provavelmente daria, indicando o texto em que a apoia.</p>`,
  fonte: {
    obra: 'Santo Tomás de Aquino, Suma Teológica, I, q. 1', link: { url: 'https://www.newadvent.org/summa/1001.htm', rotulo: 'Suma I, q. 1 (New Advent, inglês)' },
    orientacao: `<p>Observe o artigo 8 sobre a argumentação na teologia e o uso da filosofia.</p><p>Depois leia a q. 2, a. 1–3, e anote como cada artigo prepara o seguinte: por que não é evidente, como se demonstra, quais são as vias. Compare a resposta ad 2 do artigo 1 com o Proslógio estudado em tg6-1.</p>`,
  },
  perguntas: [
    { p: 'Por que é necessária uma doutrina revelada?', r: 'Porque o homem é ordenado a um fim que excede a razão.' },
    { p: 'Qual a relação entre graça e natureza?', r: 'A graça não destrói a natureza, mas a aperfeiçoa.' },
    { p: 'Onde estão as cinco vias?', r: 'Na Suma Teológica I, q. 2, a. 3.' },
  ],
  exercicios: [
    mc('A teologia é ciência subalternada à ciência:', ['De Deus', 'Da física', 'Da história', 'Da lógica'], 0, 'I, q. 1, a. 2.'),
    mc('O exemplo de ciência subalternada é a:', ['Música', 'Medicina', 'Astronomia', 'Retórica'], 0, 'Aritmética.'),
    mc('A Aeterni Patris é de:', ['1879', '1891', '1965', '1323'], 0, 'Leão XIII.'),
    mc('A parte da Suma sobre Cristo é a:', ['III', 'I', 'I-II', 'II-II'], 0, 'Estrutura.'),
    mc('Tomás foi canonizado em:', ['1323', '1274', '1567', '1879'], 0, 'Data.'),
    disc('Apresente os esquemas dos artigos 1, 2 e 8. No artigo 8, destaque as três situações de discussão e explique por que os argumentos contra a fé são "dificuldades que podem ser respondidas".', ['Estrutura completa de cada artigo', 'Precisão nas duas razões do a. 1 e na analogia do a. 2', 'Síntese do método do a. 8', 'Clareza']),
  ],
  resumo: ['Doutrina revelada necessária.', 'Ciência subalternada.', 'Graça aperfeiçoa natureza.', 'Três partes da Suma.', 'Cinco vias.'],
  referencias: [
    { texto: 'Santo Tomás de Aquino, Suma Teológica, I, q. 1–2.', livro: 'suma-i', link: { url: 'https://www.newadvent.org/summa/1001.htm', rotulo: 'Suma I, q. 1 (New Advent, inglês)' } },
    { texto: 'Santo Tomás de Aquino, Compêndio de Teologia.', livro: 'tomas-compendio' },
    { texto: 'João Paulo II, Fides et ratio (1998).', livro: 'fides-et-ratio', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_14091998_fides-et-ratio.html', rotulo: 'Fides et ratio (Vaticano)' } },
    { texto: 'Santo Tomás de Aquino, Suma Teológica, I, q. 2, a. 1–3; tradução inglesa.', livro: 'suma-i', link: { url: 'https://www.newadvent.org/summa/1002.htm', rotulo: 'Suma I, q. 2 (New Advent, inglês)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar os esquemas', 'Ler a fonte indicada', 'Explicar a analogia da música sem confundir ciência subalternada e ciência experimental', 'Distinguir provar os artigos de fé e responder às objeções (I, q. 1, a. 8)'],
  revisao: [['I, q. 1', 'Sacra doctrina.'], ['Graça', 'Aperfeiçoa.'], ['I, q. 2, a. 3', 'Cinco vias.'], ['I, q. 1, a. 8', 'Não prova os princípios; argumenta a partir deles e responde às objeções.'], ['Preâmbulos', 'A existência de Deus não é artigo de fé, mas preâmbulo (I, q. 2, a. 2, ad 1).']],
  avancado: {
    texto: `<h3>Fides et ratio</h3>
<p>João Paulo II, na encíclica Fides et ratio (1998), começa dizendo que a fé e a razão são como duas asas pelas quais o espírito humano se eleva para a contemplação da verdade ${tag('fato')}. A encíclica apresenta Tomás como modelo de harmonia entre fé e razão, sem impor uma filosofia oficial ${tag('fato')}. Ela critica tanto o fideísmo quanto o racionalismo ${tag('doutrina')}.</p>
<p>Os dois lados aparecem em números diferentes. O n. 43 diz que Tomás ocupa um lugar "absolutamente especial", pelo conteúdo da doutrina e pelo diálogo com o pensamento árabe e hebreu; o n. 49 diz que "a Igreja não propõe uma filosofia própria, nem canoniza uma das correntes filosóficas em detrimento de outras", porque a filosofia deve proceder segundo os seus métodos ${tag('fato')}. Ler só um dos números produz uma caricatura: ou o tomismo como filosofia oficial obrigatória, ou Tomás como um autor entre outros, sem lugar especial.</p>`,
    leituras: [{ texto: 'João Paulo II, Fides et ratio.', livro: 'fides-et-ratio' }],
    exercicios: [
      mc('Fé e razão são comparadas a:', ['Duas asas', 'Duas rodas', 'Dois olhos', 'Duas mãos'], 0, 'Abertura.'),
      mc('A encíclica impõe uma filosofia oficial?', ['Não', 'Sim, o tomismo', 'Sim, o agostinismo', 'Sim, a fenomenologia'], 0, 'Fides et ratio 49.'),
      mc('Critica o fideísmo e o:', ['Racionalismo', 'Tomismo', 'Realismo', 'Personalismo'], 0, 'Extremos.'),
      disc('Explique a posição da Fides et ratio sobre a relação entre fé e razão, usando os n. 43 e 49 juntos.', ['Tese', 'Tomás', 'Extremos', 'Juízo'])],
  },
}),

aula({
  id: 'tg6-3', titulo: 'São Boaventura e a tradição franciscana', duracao: '150 min',
  aprendera: ['Conhecer a vida e a obra de Boaventura', 'Explicar o Itinerário da mente para Deus', 'Comparar Boaventura e Tomás', 'Explicar a primazia do amor na teologia franciscana'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>O conhecimento de Deus é sobretudo questão de inteligência ou de amor?</p>
<h3>Boaventura</h3>
<p>Boaventura (c. 1217–1274), franciscano, foi mestre em Paris, ministro geral da Ordem e cardeal ${tag('fato')}. É chamado Doutor Seráfico ${tag('fato')}. Morreu durante o II Concílio de Lyon, no mesmo ano que Tomás ${tag('fato')}.</p>
<h3>O Itinerário</h3>
<p>Em 1259, no monte Alverne, onde Francisco recebera os estigmas, Boaventura escreveu o Itinerário da mente para Deus ${tag('fato')}. A obra descreve seis degraus de ascensão: Deus contemplado pelos vestígios no mundo sensível, pela imagem na alma e pela luz acima da mente, seguidos pela passagem mística do sétimo capítulo. Essa passagem tem como centro Cristo crucificado e, quando chega à perfeição, dá repouso às operações intelectuais e orienta todo o afeto para Deus (VII, 1–4) ${tag('fato')}.</p>
<p>O prólogo conta a ocasião com precisão ${tag('fato')}. Boaventura, "sétimo" sucessor de Francisco no governo geral dos frades, foi ao monte Alverne "no trigésimo terceiro ano" depois da morte do santo, buscando a paz de espírito; ali, enquanto pensava em "ascensões mentais para Deus", veio-lhe à mente a visão que Francisco tivera naquele lugar: um serafim alado à semelhança do Crucificado. As seis asas do serafim, escreve, significam "seis iluminações em degraus, que começam pelas criaturas e conduzem até Deus, no qual ninguém entra retamente senão pelo Crucificado". A estrutura do livro nasce, assim, de uma imagem espiritual, e o caminho tem uma porta: Cristo crucificado. Não é um itinerário filosófico que acrescenta Cristo no fim; é um caminho cristológico desde o começo.</p>
<h3>Os seis degraus e o sétimo capítulo</h3>
<p>Os títulos dos capítulos mostram a ordem ${tag('fato')}. Os capítulos I e II contemplam Deus "pelos" e "nos" seus vestígios no mundo sensível; o III, pela sua imagem marcada nas potências naturais da alma (memória, inteligência, vontade); o IV, na imagem "reformada pelos dons gratuitos", isto é, pela graça; o V, a unidade divina "pelo seu nome primeiro, que é o Ser"; o VI, a Trindade "no seu nome, que é o Bem". O VII trata do "excesso mental e místico, no qual se dá repouso ao intelecto, passando o afeto totalmente para Deus". A progressão vai de fora para dentro e de dentro para cima, como na interioridade agostiniana de m2-10, e cada nível tem dois graus: ver por meio de algo e ver nesse algo.</p>
<p>Os capítulos V e VI juntam duas tradições ${tag('fato')}. O primeiro modo de contemplar fixa o olhar no próprio Ser e diz que "Aquele que é" é o primeiro nome de Deus, e corresponde sobretudo ao Antigo Testamento ("Eu sou aquele que sou"); o segundo fixa o olhar no Bem e corresponde ao Novo, que revela a pluralidade das pessoas. No cap. VI, Boaventura usa o princípio de que "o bem é difusivo de si": o Bem sumo é sumamente difusivo, e uma difusão suprema só pode ser atual, intrínseca e pessoal; daí a Trindade. O argumento lembra o de Anselmo (tg6-1), que Boaventura conhece: não se pode pensar retamente esse Bem sem pensá-lo como trino e uno. Não pretende demonstrar a Trindade sem a fé, mas mostrar a sua conveniência para quem já crê.</p>
<h3>A imagem e a escada quebrada</h3>
<p>Os capítulos III e IV mostram a passagem decisiva entre natureza e graça ${tag('fato')}. No cap. III, Boaventura convida a ver "quão próxima de Deus está a alma": a memória leva à eternidade, a inteligência à verdade, a potência eletiva à bondade suma, segundo as suas operações. É a imagem natural, que nenhum pecado apaga. Mas o cap. IV começa com uma constatação: quem caiu precisa que alguém se aproxime e o levante. A alma não podia elevar-se perfeitamente dos sentidos à contemplação de si e da Verdade eterna "se a Verdade, assumindo a forma humana em Cristo, não se tornasse para ela uma escada, reparando a primeira escada, que fora quebrada em Adão". Por isso, "por mais iluminado que alguém seja pela luz da natureza e da ciência adquirida, não pode entrar em si", para se alegrar no Senhor, "senão por meio de Cristo", que diz "eu sou a porta"; e a essa porta só se chega crendo, esperando e amando. O que o cap. III descreve como capacidade natural, o cap. IV mostra como dependente da graça para chegar ao fim. É a mesma estrutura que tg2-4 estudou como graça que cura e eleva, e que Tomás formulou dizendo que a graça não destrói a natureza, mas a aperfeiçoa (tg6-2).</p>
<h3>O excesso e o amor</h3>
<p>No cap. VII, a linguagem muda ${tag('fato')}. Nessa passagem, "se for perfeita, é preciso que se deixem todas as operações intelectuais e que o ápice do afeto seja todo transferido e transformado em Deus"; isso é "místico e secretíssimo", que ninguém conhece senão quem o recebe, e ninguém recebe senão quem deseja. E a conclusão: "se perguntas como estas coisas acontecem, interroga a graça, não a doutrina; o desejo, não o intelecto; o gemido da oração, não o estudo da leitura; o esposo, não o mestre; Deus, não o homem". A frase precisa ser lida no seu lugar. Vem depois de seis capítulos de especulação rigorosa. Boaventura não diz que o estudo é inútil, mas que, no ápice, o caminho não termina num conceito.</p>
<h3>A advertência do prólogo</h3>
<p>O prólogo (n. 4) adverte o leitor para que não pense que lhe basta "a leitura sem unção, a especulação sem devoção, a investigação sem admiração, a circunspecção sem exultação, a indústria sem piedade, a ciência sem caridade, a inteligência sem humildade, o estudo sem a graça divina" ${tag('fato')}. A lista não opõe os termos; une-os. A leitura deve ter unção, e não ser substituída por ela. É o mesmo equilíbrio que tg4-4 encontrou na relação entre estudo e oração.</p>
<h3>Comparação com Tomás</h3>
<p>Boaventura segue mais de perto Agostinho e insiste na iluminação divina e no amor; Tomás integra mais amplamente Aristóteles e a autonomia da filosofia ${tag('interpretacao')}. Ambos são Doutores da Igreja e mostram que a escolástica não era uniforme ${tag('fato')}.</p>
<p>A comparação com tg6-2 permite precisar a diferença. Tomás começa a Suma perguntando se a teologia é ciência e responde com a analogia da música; Boaventura começa o Itinerário com uma oração e uma visão. Tomás trata a existência de Deus como não evidente para nós e a demonstra pelos efeitos; Boaventura contempla Deus nos vestígios e na imagem, numa linha agostiniana. Mas os dois concordam no essencial: a razão trabalha dentro da fé, e a teologia termina na caridade. Tomás também afirma, como se viu em tg4-4, que a perfeição consiste na caridade. A diferença é de acento e de método, não de fé.</p>
<h3>A tradição franciscana</h3>
<p>A teologia franciscana valoriza a pobreza, a humanidade de Cristo e a primazia da vontade e do amor ${tag('interpretacao')}. Bento XVI dedicou sua tese de habilitação à teologia da história em Boaventura ${tag('fato')}.</p>
<h3>Ponto Brasil: estudo e devoção</h3>
<p>Considere um caso hipotético. Num grupo de estudo franciscano no Brasil, um participante diz que, depois de ler o cap. VII do Itinerário, não precisa mais estudar teologia: basta amar. Outro diz que o cap. VII é poesia sem valor para quem estuda a Suma. Responda aos dois com o prólogo, n. 4, e com os títulos dos capítulos I a VII. O caso não descreve pessoas reais.</p>`,
  vocabulario: [
    ['Doutor Seráfico', 'Título de Boaventura.'],
    ['Itinerário', 'Caminho de ascensão da mente a Deus.'],
    ['Vestígio', 'Marca de Deus nas criaturas sensíveis.'],
    ['Iluminação', 'Ação de Deus que torna possível o conhecimento certo, segundo a tradição agostiniana.'],
    ['Êxtase', 'Ápice da ascensão, em que a mente passa a Deus pelo amor.'],
    ['Imagem reformada', 'A alma restaurada pela graça, objeto do cap. IV do Itinerário.'],
    ['Bem difusivo de si', 'Princípio usado por Boaventura para mostrar a conveniência da Trindade (Itinerário VI).'],
  ],
  exemplos: `<p><strong>O Cântico das Criaturas:</strong> o louvor de Francisco pelo "irmão sol" e pela "irmã água" é um exemplo vivido do primeiro degrau do Itinerário: ver nas criaturas vestígios do Criador. Boaventura dá forma teológica à experiência de Francisco.</p><p><strong>Uma citação cortada:</strong> alguém usa "interroga a graça, não a doutrina" (VII, 6) para dizer que Boaventura rejeitava a teologia acadêmica. A frase está no fim de seis capítulos de especulação, e o prólogo pede leitura com unção, não unção sem leitura.</p><p><strong>Ser e Bem:</strong> um aluno pergunta qual é o nome principal de Deus. Boaventura (V e VI) responde que há dois modos: o Ser, que a Escritura antiga destaca, e o Bem, que conduz à Trindade. Os dois nomes não competem; ordenam a contemplação.</p>`,
  contexto: `<p><strong>No mundo:</strong> Boaventura escreveu a Legenda maior, biografia oficial de São Francisco ${tag('fato')}. <strong>No Brasil:</strong> os franciscanos chegaram com os portugueses; frei Henrique de Coimbra celebrou a primeira Missa no Brasil em 1500 ${tag('fato')}.</p><p>A aula situa Boaventura ao lado de Tomás, seu contemporâneo em Paris, para mostrar que a escolástica do século XIII teve mais de uma forma. As ordens mendicantes, franciscanos e dominicanos, tinham chegado à universidade havia pouco, e a sua presença foi contestada, como mostra o aprofundamento. O Itinerário foi conferido na edição de Quaracchi (Opera omnia, vol. V), em latim com tradução inglesa (Documenta Catholica Omnia). As afirmações biográficas, a data da primeira Missa e a tese de Ratzinger seguem os manuais e não foram conferidas em fonte primária nesta revisão. As traduções dos trechos latinos citados nesta aula são próprias e literais, conferidas com a versão inglesa da mesma edição.</p>`,
  argumento: {
    titulo: 'Por que o amor completa o conhecimento (Boaventura)', tag: 'argumento',
    premissas: ['Deus é o Bem supremo, não só a Verdade a ser conhecida.', 'O bem é alcançado pela vontade que ama.', 'Logo, a união com Deus culmina no amor, que ultrapassa o conceito.'],
    conclusao: 'Logo, a teologia deve conduzir do estudo à sabedoria amorosa.',
    nota: 'Itinerário, cap. 7; prólogo, com a advertência contra a leitura sem unção. A conclusão não diz que o estudo seja dispensável, mas que não é o termo: os seis primeiros capítulos são especulação, e o sétimo pressupõe-nos. A segunda premissa é a mais discutida entre tomistas e franciscanos, que dão pesos diferentes ao intelecto e à vontade na bem-aventurança.',
  },
  objecoes: [
    { objecao: 'A primazia do amor leva ao anti-intelectualismo.', tag: 'debate',
      resposta: 'Boaventura foi mestre universitário e escreveu comentários técnicos às Sentenças. Para ele o amor não dispensa o estudo, mas o orienta e o completa. O risco de anti-intelectualismo existe em leituras unilaterais, não no próprio autor.' },
    { objecao: 'O argumento do Bem difusivo prova a Trindade pela razão e torna a revelação inútil.', tag: 'debate',
      resposta: 'No cap. VI, o argumento é contemplação de quem já crê e mostra a conveniência do mistério; o próprio título fala da Trindade "no seu nome, que é o Bem", revelado no Novo Testamento (VI, 2 e V, 2). Não pretende substituir a fé, como Anselmo também não pretendia.' },
    { objecao: 'Se o caminho passa pelo Crucificado desde o prólogo, o Itinerário não é filosofia.', tag: 'debate',
      resposta: 'Boaventura não pretende escrever filosofia autônoma; escreve teologia que usa a filosofia. Os capítulos I a III analisam as criaturas e a alma com recursos filosóficos, e esses passos podem ser examinados por si. A objeção acerta sobre o gênero do livro e erra se conclui que nada nele é racionalmente avaliável.' },
  ],
  aplicacao: `<p>Leia o prólogo e o capítulo 1 do Itinerário. Escreva uma comparação entre o método de Boaventura e o de Tomás na Suma I, q. 1.</p><p>Compare três pontos: o ponto de partida (oração e visão, ou pergunta sobre a ciência), o lugar da filosofia (vestígios e imagem, ou ciência subalternada e preâmbulos) e o termo (excesso no amor, ou ciência que se ordena à caridade). Use o prólogo, n. 2 e 4, e a Suma I, q. 1, a. 2 e 8. Termine dizendo o que os dois têm em comum e onde a diferença é real.</p>`,
  fonte: {
    obra: 'São Boaventura, Itinerário da mente para Deus, prólogo e cap. 1', link: { url: 'https://www.documentacatholicaomnia.eu/03d/1221-1274,_Bonaventura,_Itinerarium_Mentis_in_Deum,_LT_EN-.pdf', rotulo: 'Itinerarium, latim e inglês (Documenta Catholica Omnia, PDF)' },
    orientacao: `<p>Observe a advertência do prólogo: não basta a leitura sem unção, a especulação sem devoção.</p><p>Leia também o prólogo, n. 2–3 (o serafim e as seis iluminações), e compare os títulos dos capítulos I a VII. Depois leia VII, 4–6 e marque a frase "interroga a graça, não a doutrina": o que veio antes dela no livro?</p>`,
  },
  perguntas: [
    { p: 'Onde e quando foi escrito o Itinerário?', r: 'No monte Alverne, em 1259.' },
    { p: 'Qual o título de Boaventura?', r: 'Doutor Seráfico.' },
    { p: 'Quem celebrou a primeira Missa no Brasil?', r: 'Frei Henrique de Coimbra, franciscano.' },
  ],
  exercicios: [
    mc('Boaventura foi ministro geral dos:', ['Franciscanos', 'Dominicanos', 'Jesuítas', 'Beneditinos'], 0, 'Ordem.'),
    mc('O Itinerário tem quantos degraus?', ['Seis', 'Três', 'Sete', 'Dez'], 0, 'Prólogo: seis asas, seis iluminações.'),
    mc('Boaventura segue mais de perto:', ['Agostinho', 'Averróis', 'Ockham', 'Kant'], 0, 'Tradição.'),
    mc('Bento XVI estudou em Boaventura a teologia da:', ['História', 'Liturgia', 'Moral', 'Arte'], 0, 'Habilitação.'),
    mc('Boaventura morreu em:', ['1274', '1225', '1309', '1259'], 0, 'Lyon II.'),
    disc('Compare o método de Boaventura e o de Tomás. Use o prólogo do Itinerário (n. 2 e 4), os títulos dos capítulos e a Suma I, q. 1, a. 2 e 8, e diga onde a diferença é de acento e onde é real.', ['Expõe o método de Boaventura com o texto', 'Expõe o método de Tomás com o texto', 'Semelhanças e diferenças precisas', 'Juízo fundamentado']),
  ],
  resumo: ['Doutor Seráfico.', 'Itinerário (1259).', 'Seis degraus.', 'Agostinho e o amor.', 'Escolástica plural.'],
  referencias: [
    { texto: 'São Boaventura, Itinerário da mente para Deus.', livro: 'boaventura-itinerario', link: { url: 'https://www.documentacatholicaomnia.eu/03d/1221-1274,_Bonaventura,_Itinerarium_Mentis_in_Deum,_LT_EN-.pdf', rotulo: 'Itinerarium (Documenta Catholica Omnia, PDF)' } },
    { texto: 'Joseph Ratzinger, Introdução ao Cristianismo.', livro: 'ratzinger-introducao' },
    { texto: 'A.-D. Sertillanges, A vida intelectual.', livro: 'sertillanges-vida' },
    { texto: 'Santo Tomás de Aquino, Suma Teológica, I, q. 1, para a comparação de método.', livro: 'suma-i', link: { url: 'https://www.newadvent.org/summa/1001.htm', rotulo: 'Suma I, q. 1 (New Advent, inglês)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a comparação', 'Ler a fonte indicada', 'Explicar a ordem dos capítulos do Itinerário e o papel do Crucificado no prólogo', 'Ler o cap. VII sem concluir que Boaventura rejeita o estudo'],
  revisao: [['Seráfico', 'Boaventura.'], ['1259', 'Itinerário.'], ['Seis', 'Degraus.'], ['Prólogo, n. 4', 'Não basta a leitura sem unção, nem a ciência sem caridade.'], ['VII, 6', 'Interroga a graça, não a doutrina: no fim, não no lugar, da especulação.']],
  avancado: {
    texto: `<h3>A controvérsia dos mendicantes</h3>
<p>Em Paris, nos anos 1250, mestres seculares como Guilherme de Saint-Amour atacaram a presença das ordens mendicantes na universidade ${tag('fato')}. Boaventura e Tomás defenderam a legitimidade da vida religiosa pobre e do ensino dos frades ${tag('fato')}. A disputa mostra que a teologia escolástica estava ligada a conflitos institucionais reais ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Santo Tomás de Aquino, A perfeição da vida espiritual.', livro: 'tomas-perfeicao' }],
    exercicios: [
      mc('Atacou os mendicantes:', ['Guilherme de Saint-Amour', 'Alberto Magno', 'Pedro Lombardo', 'Abelardo'], 0, 'Paris.'),
      mc('A disputa ocorreu nos anos:', ['1250', '1150', '1350', '1450'], 0, 'Data.'),
      mc('Defenderam os mendicantes:', ['Boaventura e Tomás', 'Ockham e Escoto', 'Lutero e Calvino', 'Anselmo e Abelardo'], 0, 'Defesa.'),
      disc('Explique a controvérsia dos mendicantes e o que ela mostra sobre a universidade medieval.', ['Fatos', 'Posições', 'Instituição', 'Juízo'])],
  },
}),

aula({
  id: 'tg6-4', titulo: 'Escoto, Ockham e a segunda escolástica', duracao: '150 min',
  aprendera: ['Conhecer as teses centrais de Duns Escoto', 'Explicar o nominalismo de Ockham e suas consequências', 'Conhecer a Escola de Salamanca', 'Avaliar a tese da "crise" da escolástica tardia'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>O que aconteceu com a teologia escolástica depois de Tomás e Boaventura?</p>
<p>A pergunta costuma receber uma resposta pronta: depois do século XIII, a escolástica teria entrado em decadência, perdida em sutilezas, até ser substituída pelo humanismo e pela Reforma. Esta aula examina essa narrativa com três casos: Duns Escoto, Guilherme de Ockham e a Escola de Salamanca. O objetivo não é decidir de uma vez se houve "crise", mas distinguir o que cada autor afirmou, que problema tentava resolver e que efeitos as suas teses tiveram, coisas que a narrativa da decadência costuma misturar.</p>
<h3>Duns Escoto</h3>
<p>João Duns Escoto (c. 1266–1308), franciscano, defendeu a univocidade do conceito de ente e a primazia da vontade ${tag('fato')}. Defendeu também a Imaculada Conceição com a ideia de redenção preservativa ${tag('fato')}. É chamado Doutor Sutil e foi beatificado em 1993 ${tag('fato')}.</p>
<p>A univocidade responde a um problema que Tomás resolvera de outro modo. Se dizemos que Deus "é" e que a criatura "é", a palavra tem o mesmo sentido, sentidos totalmente diferentes ou sentidos proporcionais? Tomás falava de analogia; Escoto sustentou que há um conceito mínimo de ente, comum a Deus e às criaturas, sem o qual não poderíamos sequer começar a raciocinar sobre Deus a partir das coisas ${tag('interpretacao')}. A tese não diz que Deus e as criaturas sejam iguais; diz que o conceito, tomado no seu mínimo, é o mesmo, e que as diferenças estão nos modos, finito e infinito. Se essa tese abriu caminho para pensar Deus como um ente entre outros é uma das discussões centrais da historiografia ${tag('debate')}.</p>
<p>O argumento da Imaculada mostra o estilo de Escoto aplicado a um problema concreto. A objeção era forte: se Maria não teve pecado original, não precisou de redenção, e Cristo não seria redentor de todos. Escoto respondeu que preservar alguém de cair é um modo mais perfeito de redimir do que levantá-lo depois da queda ${tag('interpretacao')}. A formulação dogmática de 1854, citada no CIC §491, segue essa linha: Maria foi "preservada intacta de toda mancha do pecado original", "em previsão dos méritos de Jesus Cristo"; e o §492 diz que ela foi "remida de um modo mais sublime, em atenção aos méritos de seu Filho" ${tag('doutrina')}. A distinção resolve a objeção sem negar a universalidade da redenção, e é um caso em que uma tese de escola se tornou, séculos depois, doutrina definida (tg1-4).</p>
<h3>Ockham</h3>
<p>Guilherme de Ockham (c. 1287–1347), franciscano inglês, sustentou que só existem indivíduos e que os universais são nomes ou conceitos: é o nominalismo ${tag('fato')}. O princípio de não multiplicar entidades sem necessidade ficou conhecido como "navalha de Ockham" ${tag('fato')}. Historiadores discutem até que ponto o nominalismo preparou a separação moderna entre fé e razão ${tag('debate')}.</p>
<p>Três precisões evitam caricaturas. Primeiro, dizer que os universais são conceitos não é dizer que o conhecimento seja arbitrário: os conceitos significam indivíduos reais e semelhantes entre si. Segundo, a navalha é uma regra de economia na explicação, não uma prova de que algo não existe; Ockham a aplica às explicações filosóficas, não aos artigos de fé, que recebe pela autoridade. Terceiro, a ênfase na liberdade e no poder absoluto de Deus, que Ockham distingue do poder ordenado, pretendia proteger a soberania divina, embora críticos vejam nela o risco de tornar a ordem moral dependente de uma vontade sem razões ${tag('debate')}. A tese de que o nominalismo "preparou a modernidade" pode ser verdadeira em parte sem que Ockham tenha pretendido o que veio depois. A aula sobre a querela dos universais, no módulo de filosofia medieval, retoma o tema com mais vagar.</p>
<h3>A segunda escolástica</h3>
<p>No século XVI, a Escola de Salamanca renovou a teologia com Francisco de Vitória (c. 1483–1546), que discutiu os direitos dos povos indígenas da América e as bases do direito internacional ${tag('fato')}. Francisco Suárez (1548–1617), jesuíta, publicou as Disputationes metaphysicae (1597), muito lidas nas universidades europeias ${tag('fato')}.</p>
<p>A primeira relectio sobre os índios, de 1539, mostra o método escolástico aplicado a um problema político ${tag('fato')}. Vitória pergunta se os povos indígenas eram "verdadeiros donos, no direito privado e no público", antes da chegada dos espanhóis, e se havia entre eles verdadeiros príncipes. Examina as razões que poderiam negar-lhes domínio: serem pecadores, infiéis ou desprovidos de razão. Responde que não estão impedidos pela suposta falta de razão, porque "há um certo método nas suas coisas": cidades ordenadas, casamento, magistrados, leis, ofícios e trocas. E conclui que "tinham sem dúvida verdadeiro domínio, público e privado, como os cristãos", e que nem os seus príncipes nem os particulares podiam ser despojados dos seus bens por esse motivo. Acrescenta que seria duro negar a quem nunca fez mal o que se concede a sarracenos e judeus. Rejeita também a guerra como meio de levar à fé: ela produz apenas fingimento, "o que é monstruoso e sacrilégio", e nega que o papa possa autorizar punir os índios por pecados contra a lei natural.</p>
<p>O mesmo texto, porém, admite outros títulos, como o direito que Vitória atribui aos espanhóis de viajar e permanecer naquelas terras, sob a condição de não causar dano aos seus habitantes. Ele sustenta ainda que os habitantes não poderiam impedir essa presença nas condições que definiu. Essa restrição à decisão das autoridades indígenas cria uma tensão com o reconhecimento do seu domínio público ${tag('fato')}. Por isso, historiadores discutem se a obra limitou a conquista ou lhe ofereceu novas justificativas ${tag('debate')}. Uma leitura séria registra as duas coisas: a afirmação clara do domínio dos povos indígenas e a abertura de títulos que, na prática, puderam ser usados contra eles.</p>
<h3>Trento</h3>
<p>Teólogos formados nessa tradição participaram do Concílio de Trento (1545–1563), que respondeu à Reforma com decretos sobre Escritura e Tradição, justificação e sacramentos ${tag('fato')}.</p>
<p>Os decretos mais estudados nas aulas anteriores pertencem a três sessões: a IV (1546), sobre a Escritura e as tradições, retomada em m1-3; a VI (1547), sobre a justificação, estudada em tg2-4; e a VII (1547), sobre os sacramentos em geral, retomada em tg3-2 ${tag('fato')}. O vocabulário desses decretos (causa, disposição, mérito, matéria e forma) vem das escolas, e só pode ser lido com precisão por quem conhece a tradição escolástica. Ao mesmo tempo, o concílio evitou tomar partido nas disputas entre tomistas e escotistas sempre que a fé não estava em jogo ${tag('interpretacao')}.</p>
<h3>Um balanço da tese da crise</h3>
<p>Os três casos permitem um juízo matizado. Houve, sim, um deslocamento: a confiança na analogia de Tomás e na iluminação de Boaventura deu lugar a debates sobre a univocidade, os universais e o poder de Deus, e alguns desses debates afastaram a filosofia da teologia. Mas a mesma tradição produziu, no século XVI, uma reflexão jurídica e moral que enfrentou problemas novos, como a conquista da América. "Crise" descreve bem algumas consequências de longo prazo; descreve mal a vitalidade dos autores. O critério da aula vale aqui também: distinguir o que o autor disse, o problema que enfrentava e o uso posterior das suas teses.</p>
<h3>Ponto Brasil: Vitória e Vieira</h3>
<p>Considere um caso hipotético. Numa aula de história no Brasil, um estudante afirma que a teologia escolástica apenas justificou a colonização. Outro afirma que ela foi uma defesa coerente dos povos indígenas. Avalie as duas posições com a primeira relectio de Vitória, distinguindo a conclusão sobre o domínio e os títulos admitidos depois, e diga o que seria preciso estudar para estender o juízo a Antônio Vieira. O caso não descreve pessoas reais.</p>`,
  vocabulario: [
    ['Univocidade do ente', 'Tese de Escoto: "ente" tem o mesmo sentido aplicado a Deus e às criaturas.'],
    ['Nominalismo', 'Tese de que os universais são só nomes ou conceitos.'],
    ['Navalha de Ockham', 'Não multiplicar entidades sem necessidade.'],
    ['Segunda escolástica', 'Renovação escolástica dos séculos XVI e XVII.'],
    ['Direito das gentes', 'Direito comum aos povos, discutido por Vitória.'],
    ['Redenção preservativa', 'Redimir preservando da queda, e não levantando depois dela (CIC 491–492).'],
    ['Dominium', 'Verdadeiro domínio, público e privado, que Vitória reconhece aos povos indígenas.'],
  ],
  exemplos: `<p><strong>Vitória e a conquista da América:</strong> nas Relectiones sobre os índios (1539), Vitória argumentou que os povos indígenas tinham verdadeiro domínio sobre suas terras antes da chegada dos espanhóis e criticou títulos de conquista. É um exemplo de teologia escolástica aplicada a um problema político real.</p><p><strong>Preservar e levantar:</strong> um médico que vacina alguém e outro que o cura depois da doença salvam a pessoa de modos diferentes. A comparação, comum nos manuais, ilustra o argumento de Escoto sobre a Imaculada: preservar é um modo mais perfeito de redimir.</p><p><strong>A navalha mal usada:</strong> um debatedor diz que a navalha de Ockham prova que Deus não existe, porque a natureza se explica sozinha. A navalha é regra de economia explicativa, e Ockham não a aplicou à existência de Deus; a objeção é a mesma que Tomás enfrenta em I, q. 2, a. 3 (tg6-2).</p>`,
  contexto: `<p><strong>No mundo:</strong> Vitória é lembrado como um dos fundadores do direito internacional ${tag('fato')}. <strong>No Brasil:</strong> o jesuíta Antônio Vieira, formado na tradição escolástica portuguesa, defendeu os indígenas nos sermões do século XVII ${tag('fato')}.</p><p>A aula fecha o módulo tg6 e liga a escolástica medieval ao mundo moderno: a expansão ibérica, a Reforma e o Concílio de Trento. As universidades de Salamanca e Coimbra formaram teólogos e juristas que atuaram também no Brasil colonial. A relectio de Vitória foi conferida em tradução inglesa da edição de E. Nys (1917), em trechos publicados pelo Teaching American History; a tradução de referência é a de Pagden e Lawrance (Cambridge, 1991), não conferida aqui. As teses de Escoto e Ockham são apresentadas a partir de manuais, sem conferência dos textos latinos nesta revisão; o dogma de 1854 foi conferido no Catecismo, §491–492. As datas das sessões de Trento seguem os manuais e não foram conferidas aqui.</p>`,
  argumento: {
    titulo: 'Por que a navalha de Ockham é um princípio de método', tag: 'argumento',
    premissas: ['Uma explicação é melhor quando dá conta dos fatos com menos suposições.', 'Supor entidades desnecessárias não acrescenta poder explicativo.', 'Logo, não se devem multiplicar entidades sem necessidade.'],
    conclusao: 'Logo, a navalha é regra de economia explicativa, não prova de que algo não existe.',
    nota: 'A formulação famosa é posterior a Ockham, embora expresse seu princípio. A primeira premissa pressupõe que se saiba quais fatos devem ser explicados; a discussão sobre o que conta como "necessidade" é, muitas vezes, o verdadeiro ponto em debate.',
  },
  objecoes: [
    { objecao: 'A escolástica tardia foi só decadência, discussão estéril de sutilezas.', tag: 'debate',
      resposta: 'Essa imagem, comum desde o Renascimento, foi revista por historiadores. Escoto, Ockham, Vitória e Suárez trouxeram contribuições originais em metafísica, lógica e direito. Há debates sobre os efeitos de certas teses, mas não sobre a vitalidade intelectual do período.' },
    { objecao: 'Se Maria foi preservada do pecado original, não precisou de Cristo.', tag: 'debate',
      resposta: 'O CIC §491–492 responde com Escoto: a preservação se deu "em previsão dos méritos de Jesus Cristo", e Maria foi "remida de um modo mais sublime". A objeção supõe que só se redime quem já caiu; a resposta distingue redenção que levanta e redenção que preserva.' },
    { objecao: 'Vitória defendeu os indígenas; logo, a escolástica foi contra a conquista.', tag: 'debate',
      resposta: 'A relectio afirma o domínio dos povos indígenas e rejeita a guerra para levar à fé, mas admite títulos como o direito de viajar, residir e se defender. A conclusão generaliza demais: o texto limitou alguns títulos e abriu outros, e historiadores divergem sobre o efeito prático.' },
  ],
  aplicacao: `<p>Escolha um dos quatro autores desta aula e escreva uma ficha de duas páginas: vida, obras principais, uma tese central reconstruída como argumento e uma avaliação crítica.</p><p>Se escolher Vitória, reconstrua o argumento sobre o domínio (as três razões examinadas e a resposta) e indique um título que ele admite depois. Se escolher Escoto, use o CIC §491–492 para a Imaculada. Em qualquer caso, diga que partes da ficha se apoiam em texto conferido e quais em manuais, e responda a uma objeção à tese escolhida.</p>`,
  fonte: {
    obra: 'Francisco de Vitória, Relectiones sobre os índios (1539), primeira parte', link: { url: 'https://teachingamericanhistory.org/document/de-indis/', rotulo: 'De Indis, trechos em inglês (Teaching American History)' },
    orientacao: `<p>Observe a estrutura escolástica (questão, argumentos, conclusões) aplicada a um problema político.</p><p>Marque a pergunta inicial (domínio público e privado), as razões examinadas (pecado, infidelidade, falta de razão), a conclusão sobre o domínio e, depois, os títulos que Vitória admite. Pergunte-se o que muda no juízo sobre a obra quando se leem as duas partes juntas.</p>`,
  },
  perguntas: [
    { p: 'O que é o nominalismo?', r: 'A tese de que os universais são só nomes ou conceitos.' },
    { p: 'Por que Vitória é lembrado?', r: 'Como um dos fundadores do direito internacional.' },
    { p: 'Qual a obra metafísica de Suárez?', r: 'Disputationes metaphysicae (1597).' },
  ],
  exercicios: [
    mc('Doutor Sutil é:', ['Escoto', 'Tomás', 'Boaventura', 'Ockham'], 0, 'Título.'),
    mc('A navalha é associada a:', ['Ockham', 'Escoto', 'Suárez', 'Vitória'], 0, 'Princípio.'),
    mc('Vitória pertencia à Escola de:', ['Salamanca', 'Paris', 'Oxford', 'Coimbra apenas'], 0, 'Segunda escolástica.'),
    mc('Suárez era:', ['Jesuíta', 'Franciscano', 'Dominicano', 'Beneditino'], 0, 'Ordem.'),
    mc('Trento durou de:', ['1545 a 1563', '1517 a 1530', '1869 a 1870', '1962 a 1965'], 0, 'Datas.'),
    disc('Entregue a ficha sobre o autor escolhido, com uma tese reconstruída como argumento, a distinção entre o que se apoia em texto conferido e em manuais, e a resposta a uma objeção.', ['Vida e obras', 'Argumento reconstruído', 'Avaliação crítica com objeção', 'Fontes indicadas com precisão']),
  ],
  resumo: ['Escoto: univocidade, Imaculada.', 'Ockham: nominalismo, navalha.', 'Salamanca: Vitória.', 'Suárez: Disputationes.', 'Escolástica tardia viva.'],
  referencias: [
    { texto: 'Denzinger, Compêndio dos símbolos, definições e declarações.', livro: 'denzinger' },
    { texto: 'João Paulo II, Fides et ratio (1998).', livro: 'fides-et-ratio' },
    { texto: 'Francisco de Vitória, Relectiones.', link: { url: 'https://teachingamericanhistory.org/document/de-indis/', rotulo: 'De Indis, trechos (Teaching American History)' } },
    { texto: 'Catecismo da Igreja Católica, §§ 490–493 (Imaculada Conceição).', livro: 'cic', link: { url: 'https://www.vatican.va/archive/cathechism_po/index_new/p1s2cap2_422-682_po.html', rotulo: 'Catecismo §422–682 (Vaticano)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a ficha', 'Ler a fonte indicada', 'Explicar a redenção preservativa com o CIC §491–492', 'Ler a relectio de Vitória com a conclusão sobre o domínio e os títulos admitidos'],
  revisao: [['Escoto', 'Univocidade.'], ['Ockham', 'Nominalismo.'], ['Vitória', 'Direito das gentes.'], ['Imaculada', 'Preservada em previsão dos méritos de Cristo (CIC 491).'], ['De Indis', 'Verdadeiro domínio público e privado, "como os cristãos".']],
  avancado: {
    texto: `<h3>A controvérsia de Valladolid</h3>
<p>Em 1550–1551, em Valladolid, Bartolomeu de las Casas e Juan Ginés de Sepúlveda debateram diante de uma junta de juristas e teólogos sobre a legitimidade da guerra contra os povos indígenas ${tag('fato')}. Las Casas defendia a evangelização pacífica; Sepúlveda usava a tese aristotélica da escravidão natural ${tag('fato')}. A junta não chegou a uma decisão formal ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Denzinger, Compêndio dos símbolos, definições e declarações.', livro: 'denzinger' }],
    exercicios: [
      mc('A controvérsia de Valladolid foi em:', ['1550–1551', '1492', '1600', '1789'], 0, 'Data.'),
      mc('Defendia a evangelização pacífica:', ['Las Casas', 'Sepúlveda', 'Cortés', 'Pizarro'], 0, 'Posição.'),
      mc('Sepúlveda usava a tese da:', ['Escravidão natural', 'Lei natural igualitária', 'Graça', 'Predestinação'], 0, 'Aristóteles.'),
      disc('Reconstrua os argumentos de Las Casas e Sepúlveda e avalie-os.', ['Las Casas', 'Sepúlveda', 'Avaliação', 'Fontes'])],
  },
}),

avaliacao('tg6-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>Questões objetivas sobre Anselmo, Tomás, Boaventura e a escolástica tardia, e duas discursivas que pedem juízo fundamentado.</p>
<p>As duas produções pedem que você leia textos localizados, reconstrua argumentos em passos, distinga a crítica de uma premissa da crítica por paródia e compare métodos sem reduzir a escolástica a um bloco único. Lembrar nomes, títulos e datas é necessário, mas não basta para demonstrar domínio.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4.</li><li>Releia seus esquemas da Suma I, q. 1.</li><li>Recupere de memória as distinções principais (crer para compreender; os três passos de Proslógio 2–4; paródia de Gaunilo e crítica de Tomás; evidente em si e para nós; ciência subalternada; provar os artigos e responder às objeções; vestígio, imagem e excesso; univocidade e analogia; redenção preservativa; domínio e títulos em Vitória) e só depois confira nos cartões.</li><li>Localize Proslógio, prefácio e caps. 1–4 e 15; Gaunilo, n. 6, e a réplica de Anselmo, cap. III; Suma I, q. 1, a. 1, 2, 7 e 8, e q. 2, a. 1–3; Itinerário, prólogo e caps. IV e VII; De Indis, seção I (conclusão sobre o domínio) e seção III (primeiro título alegado); CIC 491–492. Ao revisar Vitória, escreva em duas frases o que ele reconhece aos povos indígenas e em que condição ele admite a presença espanhola. Explique por que é preciso ler ambas as passagens para avaliar sua posição. Os links estão nas aulas.</li><li>Não use referências A CONFERIR como fatos demonstrados.</li></ul>
<h3>Como responder</h3>
<p>Reconstrua cada argumento em premissas e conclusão, diga qual premissa a crítica atinge e formule a melhor objeção à sua própria resposta. Diferencie afirmação do autor, interpretação de manual e juízo seu. Não atribua a um autor o que foi uso posterior das suas teses.</p>
<h3>Correção por evidência e revisão</h3>
<p>Para cada critério, marque atendido quando houver distinção correta, inferência justificada e fonte interpretada; parcial quando faltar uma dessas evidências; não demonstrado quando houver só afirmação ou contradição não resolvida. Citar uma obra sem explicar a passagem não satisfaz o critério. A sugestão externa de IA permanece separada da conferência humana e não confirma domínio automaticamente. A prova não exige serviço pago.</p>
<p>Após a correção, registre um erro conceitual e reescreva a parte insuficiente. Na revisão de retenção, alguns dias depois, aplique as mesmas distinções a uma variante (por exemplo, compare Boaventura com Anselmo em vez de Tomás, ou aplique a navalha de Ockham a outra explicação) sem copiar a resposta anterior, e confira depois nas fontes. Acesso, envio e confiança subjetiva não equivalem a aprovação nem a competência demonstrada.</p>`,
[
  disc('Compare as concepções de teologia de Anselmo, Tomás e Boaventura, mostrando o que cada uma acentua. Use o Proslógio 1 ("creio para compreender"), a Suma I, q. 1, a. 2 e 8, e o prólogo do Itinerário (n. 2 e 4). Caso fictício: um colega diz que os três dizem a mesma coisa com palavras diferentes; outro, que Boaventura rejeita a razão e Tomás a fé. Corrija os dois e indique onde a diferença é de acento e onde é real.', ['Expõe Anselmo com o texto', 'Expõe Tomás com o texto', 'Expõe Boaventura com o texto', 'Comparação que distingue acento e diferença real e corrige os dois colegas']),
  disc('Avalie o argumento ontológico de Anselmo à luz das críticas de Gaunilo e de Tomás, e dê seu juízo próprio. Reconstrua os passos de Proslógio 2–4, apresente a ilha de Gaunilo (n. 6) e a réplica de Anselmo (cap. III), e a crítica de Tomás (I, q. 2, a. 1, ad 2). Diga que premissa cada crítica atinge e qual você considera decisiva. Responda à objeção de que o argumento, escrito como oração, não é filosofia.', ['Reconstrói o argumento em passos', 'Distingue paródia e crítica de premissa', 'Juízo próprio que identifica a premissa decisiva', 'Rigor no uso das fontes e resposta à objeção']),
]),
];
