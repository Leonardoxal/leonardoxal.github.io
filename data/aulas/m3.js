// Módulo 3 — aula 1 (conteúdo completo). É também a aula de entrada do Degrau 0.
import { tag, LINKS } from '../fontes.js';

export const AULAS_M3 = [
{
  id: 'm3-1', titulo: 'Como ler textos filosóficos: leitura ativa', duracao: '90 min',
  aprendera: ['Os quatro níveis de leitura descritos por Adler e Van Doren', 'Como identificar a pergunta central de um texto', 'Como registrar termos, proposições e argumentos', 'Por que só se critica depois de compreender'],
  prereq: ['Nenhum. Recomenda-se fazer esta aula antes ou junto com a aula 1 do Módulo 1.'],
  explicacao: `
<h3>O problema</h3>
<p>Você abre a Ética a Nicômaco, lê dez páginas e percebe que não sabe dizer o que leu. Isso não indica falta de inteligência: indica falta de método. Textos filosóficos foram escritos para serem <em>trabalhados</em>, não apenas percorridos. Esta aula dá o método que você usará em todos os degraus.</p>

<h3>Quatro níveis de leitura</h3>
<p>Mortimer Adler e Charles Van Doren, em <em>Como Ler Livros</em>, distinguem quatro níveis cumulativos ${tag('interpretacao')}:</p>
<ol>
<li><strong>Elementar</strong>: decifrar o que as frases dizem.</li>
<li><strong>Inspecional</strong>: em pouco tempo, descobrir de que trata o livro e como está organizado (título, sumário, prefácio, índice, primeiras e últimas páginas dos capítulos).</li>
<li><strong>Analítica</strong>: leitura completa e minuciosa, com o objetivo de compreender o livro como o autor o entendeu.</li>
<li><strong>Sintópica</strong>: ler vários livros sobre o mesmo assunto, comparando-os em torno de questões comuns. É o que você fará no Degrau 12.</li>
</ol>
<p>A classificação é uma proposta didática dos autores, não uma lei; ela é útil porque separa etapas que o leitor iniciante costuma misturar.</p>

<h3>Antes de ler: a inspeção</h3>
<p>Em quinze minutos, responda: Que tipo de livro é este (tratado, diálogo, coletânea, manual)? Qual o assunto geral? Como está dividido? Isso evita o erro mais comum: ler um diálogo de Platão como se fosse um tratado, ou um tratado de Tomás como se fosse um romance.</p>

<h3>Durante a leitura: quatro perguntas</h3>
<p>Adler e Van Doren propõem perguntas que o leitor ativo deve fazer a todo livro. Em forma adaptada:</p>
<ol>
<li><strong>De que trata o texto como um todo?</strong> Formule em uma ou duas frases a pergunta central e a resposta do autor.</li>
<li><strong>O que está sendo dito em detalhe, e como?</strong> Identifique os <em>termos</em> (palavras usadas em sentido técnico), as <em>proposições</em> (afirmações principais) e os <em>argumentos</em> (as razões que ligam as proposições).</li>
<li><strong>O texto é verdadeiro, no todo ou em parte?</strong> Só depois de responder às duas primeiras.</li>
<li><strong>E daí?</strong> Que importância isso tem, para o problema e para você?</li>
</ol>

<h3>Termos, proposições, argumentos</h3>
<ul>
<li><strong>Termo</strong>: uma palavra usada pelo autor com sentido preciso. Em Aristóteles, "substância" (<em>ousia</em>) não significa "material químico". Ao encontrar uma palavra-chave, pergunte: em que sentido o autor a usa aqui? Consulte o dicionário de filosofia — mas confira com o próprio texto.</li>
<li><strong>Proposição</strong>: o que o autor afirma ou nega. Muitas vezes está escondida em frases longas; reescreva-a com suas palavras.</li>
<li><strong>Argumento</strong>: a sequência de proposições pela qual o autor chega a uma conclusão. Procure palavras como "portanto", "logo", "porque", "pois", "segue-se que".</li>
</ul>

<h3>A regra de ouro: compreender antes de julgar</h3>
<p>A recomendação mais importante do livro de Adler é não criticar antes de poder dizer, com honestidade, "compreendo". Concordar, discordar ou suspender o juízo são respostas legítimas — mas só depois da compreensão, e sempre com razões ${tag('interpretacao')}. Esse princípio é o coração deste curso: <strong>compreender → definir → argumentar → investigar → comparar → criticar → sintetizar</strong>.</p>

<h3>Da frase ao argumento</h3>
<p>Comece separando as vozes. Num diálogo, identifique quem fala, a quem responde e que pergunta está em jogo. Numa questão da Suma, diferencie a objeção inicial, a resposta de Tomás e a réplica à objeção. Se você copiar a primeira proposição de uma questão sem registrar a seção, pode atribuir ao autor exatamente a posição que ele pretende refutar. Em um ensaio, marque quando o autor relata a opinião alheia, formula uma hipótese provisória ou apresenta sua própria conclusão. Essas operações precedem qualquer tentativa de classificar a obra como verdadeira ou falsa.</p>
<p>Depois, converta o trecho em proposições. Em vez de escrever somente “sabedoria”, escreva algo que possa ser discutido: “Sócrates atribui sua vantagem a reconhecer a própria ignorância nesse assunto”. Preserve o alcance da frase. “Nesse assunto” limita a tese e pode mudar o que conta como contraexemplo. Faça a mesma coisa com verbos de obrigação e possibilidade. “Pode ocorrer” e “deve ocorrer” têm consequências distintas. Registre ao lado a passagem que sustenta sua paráfrase, usando página, capítulo ou outra divisão que um colega consiga localizar.</p>
<p>Para reconstruir a inferência, procure uma conclusão e pergunte quais afirmações a sustentam. Se a conexão só funciona acrescentando uma premissa, marque-a como implícita e explique por que sua inclusão é plausível. Pode haver mais de uma reconstrução. Compare-as pela quantidade de passagens que explicam e pela coerência com o restante do trecho. Em seguida, distingua a solidez da conexão entre premissas e conclusão da verdade das premissas: um raciocínio pode ser válido e partir de uma afirmação falsa, ou partir de observações corretas e concluir mais do que elas permitem.</p>
<p>Faça um teste simples com a ficha de outro leitor. Peça a ele que localize a passagem sem ouvir sua explicação. Se ele encontrar o texto e reconstruir o argumento, a ficha já permite discussão pública. Se ele não souber se uma frase é citação, paráfrase ou hipótese sua, acrescente a indicação correspondente. Se vocês divergirem, cada um deve indicar um trecho favorável à sua leitura e um trecho que a dificulte. Essa comparação costuma esclarecer se a divergência está no sentido de um termo, na identificação da premissa ou na avaliação da tese.</p>
<h3>Da compreensão à crítica</h3>
<p>Depois de reconstruir a passagem, experimente três tipos de objeção. A primeira aponta uma premissa duvidosa. Se um autor afirma que todos os membros de uma comunidade conhecem certa lei, pergunte que evidência sustenta essa afirmação universal. A segunda mostra que a conclusão vai além das premissas. Se apenas alguns membros conhecem a lei, a proposição “todos a conhecem” continua por demonstrar. A terceira apresenta uma interpretação concorrente. Talvez o trecho trate das pessoas responsáveis por aplicar a lei, e não de toda a comunidade. Antes de decidir, leia as frases anteriores e posteriores para identificar a quem se refere o pronome ou a expressão geral.</p>
<p>Um contraexemplo deve atingir a tese na forma em que foi reconstruída. Imagine uma regra que afirma que toda leitura analítica começa pela identificação dos termos. Uma reconstrução mais cuidadosa pode mostrar que ela trata de etapas de um método, sem impor uma ordem rígida para a primeira passagem pelo texto. Descrever um leitor que começa pelo sumário só refutaria a versão rígida. Se o autor de fato defender essa versão, indique o trecho em que ela aparece e explique por que o caso é incompatível com ela.</p>
<p>Ao comparar livros, faça uma pergunta que ambos possam responder. “Que relação há entre saber e agir bem?” permite comparar textos que usam vocabulários diferentes, desde que a ficha preserve o sentido de cada termo. Registre numa coluna as respostas e, noutra, as razões dadas. Se um texto não tratar de parte da pergunta, escreva “o trecho consultado não responde a esta parte”. Uma lacuna no material examinado pede ampliar a leitura antes de concluir que o autor nunca tratou do assunto. Essa disciplina torna a síntese verificável e impede que uma semelhança de palavras passe por acordo entre teses.</p>
<h3>Ferramentas práticas</h3>
<ul>
<li><strong>Caderno de leitura</strong>: use o Caderno intelectual do aplicativo; vincule cada nota ao livro e à página.</li>
<li><strong>Marcações</strong>: sublinhe as proposições principais; numere os passos de um argumento na margem.</li>
<li><strong>Ficha por capítulo</strong>: pergunta central / termos / tese / argumento / dúvidas.</li>
<li><strong>Velocidade</strong>: em um texto difícil, meça seu ritmo pela capacidade de reconstruir a passagem e refazer a ficha. Ajuste a extensão do trecho à dificuldade e ao tempo disponível.</li>
</ul>`,
  vocabulario: [
    ['Leitura inspecional', 'Exame rápido para saber de que trata e como se organiza um livro.'],
    ['Leitura analítica', 'Leitura completa visando compreender o livro como o autor o entendeu.'],
    ['Leitura sintópica', 'Comparação de vários livros em torno de uma mesma questão.'],
    ['Termo', 'Palavra usada em sentido técnico preciso por um autor.'],
    ['Proposição', 'Afirmação ou negação que pode ser verdadeira ou falsa.'],
    ['Argumento', 'Conjunto de proposições em que uma (conclusão) é apoiada pelas outras (premissas).'],
  ],
  exemplos: `<p><strong>Aplicação à Apologia de Sócrates.</strong> Inspeção: é um discurso de defesa em tribunal, em três partes (defesa, proposta de pena, palavras finais). Pergunta central: por que Sócrates vive como vive e por que não abandonará a filosofia, mesmo diante da morte? Termo a esclarecer: "sabedoria" — no episódio do oráculo, Sócrates compara sua postura à de um homem reputado sábio. Na tradução de Benjamin Jowett, ele encontra uma vantagem limitada: diante daquilo que ignora, também deixa de presumir que sabe. A frase “Sócrates achava que ninguém sabe nada” é ampla demais para a passagem. Em seguida, observe que ele reconhece o saber técnico dos artesãos e critica a passagem injustificada desse saber a outros domínios. Localize as duas passagens e indique que generalização o segundo episódio impede.</p>`,
  contexto: `<p><em>How to Read a Book</em> foi publicado por Adler em 1940 e revisado com Charles Van Doren em 1972 ${tag('fato')}. Adler foi um dos idealizadores do programa de "Grandes Livros" nos Estados Unidos. A obra propõe hábitos para leitores que estudam de forma autônoma. No curso, eles serão retomados no fichamento e na comparação de textos. Uma leitura de estudo cumpre funções distintas conforme o gênero. O prefácio de um comentário pode anunciar a interpretação defendida pelo comentarista. Uma edição da <em>Apologia</em> inclui o discurso atribuído a Sócrates por Platão. O prólogo de um catecismo apresenta finalidade e organização de um documento doutrinal. A mesma ficha serve para localizar gênero, questão e tese, mas a evidência para cada resposta muda: em um diálogo, a distribuição das vozes é decisiva; no prólogo, títulos de seção e parágrafos numerados ajudam a identificar os objetivos. Ao comparar traduções, registre a edição. Um termo diferente pode resultar de uma escolha do tradutor, e essa diferença merece exame antes que você atribua divergência aos autores.</p>`,
  argumento: {
    titulo: 'Por que compreender antes de criticar', tag: 'argumento',
    premissas: ['Criticar uma tese é mostrar que ela é falsa, mal justificada ou incompleta.', 'Só se pode mostrar isso de uma tese que se identificou corretamente.', 'Identificar corretamente uma tese exige compreender o texto.'],
    conclusao: 'Logo, a crítica legítima pressupõe a compreensão.',
    nota: 'Argumento válido. A crítica sem compreensão costuma atacar uma versão distorcida da tese — o que, em lógica, chama-se falácia do espantalho (Degrau 3).'
  },
  objecoes: [
    { objecao: 'Ler "como o autor entendeu" é impossível; toda leitura é interpretação.', tag: 'debate',
      resposta: 'É verdade que toda leitura envolve interpretação, e a hermenêutica contemporânea discute isso a fundo (Módulo 15). Mas há interpretações mais e menos fiéis ao texto, e é possível corrigir uma leitura com o próprio texto. O ideal de compreender o autor funciona como norma, mesmo que nunca seja atingido perfeitamente.' },
    { objecao: 'Um leitor experiente reconhece a tese de imediato. A ficha só toma tempo.', tag: 'debate', resposta: 'Em um trecho simples, bastam uma paráfrase e um localizador. Use um registro mais detalhado quando a interpretação depender de uma voz, de um termo ambíguo ou de uma premissa implícita. Compare sua primeira impressão com a reconstrução: a diferença revela se a ficha teve função.' },
  ],
  aplicacao: `<p>Faça a leitura inspecional de um livro que você tem em casa (pode ser a sua Bíblia ou o Catecismo). Em quinze minutos, registre no Caderno: tipo de livro, assunto, divisão em partes, e uma pergunta central que você espera que ele responda. Em seguida, selecione um parágrafo e anote a página ou seção, uma paráfrase e duas razões que sustentem a tese. Se o parágrafo apenas anunciar um assunto, encontre um trecho que apresente razões e preserve a distinção na ficha. Marque qualquer premissa acrescentada por você. Por fim, apresente uma objeção e indique se ela atinge a tese, a evidência ou a passagem da premissa à conclusão.</p>`,
  fonte: {
    obra: 'Adler e Van Doren, Como Ler Livros, partes I e II (alternativa gratuita: Prólogo do Catecismo)', link: LINKS.cicPrologo,
    orientacao: `<p>Se tiver o livro, leia os capítulos sobre leitura inspecional e as regras da leitura analítica (primeira e segunda partes). Se não tiver, aplique o método desta aula ao Prólogo do Catecismo (§1–25), disponível gratuitamente no site do Vaticano (link abaixo).</p>`,
  },
  perguntas: [
    { p: 'Quais são os quatro níveis de leitura?', r: 'Elementar, inspecional, analítica e sintópica.' },
    { p: 'Por que fazer a leitura inspecional antes da analítica?', r: 'Para saber que tipo de texto é e como se organiza, evitando ler um gênero como se fosse outro.' },
    { p: 'Quando a crítica é legítima?', r: 'Depois de compreender o texto, e sempre com razões.' },
  ],
  exercicios: [
    { tipo: 'mc', enunciado: 'Comparar o que Platão, Aristóteles e Tomás dizem sobre a justiça é um exemplo de leitura:', opcoes: ['Elementar', 'Inspecional', 'Analítica', 'Sintópica'], correta: 3,
      explicacao: 'Sintópica: vários livros em torno da mesma questão.' },
    { tipo: 'mc', enunciado: 'Qual palavra mais provavelmente indica uma conclusão?', opcoes: ['Porque', 'Pois', 'Portanto', 'Visto que'], correta: 2,
      explicacao: '"Portanto" introduz conclusão; "porque", "pois" e "visto que" costumam introduzir premissas.' },
    { tipo: 'mc', enunciado: 'Um "termo", no sentido desta aula, é:', opcoes: ['Qualquer palavra difícil', 'Uma palavra usada pelo autor em sentido preciso', 'O fim de um capítulo', 'Uma conclusão'], correta: 1,
      explicacao: 'Termo é a palavra com sentido técnico definido pelo uso do autor.' },
    { tipo: 'mc', enunciado: 'Criticar uma tese que você não entendeu tende a produzir:', opcoes: ['Uma refutação forte', 'Uma falácia do espantalho', 'Um silogismo válido', 'Uma leitura sintópica'], correta: 1,
      explicacao: 'Atacar uma versão distorcida da tese é o espantalho.' },
    { tipo: 'disc', enunciado: 'Escolha um capítulo curto de qualquer livro sério que você tenha (ou o Prólogo do Catecismo) e preencha a ficha: pergunta central, três termos com seus sentidos, a tese principal e o argumento em premissas.',
      criterios: ['Pergunta central bem formulada', 'Termos definidos conforme o uso do autor', 'Tese reescrita com fidelidade', 'Argumento organizado em premissas e conclusão'] },
  ],
  resumo: ['Quatro níveis: elementar, inspecional, analítica, sintópica.', 'Inspecione antes de ler a fundo.', 'Identifique termos, proposições e argumentos.', 'Compreender antes de julgar.', 'Use fichas e o Caderno, com páginas.'],
  referencias: [
    { texto: 'Mortimer J. Adler e Charles Van Doren, Como Ler Livros (orig. 1940; ed. revista 1972).' },
    { texto: 'Platão, Apologia de Sócrates, episódio do oráculo e exame dos artesãos, tradução inglesa de Benjamin Jowett.', link: { url: 'https://classics.mit.edu/Plato/apology.html' } },
    { texto: 'Hilton Japiassú e Danilo Marcondes, Dicionário Básico de Filosofia (para consulta de termos).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Preencher uma ficha de leitura', 'Fazer a leitura inspecional de um livro'],
  revisao: [['Quatro níveis de leitura (Adler)', 'Elementar, inspecional, analítica, sintópica.'], ['Quatro perguntas ao texto', 'De que trata? O que diz e como? É verdadeiro? E daí?'], ['Regra de ouro', 'Compreender antes de criticar.']],
},
];
