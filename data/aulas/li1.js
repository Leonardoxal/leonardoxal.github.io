// Linguística I — linguagem, níveis de análise, fonética e métodos (etapas 1 a 3 do percurso de Linguística).
// Linguagem, língua e fala; descrição e norma; níveis de análise; fonética e transcrição; coleta de dados e comparação.
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'li1-1', titulo: 'O que é linguagem e o que estuda a linguística', duracao: '150 min',
  aprendera: ['Distinguir linguagem, língua e fala', 'Distinguir descrição e norma', 'Explicar o signo linguístico em Saussure', 'Relacionar linguagem e natureza humana'],
  prereq: ['Degrau 0: método de estudo', 'Filosofia da linguagem (recomendado)'],
  explicacao: `
<h3>O problema</h3>
<p>Todos falamos, mas poucos sabem dizer o que é uma língua. Ela é um conjunto de regras da gramática escolar, um hábito social, uma faculdade da mente?</p>
<h3>Linguagem, língua e fala</h3>
<p>Linguagem é a capacidade humana de comunicar por signos; língua é um sistema particular, como o português; fala é o uso concreto de uma pessoa num momento ${tag('fato')}. Ferdinand de Saussure distinguiu a língua (langue), sistema social, e a fala (parole), ato individual (Curso de linguística geral, 1916) ${tag('fato')}.</p>
<h3>Descrição e norma</h3>
<p>A linguística é descritiva: registra como as pessoas efetivamente falam ${tag('fato')}. A gramática normativa prescreve formas recomendadas em contextos formais ${tag('fato')}. "Nós vai" é forma registrada no português popular; dizer que não é aceita na escrita formal é juízo normativo, não descrição ${tag('argumento')}.</p>
<h3>O signo</h3>
<p>Para Saussure, o signo linguístico une um conceito (significado) e uma imagem acústica (significante), e essa união é arbitrária: não há vínculo necessário entre a forma sonora reconhecida em “árvore” e o conceito correspondente. Imagem acústica designa a representação mental do som. A arbitrariedade do vínculo é compatível com convenções compartilhadas: o falante individual não pode trocar livremente o significante e esperar que os demais o compreendam ${tag('fato')}. No Crátilo, Platão já discutia se os nomes são naturais ou convencionais ${tag('fato')}.</p>
<h3>Do acontecimento singular ao sistema compartilhado</h3>
<p>Imagine duas pessoas que combinam onde se encontrar. Uma diz “Espero você na entrada”. Nesse acontecimento há movimentos do corpo, ondas sonoras, percepção auditiva, memória, interpretação e uma finalidade prática. Cada dimensão permite uma pergunta diferente. Um pesquisador pode medir a duração de um segmento; outro pode perguntar como a ordem das palavras organiza a frase; outro pode investigar por que “na entrada” é suficiente para aquela dupla. O objeto resulta de um recorte: delimitar o que se pretende explicar permite escolher observações pertinentes. Na introdução do Curso, cap. III, §2, o circuito da fala ajuda a distinguir a execução individual das associações compartilhadas que tornam a troca compreensível. A separação é analítica, pois a conversa efetiva envolve simultaneamente essas dimensões.</p>
<p>Uma pessoa que desconhece o português pode distinguir duas vozes na gravação e perceber pausas. Mesmo assim, ouvir a sequência sonora não basta para identificar as unidades reconhecidas pelos interlocutores. Inversamente, o ouvinte que já conhece a língua pode reconhecer a frase pronunciada depressa ou por alguém com outra voz. A gravação e a unidade reconhecida são evidências de níveis diferentes. Se dois ouvintes divergem sobre uma palavra ambígua, registre o ponto de divergência, o restante do enunciado e o modo como cada um chegou à sua hipótese. A tarefa científica consiste em explicar que características do sinal e do contexto sustentam cada leitura, em vez de escolher a interpretação mais familiar ao pesquisador.</p>
<h3>Conceito, forma e referente</h3>
<p>A primeira parte do Curso, cap. I, §1, discute a dificuldade de tratar a língua como uma lista de nomes colados a coisas. Podemos falar de uma árvore que ainda não vimos, de uma árvore imaginária ou de árvores em geral. O referente pode variar ou até faltar em uma situação concreta. Ainda assim, reconhecemos a palavra e entendemos a classe de seres de que se fala. Para esta análise, distinga três perguntas: qual forma reconheço, qual conceito a forma convoca e de que indivíduo ou situação estou falando agora? Nas duas primeiras encontra-se a associação examinada por Saussure; a terceira exige considerar a ocorrência concreta. A distinção ajuda a analisar mal-entendidos: pessoas podem reconhecer a mesma palavra e discordar sobre a árvore ou o lugar que o interlocutor tinha em mente.</p>
<p>O capítulo descreve a imagem acústica como representação do som. Pense em alguém que recita mentalmente um verso e depois o diz em voz alta. A recitação silenciosa oferece uma maneira de entender a distinção histórica do Curso. Um microfone pode medir apenas o evento sonoro produzido em voz alta. Também vale distinguir a imagem acústica da grafia. Em uma leitura coletiva, uma mesma sequência escrita pode corresponder a realizações sonoras diferentes sem que a roda de leitura tenha a impressão de estar diante de outra palavra. Isso não transforma a pronúncia em detalhe irrelevante: as aulas seguintes examinam como a variação material pode sustentar contrastes no sistema. O importante aqui é explicitar qual relação cada evidência permite investigar.</p>
<h3>Convenção, variação e escolha</h3>
<p>No <a href="https://fr.wikisource.org/wiki/Page:Saussure_-_Cours_de_linguistique_g%C3%A9n%C3%A9rale,_%C3%A9d._Bally_et_Sechehaye,_1971.djvu/101">§2 do mesmo capítulo</a>, Saussure contrasta o francês “bœuf” com o alemão “Ochs”. Como exemplo didático desta aula, compare o português “árvore” com o francês “arbre”. Essas duas palavras são aparentadas historicamente e evocam uma ideia semelhante por formas diferentes. A comparação de formas não autoriza concluir que todas as línguas dividem o mundo nas mesmas classes. Para comparar duas palavras traduzidas da mesma maneira, examine em que frases a troca funciona e em que frases exige outra solução. As traduções são hipóteses sobre equivalências em situações determinadas. Podem ser úteis mesmo quando duas palavras não recortam exatamente as mesmas experiências.</p>
<p>A arbitrariedade tampouco promete que um falante possa criar uma convenção sozinho. Imagine que uma turma adote uma sigla para indicar “atividade interrompida” no quadro. A primeira pessoa que escreve a sigla precisa explicá-la. Se a sigla passa a ser usada por todos, ela começa a funcionar mesmo sem a explicação. O exemplo distingue um ato individual e a circulação social de uma regra. É uma analogia limitada: uma abreviação combinada por poucos estudantes tem história curta e objetivo estipulado, ao passo que uma língua dispõe de muitos recursos e é aprendida ao longo de interações. A diferença importa para que o exemplo não seja tomado como explicação sobre a origem das línguas.</p>
<p>O Curso discute também as onomatopeias. Uma imitação pode sugerir relação perceptível com o que procura representar, mas ainda depende de hábitos locais de pronúncia e reconhecimento. Compare duas formas que representem a mesma espécie de ruído em línguas diferentes. Separe o que os exemplos têm em comum, o que varia e o que não é possível determinar sem registros de uso. Esse confronto dá conteúdo à objeção: admitir algum grau de semelhança em certos casos deixa de pé a questão da convenção. Também evita transformar o princípio da arbitrariedade em uma afirmação de que todos os signos são igualmente imotivados ou de que uma descrição histórica do Curso basta para classificar todo sistema semiótico.</p>
<h3>Modalidade, descrição e norma</h3>
<p>O vocabulário histórico da imagem acústica é adequado à passagem do Curso em estudo. As línguas de sinais exigem considerar uma modalidade visual e motora. No Brasil, o art. 1º e seu parágrafo único da Lei 10.436/2002 reconhecem a Libras e registram que ela possui estrutura gramatical própria. O texto legal é fonte do reconhecimento e da definição adotada pela lei. Para descrever fenômenos gramaticais específicos da Libras, seria preciso consultar dados produzidos por usuários competentes e trabalhos linguísticos especializados. Assim, delimitar o alcance da fonte evita converter um reconhecimento jurídico em substituto de pesquisa empírica. Também previne a redução de linguagem humana a emissão vocal ou de Libras a representação gestual do português.</p>
<p>Ao examinar a concordância, diferencie uma pergunta normativa de uma hipótese verificável. Se a pergunta é qual forma entregar em uma redação escolar, verifique as convenções desse gênero. Se a pergunta é como as pessoas de determinado grupo usam uma construção, descreva a amostra, os contextos, os critérios de transcrição e as ocorrências relevantes. Uma contagem pode contrariar uma impressão inicial. Por exemplo, dois registros de “a gente vamos” podem ter vindo de uma única pessoa que repetiu a frase, enquanto os demais participantes usaram outras construções. Sem separar ocorrências e falantes, a conclusão sobre difusão seria imprecisa. Ensinar a convenção escrita continua sendo uma prática legítima e compatível com descrever como variedades e registros funcionam.</p>
<p>Uma boa análise deixa claro o que a faria mudar de ideia. Antes da coleta, escreva uma hipótese, como a de que o mesmo falante prefere uma construção em mensagens a amigos e outra em textos de trabalho. Depois defina o que conta como ocorrência comparável, por exemplo, sujeitos expressos e verbos em contexto semelhante. Registre primeiro os resultados e os casos que destoam do padrão previsto. Só então discuta explicações, como tema, situação ou interlocutor. Se os dados disponíveis forem poucos, formule uma conclusão restrita. A ideia é sair do julgamento de frases soltas e chegar a uma evidência que outro leitor possa inspecionar, contestar ou ampliar.</p>
<h3>Linguagem e homem</h3>
<p>Aristóteles afirmou que só o homem, entre os animais, tem logos, a palavra que exprime o justo e o injusto (Política I) ${tag('fato')}. A tradição cristã vê na palavra humana um reflexo do Verbo divino (Jo 1,1) ${tag('doutrina')}.</p>`,
  vocabulario: [
    ['Linguagem', 'Capacidade humana de comunicar por signos.'],
    ['Língua', 'Sistema particular de signos de uma comunidade.'],
    ['Fala', 'Uso concreto da língua por uma pessoa.'],
    ['Significante', 'Imagem acústica: representação mental da forma sonora, na formulação de Saussure.'],
    ['Significado', 'Conceito associado ao signo.'],
  ],
  exemplos: `<p><strong>Descrever e ensinar:</strong> uma turma anota duas variantes de concordância com “a gente” em diálogos simulados. Primeiro faz uma tabela com o sujeito, a forma verbal e a situação. Em seguida revisa uma carta formal. Na tabela, a ocorrência é registrada tal como apareceu; na carta, a turma usa a convenção do gênero. Nenhum resultado da simulação autoriza concluir como uma região inteira fala.</p><p><strong>Forma, conceito e referente:</strong> dois alunos ouvem “a árvore do pátio”. Ambos reconhecem o conceito associado à palavra. Um pensa na árvore perto da entrada e outro na que está junto à quadra. Para reencontrar o referente, precisam de informações sobre o pátio ou de uma indicação adicional.</p>`,
  contexto: `<p>O Curso de linguística geral saiu em 1916, após a morte de Saussure. O prefácio assinado por Charles Bally e Albert Sechehaye explica que o volume foi organizado com base em cursos e materiais disponíveis. Por isso, ao citar a obra, indique o capítulo e a edição consultada. A introdução contrapõe diferentes modos de estudar a língua e dedica atenção ao problema do objeto da disciplina. Seu interesse para esta aula é metodológico: uma pesquisa precisa dizer se estuda um sistema compartilhado, uma produção individual, uma prática de escrita ou relações entre essas dimensões. A mesma distinção ajuda a entender por que uma gramática normativa e uma descrição de usos podem trabalhar com frases idênticas e fazer perguntas diferentes.</p><p>Em um curso brasileiro, esse recorte deve incluir a diversidade de modalidades. O reconhecimento legal da Libras em 2002 é um ponto de partida documental. A leitura do ato normativo mostra como uma instituição define seu objeto, enquanto a descrição das práticas linguísticas requer dados de comunidades e procedimentos de pesquisa próprios. Explicitar essa diferença ajuda a escolher uma fonte adequada ao tipo de afirmação.</p>`,
  argumento: {
    titulo: 'Por que descrever não é aprovar', tag: 'argumento',
    premissas: ['Descrever é dizer como algo é; prescrever é dizer como deve ser.', 'O linguista descreve formas usadas, sem julgar seu valor social.', 'A norma escolhe formas para certos usos (escrita formal, documentos).'],
    conclusao: 'Logo, descrição e norma são tarefas distintas, e confundi-las gera falsos debates.',
    nota: 'Conhecer a norma culta é direito de todos, porque abre acesso a espaços sociais.',
  },
  objecoes: [
    { objecao: 'Se a linguística aceita tudo, não existe erro de português.', tag: 'debate',
      resposta: 'Há "erros" em relação à norma de um gênero (uma petição, uma redação de vestibular) e formas que nenhum falante nativo usaria. A linguística não diz que tudo vale em qualquer contexto, mas que formas populares têm regras próprias. O debate é sobre como ensinar a norma sem desprezar os falantes.' },
    { objecao: 'Se “tic-tac” lembra um relógio, a relação entre forma e significado deve ser sempre natural.', tag: 'debate',
      resposta: 'A semelhança parcial merece exame. Compare como duas comunidades representam o ruído e identifique as convenções de escrita e pronúncia. O exemplo sustenta a possibilidade de motivação parcial, sem mostrar que uma forma particular seja necessária.' },
  ],
  aplicacao: `<p>Classifique dez afirmações como descritivas ou normativas. Use frases de manuais, exemplos com atribuição identificável ou diálogos construídos e rotulados como simulados. Para cada afirmação descritiva, indique o dado que permitiria conferi-la e o limite da amostra. Para cada orientação normativa, indique o público e o gênero a que ela se destina. Depois escolha duas frases, uma de cada tipo, que tratem da mesma construção. Mostre por escrito como as duas podem coexistir e escreva uma condição sob a qual você modificaria sua descrição. Use apenas exemplos sem identificadores de pessoas.</p>`,
  fonte: {
    obra: 'Ferdinand de Saussure, Curso de linguística geral (1916), introdução e primeira parte, cap. I', link: { url: 'https://fr.wikisource.org/wiki/Cours_de_linguistique_g%C3%A9n%C3%A9rale/Premi%C3%A8re_partie' },
    orientacao: `<p>Na parte I, cap. I, encontre a distinção entre imagem acústica e som material. Explique por que a arbitrariedade do vínculo não equivale a uma escolha livre do falante. A distinção entre língua e fala deve ser lida separadamente na introdução.</p>`,
  },
  perguntas: [
    { p: 'Qual a diferença entre língua e fala em Saussure?', r: 'Língua é o sistema social; fala é o ato individual.' },
    { p: 'O que significa dizer que o signo é arbitrário?', r: 'Que não há relação natural entre o som e o conceito.' },
    { p: 'Qual a diferença entre linguística e gramática normativa?', r: 'A linguística descreve; a gramática normativa prescreve.' },
  ],
  exercicios: [
    mc('O Curso de linguística geral foi publicado em:', ['1857', '1916', '1957', '1970'], 1, 'Saussure.'),
    mc('"Em textos formais, use a gente vai" é afirmação:', ['Descritiva', 'Normativa', 'Fonética', 'Semântica'], 1, 'Prescrição.'),
    mc('Na teoria de Saussure, a imagem acústica do signo corresponde a qual conceito?', ['Significado', 'Significante', 'Referente', 'Morfema'], 1, 'Imagem acústica é a representação mental da forma sonora.'),
    mc('O diálogo de Platão sobre a justeza dos nomes é o:', ['Mênon', 'Crátilo', 'Fédon', 'Timeu'], 1, 'Natureza ou convenção.'),
    mc('Para Aristóteles, só o homem tem:', ['Voz', 'Logos', 'Memória', 'Sentidos'], 1, 'Política I.'),
    disc('Classifique dez afirmações sobre a língua como descritivas ou normativas.', ['Afirmações', 'Classificação', 'Justificativa', 'Precisão']),
  ],
  resumo: ['Linguagem, língua, fala.', 'Descrição × norma.', 'Signo: significante + significado, arbitrário.', 'Crátilo: natureza ou convenção.', 'Logos e Verbo.'],
  referencias: [
    { texto: 'Ferdinand de Saussure, Curso de linguística geral (1916).' },
    { texto: 'Ferdinand de Saussure, Curso de linguística geral, introdução, cap. III, §2, e cap. IV.', link: { url: 'https://fr.wikisource.org/wiki/Cours_de_linguistique_g%C3%A9n%C3%A9rale/Introduction' } },
    { texto: 'Brasil, Lei 10.436/2002, art. 1º e parágrafo único.', link: { url: 'https://www.planalto.gov.br/ccivil_03/leis/2002/l10436.htm' } },
    { texto: 'Platão, Crátilo.', livro: 'platao-cratilo' },
    { texto: 'Marcos Bagno, Preconceito linguístico (1999).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a classificação', 'Ler a fonte indicada'],
  revisao: [['Langue/parole', 'Saussure.'], ['Arbitrário', 'Signo.'], ['Descrever', 'Não é aprovar.']],
  avancado: {
    texto: `<h3>A dupla articulação</h3>
<p>André Martinet observou que as línguas humanas têm dupla articulação: os enunciados se dividem em unidades com sentido (morfemas) e estas em unidades sem sentido (fonemas) ${tag('fato')}. Com algumas dezenas de fonemas, formam-se milhares de palavras e infinitas frases ${tag('fato')}. Essa economia distingue a linguagem humana dos sistemas de comunicação animal conhecidos ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'André Martinet, Elementos de linguística geral (1960).' }],
    exercicios: [
      mc('A dupla articulação é conceito de:', ['Martinet', 'Saussure', 'Chomsky', 'Platão'], 0, '1960.'),
      mc('Unidades sem sentido próprio são os:', ['Morfemas', 'Fonemas', 'Sintagmas', 'Textos'], 1, 'Segunda articulação.'),
      mc('A dupla articulação permite:', ['Poucas palavras', 'Infinitas frases com poucos elementos', 'Só sons', 'Nada'], 1, 'Economia.'),
      disc('Explique a dupla articulação com uma palavra do português.', ['Palavra', 'Morfemas', 'Fonemas', 'Economia'])],
  },
}),

aula({
  id: 'li1-2', titulo: 'Os níveis da língua: sons, palavras, frases, sentidos e usos', duracao: '150 min',
  aprendera: ['Distinguir fonética e fonologia', 'Segmentar palavras em morfemas', 'Reconhecer a estrutura sintática da frase', 'Distinguir semântica e pragmática'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>Uma frase simples envolve sons, partes de palavras, ordem das palavras, sentido e intenção. Como separar esses níveis?</p>
<h3>Fonética e fonologia</h3>
<p>A fonética estuda os sons da fala como eventos físicos e articulatórios; a fonologia estuda como as línguas organizam os sons, incluindo contrastes e padrões de distribuição ${tag('fato')}. /p/ e /b/ são fonemas distintos em português, porque "pato" e "bato" têm sentidos diferentes ${tag('fato')}.</p>
<h3>Morfologia</h3>
<p>A morfologia estuda a estrutura das palavras; o morfema é uma unidade mínima associada a um significado ou a uma função gramatical ${tag('fato')}. "Infelizmente" = in- (negação) + feliz + -mente (advérbio) ${tag('fato')}.</p>
<p><strong>Duas substituições, duas perguntas.</strong> Compare “faca” e “vaca” no mesmo ambiente sonoro. A substituição de /f/ por /v/ distingue duas formas lexicais. Compare agora “lobo” e “lobos”. A pergunta passa a ser que oposição gramatical a alternância de formas marca no português. No cap. VIII, §33, Mattoso Câmara usa esse segundo par para contrastar singular e plural e justificar a análise sem sufixo expresso no singular. O primeiro teste não exige que o segmento isolado tenha sentido. No segundo, procuramos uma contribuição gramatical recorrente, que pode ser confrontada com “gato” e “gatos”.</p>
<h3>Sintaxe</h3>
<p>A sintaxe estuda como as palavras se combinam em frases; "O menino viu o cão" e "O cão viu o menino" têm as mesmas palavras e sentidos diferentes por causa da ordem e das funções ${tag('fato')}.</p>
<h3>Semântica e pragmática</h3>
<p>A semântica estuda o sentido das expressões; a pragmática, o sentido no uso, conforme o contexto e a intenção ${tag('fato')}. “Está frio aqui” descreve a temperatura do lugar. Diante de uma janela aberta, pode também funcionar como pedido indireto para fechá-la. A descrição permanece, mas o pedido depende do contexto.</p>
<h3>Variação</h3>
<p>Todos os níveis variam conforme região, grupo social, situação e época ${tag('fato')}.</p>
<h3>Escolher o nível a partir da pergunta</h3>
<p>Comece com dois bilhetes simulados: “A chave caiu” e “A chave sumiu”. Uma descrição fonética perguntaria como determinada pessoa pronunciou as consoantes e vogais. Sem gravação, só é possível propor uma pronúncia de exemplo, declarando a variedade suposta. Uma descrição sintática reconhece que “a chave” ocupa a função de sujeito nas duas frases. Uma análise semântica investiga a diferença entre relatar uma queda e relatar um desaparecimento. A nota escrita permite determinadas observações sem fornecer as outras. Faça uma coluna para o dado disponível e outra para aquilo que precisaria coletar. A separação ajuda a reconhecer quando a hipótese está apoiada pelo material e quando depende de informação ausente.</p>
<p>Na fonética, pode-se comparar a duração de dois segmentos ou descrever a ação dos lábios. Na fonologia, a pergunta muda para o que a distinção faz dentro de um sistema. Em “faca” e “vaca”, a diferença inicial em contexto comparável permite distinguir palavras. Se duas realizações de uma consoante variam, mas os interlocutores reconhecem habitualmente a mesma palavra, não se tem com isso um par mínimo. Para decidir o estatuto das variantes, procure suas posições, o ambiente sonoro e os efeitos da troca. Uma amostra pode revelar uma tendência sem ser suficiente para classificar todos os sons de uma comunidade. Mattoso Câmara, no cap. IV, §12, explicita que o contínuo da emissão vocal e os traços cuja distinção tem função linguística são problemas relacionados e diferentes.</p>
<h3>Segmentar é justificar uma análise</h3>
<p>O exemplo “infelizmente” pode ser examinado em uma série: “feliz”, “infeliz”, “felizmente” e “infelizmente”. A repetição da base ajuda a isolar a contribuição das partes, e as novas formas colocam hipóteses à prova. O prefixo altera a base adjetival, enquanto a forma em “-mente” funciona como advérbio. A escrita sugere onde começar, mas a análise depende de relações recorrentes entre formas e funções. Se um segmento é parecido com um sufixo conhecido, teste se contribui do mesmo modo nas palavras em que aparece. Um recorte gráfico que não encontra paralelo funcional é evidência fraca. Esse procedimento também evita confundir análise morfológica atual e reconstrução histórica: a origem de uma sequência pode ajudar a explicar sua forma sem determinar como funciona hoje.</p>
<p>Compare “livro” e “livros”, depois “entrega” e “entregas”, escolhendo um contexto em que ambas as formas funcionem como substantivos. A presença de uma marca compatível com plural é mais informativa quando aparece em vários pares. Empreender a mesma comparação em “ele entrega” e “tu entregas” mostra por que a cadeia de letras sozinha não determina a função: nesses casos há formas verbais e uma oposição de pessoa. Para justificar o morfema, indique as construções que controlam a interpretação e o que a alternância contribui para cada uma. A correspondência gráfica pode enganar justamente onde a comparação de contextos permite fazer uma análise mais precisa.</p>
<h3>Da ordem à função sintática</h3>
<p>Em “O menino viu o cão” e “O cão viu o menino”, os mesmos substantivos podem desempenhar funções diferentes. A ordem ajuda a identificar quem vê e quem é visto. Compare agora “Os meninos viram o cão” e “O menino viu os cães”. A concordância do verbo acompanha a mudança no sujeito, enquanto a pluralização do objeto não exige a mesma alteração verbal. O teste ajuda a justificar a análise em uma construção simples. Evite transformar o resultado em uma regra segundo a qual o sujeito tem sempre de vir primeiro. Se a ordem mudar, outros indícios, como concordância, preposições e contexto, podem ser importantes. Uma análise convincente diz quais testes são compatíveis com uma hipótese e onde ela precisa ser revista.</p>
<p>Agrupar palavras também importa. Em “O aluno viu o professor com o binóculo”, a expressão final pode indicar o instrumento da observação ou caracterizar o professor. A estrutura em cada leitura fornece uma explicação para a ambiguidade. Reescreva separadamente “O aluno usou o binóculo para ver o professor” e “O aluno viu o professor que carregava o binóculo”. As duas paráfrases ajudam a tornar explícitas as relações concorrentes. Elas não dizem qual interpretação ocorreu numa conversa real. Para decidir isso, pode ser necessário perguntar quem tinha o instrumento, ouvir o trecho anterior ou levantar outros indícios. O exemplo mostra a passagem de possibilidades estruturais para a interpretação de um uso concreto.</p>
<h3>O que foi dito e o que se pode inferir</h3>
<p>Em “Está frio aqui”, “aqui” exige que o interlocutor identifique um lugar; “frio” também depende de um parâmetro relevante. A leitura de um boletim e uma troca entre pessoas junto a uma janela podem atribuir a mesma descrição geral à frase. Somente no segundo contexto costuma fazer sentido perguntar se alguém está pedindo uma ação. Essa inferência não é inevitável: a pessoa pode acrescentar que prefere manter a janela aberta. A descrição e o pedido possível têm, portanto, modos diferentes de sustentação. A descrição é apoiada por palavras e circunstâncias; o pedido depende também do que estava acontecendo e do conhecimento compartilhado. Indique a evidência que favorece uma leitura e outra que a enfraqueceria.</p>
<p>Um procedimento para analisar o exemplo é apresentar o mesmo enunciado a colegas junto de dois contextos escritos. Mantenha a frase constante e altere apenas uma circunstância, como a janela estar aberta ou fechada. Peça que cada pessoa diga que resposta esperaria. Se surgirem interpretações diferentes na mesma situação, registre o desacordo em vez de forçar unanimidade. O exercício permite discutir hipóteses sobre interpretação, sem produzir uma medida representativa de como uma população compreende pedidos indiretos. Admita leituras alternativas plausíveis e anote palavras do contexto que as sustentam. Isso dá à distinção semântica e pragmática o mesmo cuidado metodológico usado nos testes sonoros.</p>
<h3>Organizar a análise do glossário</h3>
<p>Para preparar cada verbete, escreva definição, exemplo, teste e limite. No verbete “fonema”, um par mínimo constitui o teste de contraste. No verbete “morfema”, uma família de formas pode evidenciar uma contribuição lexical ou gramatical. Para “sintaxe”, compare a concordância ou duas maneiras de agrupar as mesmas palavras. Em semântica e pragmática, mostre o que permanece quando se muda o contexto e o que precisa ser inferido. Marque se o exemplo foi observado ou construído. Se uma única frase permitir análises em vários níveis, dê a cada uma uma justificativa própria. O glossário torna-se, assim, uma coleção de procedimentos reproduzíveis, além de uma lista de termos úteis para a próxima aula.</p>`,
  vocabulario: [
    ['Fonema', 'Unidade sonora que distingue significados.'],
    ['Morfema', 'Menor unidade com sentido.'],
    ['Sintaxe', 'Estudo da combinação das palavras em frases.'],
    ['Semântica', 'Estudo do sentido das expressões.'],
    ['Pragmática', 'Estudo do sentido no uso e no contexto.'],
  ],
  exemplos: `<p><strong>Uma frase, cinco níveis:</strong> "Os meninos chegaram cedo." Fonética: como cada som é pronunciado. Fonologia: compare “mato” e “nato”. Mantenha a vogal, a sílaba tônica e o resto da palavra constantes. A troca de /m/ por /n/ muda a palavra, o que dá evidência de contraste. Para distinguir esse caso de duas realizações de um mesmo fonema, procure se os dois sons podem ocorrer na mesma posição com mudança de significado. Morfologia: menin-o-s (raiz, gênero, plural). Sintaxe: sujeito "os meninos", predicado "chegaram cedo". Semântica: “cedo” situa a chegada antes de um horário esperado, que precisa ser identificado. Pragmática: numa conversa sobre atraso, a frase pode funcionar como defesa dos meninos; em outro contexto, pode ser usada ironicamente.</p>`,
  contexto: `<p>No Brasil, <em>Estrutura da língua portuguesa</em>, de Mattoso Câmara, organiza uma parte sobre sons e outra sobre unidades que contribuem para a forma e o sentido dos vocábulos. Essa organização ajuda a localizar os procedimentos que a aula compara. No cap. IV, o autor parte da emissão vocal contínua e destaca os traços que cumprem função distintiva. No cap. VIII, investiga a substituição de formas em contextos comparáveis para justificar unidades da análise mórfica. É útil ler os dois capítulos em conjunto, sem aplicar mecanicamente a classificação de um deles ao problema do outro.</p><p>O glossário escolar e a descrição linguística têm propósitos diferentes. Uma nomenclatura ajuda a comunicar categorias no ensino; a descrição pede critérios para testar por que um exemplo pertence a uma categoria. Por isso esta aula trabalha com séries de formas, mudanças controladas de ordem e pares de situações. Cada comparação é deliberadamente pequena. Ela serve para explicitar a inferência que os dados sustentam e indicar que material adicional seria necessário para generalizar.</p>`,
  argumento: {
    titulo: 'Por que o sentido não está só nas palavras', tag: 'argumento',
    premissas: ['A mesma frase pode servir a atos diferentes: perguntar, pedir, ironizar.', 'O ouvinte interpreta considerando contexto, intenção e conhecimento compartilhado.', 'Logo, entender exige mais que o dicionário e a gramática.'],
    conclusao: 'Logo, a pragmática é parte necessária do estudo da linguagem.',
    nota: 'Isso tem consequências para a interpretação de textos, inclusive bíblicos e jurídicos.',
  },
  objecoes: [
    { objecao: 'Gramática é só decorar regras; não há ciência nisso.', tag: 'argumento',
      resposta: 'A gramática escolar pode ser ensinada como decoreba, mas a análise linguística descobre regularidades em todos os níveis, testa hipóteses com dados e compara línguas. É um estudo rigoroso das estruturas de uma capacidade humana fundamental.' },
    { objecao: 'Se a mesma frase pode fazer um pedido ou relatar a temperatura, qualquer interpretação é aceitável.', tag: 'debate',
      resposta: 'Compare a frase em contextos controlados. A janela aberta torna um pedido plausível, mas a resposta dos participantes e o que veio antes oferecem evidências adicionais. Uma leitura precisa explicar esses indícios melhor que as alternativas.' },
  ],
  aplicacao: `<p>Faça o glossário de 20 termos, com um exemplo do português do Brasil para cada um. Teste a distinção entre semântica e pragmática comparando “Está frio aqui” em dois contextos: uma pessoa relata a temperatura ao preencher um formulário e outra fala diante de uma janela aberta. Identifique o que permanece na frase e o que depende da situação. Em seguida, escolha um par de palavras que difira em um fonema e explique por que a diferença observada conta como evidência de contraste.</p>`,
  fonte: {
    obra: 'Joaquim Mattoso Câmara Jr., Estrutura da língua portuguesa, caps. IV (§12) e VIII (§33)', link: { url: 'https://legado.moodle.ufsc.br/pluginfile.php/2143688/mod_resource/content/2/Estrutura%20da%20L%C3%ADngua%20Portuguesa%20-%20Joaquim%20Mattoso%20Camara%20Jr.pdf', rotulo: 'Cópia disponível na UFSC' },
    orientacao: `<p>No cap. IV, §12, localize a passagem sobre o contínuo físico da fala e a escolha de traços distintivos. No cap. VIII, §33, localize a oposição “lobo” e “lobos”. Em uma tabela, indique a forma de comparação, a oposição identificada e uma conclusão que os dados não permitem tirar. Identifique a cópia consultada pelos capítulos e parágrafos, pois a paginação do PDF pode divergir da edição impressa.</p>`,
  },
  perguntas: [
    { p: 'Por que /p/ e /b/ são fonemas distintos em português?', r: 'Porque distinguem significados, como em pato e bato.' },
    { p: 'Quais os morfemas de "infelizmente"?', r: 'in- + feliz + -mente.' },
    { p: 'O que estuda a pragmática?', r: 'O sentido no uso, conforme o contexto e a intenção.' },
  ],
  exercicios: [
    mc('Compare “livro” e “livros”. Na forma plural, a que categoria pertence o segmento final que marca a diferença de número?', ['Fonema sem função gramatical', 'Morfema de plural', 'Sintagma nominal', 'Radical lexical'], 1, 'O segmento distingue número gramatical.'),
    mc('"O cão viu o menino" × "O menino viu o cão" mostra a importância da:', ['Fonética', 'Sintaxe', 'Morfologia', 'Ortografia'], 1, 'Ordem e função.'),
    mc('"Você tem horas?" como pedido é fenômeno:', ['Fonológico', 'Pragmático', 'Morfológico', 'Ortográfico'], 1, 'Uso.'),
    mc('Os sons como eventos físicos são estudados pela:', ['Fonologia', 'Fonética', 'Semântica', 'Sintaxe'], 1, 'Articulação.'),
    mc('Uma pesquisadora mede a duração da vogal de “pato” em duas gravações, sem testar diferenças de significado. Qual análise o dado sustenta diretamente?', ['Contraste fonológico demonstrado', 'Descrição fonética', 'Estrutura semântica', 'Ordem sintática'], 1, 'A medição descreve a realização física; não basta para estabelecer contraste.'),
    disc('Monte o glossário de 20 termos de linguística com exemplos do português do Brasil.', ['Termos', 'Definições', 'Exemplos', 'Precisão']),
  ],
  resumo: ['Fonética × fonologia.', 'Morfema: menor unidade com sentido.', 'Sintaxe: combinação.', 'Semântica × pragmática.', 'Variação em todos os níveis.'],
  referencias: [
    { texto: 'Joaquim Mattoso Câmara Jr., Estrutura da língua portuguesa (1970).' },
    { texto: 'Ferdinand de Saussure, Curso de linguística geral (1916).' },
    { texto: 'J. L. Austin, Quando dizer é fazer (1962).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o glossário', 'Ler a fonte indicada'],
  revisao: [['Pato/bato', 'Fonemas.'], ['In-feliz-mente', 'Morfemas.'], ['Tem horas?', 'Pragmática.']],
  avancado: {
    texto: `<h3>Pares mínimos</h3>
<p>Para descobrir os fonemas de uma língua, procuram-se pares mínimos: palavras que diferem por um único som e têm sentidos diferentes, como "faca" e "vaca" ${tag('fato')}. Em português, "avó" e "avô" mostram que /ɔ/ (ó aberto) e /o/ (ô fechado) são fonemas distintos ${tag('fato')}. Em outras línguas, os mesmos sons podem não ter valor distintivo ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Joaquim Mattoso Câmara Jr., Estrutura da língua portuguesa (1970).' }],
    exercicios: [
      mc('"Faca" e "vaca" formam um:', ['Par mínimo', 'Sinônimo', 'Antônimo', 'Morfema'], 0, 'Fonologia.'),
      mc('"Avó" e "avô" mostram a oposição entre:', ['ó e ô', 'a e o', 'v e b', 'Nada'], 0, 'Vogais médias.'),
      mc('Um som com valor distintivo numa língua:', ['Tem em todas', 'Pode não ter em outra', 'Nunca muda', 'É sempre letra'], 1, 'Sistema.'),
      disc('Encontre cinco pares mínimos do português e indique os fonemas que opõem.', ['Pares', 'Fonemas', 'Explicação', 'Precisão'])],
  },
}),

aula({
  id: 'li1-3', titulo: 'Fonética e transcrição: como soa o português do Brasil', duracao: '150 min',
  aprendera: ['Descrever consoantes por ponto e modo de articulação', 'Conhecer as vogais orais e nasais do português', 'Usar símbolos básicos do Alfabeto Fonético Internacional', 'Reconhecer variações regionais de pronúncia'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>A escrita engana: "tia" é pronunciada de modos diferentes no Rio e em Recife, e a letra "x" tem vários sons. Como registrar com precisão o que se ouve?</p>
<h3>Articulação</h3>
<p>As consoantes se descrevem pelo ponto de articulação (lábios, dentes, céu da boca), pelo modo (oclusiva, fricativa, nasal, lateral) e pela vibração das cordas vocais (surda ou sonora) ${tag('fato')}. /p/ é oclusiva bilabial surda; /b/, oclusiva bilabial sonora ${tag('fato')}.</p>
<h3>Vogais</h3>
<p>O português do Brasil tem, em posição tônica, sete vogais orais: /a/, /ɛ/ (é), /e/ (ê), /i/, /ɔ/ (ó), /o/ (ô), /u/ ${tag('fato')}. Tem também vogais nasais, como em "lã", "lindo", "som" ${tag('fato')}.</p>
<h3>O Alfabeto Fonético Internacional</h3>
<p>O AFI (IPA) oferece símbolos e diacríticos para representar propriedades da fala. Use colchetes em uma transcrição fonética e barras para indicar unidades fonológicas. A escolha do nível de detalhe depende da pergunta de pesquisa ${tag('fato')}. "Casa" pode ser transcrita [ˈkazɐ] ${tag('fato')}.</p>
<h3>Variação</h3>
<p>Em grande parte do Brasil, /t/ e /d/ antes de [i] são pronunciados como [tʃ] e [dʒ] ("tchia", "djia"); em outras regiões, não ${tag('fato')}. O "r" em final de sílaba varia entre vibrante, tepe, aspirado e retroflexo, conforme a região ${tag('fato')}. O Atlas Linguístico do Brasil documenta essas variações ${tag('fato')}.</p>
<h3>O que realmente se ouve</h3>
<p>Uma gravação fornece um acontecimento situado. A mesma pessoa pode ler uma lista com cuidado, falar depressa numa conversa e repetir um enunciado após ouvir a pergunta do pesquisador. Antes de transcrever, anote se o trecho é leitura, entrevista ou conversa, e se há sobreposição de vozes. Em seguida escute uma vez para reconhecer a sequência geral e outra para localizar trechos duvidosos. Uma palavra reconhecida pelo contexto pode esconder a perda de um segmento no ruído. Se a gravação não permite decidir, marque a incerteza e indique onde ela ocorreu. A transcrição deve tornar a evidência inspecionável, inclusive quando o transcritor precisou reconstruir algo de modo provisório.</p>
<p>Por exemplo, de “vou para casa” podem sair realizações com diferentes graus de redução e separação entre palavras. A transcrição ortográfica mantém a unidade convencional da escrita e serve para situar o trecho; a transcrição fonética procura representar propriedades que se percebem na gravação. Sobreponha as duas linhas e verifique onde deixaram de corresponder palavra por palavra. Se aparecer uma versão reduzida de “para”, diga o que ouviu, onde estava o acento e se há ocorrência semelhante no mesmo trecho. A escrita comum permanece útil para leitura e busca. Seu papel é diferente do registro de detalhes de uma ocorrência particular. Não complete os detalhes fonéticos consultando somente a forma escrita.</p>
<h3>Três coordenadas para as consoantes</h3>
<p>A tabela da Associação Fonética Internacional organiza as consoantes pulmonares cruzando ponto e modo de articulação. Em [p], os dois lábios fecham a passagem oral e se abrem em seguida; [b] ocupa a mesma posição na tabela e distingue-se pelo vozeamento. [m] também pode usar fechamento bilabial, mas o escoamento pelo nariz permite distinguir seu modo. Monte uma tabela com essas três linhas e indique o que muda a cada par. Em [f] e [v], o lábio inferior se aproxima dos dentes superiores e o fluxo produz fricção. Comparar [p] com [f] é um bom teste didático da diferença entre fechamento total e estreitamento, ainda que também mude o ponto de contato.</p>
<p>Para observar o vozeamento, compare a própria produção prolongada de [s] e [z]. A fricção pode continuar nos dois casos, e a vibração percebida na garganta pode ajudar a distinguir as realizações. Use essa observação como apoio, pois toque e percepção auditiva não substituem uma medida acústica quando os sinais são ambíguos. As oclusivas são mais difíceis de prolongar; compare-as dentro de sílabas como “pa” e “ba”, em vez de impor o procedimento usado com fricativas. Em uma gravação ruim, registre apenas a diferença que puder ouvir com segurança. Uma escolha forçada entre dois símbolos pode criar uma regularidade que pertence ao transcritor, não aos falantes estudados.</p>
<h3>Vogais, posição e níveis de detalhe</h3>
<p>No quadro vocálico, as posições ajudam a localizar altura e anterioridade relativas da língua; o arredondamento dos lábios também diferencia símbolos. Compare [i] e [u] pronunciando duas sílabas equivalentes e observando a posição dos lábios. A tabela oferece uma referência para descrever o que varia. A vogal de uma palavra concreta pode aparecer em posição tônica ou átona, diante de outra vogal ou próxima a uma consoante nasal. Registre a posição antes de comparar duas palavras. Se o trecho contém apenas um exemplo de cada ambiente, faça uma observação descritiva limitada à amostra. Um quadro de símbolos não é um inventário automático das variedades de português.</p>
<p>O par “avó” e “avô” permite observar contrastes em vogais tônicas. Em outra situação, como a vogal final de uma palavra átona, a distribuição pode ser diferente. Para comparar as duas situações, transcreva primeiro as vogais ouvidas, depois indique onde cairia o acento e que palavras foram selecionadas. Use barras se estiver propondo uma análise fonológica, e colchetes para registrar a realização. As duas notações podem ter formatos próximos, mas respondem a perguntas diferentes. Uma transcrição ampla pode bastar para estudar um contraste. Uma anotação mais estreita é útil quando duração, nasalização ou detalhes de articulação são parte da pergunta e a gravação permite sustentá-los.</p>
<h3>Como discutir pronúncia regional</h3>
<p>Imagine dois registros de “tia”, um com [t] e outro com [tʃ] antes de [i]. Você pode comparar a forma de produzir a consoante e marcar que o ambiente seguinte é semelhante. Para atribuir a diferença a um lugar, precisaria de dados adicionais: pessoa, local de socialização linguística, estilo de fala, pergunta que provocou a resposta e mais de uma ocorrência por grupo. Evite identificar a variedade de alguém a partir de um único traço. Um mesmo falante pode produzir variantes diferentes, e um padrão frequente em uma localidade pode aparecer em outras. O contraste entre dois exemplos ensina a documentar a diferença. Sozinho, não estabelece quem a usa.</p>
<p>Um atlas ajuda a ler amostras organizadas por localidade, mas o mapa exige examinar a legenda. Um símbolo pode identificar o tipo de resposta encontrado no ponto de coleta; não representa cada pessoa que mora na área desenhada em torno do ponto. Confira também se duas cartas usam a mesma pergunta, a mesma posição na palavra e o mesmo recorte de pessoas. Quando um ponto está vazio, o vazio pode indicar ausência de dado ou uma regra de apresentação; não o converta em ausência da variante sem ler a convenção do mapa. A distinção entre uma observação local e uma generalização regional é parte da competência que a atividade de transcrição avalia.</p>
<h3>Revisar as decisões de transcrição</h3>
<p>Prepare uma tabela com instante aproximado, palavra, transcrição, evidência percebida e grau de confiança. Faça uma segunda escuta em ordem diferente e marque onde mudou de opinião. Em um trabalho em dupla, compare primeiro as anotações independentes. Quando os dois transcritores divergem, classifique o desacordo: um deles ouviu outro som, escolheu outra notação ou prestou atenção em propriedade diferente? A resposta permite ajustar a definição do que está sendo observado. A versão final pode manter duas possibilidades acompanhadas de justificativa. Quando o material foi gravado para a atividade, circule apenas a transcrição necessária e evite metadados que permitam identificar as pessoas sem autorização específica.</p>
<p>Ao apresentar seu resultado, escolha três fenômenos distintos e localize-os no trecho. Para cada um, mostre o símbolo utilizado e a propriedade que motivou a escolha. Se pretende propor um contraste fonológico, explique que outras palavras ou posições precisaria comparar. Se pretende caracterizar um hábito regional, indique o desenho de coleta necessário. Se o objetivo é apenas transcrever um trecho, a conclusão pode restringir-se àquele material. Esse limite torna o relatório mais preciso e prepara a aula seguinte, em que trechos e observações precisam ser convertidos em dados que outras pessoas consigam examinar.</p>`,
  vocabulario: [
    ['Ponto de articulação', 'Lugar onde o som é produzido na boca.'],
    ['Modo de articulação', 'Forma como o ar é obstruído ou liberado.'],
    ['Consoante sonora', 'Produzida com vibração das cordas vocais.'],
    ['AFI', 'Alfabeto Fonético Internacional.'],
    ['Palatalização', 'Mudança de um som em direção ao palato, como t → tʃ.'],
  ],
  exemplos: `<p><strong>“Porta” em três registros hipotéticos.</strong> Se três gravações apresentarem [ɾ], [x] e [ɻ] no fim da primeira sílaba, descreva a diferença articulatória e registre a posição comum. Esses exemplos treinam a transcrição. Compare gravações com contextos fonéticos e amostras identificadas antes de sugerir uma associação regional.</p><p><strong>Reescuta controlada.</strong> Em dois trechos simulados, um leitor produz “tia” após uma pausa e outro repete a palavra numa frase. Inspecione o começo de cada ocorrência, escolha um símbolo para o que efetivamente se ouve e anote se o ruído encobre a transição para a vogal. Compare os resultados sem atribuir a diferença à região dos leitores.</p>`,
  contexto: `<p>A Associação Fonética Internacional mantém oficialmente o quadro do alfabeto, com origens no fim do século XIX. O quadro organiza símbolos por propriedades que podem ser discutidas entre pesquisadores, mas não obriga todas as pesquisas a transcrever o mesmo conjunto de detalhes. Um trabalho sobre diferenças entre consoantes pode tratar a duração de vogais como detalhe secundário; uma pesquisa sobre ritmo talvez precise anotá-la. Ao usar o quadro, identifique sua versão e os símbolos relevantes ao problema.</p><p>No Brasil, os volumes iniciais do Atlas Linguístico do Brasil, de 2014, separam a introdução metodológica das cartas linguísticas. O volume introdutório apresenta a rede de pontos, os instrumentos e informações sobre os participantes. Essa estrutura mostra por que uma figura cartográfica precisa ser interpretada à luz da amostra e das perguntas. Para utilizar uma carta como evidência, registre qual carta foi lida, a variável que ela representa, os pontos comparados e os limites da generalização. As distribuições particulares citadas nesta aula continuam sujeitas a cotejo com as cartas pertinentes.</p>`,
  argumento: {
    titulo: 'Por que a ortografia não basta para estudar a fala', tag: 'argumento',
    premissas: ['A ortografia é uma convenção estável que não acompanha toda variação de pronúncia.', 'Uma mesma letra representa sons diferentes, e um mesmo som pode ser grafado de vários modos.', 'Para estudar a fala real, é preciso um sistema que registre sons, não letras.'],
    conclusao: 'Logo, a transcrição fonética é instrumento indispensável da linguística.',
    nota: 'A ortografia continua necessária para a escrita comum; são instrumentos diferentes.',
  },
  objecoes: [
    { objecao: 'Existe uma pronúncia "certa" do português, e as outras são erradas.', tag: 'debate',
      resposta: 'Há pronúncias de prestígio em certos contextos (como no rádio e na televisão), mas não há uma pronúncia natural mais correta: todas as variedades regionais têm sistemas regulares. O preconceito contra sotaques é social, não linguístico.' },
    { objecao: 'Quanto mais símbolos tiver a transcrição, melhor será seu resultado.', tag: 'debate',
      resposta: 'O detalhe ajuda quando responde à pergunta e a gravação o sustenta. Em vez de acrescentar propriedades duvidosas, compare duas transcrições e explique qual diferença é relevante. Indique as incertezas que um leitor poderia verificar.' },
  ],
  aplicacao: `<p>Selecione dez palavras consecutivas de fala espontânea em gravação autorizada para a atividade. Produza uma linha ortográfica e outra fonética. Numere três fenômenos, indique a posição no trecho e justifique cada símbolo pelo quadro do AFI. Faça uma segunda escuta e marque divergências ou pontos de baixa confiança. Na conclusão, descreva o que se ouve nessa amostra e explicite uma pergunta sobre pronúncia que precisaria de dados adicionais. Na entrega, omita identificadores e restrinja a circulação ao material cuja divulgação foi autorizada.</p>`,
  fonte: {
    obra: 'Associação Fonética Internacional, tabela do Alfabeto Fonético Internacional', link: { url: 'https://www.internationalphoneticassociation.org/content/ipa-chart' },
    orientacao: `<p>Comece na linha das oclusivas e na coluna das bilabiais. Compare [p] e [b] quanto ao ponto, ao modo e ao vozeamento. Use a tabela para identificar os símbolos que escolheu para o trecho gravado e assinale os casos em que não conseguiu distinguir duas realizações. O inventário regional requer dados de fala e metadados. VERIFICAÇÃO PENDENTE da distribuição regional na edição indicada do ALiB.</p>`,
  },
  perguntas: [
    { p: 'Como se descreve /b/?', r: 'Oclusiva bilabial sonora.' },
    { p: 'Quantas vogais orais tônicas tem o português do Brasil?', r: 'Sete.' },
    { p: 'O que é palatalização de /t/ antes de [i]?', r: 'A pronúncia [tʃ], como em "tchia".' },
  ],
  exercicios: [
    mc('/p/ e /b/ diferem em:', ['Ponto', 'Modo', 'Sonoridade', 'Nada'], 2, 'Cordas vocais.'),
    mc('Uma gravação contém uma oclusiva bilabial sonora no início de “bata”. Qual símbolo registra esse som em transcrição fonética?', ['[p]', '[b]', '[d]', '[m]'], 1, 'A sonoridade separa [b] de [p]; a articulação bilabial separa [b] de [d].'),
    mc('Em uma gravação, a última vogal de “leite” corresponde a uma vogal alta anterior oral. Qual símbolo registra essa realização?', ['[e]', '[ɨ]', '[i]', '[u]'], 2, '[i] é a vogal alta anterior oral.'),
    mc('Vogal nasal aparece em:', ['Casa', 'Lã', 'Pé', 'Bola'], 1, 'Nasalidade.'),
    mc('O "r" em final de sílaba no Brasil:', ['É igual em todo lugar', 'Varia conforme a região', 'Não existe', 'É sempre mudo'], 1, 'Variação.'),
    disc('Grave, transcreva e analise três fenômenos de pronúncia de um trecho de fala espontânea.', ['Gravação autorizada', 'Transcrição', 'Fenômenos', 'Explicação']),
  ],
  resumo: ['Ponto, modo, sonoridade.', 'Sete vogais orais tônicas; vogais nasais.', 'AFI entre colchetes.', 'Palatalização; variação do "r".', 'ALiB (2014).'],
  referencias: [
    { texto: 'Joaquim Mattoso Câmara Jr., Estrutura da língua portuguesa (1970).' },
    { texto: 'Associação Fonética Internacional, Handbook of the International Phonetic Association (1999).' },
    { texto: 'Projeto ALiB, Atlas Linguístico do Brasil (2014).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a transcrição', 'Consultar a fonte indicada'],
  revisao: [['Sonora', 'Cordas vibram.'], ['Sete vogais', 'Orais tônicas.'], ['[tʃ]', 'Palatalização.']],
  avancado: {
    texto: `<h3>Neutralização das vogais átonas</h3>
<p>Em posição átona final, muitas variedades do português do Brasil reduzem as vogais: "leite" soa [ˈlejtʃi] e "carro" soa [ˈkahu] ou semelhante ${tag('fato')}. As sete vogais tônicas reduzem-se a menos oposições em posição átona, fenômeno chamado neutralização ${tag('fato')}. Mattoso Câmara descreveu essa redução no sistema vocálico ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Joaquim Mattoso Câmara Jr., Estrutura da língua portuguesa (1970).' }],
    exercicios: [
      mc('Em posição átona final, muitas variedades reduzem as:', ['Consoantes', 'Vogais', 'Sílabas', 'Palavras'], 1, 'Neutralização.'),
      mc('"Leite" pronunciado com [i] final mostra:', ['Neutralização e palatalização', 'Erro', 'Nasalização', 'Nada'], 0, 'Fenômenos.'),
      mc('Quem descreveu o sistema vocálico do português foi:', ['Mattoso Câmara', 'Saussure', 'Chomsky', 'Anchieta'], 0, 'Estrutura.'),
      disc('Transcreva cinco palavras terminadas em -e e -o e descreva as reduções vocálicas.', ['Palavras', 'Transcrição', 'Reduções', 'Variação'])],
  },
}),

aula({
  id: 'li1-4', titulo: 'Métodos: corpus, coleta ética e comparação entre línguas', duracao: '150 min',
  aprendera: ['Planejar a coleta de dados linguísticos', 'Respeitar a ética da coleta', 'Usar corpora e frequências', 'Comparar línguas e identificar cognatos'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Afirmações sobre a língua ("ninguém mais usa o pronome vós", "os jovens falam pior") precisam de dados. Como obtê-los?</p>
<h3>Coleta de dados</h3>
<p>Dados linguísticos vêm de gravações de fala espontânea, entrevistas, questionários, textos escritos e julgamentos de falantes ${tag('fato')}. Registre a situação de uso e somente os metadados necessários para a pergunta. Se a idade interessar, por exemplo, uma faixa etária pode bastar ${tag('fato')}.</p>
<h3>Ética</h3>
<p>Gravar pessoas exige consentimento informado; com menores, também autorização dos responsáveis; os dados devem ser anonimizados ao publicar ${tag('fato')}.</p>
<h3>Corpus</h3>
<p>Um corpus é uma coleção organizada de textos ou falas usada para pesquisa ${tag('fato')}. Delimite as ocorrências comparáveis antes de contar. Em um exemplo hipotético, depois de excluir usos com outro sentido, se houver 30 ocorrências de “a gente” e 20 de “nós” na função de sujeito de primeira pessoa do plural, a proporção observada de “a gente” é 30/50, ou 60%. Informe a amostra e o denominador. Uma proporção isolada não demonstra mudança ao longo do tempo ${tag('fato')}. O projeto NURC (Norma Urbana Culta), iniciado nos anos 1970, gravou a fala culta de cinco capitais brasileiras ${tag('fato')}.</p>
<h3>Comparação</h3>
<p>Palavras de línguas diferentes com origem comum são cognatas: "pai", "padre" (espanhol), "père" (francês) vêm do latim pater ${tag('fato')}. A comparação sistemática de correspondências sonoras permitiu reconstruir parentescos, como o da família indo-europeia ${tag('fato')}. A lei de Grimm descreve mudanças consonantais na história do germânico. O contraste inicial entre o latim <em>pater</em> e o inglês <em>father</em> ilustra uma correspondência entre línguas aparentadas. O inglês não deriva essa palavra do latim; um par ilustra o padrão, que deve ser verificado em séries de cognatos ${tag('fato')}.</p>
<h3>Da pergunta ao desenho da coleta</h3>
<p>Uma investigação começa com uma pergunta que possa receber uma resposta observável. “As pessoas falam diferente em casa?” é ponto de partida, mas ainda deixa o fenômeno e o termo de comparação indefinidos. Uma formulação mais útil é perguntar como os mesmos participantes alternam “nós” e “a gente” em conversa informal e em uma entrevista dirigida. Defina de antemão o que conta como primeira pessoa do plural, quanto material será examinado e quais ocorrências não entram. Se a pergunta exige comparar tipos de interação, seja explícito sobre as características que distinguem esses tipos. Uma definição escrita reduz a tentação de aceitar exemplos favoráveis e excluir casos que contrariam a hipótese.</p>
<p>Cada método produz uma espécie de dado. Uma lista de palavras permite comparar o mesmo ambiente fonético entre participantes, mas diz pouco sobre a frequência das variantes na conversa. Uma entrevista oferece ocorrências mais contextualizadas e pode ser influenciada pela situação de gravação. Um julgamento de falante é evidência sobre o que aquela pessoa identifica como possível ou adequado no contexto proposto; não mede quantas vezes ela usa a construção. Escolher entre métodos depende da pergunta. Você pode combinar dois deles, desde que explique por que são complementares e mantenha identificável a procedência de cada observação.</p>
<h3>O que se conta e o que se deixa de fora</h3>
<p>Antes de calcular uma porcentagem, defina o conjunto de alternativas. Se o objetivo é descrever a escolha entre “nós” e “a gente” como sujeitos expressos, não acrescente ocorrências como “chamei a gente responsável”, em que a expressão tem outra função. Decida como lidar com trechos interrompidos, reformulações ou citações reproduzidas pelo participante. Escreva uma regra para casos duvidosos e teste-a numa amostra pequena. Se a regra mudar depois de observar os dados, volte a classificar a amostra anterior com o mesmo critério. Isso mantém a comparação inteligível e permite que outra pessoa reconheça por que dois analistas chegaram a números diferentes.</p>
<p>A unidade também pode ser o falante, a entrevista ou a ocorrência. Suponha que dois participantes produzam, respectivamente, 20 ocorrências de “a gente” em 25 casos e 2 em 10. Reunindo os registros, são 22 em 35, pouco menos de dois terços. Calculadas por participante, as proporções são 80% e 20%. Os números respondem a perguntas diferentes: o agregado descreve o conjunto de ocorrências e dá mais peso a quem falou mais; os números por pessoa mostram o contraste entre os dois participantes. Informe a unidade e os valores brutos. Uma porcentagem só não permite recuperar como o dado se distribui.</p>
<h3>Contexto e cuidado com os dados</h3>
<p>O fato de um arquivo estar disponível para ouvir não dispensa a leitura das condições de uso. Na atividade, dê preferência a dados públicos apropriados ao ensino ou exemplos simulados identificados como tais. Se for produzir gravações, combine com os participantes o objetivo, quem terá acesso, que material será entregue e por quanto tempo serão mantidos os arquivos. Separe a lista de contatos do material de trabalho e evite coletar atributos que não respondam à pergunta. Em fala gravada, retirar o nome do arquivo não impede que alguém reconheça a voz ou identifique a pessoa pelo contexto. Não reenvie gravações brutas quando a transcrição e a descrição forem suficientes.</p>
<p>O histórico institucional do NURC-RJ mostra um projeto interessado em descrever usos orais de grupos delimitados em centros urbanos. A palavra “norma” no nome do projeto não torna seus registros uma lista de formas exigidas pela gramática escolar. Leia o projeto que produziu o corpus, os perfis da amostra e o tipo de gravação antes de propor uma análise. Uma amostra culta urbana é útil para investigar seus participantes e condições. Para responder a perguntas sobre falantes fora desse recorte é preciso outro desenho. Essa leitura evita extrapolações mesmo quando o acervo é maior e melhor documentado que uma coleta de sala de aula.</p>
<h3>Comparação histórica por séries</h3>
<p>Na terceira parte do Curso, cap. II, §§1–2, Saussure distingue a regularidade de uma mudança e as condições em que ela opera. Para testar uma correspondência, prepare uma tabela de vários pares com significado e forma registrados em fontes. Marque a posição do som estudado, seus vizinhos e qualquer diferença de acento relevante. Depois examine os pares em que a correspondência não aparece. Alguns podem não ser cognatos, outros podem ser empréstimos ou ter contextos diferentes. Formular uma regra condicional é mais informativo que apagar as aparentes exceções. Uma série que permite localizar onde a hipótese falha vale mais do que uma lista selecionada apenas por parecer convincente.</p>
<p>Compare esse procedimento com o estudo de “nós” e “a gente”. Um conjunto de conversas gravadas num período descreve uma distribuição naquele recorte. Para sustentar uma afirmação de mudança histórica, marque diferenças de época e procure documentos comparáveis quanto a gênero e situação. Uma comparação entre entrevistas recentes e cartas antigas confunde época e modalidade se o desenho não enfrentar essa diferença. Da mesma forma, a semelhança entre dois vocábulos atuais não decide sua história sem evidência adicional. Em ambos os casos, o método consiste em explicitar o que precisa ficar comparável e o que pode justificar explicações rivais.</p>
<h3>Relatar um resultado verificável</h3>
<p>Organize o plano em cinco partes: pergunta, dados, critérios de inclusão, contagem e limites. Guarde uma tabela de trabalho com exemplos identificados por códigos, de preferência sem dados pessoais. Em um estudo de corpus, indique a versão do acervo e o critério utilizado para obter a amostra. Em uma comparação histórica, associe cada forma à fonte consultada e marque o que ainda precisa de cotejo. Mostre pelo menos um caso que complicou a classificação. A descrição final deve permitir que um leitor repita a contagem ou encontre o ponto em que adotaria outra decisão. Se a amostra for pequena, formule uma conclusão restrita aos dados, com uma sugestão de teste adicional.</p>
<p>Para verificar o plano antes da atividade final, peça a um colega que aplique suas regras a cinco ocorrências de um conjunto comum. Nos casos de desacordo, localize o trecho da regra que gerou interpretações distintas. Se os dois entenderam a regra da mesma forma e ainda discordam sobre o dado, talvez o registro esteja ambíguo e deva receber um código separado. Verifique também se uma comparação exige informações que o corpus não oferece. Dessa forma, uma revisão metodológica pode melhorar a pesquisa antes da coleta e evita que uma resposta vistosa esconda uma pergunta que não chegou a ser testada.</p>`,
  vocabulario: [
    ['Corpus', 'Coleção organizada de textos ou falas para pesquisa.'],
    ['Consentimento informado', 'Concordância esclarecida de quem é gravado.'],
    ['Anonimização', 'Retirada de dados que identificam a pessoa.'],
    ['Cognato', 'Palavra de origem comum em línguas diferentes.'],
    ['Lei de Grimm', 'Correspondências sonoras regulares entre o germânico e outras línguas indo-europeias.'],
  ],
  exemplos: `<p><strong>“Nós” e “a gente”.</strong> Em amostras simuladas, conte 40 ocorrências de “a gente” e cinco de “nós” em uma conversa. Em uma entrevista, conte dez de cada forma. As proporções são 40/45 e 10/20. A diferença descreve essas amostras. Antes de associá-la ao gênero da interação, verifique assunto, duração e contribuições por participante.</p><p><strong>Revisão da contagem.</strong> Duas ocorrências foram transcritas com dúvida. Mostre a proporção com e sem elas e diga por que a inclusão muda ou mantém sua interpretação. Registre a decisão antes de comparar a entrevista com outro trecho. Assim outra pessoa pode repetir o cálculo com a sua regra ou propor uma alternativa documentada.</p>`,
  contexto: `<p>No Brasil, o histórico do NURC-RJ situa a proposta de estudar Recife, Salvador, Rio de Janeiro, São Paulo e Porto Alegre na discussão de um projeto ibero-americano. O projeto brasileiro, iniciado em 1970 segundo o histórico institucional, buscava caracterizar a fala culta desses centros com critérios de coleta comparáveis. Trata-se de um recorte de pesquisa, útil para estudar usos documentados. Ao usar uma amostra do Rio ou de outra cidade, informe qual subcorpus consultou e qual pergunta seus registros permitem responder. O número de cidades informa o desenho do projeto; sozinho, não demonstra cobertura de toda a diversidade linguística do país.</p><p>A investigação histórica aborda outra escala e outro tipo de evidência. Na terceira parte do Curso, Saussure apresenta mudanças que só se observam em determinados ambientes e épocas. Uma coleta contemporânea e uma série documental pedem, portanto, controles diferentes. A primeira precisa definir participantes e situação; a segunda precisa verificar a procedência das formas, seus contextos e a cronologia. Essa distinção explica por que os exemplos do módulo pedem mais do que contar ocorrências ou notar semelhanças superficiais.</p>`,
  argumento: {
    titulo: 'Por que afirmações sobre a língua precisam de dados', tag: 'argumento',
    premissas: ['Nossa percepção da própria fala é imprecisa.', 'Impressões sobre "como os outros falam" sofrem de preconceito e de exemplos marcantes.', 'Contagens em dados reais corrigem essas distorções.'],
    conclusao: 'Logo, afirmações sobre uso linguístico devem apoiar-se em dados coletados com método.',
    nota: 'É o mesmo princípio estudado em Estatística: impressão não substitui contagem.',
  },
  objecoes: [
    { objecao: 'Semelhança de som prova parentesco entre línguas.', tag: 'debate',
      resposta: 'Semelhanças isoladas podem ser coincidência ou empréstimo. O método comparativo exige correspondências regulares em muitas palavras de vocabulário básico. Por isso propostas de parentesco baseadas em poucas semelhanças são vistas com cautela.' },
    { objecao: 'Se a porcentagem é exata, a amostra demonstra uma tendência de toda a população.', tag: 'debate',
      resposta: 'A conta pode estar correta e ainda descrever apenas os casos coletados. Compare o número de falantes, o recorte e os ambientes observados. Diga qual amostragem precisaria acrescentar para ampliar a conclusão.' },
  ],
  aplicacao: `<p>Planeje uma pequena coleta a partir de um corpus público adequado ou de exemplos simulados. Defina o fenômeno, as alternativas, os participantes ou trechos elegíveis, a situação e a forma de contagem. Prepare uma regra para casos ambíguos e teste-a em cinco ocorrências. Informe os totais brutos e o denominador. Se decidir coletar fala, descreva o consentimento, o acesso ao material e o cuidado com a identificação antes de gravar. Termine com uma inferência sustentada pela amostra e uma pergunta que exigiria outro desenho de pesquisa.</p>`,
  fonte: {
    obra: 'Ferdinand de Saussure, Curso de linguística geral (1916), parte sobre linguística diacrônica', link: null,
    orientacao: `<p>No <a href="https://fr.wikisource.org/wiki/Cours_de_linguistique_g%C3%A9n%C3%A9rale/Troisi%C3%A8me_partie">Curso, terceira parte, cap. II, §§ 1–2</a>, compare a regularidade das mudanças sonoras e as condições em que ocorrem. Para “a gente” e “nós”, identifique o recorte sincrônico da coleta e escreva que dados de outras épocas precisaria ter para sustentar uma conclusão diacrônica.</p>`,
  },
  perguntas: [
    { p: 'O que é um corpus?', r: 'Uma coleção organizada de textos ou falas para pesquisa.' },
    { p: 'O que exige a gravação de pessoas?', r: 'Consentimento informado e anonimização ao publicar.' },
    { p: 'De que palavra latina vêm "pai", "padre" e "père"?', r: 'De pater.' },
  ],
  exercicios: [
    mc('O projeto NURC gravou a fala de:', ['Duas capitais', 'Cinco capitais', 'Todo o interior', 'Nenhuma'], 1, 'Norma urbana culta.'),
    mc('A relação entre o p inicial de “pater” e o f inicial de “father”, tomada como parte de uma série de correspondências, ilustra qual explicação?', ['Mudança consonantal descrita pela lei de Grimm', 'Empréstimo direto de uma palavra latina pelo inglês moderno', 'Coincidência de som entre palavras sem ancestralidade comum', 'Sonorização condicionada descrita pela lei de Verner'], 0, 'O par ilustra a correspondência; a regularidade exige uma série de pares.'),
    mc('Para publicar dados de fala, deve-se:', ['Mostrar nomes', 'Anonimizar', 'Inventar', 'Nada'], 1, 'Ética.'),
    mc('Cognatos são palavras de:', ['Mesmo som por acaso', 'Origem comum', 'Sentido oposto', 'Mesma escrita'], 1, 'Parentesco.'),
    mc('Parentesco entre línguas exige:', ['Uma semelhança', 'Correspondências regulares', 'Mesmo país', 'Mesma religião'], 1, 'Método comparativo.'),
    disc('Planeje uma coleta sobre um fenômeno de variação, com informantes, consentimento e contagem.', ['Fenômeno', 'Informantes', 'Consentimento', 'Contagem']),
  ],
  resumo: ['Dados: gravação, entrevista, textos.', 'Consentimento e anonimização.', 'Corpus e frequências; NURC.', 'Cognatos; lei de Grimm.', 'Dados > impressões.'],
  referencias: [
    { texto: 'Ferdinand de Saussure, Curso de linguística geral (1916).' },
    { texto: 'Joaquim Mattoso Câmara Jr., Estrutura da língua portuguesa (1970).' },
    { texto: 'Umberto Eco, Como se faz uma tese.', livro: 'eco-tese' },
    { texto: 'Projeto NURC-RJ, histórico institucional.', link: { url: 'https://nurcrj.letras.ufrj.br/historico.htm' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o plano de coleta', 'Ler a fonte indicada'],
  revisao: [['Corpus', 'Coleção.'], ['Consentimento', 'Ética.'], ['Grimm', 'p ↔ f.']],
  avancado: {
    texto: `<h3>Do latim ao português</h3>
<p>O português vem do latim falado na Península Ibérica ${tag('fato')}. Mudanças regulares explicam formas atuais: o -l- entre vogais caiu (dolore → dor), o -n- entre vogais caiu nasalizando (luna → lua, com nasalização antiga), e pl- inicial virou ch- (plorare → chorar) ${tag('fato')}. Essas regularidades permitem prever e explicar formas ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Joaquim Mattoso Câmara Jr., História e estrutura da língua portuguesa (1975).' }],
    exercicios: [
      mc('Plorare → chorar mostra a mudança:', ['pl- → ch-', 'l → r', 'o → u', 'Nada'], 0, 'Regularidade.'),
      mc('Dolore → dor mostra a queda de:', ['-l- entre vogais', '-d- inicial', '-r final', 'Nada'], 0, 'Lenição.'),
      mc('O português vem do latim:', ['Clássico escrito', 'Falado', 'Grego', 'Árabe'], 1, 'Latim vulgar.'),
      disc('Explique três mudanças do latim ao português com exemplos.', ['Mudanças', 'Exemplos', 'Regularidade', 'Fontes'])],
  },
}),

avaliacao('li1-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>Questões objetivas sobre linguagem, níveis de análise, fonética e métodos, e duas discursivas de aplicação.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4.</li><li>Releia seu glossário.</li><li>Releia sua transcrição e seu plano de coleta.</li></ul>
<h3>Conferência das discursivas</h3>
<p>Na primeira resposta, identifique a concordância, marque o que a frase escrita permite inferir e explicite que dados de pronúncia faltam. Se apresentar uma transcrição possível, diga qual pronúncia você supôs. Para a pragmática, compare dois contextos, como uma justificativa por atraso e um relato neutro.</p>
<p>Na segunda, separe transcrição ortográfica e fonética. Localize três fenômenos na transcrição e explique a escolha de cada símbolo. Descreva o procedimento de consentimento e omita identificadores pessoais. A entrega da transcrição e do método é suficiente; não anexe áudio ou dados de identificação sem autorização específica para compartilhamento.</p>`,
[
  disc('Analise a frase "A gente chegamos tarde ontem" em todos os níveis (fonético, morfológico, sintático, semântico e pragmático), distinguindo descrição e norma.', ['Identifica sujeito, flexão verbal e marcadores temporais, com exemplos da frase', 'Distingue o que é observável na escrita de hipóteses de pronúncia e nomeia o dado oral necessário', 'Explica separadamente o conteúdo expresso e duas possíveis interpretações em contextos diferentes', 'Descreve a concordância ocorrência por ocorrência e justifica uma alternativa adequada à escrita formal']),
  disc('Apresente a transcrição de um trecho de fala que você gravou, com três fenômenos identificados e os cuidados éticos tomados.', ['Entrega a transcrição com convenções declaradas e sinaliza segmentos incertos', 'Localiza três ocorrências no trecho e justifica a classificação de cada uma', 'Explicita consentimento e anonimiza nomes ou informações identificáveis', 'Descreve as etapas da coleta e da transcrição e limita as conclusões à amostra analisada']),
]),
];
