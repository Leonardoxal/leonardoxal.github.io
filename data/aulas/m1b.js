// Módulo 1 — aulas 4 a 6 (conteúdo completo).
import { tag, LINKS } from '../fontes.js';

export const AULAS_M1B = [
{
  id: 'm1-4', titulo: 'Como ler o Catecismo', duracao: '60–90 min',
  aprendera: ['A estrutura do Catecismo em quatro partes', 'Como usar referências cruzadas, resumos e índices', 'A relação entre Catecismo e Compêndio', 'Como identificar o peso de autoridade de uma afirmação'],
  prereq: ['Aula 3: Bíblia, Tradição e Magistério'],
  explicacao: `
<h3>Por que aprender a ler um catecismo</h3>
<p>O Catecismo da Igreja Católica tem 2865 parágrafos numerados. Lido do começo ao fim, sem método, ele cansa e se esquece. Usado como ferramenta — com perguntas, referências e comparação de fontes —, torna-se o mapa mais confiável da doutrina católica. Esta aula ensina a usá-lo assim, e retoma o método de leitura ativa praticado no Degrau 0.</p>

<h3>O que é e de onde vem</h3>
<p>O Catecismo foi promulgado por João Paulo II em 11 de outubro de 1992, pela constituição apostólica <em>Fidei Depositum</em>; a edição típica latina, que serve de referência para as traduções, saiu em 1997 ${tag('fato')}. Na <em>Fidei Depositum</em>, o Papa o apresenta como norma segura para o ensino da fé ${tag('doutrina')}. Em 2005 foi publicado o <strong>Compêndio</strong>, com 598 perguntas e respostas, que resume o Catecismo e remete aos seus parágrafos ${tag('fato')}.</p>

<h3>As quatro partes</h3>
<p>Depois do Prólogo (§1–25), o Catecismo se divide em quatro partes, que correspondem a quatro dimensões da vida cristã:</p>
<ol>
<li><strong>A profissão da fé</strong> (§26–1065): o que se crê, seguindo o Credo.</li>
<li><strong>A celebração do mistério cristão</strong> (§1066–1690): a liturgia e os sete sacramentos.</li>
<li><strong>A vida em Cristo</strong> (§1691–2557): a moral, a lei, a graça e os dez mandamentos.</li>
<li><strong>A oração cristã</strong> (§2558–2865): a oração, com comentário ao Pai-Nosso.</li>
</ol>
<p>Uma forma de memorizar: <em>crer, celebrar, viver, rezar</em>. O próprio Prólogo explica esse plano (§13–17) ${tag('doutrina')}.</p>

<h3>Ferramentas internas</h3>
<ul>
<li><strong>Números de parágrafo.</strong> Cite sempre "CIC §150", não a página — as páginas mudam entre edições; os números, não.</li>
<li><strong>Referências cruzadas.</strong> Nas edições impressas, números à margem remetem a outros parágrafos sobre o mesmo tema. Siga-os: é assim que se vê a unidade da doutrina.</li>
<li><strong>"Resumindo".</strong> Cada seção termina com frases breves, úteis para revisão (por exemplo, §44–49 resumem o capítulo sobre o conhecimento de Deus).</li>
<li><strong>Letra miúda.</strong> Trechos em corpo menor trazem observações históricas, explicações ou citações de Padres e santos.</li>
<li><strong>Notas de rodapé.</strong> Indicam as fontes de cada afirmação: Escritura, concílios, documentos papais. Elas permitem localizar a origem de uma formulação. Avaliar sua autoridade exige também identificar o que o Catecismo ensina com ela e como a fonte original propõe o ensinamento.</li>
</ul>

<h3>Autoridade: o Catecismo não muda o peso de cada doutrina</h3>
<p>O Catecismo reúne doutrinas de pesos diferentes: dogmas definidos, ensinamentos definitivos, orientações pastorais. É comum entre teólogos a observação de que o fato de uma afirmação estar no Catecismo não lhe dá, por si, um grau de autoridade maior do que ela já tinha em sua fonte; por isso as notas de rodapé importam ${tag('interpretacao')}. Exemplo concreto: em 2018, o Papa Francisco aprovou nova redação do §2267, sobre a pena de morte ${tag('fato')}. Isso mostra que formulações sobre aplicação moral podem ser revistas; não se revê, por exemplo, o artigo sobre a Ressurreição.</p>

<h3>Um método em quatro passos</h3>
<ol>
<li><strong>Pergunta.</strong> Comece com uma pergunta precisa: "O que a Igreja ensina sobre a alma?"</li>
<li><strong>Localização.</strong> Use o índice analítico ou o Compêndio para achar os parágrafos (para a alma: CIC §362–368).</li>
<li><strong>Leitura com fontes.</strong> Leia os parágrafos, siga as referências cruzadas e confira as notas.</li>
<li><strong>Síntese.</strong> Escreva no Caderno, em três ou quatro frases, a resposta com os números dos parágrafos. Marque o que é dogma, o que é ensinamento e o que é explicação.</li>
</ol>
<h3>O Catecismo como mapa de formação</h3><p>O Catecismo da Igreja Católica reúne e apresenta o ensino da Igreja de maneira orgânica. Isso não significa que cada parágrafo tenha a mesma finalidade. Há sínteses de doutrina, passagens de explicação, citações bíblicas e referências a documentos anteriores. Uma leitura rigorosa pergunta sempre qual é o tema, em que parte do plano ele se encontra e quais fontes fundamentam a afirmação. O aluno que apenas localiza uma palavra no índice pode encontrar um parágrafo pertinente sem perceber seu contexto. Por isso a consulta deve incluir também os títulos vizinhos, as referências cruzadas e o desenvolvimento da seção. O Catecismo é ponto de entrada para o estudo e não substitui automaticamente todas as fontes que cita. ${tag('doutrina')}</p>
<h3>As quatro partes formam uma arquitetura</h3><p>A divisão entre profissão da fé, celebração, vida moral e oração não deve ser aprendida como quatro gavetas independentes. Um conteúdo sobre a Eucaristia, por exemplo, pertence de modo direto à celebração dos sacramentos, mas também se relaciona com a fé em Cristo e com a vida moral do cristão. Um tema sobre oração pode remeter ao modo de compreender a filiação divina. Ao consultar o índice, identifique em primeiro lugar a parte mais apropriada; em seguida, procure outras passagens por meio das referências cruzadas. Essa metodologia ensina a reconhecer relações sem misturar conceitos. O Prólogo, em CIC 13 a 17, apresenta o plano geral do Catecismo. A tarefa do estudante é explicá-lo e aplicar sua lógica em perguntas novas. ${tag('argumento')}</p>
<h3>Localizar uma resposta não é compreendê-la</h3><p>Imagine que o estudante encontre o parágrafo que fala da consciência e copie uma frase como resposta. O texto copiado pode estar correto, mas isso não demonstra que ele distingue consciência, liberdade, ato voluntário e responsabilidade moral. A compreensão começa quando se explica o enunciado, se define seu vocabulário e se mostra sua relação com outros ensinamentos. Por isso toda consulta deve terminar com uma síntese própria, acompanhada da referência exata. Em seguida, formule uma objeção ou um exemplo que teste o conceito. Se a resposta não resistir à aplicação, é sinal de que a leitura ainda não produziu domínio. O mesmo método vale para documentos jurídicos, textos filosóficos e manuais científicos. ${tag('argumento')}</p>
<h3>Como identificar o peso de uma afirmação</h3><p>O Catecismo reúne ensinamentos de diferentes níveis e tipos. Uma definição dogmática, uma disciplina e uma explicação teológica não devem ser tratadas como se fossem equivalentes. A presença de uma frase no Catecismo não dispensa o exame das referências, do gênero do documento citado e do que a Igreja pretende ensinar naquele caso. A investigação começa por delimitar a proposição: o que exatamente está sendo afirmado? Depois localize sua fundamentação na Escritura, no Magistério ou em uma tradição teológica. Não atribua grau de autoridade sem verificação. Uma classificação provisória é preferível a afirmar infalibilidade sem base. Os capítulos sobre a Revelação e a autoridade do Magistério, já estudados nas aulas anteriores, devem orientar essa leitura. ${tag('doutrina')}</p>
<h3>A leitura das notas e das referências cruzadas</h3><p>As notas de rodapé permitem identificar parte das fontes que o texto utiliza. Entretanto, uma referência não demonstra sozinha que a passagem citada ensine tudo aquilo que alguém lhe atribuiu. É necessário localizar o documento e ler seu contexto imediato. Quando o Catecismo faz referência a um concílio, por exemplo, procure o texto conciliar e determine se ele oferece uma definição, uma exposição pastoral ou um desenvolvimento argumentativo. As referências cruzadas ajudam a encontrar outros parágrafos que ampliam o tema. Faça uma lista das remissões e pergunte qual aspecto cada uma acrescenta. Esse trabalho forma competência bibliográfica e reduz o risco de transformar um fragmento isolado em prova de uma tese muito mais ampla. ${tag('argumento')}</p>
<h3>Catecismo e Compêndio: funções diferentes</h3><p>O Compêndio apresenta uma síntese em perguntas e respostas. Essa forma favorece a consulta e a revisão, mas sua brevidade também exige cautela. Uma resposta curta pode indicar o núcleo do tema sem desenvolver as distinções necessárias para uma questão difícil. A orientação de estudo deve ser: formular uma pergunta, consultar o Compêndio quando útil, localizar os parágrafos correspondentes no Catecismo e, quando exigido, avançar até os documentos citados. O estudante deve conseguir justificar qual fonte usou para cada conclusão. Não transforme a facilidade de memorizar uma resposta em prova de domínio. A memorização pode ser legítima, desde que acompanhada de compreensão e aplicação. ${tag('argumento')}</p>
<h3>Edição, tradução e numeração</h3><p>Uma referência acadêmica precisa permitir que outro leitor encontre a passagem. No caso do Catecismo, cite o número do parágrafo e identifique a edição quando o argumento depender de sua redação. O exemplo do §2267 mostra por que o mesmo número pode localizar textos de épocas distintas. Entretanto, as traduções podem variar em escolhas terminológicas. Se uma discussão depender de uma palavra específica, identifique a língua e a edição utilizadas e compare com a edição típica quando necessário. Não invente uma tradução a partir da memória. Um leitor pode reproduzir corretamente o argumento geral de um parágrafo e ainda precisar conferir sua formulação exata antes de incluí-la entre aspas. A distinção entre paráfrase e citação literal deve permanecer visível no Caderno. ${tag('fato')}</p>
<h3>Como tratar revisões e mudanças</h3><p>A redação do Catecismo pode ter ajustes e revisões autorizados. Um estudante não deve concluir simplesmente que todo ensinamento tem o mesmo grau de mutabilidade, nem que nenhuma formulação histórica poderia ser desenvolvida. A análise precisa separar conteúdo doutrinal, aplicação moral, disciplina e redação editorial. Quando houver versões diferentes de um parágrafo, registre o texto, sua data, a fonte oficial da mudança e a questão precisa em debate. Só depois formule conclusões. A revisão do parágrafo 2267 sobre a pena de morte constitui um caso de estudo que exige essa atenção. Não reduza toda a controvérsia a uma frase; examine os documentos pertinentes e os tipos de ensinamento envolvidos. ${tag('debate')}</p>
<h3>Construir um fichamento realmente verificável</h3><p>Um bom fichamento contém a pergunta inicial, o parágrafo consultado, a ideia principal em palavras próprias, as referências que a sustentam e uma dúvida que permaneceu. Pode acrescentar uma objeção e uma comparação com outra obra. O registro não precisa ser excessivamente longo; precisa ser preciso. Diferencie o que a fonte ensina da interpretação que você propõe. Quando o estudante consultar um tema pela segunda vez, deverá encontrar no Caderno a pergunta e o caminho da investigação, não apenas uma frase solta. Essa prática produz memória organizada e prepara os trabalhos avançados de Teologia, Filosofia e História que utilizarão fontes documentais muito mais extensas. ${tag('argumento')}</p>
<h3>Procedimento de pesquisa e verificação</h3><p>Escolha uma questão concreta, por exemplo a relação entre fé e razão. Localize CIC 159 e leia a seção em que está inserido. Registre a afirmação central com suas próprias palavras. Siga as referências citadas e observe se tratam da mesma questão ou de algum aspecto complementar. Compare com a aula sobre Revelação e razão para identificar o que já foi aprendido. Depois formule uma objeção racionalmente séria e responda sem atribuir à fonte afirmações que ela não faz. Por fim, anote quais dados históricos ou filológicos ainda precisam de conferência. O método completo combina localização, interpretação, comparação, argumentação e revisão. ${tag('argumento')}</p>
`,
  vocabulario: [
    ['Constituição apostólica', 'Documento papal solene; a Fidei Depositum promulgou o Catecismo (1992).'],
    ['Edição típica', 'Texto latino oficial de referência (1997) a partir do qual se fazem as traduções.'],
    ['Compêndio', 'Síntese do Catecismo em 598 perguntas e respostas (2005).'],
    ['Referência cruzada', 'Remissão a outros parágrafos sobre o mesmo tema.'],
    ['"Resumindo"', 'Frases-síntese ao fim de cada seção do Catecismo.'],
  ],
  exemplos: `<p><strong>Pergunta:</strong> "A fé é contrária à ciência?" <strong>Localização:</strong> índice → "fé e ciência" → §159. <strong>Leitura:</strong> §159 remete a Gaudium et Spes 36 e ao Vaticano I. <strong>Síntese:</strong> "Segundo o CIC §159, fé e razão não podem se contradizer de verdade porque têm o mesmo autor; a pesquisa honesta não se opõe à fé (doutrina)."</p>
<p><strong>Exemplo 2 — consciência:</strong> localize CIC 1776 e leia o parágrafo inteiro. Escreva uma síntese sem copiar a frase principal; depois identifique uma referência próxima que ajude a definir responsabilidade moral. <strong>Exemplo 3 — revelações privadas:</strong> localize CIC 67, compare com CIC 66 e explique por que a distinção importa. <strong>Exemplo 4 — estudo crítico:</strong> encontre uma afirmação atribuída ao Catecismo em uma postagem, procure o parágrafo exato e assinale se a postagem fez uma citação fiel, uma paráfrase ou uma extrapolação. ${tag('argumento')}</p>
`,
  contexto: `<p>Catecismos existem desde a Antiguidade (as catequeses de Cirilo de Jerusalém, no século IV). Após o Concílio de Trento foi publicado o Catecismo Romano (1566), destinado aos párocos. O atual foi pedido pelo Sínodo extraordinário dos Bispos de 1985 e redigido por uma comissão presidida pelo cardeal Joseph Ratzinger ${tag('fato')}.</p>
<p>Os catecismos cristãos possuem uma história anterior à edição de 1992. Textos catequéticos antigos, como as catequeses associadas a Cirilo de Jerusalém, respondem às necessidades formativas de suas comunidades; o Catecismo Romano, publicado após o Concílio de Trento, tinha destinatários e finalidade editorial próprios. O atual Catecismo foi promulgado por João Paulo II e é estruturado para apresentar de maneira orgânica o ensinamento da Igreja. O estudante deve distinguir uma data comprovada em documento oficial da interpretação que atribui a essa publicação determinada consequência histórica. Uma edição moderna não torna desnecessária a leitura das fontes anteriores. Ela fornece um ponto de entrada para investigar sua relação com a Escritura, os concílios e a tradição teológica. ${tag('fato')}</p>
`,
  argumento: {
    titulo: 'Por que citar o parágrafo e a fonte, e não só "o Catecismo diz"', tag: 'argumento',
    premissas: ['Afirmações do Catecismo têm pesos de autoridade diferentes, que dependem de suas fontes.', 'O peso de uma afirmação importa para saber se ela é de fé, ensinamento definitivo ou orientação.', 'O parágrafo e suas notas localizam a proposição e suas fontes. O grau de autoridade requer examinar também o objeto e o modo de proposição do ensinamento.'],
    conclusao: 'Logo, para usar o Catecismo com rigor é preciso citar o parágrafo e conferir suas fontes.',
    nota: 'Argumento metodológico, válido e de premissas verificáveis. Aplica-se também a qualquer obra de referência.'
  },
  objecoes: [
    { objecao: 'Se o Catecismo é uma fonte confiável, verificar suas referências seria perda de tempo.', tag: 'debate', resposta: 'Uma fonte de síntese não elimina a necessidade de leitura contextual, principalmente quando a pergunta é histórica, envolve diferentes graus de autoridade ou depende da formulação exata de uma passagem. A consulta às referências é parte do aprendizado e não uma declaração de desconfiança genérica.' },
    { objecao: 'O Catecismo é um resumo; quem quer rigor deveria ir direto às fontes.', tag: 'debate',
      resposta: 'Para o iniciante, o Catecismo funciona como mapa: indica quais fontes ler. Ir às fontes é o passo seguinte, que o próprio método desta aula exige pelas notas de rodapé.' },
  ],
  aplicacao: `<p>Escolha uma pergunta (sugestões: "O que é a graça?", "Quantos são os sacramentos?", "O que é a consciência?"). Aplique os quatro passos e registre no Caderno a resposta com os números dos parágrafos. Dica: graça → §1996–2005; sacramentos → §1113; consciência → §1776–1802.</p>
<p><strong>Fichamento de fonte:</strong> selecione uma pergunta sobre um sacramento ou virtude. Registre a questão, o parágrafo encontrado, o assunto da seção, uma paráfrase fiel e duas referências cruzadas quando disponíveis. Identifique depois uma dúvida não respondida diretamente. Escolha uma objeção e explique a diferença entre discutir a interpretação de um documento e discutir seu grau de autoridade. Não afirme ter conferido uma fonte que não abriu. Guarde no Caderno o caminho completo da pesquisa, para que ele possa ser verificado ou revisado mais tarde. ${tag('argumento')}</p>
`,
  fonte: {
    obra: 'Catecismo, Prólogo §1–25 (especialmente §11–17)', link: LINKS.cicPrologo,
    orientacao: `<p>Leia os §11–17 e anote: (a) a quem o Catecismo se destina; (b) qual o plano das quatro partes; (c) por que o texto fala em "pilares". Depois abra o Compêndio e compare as perguntas 1–10 com os §27–73 do Catecismo.</p>`,
  },
  perguntas: [
    { p: 'Quais são as quatro partes do Catecismo?', r: 'Profissão da fé, celebração do mistério cristão, vida em Cristo e oração cristã.' },
    { p: 'Por que citar o parágrafo e não a página?', r: 'Os números de parágrafo são iguais em todas as edições; as páginas não.' },
    { p: 'O que indicam as notas de rodapé?', r: 'As fontes da afirmação (Escritura, concílios, documentos), que permitem avaliar seu peso.' },
  ],
  exercicios: [
    { tipo: 'mc', enunciado: 'A moral cristã e os dez mandamentos estão em qual parte do Catecismo?', opcoes: ['Primeira', 'Segunda', 'Terceira', 'Quarta'], correta: 2,
      explicacao: 'A terceira parte, "A vida em Cristo" (§1691–2557).' },
    { tipo: 'mc', enunciado: 'O Catecismo foi promulgado em:', opcoes: ['1965', '1992', '2005', '1870'], correta: 1,
      explicacao: '1992, pela Fidei Depositum. 1965 é o fim do Vaticano II; 2005, o Compêndio; 1870, o Vaticano I.' },
    { tipo: 'mc', enunciado: 'Qual o primeiro passo do método de consulta proposto?', opcoes: ['Ler o Catecismo inteiro', 'Formular uma pergunta precisa', 'Decorar os "Resumindo"', 'Procurar em sites de opinião'], correta: 1,
      explicacao: 'Sem pergunta, a consulta vira leitura dispersa. A pergunta orienta a busca.' },
    { tipo: 'mc', enunciado: 'A revisão do §2267 (2018) mostra que:', opcoes: ['Dogmas mudam', 'Formulações sobre aplicação moral podem ser revistas', 'O Catecismo não tem autoridade', 'O Compêndio substitui o Catecismo'], correta: 1,
      explicacao: 'O caso mostra a diferença de peso entre doutrinas: a revisão atingiu um juízo sobre aplicação moral, não um dogma.' },
    { tipo: 'disc', enunciado: 'Aplique o método dos quatro passos a uma pergunta à sua escolha e apresente a síntese final com os números de parágrafo, indicando o grau de autoridade de cada afirmação, quando possível.',
      criterios: ['Pergunta precisa', 'Parágrafos corretos', 'Síntese fiel ao texto', 'Distingue graus de autoridade ou explica por que não conseguiu'] },
  ],
  resumo: ['Catecismo: 1992 (Fidei Depositum); edição típica latina 1997; Compêndio 2005 (598 perguntas).', 'Quatro partes: crer, celebrar, viver, rezar.', 'Cite sempre o número do parágrafo.', 'Notas de rodapé indicam fontes e peso de autoridade.', 'Método: pergunta → localização → leitura com fontes → síntese.'],
  referencias: [
    { texto: 'Catecismo da Igreja Católica, Prólogo, §1–25.', link: LINKS.cicPrologo },
    { texto: 'Compêndio do Catecismo da Igreja Católica (2005).', link: LINKS.compendio },
    { texto: 'Índice do Catecismo em português (vatican.va).', link: LINKS.cicIndice },
    { texto: 'João Paulo II, Fidei Depositum, n. 4, valor doutrinal do Catecismo.', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/apost_constitutions/documents/hf_jp-ii_apc_19921011_fidei-depositum.html' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Fazer o exercício do método', 'Ler o Prólogo §11–17'],
  revisao: [['Quatro partes do Catecismo', 'Profissão da fé; celebração; vida em Cristo; oração (crer, celebrar, viver, rezar).'], ['Método de consulta', 'Pergunta → localização → leitura com fontes → síntese com §.'], ['Compêndio', '2005, 598 perguntas e respostas.']],
},

{
  id: 'm1-5', titulo: 'O Credo e os fundamentos da fé', duracao: '90–120 min',
  aprendera: ['Explicar a função batismal e comunitária de um símbolo da fé', 'Comparar a origem e a formulação dos dois credos principais', 'Interpretar a estrutura trinitária sem dividir as obras de Deus entre as Pessoas', 'Distinguir natureza e pessoa, geração e criação, encarnação e redenção', 'Justificar uma interpretação de um artigo com referências verificáveis ao Catecismo'],
  prereq: ['Aula 4: Como ler o Catecismo'],
  explicacao: `
<h3>Um texto para reconhecer-se</h3>
<p>Como pode um texto breve orientar o estudo de uma doutrina tão extensa? O Credo condensa o essencial da fé e fornece a estrutura da primeira parte do Catecismo. Não substitui a Escritura nem encerra todas as explicações teológicas. Funciona como uma síntese normativa: suas afirmações delimitam o que a Igreja confessa e orientam perguntas que exigirão desenvolvimento. Nesta aula, o problema central é compreender como essa síntese une linguagem, história, culto e conteúdo doutrinal.</p>

<h3>"Símbolo"</h3>
<p>O Catecismo explica (§188) que a palavra grega <em>symbolon</em> designava a metade de um objeto partido, apresentada como sinal de reconhecimento: as duas metades se encaixavam e confirmavam a identidade. O Credo é assim: o sinal pelo qual os fiéis se reconhecem na mesma fé ${tag('doutrina')}. Também se chama "profissão de fé" e "Credo", da primeira palavra latina: <em>Credo</em>, "creio".</p>

<h3>Dois credos principais</h3>
<ul>
<li><strong>Símbolo dos Apóstolos</strong>: o antigo símbolo batismal da Igreja de Roma; é considerado o resumo fiel da fé dos Apóstolos (CIC §194) ${tag('doutrina')}. Essa designação exprime a fidelidade apostólica de seu conteúdo; não prova que cada apóstolo tenha redigido uma frase. A datação de suas diferentes formas requer documentação histórica própria; não deve ser deduzida apenas do título.</li>
<li><strong>Símbolo Niceno-Constantinopolitano</strong>: proveniente dos dois primeiros concílios ecumênicos, Niceia (325) e Constantinopla (381); reconhecido como símbolo comum às grandes Igrejas do Oriente e do Ocidente (CIC §195). Nas versões litúrgicas há diferenças de redação. Compare o §195 com o §247: o segundo documenta a ausência do <em>Filioque</em> no símbolo de 381 e a adoção posterior da fórmula na liturgia latina ${tag('doutrina')}. É mais longo porque responde a controvérsias da época sobre a divindade do Filho e do Espírito Santo ${tag('fato')}.</li>
</ul>

<h3>A estrutura trinitária</h3>
<p>O Credo divide-se em três partes (CIC §190): a primeira fala do <strong>Pai</strong> e da obra da criação; a segunda, do <strong>Filho</strong> e do mistério da redenção; a terceira, do <strong>Espírito Santo</strong>, fonte da santificação ${tag('doutrina')}. A tradição conta doze artigos no Símbolo dos Apóstolos (CIC §191) ${tag('doutrina')}.</p>

<h3>O vocabulário que você precisa dominar</h3>
<p>Cada termo abaixo é explicado de forma simples e com o lugar exato no Catecismo. Você os aprofundará nas aulas 6 a 10.</p>
<ul>
<li><strong>Trindade</strong> (§232–267): um só Deus em três Pessoas distintas — Pai, Filho e Espírito Santo. Não três deuses, nem um Deus com três "máscaras": as Pessoas são realmente distintas entre si e são um só Deus (§253–255) ${tag('doutrina')}. É mistério em sentido estrito (§237).</li>
<li><strong>Criação</strong> (§279–324): Deus cria tudo do nada (<em>ex nihilo</em>), livremente, não por necessidade (§295–298) ${tag('doutrina')}. Note: isso não é uma tese sobre o mecanismo físico das origens, campo da ciência (§283–284).</li>
<li><strong>Encarnação</strong> (§456–483): o Filho eterno de Deus assumiu a natureza humana; Jesus Cristo é verdadeiro Deus e verdadeiro homem, uma só Pessoa em duas naturezas (§464–469; Concílio de Calcedônia, 451) ${tag('doutrina')}.</li>
<li><strong>Redenção</strong> (§571–682): pela sua morte e ressurreição, Cristo liberta do pecado e reconcilia com Deus ${tag('doutrina')}.</li>
<li><strong>Graça</strong> (§1996–2005): favor e auxílio gratuito de Deus; participação na vida divina ${tag('doutrina')}.</li>
<li><strong>Igreja e sacramentos</strong> (§748–975; §1113): a Igreja é una, santa, católica e apostólica; os sacramentos são sete ${tag('doutrina')}.</li>
<li><strong>Escatologia</strong> (§988–1060): do grego <em>eschata</em>, "as últimas coisas": ressurreição da carne, juízo, vida eterna ${tag('doutrina')}.</li>
</ul>

<h3>Como ler cada artigo</h3>
<p>Para cada artigo, pergunte: (1) o que afirma? (2) qual sua função batismal ou sua relação com uma controvérsia documentada? (3) onde está no Catecismo? Nem toda frase nasceu como resposta a uma heresia. A história ajuda a entender a precisão de determinadas expressões: em Niceia, a consubstancialidade do Filho foi confessada contra sua redução à condição de criatura (CIC §242 e §465) ${tag('fato')}.</p>

<h3>Profissão pessoal e linguagem comum</h3>
<p>Recitar uma fórmula não dispensa a adesão pessoal. Há diferença entre conhecer o significado de uma proposição, julgá-la verdadeira e comprometer-se com aquilo que ela confessa. Um historiador pode explicar corretamente o Credo sem professá-lo. Um fiel pode professá-lo sinceramente e ainda precisar estudar seu vocabulário. Para a avaliação acadêmica, é necessário demonstrar compreensão e fidelidade ao documento, sem confundir essa demonstração com um julgamento sobre a vida interior do estudante. O exercício de leitura deve separar três perguntas: o que o texto diz, quais razões são apresentadas para sustentá-lo e como quem o professa orienta a própria vida a partir dele. Essa distinção permite discutir objeções sem tratar desconhecimento terminológico como descrença e sem tratar repetição verbal como domínio intelectual.</p>

<h3>Natureza e pessoa: duas perguntas diferentes</h3>
<p>O vocabulário trinitário exige disciplina. A natureza responde aqui pelo ser divino em sua unidade; pessoa designa a distinção real entre Pai, Filho e Espírito Santo, conforme CIC §252–255. Não se trata de três exemplares de uma espécie chamada divindade. Tampouco são três máscaras de um único sujeito que alterna papéis. A unidade da natureza e a distinção das Pessoas devem permanecer juntas. A resposta à objeção de contradição começa por esclarecer em que sentido se conta um e em que sentido se conta três. Isso remove uma confusão lógica inicial; não constitui uma demonstração racional da Trindade, que é mistério revelado, segundo CIC §237. ${tag('doutrina')}</p>

<h3>A ordem do Credo não divide o agir divino</h3>
<p>Associar o Pai à criação, o Filho à redenção e o Espírito à santificação ajuda a reconhecer a organização do texto. Seria incorreto concluir que cada Pessoa executa uma tarefa independente. A ação divina é comum às três Pessoas, sem suprimir suas propriedades e missões pessoais; somente o Filho se encarna (CIC §258 e §461). A estrutura do Credo deve ser lida com essa unidade em vista. Um esquema de três colunas é uma ferramenta de estudo, não um retrato de três agentes separados. Ao elaborar o esquema, acrescente uma observação que impeça essa interpretação equivocada. ${tag('doutrina')}</p>

<h3>Gerar não significa fabricar</h3>
<p>A distinção entre geração do Filho e criação das criaturas é decisiva. O Filho não começa a existir como produto de uma fabricação divina. Sua geração é eterna; sua consubstancialidade afirma que é verdadeiramente Deus (CIC §242). Por isso não se deve imaginar um intervalo no qual o Pai estivesse sem o Filho. A leitura conceitual precisa impedir que uma palavra familiar imponha ao texto um significado inadequado. Quando se encontra uma dificuldade, o procedimento é definir o termo no documento e testar a interpretação contra as demais afirmações, em vez de substituir o termo técnico por uma imagem cotidiana. ${tag('doutrina')}</p>

<h3>Criação e explicação científica</h3>
<p>A criação do nada afirma que Deus não depende de uma matéria anterior para criar (CIC §296–298). Não descreve um processo físico realizado dentro de um espaço vazio já existente. Confundir esses planos transforma uma afirmação sobre a dependência radical do ser em uma hipótese concorrente de um modelo cosmológico. A distinção tampouco autoriza declarar compatível qualquer interpretação científica com qualquer formulação religiosa: é preciso examinar proposições concretas. Para esta etapa, basta identificar a pergunta que cada explicação pretende responder. Nas aulas posteriores, o estudante deverá reconstruir os argumentos pertinentes e reconhecer os limites de sua própria competência em física ou metafísica. ${tag('doutrina')}</p>

<h3>Encarnação, redenção e realidade humana</h3>
<p>A encarnação significa que o Filho assume uma natureza humana; não que abandona a divindade ou se converte numa mistura. A formulação de Calcedônia, apresentada em CIC §467, protege a unidade pessoal de Cristo e a integridade de suas duas naturezas. Essa distinção permite compreender por que a humanidade de Jesus não é uma aparência descartável. A redenção deve ser estudada a partir de sua vida, morte e ressurreição, sem reduzir a cruz a um acidente sem significado nem a ressurreição a uma simples lembrança dos discípulos (CIC §571 e §638–647). Os planos histórico e teológico estão relacionados, mas não são intercambiáveis: identificar um governante mencionado no Credo e explicar a eficácia salvífica da Páscoa requerem tipos diferentes de investigação. ${tag('doutrina')}</p>

<h3>Espírito, Igreja e esperança</h3>
<p>O terceiro conjunto de artigos não é um apêndice sobre assuntos desconexos. Convida a investigar como a salvação é comunicada e para que fim. O Espírito Santo é Pessoa divina; a Igreja é criatura e comunidade convocada por Deus, não uma quarta Pessoa da Trindade. A fé na Igreja deve ser compreendida nessa diferença (CIC §750). A esperança na ressurreição também não equivale apenas à sobrevivência de uma recordação. Ela diz respeito à pessoa humana e à transformação de sua condição corporal (CIC §988–1019). Ao comparar os artigos, procure a relação entre comunhão presente e cumprimento futuro, sem pretender extrair de uma frase todas as respostas sobre os acontecimentos finais. ${tag('doutrina')}</p>

<h3>Da profissão à vida sacramental</h3>
<p>O Credo orienta a leitura da vida litúrgica: aquilo que a Igreja professa está relacionado ao que celebra. Os sacramentos comunicam a graça e se vinculam ao mistério pascal; não são apenas símbolos de pertença sociológica (CIC §1113–1131). A graça é dom gratuito de Deus, não uma recompensa produzida por desempenho intelectual ou um objeto manipulável (CIC §1996–2001). Esse vínculo explica por que uma formação teológica não termina na memorização de definições. A leitura deve abrir questões sobre celebração, ação e oração, preservando a diferença entre compreender academicamente um ensinamento e viver a realidade que ele descreve. ${tag('doutrina')}</p>

<h3>Comparação documental com limites claros</h3>
<p>Coloque os dois símbolos lado a lado e escolha um único tema para comparar. Registre a formulação de cada texto, descreva a diferença e procure o comentário correspondente no Catecismo. Uma expressão mais desenvolvida não implica automaticamente que a fé anterior fosse oposta à posterior. Também não se pode resolver toda controvérsia histórica apenas afirmando continuidade. A conclusão deve ter a extensão de suas evidências. Uma comparação sobre o Filho pode mostrar maior explicitação terminológica; não prova, sozinha, quem redigiu cada passagem ou quais interesses moveram todos os participantes de um concílio. Aprender a limitar uma conclusão é parte do rigor acadêmico, sobretudo quando o documento também é objeto de adesão religiosa.</p>`,
  vocabulario: [
    ['Símbolo', 'Sinal de reconhecimento; o Credo enquanto expressão comum da fé (CIC §188).'],
    ['Pessoa (na Trindade)', 'Cada um dos três — Pai, Filho, Espírito — realmente distintos pelas relações de origem, sendo um só Deus.'],
    ['Consubstancial', '"Da mesma substância": o Filho tem a mesma natureza divina do Pai (Niceia, 325).'],
    ['Encarnação', 'O Filho de Deus assume a natureza humana.'],
    ['Ex nihilo', '"A partir do nada": criação sem matéria preexistente.'],
    ['Escatologia', 'Doutrina das últimas coisas.'],
    ['Arianismo', 'Tese de Ário (séc. IV): o Filho seria criatura; rejeitada em Niceia.'],
  ],
  exemplos: `<p><strong>Erro comum 1:</strong> "O Espírito Santo é uma força de Deus." O Credo o confessa como "Senhor que dá a vida", adorado e glorificado com o Pai e o Filho — uma Pessoa, não uma força.</p>
<p><strong>Erro comum 2:</strong> "Jesus é metade Deus, metade homem." Calcedônia ensina: verdadeiro Deus e verdadeiro homem, sem confusão nem divisão das naturezas.</p>
<p><strong>Exemplo de comparação:</strong> um estudante encontra a palavra consubstancial no símbolo conciliar e conclui que o Filho pertence a uma categoria inferior ao Pai porque é gerado. O problema está em importar o sentido temporal da geração humana. Ele deve reler CIC §242, identificar a eternidade da geração e reescrever sua interpretação. <strong>Exemplo de transferência:</strong> outro estudante desenha três círculos para representar as Pessoas e reparte entre eles criação, redenção e santificação. O desenho só é admissível como indicação da ordem do Credo se vier acompanhado da ressalva sobre a unidade do agir divino, em CIC §258. Sem ela, a imagem ensina uma separação que a doutrina rejeita.</p>`,
  contexto: `<p>Os símbolos devem ser situados na catequese e no Batismo, além das controvérsias conciliares. CIC §186 e §189 descreve a transmissão da fé em fórmulas e sua articulação batismal. A função de reconhecimento comunitário precede, portanto, a leitura do Credo como uma simples lista de respostas a erros. O Símbolo dos Apóstolos remete à tradição batismal romana; o Niceno-Constantinopolitano recebe sua autoridade dos concílios de 325 e 381, conforme CIC §194–195. ${tag('fato')}</p>
<p>No estudo do século IV, é necessário distinguir o conteúdo das definições, os debates que as antecederam e as condições institucionais de sua recepção. Uma fórmula conciliar não fornece por si uma história completa do Império. Para a primeira leitura, o Catecismo permite localizar o problema doutrinal; uma investigação histórica posterior deverá confrontar os documentos e a bibliografia especializada. A questão do <em>Filioque</em> exige também distinguir o símbolo de 381 de seu uso latino posterior. CIC §247 registra essa diferença, e §248 apresenta a relação entre as formulações oriental e ocidental na perspectiva católica. Não se deve atribuir retrospectivamente a Niceia toda a redação litúrgica latina atual nem reduzir o desacordo com os ortodoxos a uma dificuldade meramente verbal. ${tag('fato')}</p>`,
  argumento: {
    titulo: 'Por que a identidade do Salvador importa? Reconstrução didática', tag: 'argumento',
    premissas: ['A salvação consiste em ser unido a Deus.', 'Só Deus pode unir a criatura a Deus.', 'Quem salva é o Filho.'],
    conclusao: 'Logo, o Filho é Deus, e não criatura.',
    nota: 'Argumento teológico didático, não citação de Atanásio nem transcrição dos debates de Niceia. A premissa 2 exige defesa: não basta excluir a ação de uma criatura como instrumento; é preciso justificar por que o Salvador comunica a própria vida divina. A conclusão sobre o Filho não demonstra, sozinha, toda a doutrina trinitária.'
  },
  objecoes: [
    { objecao: 'A Trindade é contraditória: três não pode ser um.', tag: 'debate',
      resposta: 'A doutrina não afirma "três deuses são um deus" nem "três pessoas são uma pessoa", o que seria contradição. Afirma uma natureza e três pessoas: o "um" e o "três" referem-se a aspectos diferentes. Filósofos discutem até hoje como formular isso com precisão lógica; a Igreja ensina que o mistério excede a razão sem contradizê-la.' },
    { objecao: 'Os credos são invenções políticas do Império Romano.', tag: 'debate',
      resposta: 'Houve participação imperial na convocação dos concílios — isso é fato histórico. Mas os documentos mostram longos debates teológicos baseados na Escritura e na tradição anterior. A historiografia discute o peso relativo dos fatores; reduzir tudo à política é uma tese que precisa ser demonstrada, não suposta.' },
  ],
  aplicacao: `<p>Abra os dois símbolos no Catecismo e faça um quadro de três colunas: artigo selecionado, significado em palavras próprias e parágrafo que sustenta a explicação. Compare um artigo sobre o Filho e outro sobre o Espírito. Identifique o que o texto afirma e uma interpretação que ele exclui. Ao organizar as três partes, registre a unidade das obras divinas, evitando distribuir tarefas independentes entre as Pessoas. Por fim, examine a afirmação inédita: se o Credo não enumera os sete sacramentos, eles seriam irrelevantes para a fé. Responda distinguindo síntese e exposição completa, usando CIC §1113. Submeta sua resposta à rubrica da discursiva e registre uma dificuldade que ainda exige pesquisa.</p>`,
  fonte: {
    obra: 'Catecismo, §185–197 (os símbolos da fé)', link: LINKS.cicSimbolos,
    orientacao: `<p>Leia os §185–197. Responda no Caderno: (a) por que o Credo se chama "símbolo"? (b) Qual a diferença de origem entre os dois símbolos principais? (c) O que significa, segundo o §197, recitar o Credo com fé? Depois abra o índice da Primeira Parte e veja como os capítulos seguem as três partes do Credo. Leia ainda o §247 e explique como uma confissão comum pode ter versões litúrgicas diferentes. Separe a observação textual sobre a palavra acrescentada da questão teológica sobre a processão do Espírito.</p>`,
  },
  perguntas: [
    { p: 'Por que o Credo se chama "símbolo"?', r: 'Porque, como o symbolon grego, é sinal de reconhecimento entre os que partilham a mesma fé (CIC §188).' },
    { p: 'Quais as três partes do Credo?', r: 'Pai e criação; Filho e redenção; Espírito Santo e santificação (CIC §190).' },
    { p: 'O que Calcedônia ensinou sobre Cristo?', r: 'Uma só Pessoa em duas naturezas, divina e humana, sem confusão nem separação.' },
  ],
  exercicios: [
    { tipo: 'mc', enunciado: 'O Símbolo Niceno-Constantinopolitano provém de:', opcoes: ['Trento e Vaticano I', 'Niceia (325) e Constantinopla (381)', 'Os doze Apóstolos', 'Calcedônia (451)'], correta: 1,
      explicacao: 'CIC §195. Calcedônia definiu as duas naturezas de Cristo, mas o Credo recitado vem de Niceia e Constantinopla.' },
    { tipo: 'mc', enunciado: 'Afirmar que "Pai, Filho e Espírito são três modos de um mesmo Deus aparecer" é:', opcoes: ['A doutrina católica', 'Uma heresia (modalismo)', 'O que diz Calcedônia', 'Uma opinião aceita'], correta: 1,
      explicacao: 'É o modalismo, rejeitado: as Pessoas são realmente distintas (CIC §254).' },
    { tipo: 'mc', enunciado: '"Criação do nada" significa:', opcoes: ['Que o universo surgiu sem causa', 'Que Deus cria sem matéria preexistente', 'Uma teoria física sobre o Big Bang', 'Que o mundo é eterno'], correta: 1,
      explicacao: 'Ex nihilo: Deus não usa matéria anterior. É tese metafísico-teológica, não um modelo físico (CIC §296–297).' },
    { tipo: 'mc', enunciado: 'Escatologia estuda:', opcoes: ['A origem do mundo', 'As últimas coisas', 'Os sacramentos', 'Os pecados'], correta: 1,
      explicacao: 'Eschata = últimas coisas: morte, juízo, ressurreição, vida eterna.' },
    { tipo: 'mc', enunciado: 'A expressão "consubstancial ao Pai" foi adotada contra:', opcoes: ['O pelagianismo', 'O arianismo', 'O protestantismo', 'O ateísmo'], correta: 1,
      explicacao: 'Ário afirmava que o Filho era criatura; Niceia respondeu com o termo homoousios (consubstancial).' },
    { tipo: 'disc', enunciado: 'Explique a doutrina da Trindade a um amigo que acha que ela é contraditória. Mostre o que a doutrina afirma, o que ela nega e por que, segundo seus defensores, não é contradição.',
      criterios: ['Distingue natureza e pessoa', 'Rejeita triteísmo e modalismo', 'Cita o Catecismo', 'Reconhece o caráter de mistério sem fugir da objeção'] },
  ],
  resumo: ['Símbolo = sinal de reconhecimento (CIC §188).', 'Símbolo dos Apóstolos (batismal romano) e Niceno-Constantinopolitano (325/381).', 'Estrutura trinitária: Pai-criação, Filho-redenção, Espírito-santificação (CIC §190).', 'Trindade: uma natureza, três Pessoas (CIC §253–255).', 'Cristo: verdadeiro Deus e verdadeiro homem (Calcedônia).', 'Os dogmas surgiram de debates argumentados.'],
  referencias: [
    { texto: 'Catecismo, §185–197.', link: LINKS.cicSimbolos },
    { texto: 'Catecismo, §198–421 (Deus Pai, Trindade, criação, homem, queda).', link: LINKS.cicPai },
    { texto: 'Catecismo, §422–682 (Jesus Cristo).', link: LINKS.cicCristo },
    { texto: 'Catecismo, §683–1065 (Espírito Santo, Igreja, vida eterna).', link: LINKS.cicEspirito },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Responder à questão discursiva distinguindo natureza e pessoa com referência verificável', 'Ler CIC §185–197 e comparar os dois símbolos', 'Explicar por que a estrutura trinitária não divide a ação divina', 'Resolver o caso dos sacramentos na aplicação sem confundir síntese com exposição completa'],
  revisao: [['Estrutura do Credo (CIC §190)', 'Pai-criação; Filho-redenção; Espírito Santo-santificação.'], ['Trindade', 'Um só Deus, uma natureza, três Pessoas realmente distintas.'], ['Calcedônia (451)', 'Cristo: uma Pessoa, duas naturezas.'], ['Niceia (325)', 'Filho consubstancial ao Pai, contra Ário.']],
},

{
  id: 'm1-6', titulo: 'Deus e o conhecimento natural', duracao: '90–120 min',
  aprendera: ['Distinguir capacidade natural de conhecer Deus e conhecimento efetivamente alcançado', 'Comparar argumentos filosóficos e investigação das ciências naturais', 'Reconstruir o argumento didático da contingência, explicitando suas premissas discutíveis', 'Responder a uma objeção sem atribuir ao argumento conclusões que não demonstrou'],
  prereq: ['Aula 2: Fé, Revelação e razão'],
  explicacao: `
<h3>A pergunta</h3>
<p>É possível saber que Deus existe sem a Bíblia? Muitos respondem "não, é questão de fé"; outros dizem "sim, é evidente". A posição católica é mais precisa do que ambas e precisa ser entendida antes de ser avaliada. Esta aula é a ponte entre a teologia do Módulo 1 e a filosofia que virá nos Degraus 5 e 6.</p>

<h3>O que a Igreja ensina</h3>
<p>O Catecismo (§36), retomando o Concílio Vaticano I, ensina que Deus, princípio e fim de todas as coisas, pode ser conhecido com certeza pela luz natural da razão humana a partir das coisas criadas ${tag('doutrina')}. Três observações:</p>
<ul>
<li>Fala-se de <strong>possibilidade</strong>: a razão <em>pode</em> conhecer. Não se afirma que todos de fato conhecem, nem que é fácil.</li>
<li>O ponto de partida são as <strong>coisas criadas</strong>, não uma intuição direta de Deus.</li>
<li>O §37 reconhece dificuldades históricas reais; o §38 explica a necessidade da Revelação para que verdades religiosas e morais acessíveis à razão sejam conhecidas por todos sem dificuldade, com certeza firme e sem mistura de erro. Isso não nega a capacidade natural afirmada no §36 ${tag('doutrina')}.</li>
</ul>
<p>Base bíblica citada pela tradição: Sabedoria 13,1–9 e Romanos 1,19–20, onde Paulo diz que as perfeições invisíveis de Deus se tornam visíveis à inteligência por meio das obras ${tag('doutrina')}.</p>

<h3>Dois caminhos</h3>
<p>O Catecismo chama esses percursos de "caminhos" ou "vias", e esclarece que não são provas no sentido das ciências naturais, e sim argumentos convergentes e convincentes que permitem chegar a verdadeiras certezas (§31) ${tag('doutrina')}.</p>
<ol>
<li><strong>A partir do mundo</strong> (§32): o movimento, o devir, a contingência, a ordem e a beleza do mundo levam a reconhecer uma origem e um fim.</li>
<li><strong>A partir da pessoa humana</strong> (§33): a abertura à verdade e à beleza, o senso moral, a liberdade, a voz da consciência e a aspiração ao infinito.</li>
</ol>
<p>Os §34–35 concluem: o mundo e o homem não têm em si mesmos nem seu primeiro princípio nem seu fim último; essas capacidades preparam para a fé, mostrando que ela não se opõe à razão.</p>

<h3>O que é "contingente"</h3>
<p>Uma coisa é <strong>contingente</strong> quando existe, mas poderia não existir: você, esta mesa, o Sol. Se a contingência implica depender de uma explicação externa é uma premissa filosófica a defender. Já algo <strong>necessário</strong> não poderia não existir. Essa distinção é a chave de vários argumentos clássicos, incluindo a terceira das cinco vias de Tomás (Suma I, q. 2, a. 3), que você estudará no Degrau 5.</p>

<h3>Atenção ao que a aula não diz</h3>
<p>Esta aula apresenta o ensinamento da Igreja e um argumento simplificado. Ela <strong>não</strong> afirma que os argumentos sobre Deus sejam aceitos por todos os filósofos — não são ${tag('debate')}. A tarefa do estudante, nos degraus seguintes, será reconstruí-los com rigor, conhecer as objeções de Hume, Kant e autores contemporâneos, e formar um juízo justificado.</p>

<h3>Três questões que não devem ser confundidas</h3>
<p>Primeiro, pergunte se existe uma demonstração válida. Depois, se suas premissas são verdadeiras e justificadas. Finalmente, se uma pessoa concreta compreendeu essa demonstração. São questões diferentes: alguém pode aceitar uma conclusão por uma razão insuficiente, ou rejeitar um argumento porque não entendeu uma distinção necessária. A validade diz respeito à ligação entre premissas e conclusão. Um argumento válido ainda pode depender de premissas falsas; uma conclusão verdadeira pode ter sido defendida por um argumento inválido. No Caderno, separe o exame lógico da discussão sobre a verdade das premissas. Esse procedimento permite localizar um desacordo sem transformar toda divergência em falha moral ou falta de inteligência.</p>

<h3>O estatuto da demonstração em Tomás</h3>
<p>Na Suma I, q. 2, a. 1, Tomás distingue o que é evidente em si do que é evidente para nós; no a. 2, examina o conhecimento da causa a partir dos efeitos. Portanto, sua exposição não começa exigindo uma visão direta da essência divina. O a. 3 apresenta cinco vias, que não são cinco versões idênticas de uma única frase. A presente aula oferece uma reconstrução didática sobre contingência, e não uma tradução da terceira via. Para comparar as duas, seria necessário acompanhar cada inferência do texto original. A proximidade temática não autoriza atribuir a Tomás todas as premissas de uma formulação moderna. ${tag('interpretacao')}</p>

<h3>Do exemplo à premissa universal</h3>
<p>Observar que uma lâmpada depende de uma instalação elétrica ajuda a entender dependência. Não prova que toda realidade contingente exija uma explicação externa. Essa passagem precisa de defesa própria. Pergunte se a tese fala de uma causa física anterior, de condições presentes de existência ou de uma razão suficiente para o fato em questão. Trocar esses sentidos durante o raciocínio produz uma conclusão aparentemente convincente à custa de uma ambiguidade. Um bom exercício é sublinhar cada ocorrência de causa ou explicação e escrever ao lado seu significado. Se o significado mudar, reconstrua o argumento com termos mais precisos antes de avaliá-lo.</p>

<h3>Contingência, ignorância e necessidade</h3>
<p>Não saber explicar algo não demonstra que esse algo seja contingente, nem que exista uma causa divina. A contingência é uma característica que o argumento atribui ao objeto; a ignorância é uma condição do investigador. Da mesma forma, necessário não significa apenas muito importante, duradouro ou inevitável em determinadas circunstâncias. Uma máquina pode operar necessariamente dadas certas condições e continuar dependendo delas para existir. Para esta versão do argumento, a necessidade procurada é a de um fundamento que não receba de outro a razão de sua existência. Essa caracterização é parte da proposta filosófica em exame e não uma conclusão obtida apenas ao definir uma palavra. ${tag('argumento')}</p>

<h3>Por que perguntar pela série inteira?</h3>
<p>Suponha que cada elemento de uma cadeia dependa de outro. O defensor pergunta se essas dependências explicam suficientemente a existência da cadeia. O crítico pode responder que, explicados os membros, nada mais resta a explicar. Para avançar, é preciso identificar o objeto da pergunta: a existência de cada membro, a existência de uma totalidade ou a presença atual de dependência. Não basta repetir que a série é infinita ou que precisa terminar. A extensão de uma série e a suficiência de sua explicação são problemas distintos. O argumento apresentado abaixo assume que uma série composta apenas de dependências contingentes não oferece o fundamento procurado; essa é uma de suas premissas mais importantes e discutíveis. ${tag('debate')}</p>

<h3>O cuidado com a composição</h3>
<p>Uma propriedade de cada parte nem sempre pertence ao conjunto. Cada peça de um mosaico pode ser pequena e o mosaico ser grande. Logo, dizer que cada coisa observada é contingente não encerra automaticamente a discussão sobre a contingência do universo. Esse exemplo lógico não prova que o universo seja necessário: apenas impede uma inferência sem justificativa. Quem defende o argumento precisa mostrar por que o tipo de dependência relevante não desaparece ao reunir os membros. Quem o critica precisa indicar onde a inferência falha, em vez de concluir que qualquer argumento sobre o todo é impossível. A avaliação deve acompanhar a estrutura efetivamente proposta, com suas qualificações.</p>

<h3>A causa primeira não é uma lacuna científica</h3>
<p>Uma investigação física pode descobrir condições que antes eram desconhecidas. Se o raciocínio religioso depender apenas da falta temporária de uma explicação, cada descoberta o tornará mais fraco. A proposta metafísica desta aula procura outro tipo de fundamento: pergunta pelo caráter dependente da realidade, mesmo quando seus mecanismos são conhecidos. A distinção não imuniza o argumento contra críticas; exige que as críticas atinjam suas premissas reais. Também impede que se use um resultado científico isolado como prova suficiente de toda uma teologia. Ao avaliar uma notícia sobre a origem do universo, escreva primeiro qual foi a observação ou o modelo apresentado e qual conclusão filosófica alguém pretende extrair dele.</p>

<h3>O alcance exato da conclusão</h3>
<p>Se a reconstrução for aceita, chega-se a pelo menos um fundamento necessário. Ainda será preciso argumentar sobre unidade, inteligência, bondade e personalidade, e sobre sua relação com o mundo. Não é legítimo acrescentar esses atributos apenas porque a conclusão recebeu o nome Deus. Tampouco a Trindade ou a encarnação podem ser deduzidas dessa lista de premissas. A teologia natural e a teologia fundada na Revelação têm relações, mas não partem sempre das mesmas evidências. Essa separação de etapas protege a investigação: permite avaliar uma conclusão limitada sem exigir que o leitor já tenha aceitado todas as conclusões posteriores. ${tag('argumento')}</p>

<h3>Como sustentar uma discussão intelectualmente honesta</h3>
<p>Antes de responder a uma objeção, apresente-a de modo que seu defensor possa reconhecê-la. Identifique se ela nega um dado inicial, uma premissa explicativa ou a passagem à conclusão. Em seguida, escreva a melhor resposta disponível e uma dificuldade que essa resposta ainda enfrenta. Se citar Hume ou Kant, diferencie o texto do autor da síntese feita nesta aula; uma apresentação breve não substitui leitura primária. O objetivo imediato é adquirir instrumentos para estudar essas controvérsias, não encenar um debate no qual a vitória já esteja garantida. A adesão religiosa não dispensa rigor e o desacordo filosófico não dispensa fidelidade ao argumento adversário.</p>`,
  vocabulario: [
    ['Luz natural da razão', 'A capacidade humana de conhecer sem recurso à Revelação.'],
    ['Contingente', 'O que existe, mas poderia não existir.'],
    ['Necessário', 'O que não pode não existir.'],
    ['Via / caminho', 'Argumento que parte de um aspecto do mundo e conclui por Deus (CIC §31).'],
    ['Teologia natural', 'Parte da filosofia que estuda Deus pela razão (ver aula 1).'],
    ['Regresso ao infinito', 'Série de explicações sem primeiro termo; tema central nos argumentos cosmológicos.'],
  ],
  exemplos: `<p><strong>Contingência no cotidiano.</strong> Uma lâmpada acesa: sua luz depende da corrente, que depende da usina, que depende de combustível... Perguntar "e o que explica toda a cadeia?" é o tipo de pergunta que move o argumento a partir da contingência.</p>
<p><strong>A pessoa humana.</strong> Perceber que um dever moral se impõe mesmo contra o próprio interesse é o tipo de experiência que o §33 menciona como ponto de partida.</p>
<p><strong>Contraexemplo metodológico.</strong> Um estudante diz que a origem de certo fenômeno ainda é desconhecida e conclui que Deus o produziu diretamente. A conclusão não decorre dessa informação: ignorância não identifica uma causa. Outro estudante explica o mecanismo do fenômeno e conclui que nenhuma pergunta sobre dependência pode continuar aberta. Ele também precisa justificar a passagem. Nos dois casos, o exercício é escrever a premissa que falta. O resultado pode ser uma dúvida bem delimitada, em vez de uma conclusão precipitada.</p>`,
  contexto: `<p>Atos 17,16–34 narra o discurso de Paulo no Areópago de Atenas, onde ele dialoga com filósofos epicuristas e estoicos e cita um poeta grego ${tag('fato')}. A cena é emblemática do encontro entre fé cristã e filosofia grega. O Concílio Vaticano I (1870) definiu a possibilidade do conhecimento natural de Deus contra correntes que a negavam ${tag('fato')}.</p>
<p>Esta aula situa-se no encontro entre duas tarefas: apresentar o ensinamento católico sobre a capacidade da razão e examinar uma proposta filosófica concreta. O Catecismo, em §36–38, retoma a possibilidade do conhecimento natural de Deus e reconhece dificuldades para seu exercício. Na Suma I, q. 2, Tomás de Aquino organiza a investigação em três artigos: evidência, demonstrabilidade e existência de Deus. São questões relacionadas, mas diferentes. Essa ordem fornece um roteiro de leitura que impede começar pela conclusão sem examinar o modo de conhecê-la.</p>
<p>Uma comparação histórica posterior deverá distinguir as vias de Tomás das formulações de outros autores, sem tratar toda argumentação cosmológica como um texto único. Nesta etapa, o estudante deve reconhecer que a versão didática não substitui a fonte medieval. A encíclica <em>Fides et Ratio</em> oferece um enquadramento magisterial para a relação entre fé e investigação racional; não funciona como demonstração de cada premissa filosófica desta aula. A pesquisa ganha clareza quando registra separadamente documento doutrinal, argumento de autor e reconstrução pedagógica. As fontes aqui indicadas servem a essas funções distintas, sem alegar consenso entre todas as escolas filosóficas.</p>`,
  argumento: {
    titulo: 'Argumento a partir da contingência (versão didática simplificada)', tag: 'argumento',
    premissas: ['Existem coisas contingentes (que poderiam não existir).', 'O que é contingente não tem em si a razão de sua existência; depende de outro.', 'Uma série apenas de seres contingentes, ainda que infinita, não explica por que existe algo contingente em vez de nada.', 'Para que haja explicação, é preciso algo que exista por necessidade de sua própria natureza.'],
    conclusao: 'Se as premissas forem aceitas, segue-se que existe ao menos um fundamento necessário.',
    nota: 'Versão inspirada na terceira via de Tomás e em formulações de Leibniz, não uma tradução de nenhum deles. As premissas 3 e 4 são as mais discutidas. E observe: mesmo aceito, o argumento conclui por um ser necessário; identificá-lo com o Deus pessoal da fé exige argumentos adicionais (Tomás os desenvolve nas q. 3–13).'
  },
  objecoes: [
    { objecao: 'Nos Diálogos de Hume, parte IX, Cleantes questiona a exigência de explicar o todo depois de explicadas as partes: o que essa explicação acrescentaria?', tag: 'debate',
      resposta: 'Defensores respondem que conhecer a dependência de cada membro não resolve necessariamente a questão do fundamento da série. O crítico exige justificar essa pergunta adicional. É preciso distinguir a explicação de cada acontecimento da explicação da existência de uma realidade dependente. Essa resposta é uma reconstrução didática, não uma citação de Hume nem uma refutação completa.' },
    { objecao: 'Kant: os argumentos cosmológicos dependeriam, no fundo, do argumento ontológico, que ele considerava inválido.', tag: 'debate',
      resposta: 'Tomistas negam essa dependência, porque a via parte da existência de coisas reais, não de um conceito. Há literatura extensa dos dois lados.' },
    { objecao: 'Por que o ser necessário não poderia ser o próprio universo?', tag: 'debate',
      resposta: 'Uma resposta clássica apela à composição e à mudança do universo. Mas a contingência das partes, isoladamente, não demonstra a do todo: é necessário justificar por que a dependência permanece. Quem propõe que o universo seja necessário também precisa defender essa necessidade; a mera existência do universo não basta para estabelecê-la.' },
  ],
  aplicacao: `<p>Escolha um objeto da sua casa e escreva a cadeia de dependências que o explica (do que é feito, quem o fez, do que dependem esses fatores). Pare quando chegar a uma pergunta que a cadeia não responde. Registre no Caderno e anote qual premissa do argumento sua cadeia ilustra.</p>
<p>Depois examine o caso inédito: uma comunidade dispõe de uma explicação física completa para o funcionamento de sua usina. Um morador conclui que isso demonstra a inexistência de qualquer fundamento necessário; outro conclui que a existência da usina prova a Trindade. Identifique o salto de cada raciocínio, reconstrua a conclusão limitada que o argumento da aula pretende alcançar e formule uma objeção à premissa que considera mais frágil. A resposta deve distinguir explicação do mecanismo, fundamento da existência e conteúdo revelado.</p>`,
  fonte: {
    obra: 'Catecismo, §27–49 (o homem é capaz de Deus)', link: LINKS.cicCapaz,
    orientacao: `<p>Leia os §31–38. Para cada parágrafo, escreva uma frase-resumo. Pergunta-guia: qual a diferença entre "provas das ciências naturais" e "argumentos convergentes" (§31)? Leia ainda a terceira via na Suma Teológica I, q. 2, a. 3. Assinale onde Tomás passa da geração e corrupção à possibilidade de não existir e onde distingue o que recebe de outro sua necessidade. Compare com a premissa desta aula sobre a explicação da série. Indique uma inferência presente no texto medieval que a reconstrução didática não utiliza.</p>`,
  },
  perguntas: [
    { p: 'O CIC §36 afirma que todos conhecem Deus pela razão?', r: 'Não. Afirma que a razão pode conhecê-lo com certeza a partir das criaturas; o §37 reconhece as dificuldades reais.' },
    { p: 'Quais os dois pontos de partida dos "caminhos"?', r: 'O mundo (movimento, contingência, ordem, beleza) e a pessoa humana (verdade, moral, liberdade, consciência).' },
    { p: 'O que é um ser contingente?', r: 'O que existe, mas poderia não existir; não tem em si a razão de existir.' },
  ],
  exercicios: [
    { tipo: 'mc', enunciado: 'Segundo o CIC §31, os "caminhos" para Deus são:', opcoes: ['Provas como as da física', 'Argumentos convergentes que permitem certeza', 'Sentimentos religiosos', 'Revelações privadas'], correta: 1,
      explicacao: 'O texto distingue expressamente esses argumentos das provas das ciências naturais.' },
    { tipo: 'mc', enunciado: 'Qual destes é exemplo de ser contingente?', opcoes: ['O ser necessário', 'Um triângulo como conceito matemático', 'Uma árvore do seu bairro', 'O princípio de não contradição'], correta: 2,
      explicacao: 'A árvore existe, mas poderia não existir. Conceitos e princípios lógicos são outro tipo de objeto, e o ser necessário é, por definição, não contingente.' },
    { tipo: 'mc', enunciado: 'Mesmo aceitando o argumento da contingência, falta ainda mostrar que:', opcoes: ['Existem coisas contingentes', 'O ser necessário tem os atributos do Deus da fé', 'A lógica é válida', 'O mundo existe'], correta: 1,
      explicacao: 'O argumento chega a um ser necessário; mostrar que ele é uno, inteligente, pessoal etc. exige passos adicionais.' },
    { tipo: 'mc', enunciado: 'Quem disse, segundo Atos 17, que Deus "não está longe de cada um de nós" no Areópago?', opcoes: ['Pedro', 'Paulo', 'João', 'Estêvão'], correta: 1,
      explicacao: 'Paulo, no discurso do Areópago (At 17,27).' },
    { tipo: 'disc', enunciado: 'Reconstrua o argumento da contingência com suas palavras, indique a premissa que você considera mais frágil e explique por quê. Depois apresente a melhor resposta que conseguir a essa fragilidade.',
      criterios: ['Reconstrução fiel em premissas e conclusão', 'Identificação justificada de uma premissa frágil', 'Resposta honesta, sem caricatura', 'Reconhece o que o argumento não prova'] },
  ],
  resumo: ['CIC §36: a razão pode conhecer Deus com certeza a partir das criaturas (Vaticano I).', 'CIC §37–38: dificuldades reais e auxílio da Revelação, sem negar a capacidade natural.', 'Dois caminhos: o mundo e a pessoa humana (CIC §31–35).', 'Contingente = pode não existir; o argumento didático procura um fundamento necessário.', 'A suficiência da explicação e a passagem das partes ao todo exigem defesa.', 'Há objeções sérias (Hume, Kant); o debate continua.'],
  referencias: [
    { texto: 'Catecismo, §27–49.', link: LINKS.cicCapaz },
    { texto: 'Tomás de Aquino, Suma Teológica, I, q. 2.', link: LINKS.sumaQ2 },
    { texto: 'João Paulo II, Fides et Ratio: enquadramento da relação entre fé e razão.', link: LINKS.fidesRatio },
    { texto: 'Sabedoria 13,1–9; Romanos 1,19–20; Atos 17,16–34.' },
    { texto: 'Hume, Diálogos sobre a Religião Natural, parte IX — texto inglês; aprofundamento posterior.', link: { url: 'https://humanum.arts.cuhk.edu.hk/humftp/E-text/Hume/dialogues.html', rotulo: 'Hume, Dialogues Concerning Natural Religion (CUHK)' } },
    { texto: 'Kant, Crítica da Razão Pura, Dialética Transcendental: impossibilidade de uma prova cosmológica — tradução inglesa; aprofundamento posterior.', link: { url: 'https://web.stanford.edu/class/history34q/readings/Kant/CritiqueIdeals.html', rotulo: 'Kant, Critique of Pure Reason: Ideal (Stanford)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Reconstruir a discursiva em premissas e conclusão, distinguindo validade e verdade', 'Ler CIC §31–38 e distinguir capacidade natural e dificuldades históricas', 'Justificar a crítica a uma premissa sem caricaturar a resposta', 'Resolver o caso da usina reconhecendo o alcance limitado da conclusão'],
  revisao: [['CIC §36', 'Deus pode ser conhecido com certeza pela luz natural da razão a partir das criaturas (Vaticano I).'], ['Contingente × necessário', 'Pode não existir × não pode não existir.'], ['Dois caminhos (CIC §32–33)', 'A partir do mundo e a partir da pessoa humana.']],
},
];
