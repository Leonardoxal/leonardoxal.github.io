// Física III — interpretações e grandes debates (etapas 6 e 7 do percurso de Física).
// Mecanicismo e filosofia natural; realismo, instrumentalismo e interpretações da mecânica quântica;
// o caso Galileu; determinismo, acaso, cosmologia e ajuste fino.
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'fi3-1', titulo: 'Mecanicismo e filosofia natural: o que é a matéria?', duracao: '150 min',
  aprendera: ['Distinguir mecânica como teoria física de mecanicismo como família de teses metafísicas', 'Reconstruir o conceito cartesiano de matéria como extensão e reconhecer seu contexto de filosofia natural', 'Comparar a análise de qualidades sensíveis em Galileu com a distinção posterior de Locke sem tratar os autores como idênticos', 'Explicar com fontes o desacordo entre Leibniz e Clarke sobre gravitação, causa e ação a distância', 'Avaliar o que os conceitos de campo e quantum autorizam concluir sobre a ontologia da matéria e o que permanece interpretação'],
  prereq: ['FI2-1 a FI2-5: mecânica newtoniana, campos, quantização, relatividade e fontes históricas; distinguir resultado empírico de interpretação'],
  explicacao: `
<h3>O problema</h3>
<p>Uma teoria física pode descrever movimentos com grande precisão sem, por isso, decidir sozinha tudo o que existe. “Mecânica” designa aqui modelos matemáticos de movimento e interação; “mecanicismo” designa teses históricas variadas, segundo as quais a natureza deve ser explicada por corpos, partes, movimentos e leis desse tipo. A pergunta central é: quando um modelo mecânico funciona, que conclusão ontológica — se alguma — podemos tirar dele?</p>
<h3>Descartes: extensão, corpo e explicação</h3>
<p>Na segunda parte dos <em>Princípios da filosofia</em> (1644), René Descartes trata a extensão em comprimento, largura e profundidade como essência da matéria corporal. Corpos diferem por figura, tamanho, posição e movimento; em sua física, uma natureza sem vazio e formada por matéria em movimento permite explicar fenômenos por contato e rearranjo de partes. Essa proposta é mais ampla que a mecânica escolar: inclui uma metafísica da substância extensa, uma teoria do conhecimento e uma filosofia natural. Sua identificação entre corpo e extensão não é um resultado experimental isolado, mas uma tese integrada ao sistema cartesiano. Tampouco se deve resumir Descartes pela frase “tudo é máquina”: ele distingue substância pensante e substância extensa, e sua teoria dos animais não autoriza reduzir automaticamente a pessoa humana a um mecanismo.</p>
<p>Descartes procurava explicações inteligíveis que evitassem qualidades ocultas entendidas como rótulos sem mecanismo. Um modelo por contato parecia promissor: se partes materiais se chocam e transmitem movimento, podemos perguntar por forma, velocidade e trajetória. Mas a inteligibilidade de uma explicação não garante sua verdade; o modelo também precisa corresponder aos fenômenos. A física cartesiana dos vórtices, por exemplo, rivalizou com a gravitação newtoniana e não se manteve como descrição adequada do sistema planetário. O caso ensina a distinguir uma ambição filosófica — explicar tudo por mecanismos — de uma teoria física específica, que pode ser comparada com observações e substituída.</p>
<h3>Galileu, percepção e propriedades dos corpos</h3>
<p>No §48 de <em>O ensaiador</em> (1623), Galileu compara propriedades como figura, número e movimento com sabores, odores, sons e cores. O texto considera que as segundas dependem da presença de um ser sensível, enquanto movimentos e formas podem ser concebidos nos corpos. Ele propõe ainda mecanismos corpusculares para algumas sensações. Trata-se de um argumento filosófico-natural historicamente importante, não de uma descoberta experimental que tenha provado que cores são “irreais”. A luz, a superfície, a iluminação, o sistema visual e a experiência perceptiva participam de níveis diferentes de descrição; dizer que cor depende do observador não significa que a percepção seja arbitrária ou que não haja causas físicas objetivas.</p>
<p>John Locke, no <em>Ensaio sobre o entendimento humano</em>, Livro II, capítulo VIII, sistematiza a distinção entre qualidades primárias (como solidez, extensão, figura, movimento ou repouso e número) e secundárias (poderes dos corpos de produzir sensações como cor, som, sabor e odor). Locke não é simplesmente Galileu repetido: sua teoria das ideias, da semelhança e dos poderes causais tem estrutura própria. “Primária” e “secundária” são categorias de uma discussão sobre corpo, percepção e conhecimento; não significam que uma propriedade seja importante e outra dispensável. A física pode explicar relações entre espectro luminoso e respostas de instrumentos; a psicologia e a fisiologia investigam a percepção; a metafísica pergunta o que significa uma qualidade pertencer ao objeto. Essas perguntas se relacionam, mas não são intercambiáveis.</p>
<h3>Newton, Leibniz e a disputa sobre gravitação</h3>
<p>A lei de Newton descreve quantitativamente a gravitação e permite calcular órbitas. Isso não equivale a apresentar um mecanismo de contato que cause a gravidade. No Escólio Geral dos <em>Principia</em>, Newton escreve que ainda não deduziu dos fenômenos a causa dessa propriedade e não inventa hipóteses para preencher a lacuna. A formulação não significa que ele considere a causa inexistente nem que proíba toda investigação futura; significa que separa a regularidade sustentada pelos fenômenos de uma causa que sua demonstração não estabeleceu.</p>
<p>Na correspondência com Samuel Clarke, Gottfried Wilhelm Leibniz critica o que entende como atração natural sem meio intermediário. Em sua quinta réplica, Clarke responde que “atração” pode nomear o fenômeno e sua lei, sem afirmar que se conhece a causa eficiente; uma propriedade observável não se torna falsa porque sua causa permanece desconhecida. É uma controvérsia real sobre explicação, causalidade e o que conta como qualidade oculta, não uma disputa simples em que um filósofo rejeita a ciência e o outro resolve o mecanismo. As posições de Newton, Leibniz e Clarke não podem ser reduzidas a “Newton acreditava em ação instantânea à distância” sem considerar outros textos e as ambiguidades de suas noções de causa e mediação.</p>
<p>Por isso, não diga que o mecanicismo foi definitivamente superado pela gravitação. A mecânica newtoniana permaneceu extraordinariamente eficaz em seu domínio, embora a causa da gravidade não fosse explicada por contato no próprio formalismo. Teorias posteriores, como a relatividade geral, usam uma descrição geométrica do campo gravitacional; isso muda o quadro teórico, mas não elimina a utilidade newtoniana em regimes apropriados nem encerra a discussão filosófica sobre causalidade e realidade física. A história mostra revisões, coexistência de modelos e mudanças de critérios explicativos, não uma linha reta de vitória de uma escola.</p>
<h3>O mecanicismo como tese e os limites da inferência</h3>
<p>“A natureza apresenta regularidades quantitativas que modelos físicos conseguem descrever” e “somente matéria em movimento existe” não são a mesma afirmação. A segunda acrescenta uma tese de exaustividade ontológica. Para inferi-la da primeira, seria necessária uma premissa de ligação — por exemplo, que tudo o que existe deve ser explicável em termos da entidade postulada pela teoria física. Essa premissa não vem automaticamente de uma equação ou de um experimento; precisa ser defendida filosoficamente. Ao mesmo tempo, não se deve declarar que toda tese metafísica é imune à evidência: se uma versão do mecanicismo prevê consequências observáveis, essas consequências podem ser examinadas; se não prevê, sua avaliação exige outros argumentos e critérios de coerência.</p>
<p>O realismo científico, o instrumentalismo e o materialismo também não formam duas opções idênticas. Um realista pode acreditar que entidades teóricas são reais sem afirmar que a teoria atual descreve tudo. Um instrumentalista pode usar modelos para prever observações sem aceitar que sejam retratos literais do mundo. Um materialista pode defender teses diversas sobre mente, matéria e causalidade; não se deve atribuir a todos a frase “só existem bolas e choques”. O sucesso empírico conta como evidência a favor de uma teoria, mas o passo de uma teoria bem-sucedida para uma ontologia completa envolve comparação de alternativas, explicação de suas virtudes e reconhecimento de limites.</p>
<h3>Campo, quanta e a imagem da matéria</h3>
<p>Faraday e Maxwell desenvolveram conceitos de campo para representar estados físicos distribuídos no espaço e relações locais entre grandezas. A formulação de Maxwell de 1865 ainda emprega modelos de meio e suas próprias hipóteses; não é a teoria de campos moderna já pronta. Campos tornaram possível modelar propagação e interação sem descrever tudo como choques entre pequenas esferas rígidas, mas não provam, por si, que todo mecanicismo esteja errado. O que contam como entidades físicas e como interpretar matematicamente os campos são questões debatidas.</p>
<p>Na teoria quântica de campos contemporânea, partículas observadas são descritas como excitações de campos quantizados em modelos específicos. Essa formulação difere das partículas imutáveis da imagem corpuscular clássica, mas não autoriza dizer sem qualificação que “tudo é energia” ou que uma metáfora de ondas resolve a ontologia. A relatividade, a teoria quântica e os campos modificaram profundamente os conceitos de matéria, interação e medição. O desacordo entre interpretações filosóficas da teoria quântica, assunto da próxima aula, mostra que uma mesma estrutura matemática pode ser interpretada de maneiras concorrentes.</p>
<h3>Heisenberg e a analogia da potência</h3>
<p>Em <em>Física e filosofia</em> (1958), Heisenberg recorre ao termo latino <em>potentia</em> para interpretar aspectos da situação quântica antes da medição e a passagem de possibilidades a resultados determinados. Essa aproximação pode ser filosoficamente sugestiva, mas não torna a mecânica quântica idêntica à física de Aristóteles nem demonstra o hilemorfismo. Heisenberg propõe uma interpretação; os conceitos físicos, os conceitos aristotélicos e a comparação entre eles precisam ser estudados em suas fontes próprias. A passagem exata da obra de Heisenberg e o cotejo com Aristóteles permanecem VERIFICAÇÃO PENDENTE nesta versão.</p>
<p>O hilemorfismo aristotélico entende substâncias corpóreas por princípios de matéria e forma; potência e ato ajudam a analisar mudança e capacidade. Não é simplesmente uma teoria antiga de partículas, nem uma hipótese empírica pronta para competir com a teoria quântica. Uma comparação séria pergunta o que cada conceito explica, quais são suas condições de aplicação e onde a analogia falha. Filósofos podem propor interpretações neo-aristotélicas da física, mas devem identificá-las como interpretações contemporâneas, não como consenso dos físicos ou doutrina científica comprovada.</p>`,
  vocabulario: [
    ['Mecânica', 'Modelos e leis físicos que descrevem movimentos e interações em condições especificadas.'],
    ['Mecanicismo', 'Família de teses que privilegia explicações por partes, movimentos e leis; versões históricas diferem.'],
    ['Qualidades primárias', 'Em Galileu e Locke, propriedades concebidas como pertencentes aos corpos; o elenco e a teoria diferem por autor.'],
    ['Qualidades secundárias', 'Em Locke, poderes dos corpos de produzir sensações; a análise de Galileu possui formulação própria.'],
    ['Ação a distância', 'Termo para interação sem meio intermediário especificado; não resolve por si a questão sobre causa e mediação.'],
    ['Campo', 'Grandeza física definida em regiões do espaço-tempo e usada para representar interações e propagação.'],
    ['Potentia', 'Termo aristotélico de potência, empregado por Heisenberg como analogia interpretativa; não identifica duas teorias.'],
    ['Hilemorfismo', 'Análise aristotélica das substâncias corpóreas por matéria e forma, distinta de uma hipótese de partículas.'],
  ],
  exemplos: `<p><strong>Uma maçã vermelha sob luz branca e sob luz azul:</strong> a fonte luminosa fornece distribuições espectrais diferentes; a superfície interage com essa luz; um colorímetro registra uma medida sob condições declaradas; o sistema visual gera uma experiência de cor. Um modelo físico relaciona luz, superfície e detector; a neurociência estuda processamento sensorial; a filosofia pergunta como a qualidade percebida se relaciona com as propriedades medidas. Se a maçã parece escura sob iluminação azul, isso não mostra que a cor seja “só subjetiva” nem que o instrumento esgote a experiência. Mostra que a aparência depende de condições que precisam ser explicitadas. Ao comparar Galileu e Locke, cite a tese de cada um em vez de chamar todas essas camadas de “qualidades secundárias”.</p>`,
  contexto: `<p><strong>Contexto histórico:</strong> a filosofia mecânica dos séculos XVII e XVIII cresceu em meio a debates sobre matéria, vazio, movimento, corpo, percepção e causas. Descartes propôs um universo pleno de matéria extensa e movimentos; Newton formulou leis quantitativas que se aplicavam a movimentos terrestres e celestes sem derivar dos fenômenos a causa última da gravidade; Leibniz e Clarke debateram se atração sem meio intermediário era explicação suficiente ou ocultava uma causa. O conflito não se reduz a “racionalistas contra experimentalistas”: todos discutiam razões, fenômenos e pressupostos, mas discordavam sobre o que contava como causa inteligível.</p><p><strong>Brasil e leitura acadêmica:</strong> a pergunta pode ser trabalhada sem inventar uma escola filosófica nacional ou atribuir posição não conferida a um autor brasileiro. Para uma investigação local, o estudante deve localizar uma edição brasileira das obras de Descartes, Galileu, Newton ou Leibniz, registrar tradutor, editora, ano e páginas, e comparar uma escolha de tradução com o original acessível. A existência de uma tradução não comprova que ela seja literal ou crítica; a ficha bibliográfica precisa identificar a edição realmente usada. Uma futura ligação a Mário Ferreira dos Santos deve ser acrescentada somente depois de localizar e ler a passagem pertinente de sua obra.</p>`,
  argumento: {
    titulo: 'O sucesso de um modelo mecânico prova uma ontologia completa?', tag: 'argumento',
    premissas: ['O sucesso empírico de uma teoria física apoia suas previsões e a adequação de seus modelos nos domínios testados.', 'A tese de que apenas as entidades e propriedades do modelo existem acrescenta uma afirmação de exaustividade ontológica.', 'A conclusão de exaustividade requer uma premissa de ligação entre êxito explicativo e descrição completa da realidade, que deve ser defendida e comparada com alternativas.'],
    conclusao: 'Portanto, o êxito de uma mecânica não implica, sem argumento adicional, que tudo o que existe se reduza à ontologia mecânica; ele constitui evidência relevante, mas não uma dedução automática dessa tese.',
    nota: 'Versões do mecanicismo podem ter consequências empíricas e ser avaliadas também pelos dados. O argumento rejeita a inferência automática, não declara a metafísica imune a evidência nem prova o dualismo.',
  },
  objecoes: [
    { objecao: 'Se uma teoria prevê fenômenos novos e integra resultados antes separados, a melhor explicação é que suas entidades teóricas são reais. Negar essa conclusão parece aceitar previsões sem explicação e tornar o sucesso da ciência um milagre.', tag: 'debate',
      resposta: 'Essa é uma objeção realista forte: sucesso novo e unificação contam a favor de uma teoria, e o instrumentalismo precisa explicar por que previsões tão fecundas funcionam. Porém, realismo sobre entidades da teoria não implica que a teoria atual seja ontologicamente completa nem que toda realidade se reduza às categorias do modelo. Para avançar, compare teorias concorrentes, seus êxitos, pressupostos e limites; não conclua por uma simples oposição entre “explicar” e “negar a realidade”.' },
    { objecao: 'A própria distinção entre mecânica física e mecanicismo filosófico é artificial: qualquer modelo já pressupõe o que existe, e medições de campos, partículas e interações seriam suficientes para eliminar entidades não físicas.', tag: 'debate',
      resposta: 'Teorias físicas realmente pressupõem e restringem compromissos sobre o mundo; filosofia não é um compartimento sem contato com a evidência. Mas um compromisso local — por exemplo, que um campo descreve dados com sucesso — não equivale automaticamente à tese universal de que nenhum outro tipo de realidade existe. A conclusão depende de como interpretamos o modelo, das alternativas e de argumentos sobre causalidade e explicação. A evidência pode pesar contra uma ontologia, mas a inferência precisa ser explicitada.' },
  ],
  aplicacao: `<p>Monte um quadro de quatro colunas: Descartes, Galileu, Newton/Clarke e Leibniz. Em cada linha, registre (1) o que o texto primário afirma sobre matéria, qualidades ou gravitação; (2) que tipo de causa ou explicação aceita; (3) uma evidência ou passagem que sustenta sua leitura; (4) o que a fonte não permite concluir. Acrescente uma quinta coluna, “minha inferência”, para não misturar interpretação com paráfrase. Termine com 300–400 palavras avaliando se o êxito de uma teoria física justifica uma tese de exaustividade ontológica. Identifique uma premissa de ligação e apresente a melhor objeção a ela. Se não tiver a fonte integral ou edição identificável, escreva VERIFICAÇÃO PENDENTE.</p>`,
  fonte: {
    obra: 'Galileu Galilei, Il Saggiatore (1623), §48; René Descartes, Principia philosophiae (1644), parte II; correspondência Leibniz–Clarke, quinta carta/resposta (1716)',
    link: { url: 'https://stanford.edu/~jsabol/certainty/readings/Galileo-Assayer.pdf', rotulo: 'Galileu, The Assayer, tradução inglesa, trecho final da seção sobre qualidades' },
    orientacao: `<p>Leia a passagem de Galileu indicada no PDF e registre o número da seção na edição consultada; a tradução acessível não substitui cotejo com o italiano. Compare-a com Descartes, parte II, sobre matéria extensa, e com a quinta carta de Leibniz e a quinta resposta de Clarke sobre gravitação. Marque autor, interlocutor, data e edição em cada nota. Na leitura de Locke, use o Livro II, capítulo VIII, mas não atribua a Locke a mesma tese de Galileu sem cotejar os textos. A referência a Heisenberg fica como leitura avançada: a passagem exata de “potentia” ainda precisa ser conferida na edição utilizada.</p>`,
  },
  perguntas: [
    { p: 'O que é o mecanicismo?', r: 'A tese de que a natureza se explica por partes materiais em movimento.' },
    { p: 'Qual a crítica de Leibniz à gravitação de Newton?', r: 'Que a ação a distância seria uma qualidade oculta.' },
    { p: 'Que noção aristotélica Heisenberg evocou?', r: 'A potência.' },
  ],
  exercicios: [
    mc('Descartes identificou a matéria com a:', ['Forma', 'Extensão', 'Alma', 'Energia'], 1, 'Princípios.'),
    mc('Cor e sabor foram classificados como qualidades:', ['Primárias', 'Secundárias', 'Ocultas', 'Divinas'], 1, 'Galileu e Locke.'),
    mc('"Não finjo hipóteses" é frase de:', ['Newton', 'Descartes', 'Leibniz', 'Boyle'], 0, 'Escólio geral.'),
    mc('Física e filosofia é de:', ['Heisenberg', 'Einstein', 'Bohr', 'Planck'], 0, '1958.'),
    mc('O mecanicismo é uma tese:', ['Experimental', 'Metafísica', 'Jurídica', 'Estatística'], 1, 'Argumento.'),
    disc('Compare a filosofia natural aristotélica e o mecanicismo quanto à matéria, à causa e ao movimento.', ['Matéria', 'Causa', 'Movimento', 'Avaliação']),
  ],
  resumo: ['Mecânica física e mecanicismo filosófico são conceitos relacionados, mas não idênticos.', 'Galileu e Locke discutem propriedades e percepção em teorias distintas.', 'Leibniz e Clarke divergem sobre gravitação, mediação e causa.', 'Campo e quanta mudam modelos sem determinar sozinhos uma ontologia completa.', 'A analogia de Heisenberg com potentia é uma interpretação, com fonte primária ainda pendente.'],
  referencias: [
    { texto: 'Galileu Galilei, Il Saggiatore (1623), §48; tradução inglesa em The Assayer, PDF da Stanford University. Trecho sobre qualidades sensíveis consultado diretamente na tradução; cotejo com o italiano e a edição usada continua pendente: https://stanford.edu/~jsabol/certainty/readings/Galileo-Assayer.pdf.' },
    { texto: 'René Descartes, Principia philosophiae (1644), parte II, especialmente §§4 e 23–25; seleção da tradução de John Veitch (1901), Project Gutenberg: https://www.gutenberg.org/cache/epub/4391/pg4391.html. A página de arquivo foi identificada, mas seu conteúdo primário não foi conferido diretamente nesta entrega; VERIFICAÇÃO PENDENTE.', livro: 'descartes-principios' },
    { texto: 'John Locke, An Essay Concerning Human Understanding (1690), Livro II, cap. VIII, “Some Further Considerations Concerning Our Simple Ideas”: https://www.gutenberg.org/files/10615/10615-h/10615-h.htm. Passagem e edição a conferir diretamente: VERIFICAÇÃO PENDENTE.' },
    { texto: 'G. W. Leibniz e Samuel Clarke, The Leibniz–Clarke Correspondence (1715–1716), quinta carta de Leibniz §§45 e 113 e quinta resposta de Clarke §§45 e seguintes; tradução de Jonathan Bennett (Early Modern Texts): https://www.earlymoderntexts.com/assets/pdfs/leibniz1715.pdf. Texto consultado diretamente na tradução; cotejo com francês/inglês original pendente.' },
    { texto: 'Isaac Newton, General Scholium aos Principia, texto normalizado pelo Newton Project: https://newtonproject.ox.ac.uk/view/texts/normalized/NATP00056?end=par4&start=par3. Consultada a passagem de “hypotheses non fingo”; não verifica as leis do movimento.' },
    { texto: 'Werner Heisenberg, Physics and Philosophy (1958), cap. III, pp. 15–16 na edição inglesa usual; a atribuição da formulação “quantitative version of the old concept of potentia” e sua relação com Aristóteles precisam ser conferidas na própria edição: VERIFICAÇÃO PENDENTE.' },
    { texto: 'Aristóteles, Física, Livro III (mudança, potência e ato), e Metafísica, Livro Θ; seleção exata para comparação e edição a indicar: VERIFICAÇÃO PENDENTE.', livro: 'aristoteles-fisica' },
  ],
  criterios: ['Distinguir em um parágrafo a teoria mecânica específica da tese ontológica mecanicista e identificar a premissa que ligaria uma à outra.', 'Analisar pelo menos uma passagem de fonte primária, com autor, obra, seção/localizador e distinção entre paráfrase e inferência própria.', 'Comparar Galileu e Locke sem atribuir aos dois uma teoria idêntica das qualidades.', 'Reconstruir a crítica de Leibniz e a resposta de Clarke com suas razões e limites, sem reduzir o debate a caricatura.', 'Revisar a resposta discursiva com contraexemplo ou objeção forte e indicar toda fonte que não conseguiu consultar como VERIFICAÇÃO PENDENTE.'],
  revisao: [['Extensão', 'Descartes.'], ['Secundárias', 'Cor, sabor.'], ['Potência', 'Heisenberg.']],
  avancado: {
    texto: `<h3>Campo não encerra sozinho o debate ontológico</h3>
<p>Faraday e Maxwell desenvolveram representações de campo que descrevem grandezas distribuídas e relações locais. A formulação de Maxwell de 1865 contém um modelo de meio, equações e hipóteses próprias; a linguagem atual de campos relativísticos e quânticos não deve ser projetada sem ressalva sobre seu texto. Em teorias de campo, interações podem ser representadas localmente e sinais obedecem limites de propagação, mas isso não significa que todo modelo de força anterior tenha sido simplesmente apagado: a gravitação newtoniana continua útil como aproximação em seu domínio, e ainda discutimos como interpretar os campos matemáticos.</p>
<p>Na teoria quântica de campos, partículas são estados/excitações associados a campos quantizados, conforme o modelo e o contexto. Essa formulação não é uma coleção de minúsculas esferas clássicas, mas também não autoriza uma conclusão filosófica automática de que “só existem campos” ou de que “tudo é energia”. Os termos devem ser definidos pela teoria física; a tese de que eles esgotam a realidade requer argumento adicional. Cotejo de um texto introdutório de teoria quântica de campos e das passagens históricas de Faraday/Maxwell permanece VERIFICAÇÃO PENDENTE.</p>`,
    leituras: [{ texto: 'James Clerk Maxwell, “A Dynamical Theory of the Electromagnetic Field” (1865), seções sobre o campo e propagação: https://doi.org/10.1098/rstl.1865.0008. Leitura avançada das passagens específicas pendente.' }, { texto: 'Richard Feynman, Lições de física, vol. 2; edição e capítulos para campo eletromagnético devem ser identificados pelo estudante.' }],
    exercicios: [
      mc('O conceito de campo foi introduzido por:', ['Faraday e Maxwell', 'Descartes', 'Aristóteles', 'Kepler'], 0, 'Eletromagnetismo.'),
      mc('No campo, as influências se propagam com velocidade:', ['Infinita', 'Finita', 'Nula', 'Aleatória'], 1, 'Propagação.'),
      mc('Na física atual, partículas são vistas como:', ['Bolinhas duras', 'Excitações de campos', 'Ilusões', 'Números'], 1, 'Teoria quântica de campos.'),
      disc('Explique por que o conceito de campo enfraquece o mecanicismo clássico.', ['Campo', 'Mecanicismo', 'Diferença', 'Avaliação'])],
  },
}),

aula({
  id: 'fi3-2', titulo: 'Realismo, instrumentalismo e as interpretações da mecânica quântica', duracao: '150 min',
  aprendera: ['Distinguir realismo e instrumentalismo científico', 'Explicar a dupla fenda e o princípio de incerteza', 'Comparar três interpretações da mecânica quântica', 'Conhecer os testes de Bell'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>A mecânica quântica permite previsões quantitativas muito precisas em seu domínio. Físicos e filósofos divergem sobre o que seu formalismo implica a respeito da realidade.</p>
<h3>Realismo e instrumentalismo</h3>
<p>O realismo científico sustenta que as boas teorias descrevem, ao menos aproximadamente, como o mundo é; o instrumentalismo, que são instrumentos de previsão ${tag('fato')}. Duhem tendia a uma posição próxima do instrumentalismo quanto às teorias, sem negar a realidade do mundo ${tag('interpretacao')}.</p>
<h3>A dupla fenda</h3>
<p>Elétrons enviados um a um através de duas fendas formam, ao longo do tempo, um padrão de interferência, como ondas; se se mede por qual fenda passam, o padrão desaparece ${tag('fato')}. O princípio de incerteza de Heisenberg afirma que posição e momento não podem ser ambos determinados com precisão arbitrária: Δx·Δp ≥ ħ/2. Aqui Δx e Δp são desvios-padrão das distribuições de posição e momento em sistemas preparados no mesmo estado. O limite vale mesmo para instrumentos ideais ${tag('fato')}.</p>
<h3>Interpretações</h3>
<p>Na interpretação de Copenhague (Bohr, Heisenberg), a teoria descreve resultados de medidas, e não se deve atribuir propriedades definidas antes da medida ${tag('fato')}. Na de Bohm (1952), partículas têm posições definidas guiadas por uma onda-piloto ${tag('fato')}. Na de muitos mundos (Everett, 1957), todas as possibilidades se realizam em ramos do universo ${tag('fato')}. Há outras, e nenhuma é consenso ${tag('debate')}.</p>
<h3>Bell</h3>
<p>John Bell mostrou em 1964 que nenhuma teoria local de variáveis ocultas reproduz todas as previsões quânticas; experimentos, como os de Alain Aspect (1982), confirmaram as previsões quânticas, e Aspect, Clauser e Zeilinger receberam o Nobel em 2022 ${tag('fato')}. Neste contexto, a expressão “realismo local” designa a classe de modelos que satisfazem a condição de causalidade local e pressupõem que as escolhas de medição sejam estatisticamente independentes das variáveis relevantes do modelo. Os testes comparam correlações observadas com limites deduzidos dessas condições ${tag('fato')}. Em 2015, Hensen e colaboradores testaram o limite CHSH de 2 e obtiveram 2,42 ± 0,20 em 245 ensaios. A evidência restringe a classe de modelos testada e é compatível com interpretações realistas que abandonam a condição de localidade em jogo ${tag('interpretacao')}.</p>`,
  vocabulario: [
    ['Realismo científico', 'Tese de que boas teorias descrevem aproximadamente a realidade.'],
    ['Instrumentalismo', 'Tese de que teorias são instrumentos de previsão.'],
    ['Princípio de incerteza', 'Limite à determinação simultânea de posição e momento.'],
    ['Interferência', 'Padrão característico de ondas que se sobrepõem.'],
    ['Desigualdade de Bell', 'Limite respeitado por teorias locais de variáveis ocultas.'],
  ],
  exemplos: `<p><strong>A mesma matemática, três leituras:</strong> a teoria prevê 50% de chance de um elétron ser detectado à esquerda. Copenhague: antes da medida, não há posição definida. Bohm: o elétron já tinha posição, que desconhecemos. Muitos mundos: em um ramo ele aparece à esquerda, em outro à direita. As previsões são as mesmas; diferem as imagens da realidade.</p>`,
  contexto: `<p><strong>No mundo:</strong> os debates entre Einstein e Bohr sobre a completude da mecânica quântica são célebres ${tag('fato')}. <strong>No Brasil:</strong> há grupos de pesquisa em óptica e informação quântica em universidades e no CBPF ${tag('fato')}.</p>`,
  argumento: {
    titulo: 'Por que a interpretação da quântica é uma questão filosófica', tag: 'argumento',
    premissas: ['As principais interpretações fazem as mesmas previsões experimentais nos casos testados.', 'Elas diferem no que afirmam existir e acontecer.', 'Escolher entre elas exige critérios além do experimento (simplicidade, coerência, realismo).'],
    conclusao: 'Logo, a interpretação da mecânica quântica envolve filosofia da natureza.',
    nota: 'Isso não a torna arbitrária: os argumentos podem ser avaliados com rigor.',
  },
  objecoes: [
    { objecao: 'A física quântica prova que a consciência cria a realidade.', tag: 'debate',
      resposta: 'Essa é uma interpretação minoritária e controversa. "Medida" em física envolve interação física com aparelhos, não necessariamente consciência. Muitas leituras populares extrapolam a teoria para conclusões espirituais que ela não sustenta.' },
  ],
  aplicacao: `<p>Faça o exercício da etapa: quadro comparativo de três interpretações da mecânica quântica — o que afirmam sobre a realidade antes da medida, o que deixam em aberto e uma crítica a cada uma.</p>`,
  fonte: {
    obra: 'Werner Heisenberg, Física e filosofia (1958), capítulos sobre a interpretação de Copenhague', link: null,
    orientacao: `<p>Observe como Heisenberg descreve o papel da medida e a noção de potência (VERIFICAÇÃO PENDENTE da passagem na edição indicada). No <a href="https://arxiv.org/abs/1508.05949">resumo do artigo de Hensen e colaboradores</a>, identifique quantos ensaios foram realizados, o limite testado e a estimativa obtida. Separe as condições do modelo, a montagem experimental e a interpretação filosófica.</p>`,
  },
  perguntas: [
    { p: 'O que é o instrumentalismo?', r: 'A tese de que teorias são instrumentos de previsão.' },
    { p: 'O que mostrou Bell?', r: 'Que nenhuma teoria local de variáveis ocultas reproduz todas as previsões quânticas.' },
    { p: 'Que interpretação propõe uma onda-piloto?', r: 'A de Bohm.' },
  ],
  exercicios: [
    mc('Elétrons um a um pela dupla fenda formam padrão de:', ['Partículas apenas', 'Interferência', 'Nada', 'Círculo'], 1, 'Onda.'),
    mc('A interpretação de muitos mundos é de:', ['Bohr', 'Everett', 'Bohm', 'Bell'], 1, '1957.'),
    mc('O teorema de Bell é de:', ['1927', '1952', '1964', '2022'], 2, 'Desigualdade.'),
    mc('Os experimentos de Bell excluem o realismo:', ['Local', 'Todo', 'Nenhum', 'Aristotélico'], 0, 'Interpretação.'),
    mc('O Nobel de 2022 premiou:', ['Aspect, Clauser e Zeilinger', 'Bohr e Einstein', 'Higgs', 'Planck'], 0, 'Emaranhamento.'),
    disc('Compare três interpretações da mecânica quântica com uma crítica a cada uma.', ['Interpretações', 'Antes da medida', 'Em aberto', 'Críticas']),
  ],
  resumo: ['Realismo × instrumentalismo.', 'Dupla fenda; Δx·Δp ≥ ħ/2.', 'Copenhague, Bohm, muitos mundos.', 'Bell (1964); Aspect; Nobel 2022.', 'Interpretação é filosofia.'],
  referencias: [
    { texto: 'Werner Heisenberg, Física e filosofia (1958).' },
    { texto: 'John S. Bell, Speakable and Unspeakable in Quantum Mechanics (1987).' },
    { texto: 'Pierre Duhem, A teoria física (1906).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o quadro das interpretações', 'Ler a fonte indicada'],
  revisao: [['Bell', 'Realismo local excluído.'], ['Bohm', 'Onda-piloto.'], ['Copenhague', 'Medida.']],
  avancado: {
    texto: `<h3>Decoerência</h3>
<p>A decoerência explica por que efeitos de interferência quântica desaparecem quando um sistema interage com muitas partes do ambiente: as fases se espalham e o comportamento parece clássico ${tag('fato')}. Ela explica por que não vemos gatos em superposição, mas, para muitos autores, não resolve sozinha o problema da medida — por que ocorre um resultado e não outro ${tag('debate')}.</p>`,
    leituras: [{ texto: 'Werner Heisenberg, Física e filosofia (1958).' }],
    exercicios: [
      mc('A decoerência resulta da interação com:', ['O ambiente', 'A consciência', 'O vazio', 'Nada'], 0, 'Definição.'),
      mc('A decoerência explica a aparência:', ['Quântica', 'Clássica', 'Mística', 'Nenhuma'], 1, 'Efeito.'),
      mc('Para muitos autores, ela resolve totalmente o problema da medida?', ['Sim', 'Não', 'Só para elétrons', 'Só em 1964'], 1, 'Debate.'),
      disc('Explique o que a decoerência explica e o que deixa em aberto.', ['Explica', 'Em aberto', 'Exemplo', 'Avaliação'])],
  },
}),

aula({
  id: 'fi3-3', titulo: 'O caso Galileu: fatos, mitos e juízos', duracao: '150 min',
  aprendera: ['Reconstruir os fatos do caso Galileu de 1616 a 1633', 'Distinguir fatos e mitos', 'Conhecer a posição de Galileu sobre Escritura e ciência', 'Conhecer a avaliação de João Paulo II (1992)'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>O caso Galileu é o exemplo mais citado de conflito entre ciência e fé. O que de fato aconteceu?</p>
<h3>Os fatos</h3>
<p>Em 1616, a Congregação do Índice suspendeu o livro de Copérnico "até que fosse corrigido" e declarou falsa e contrária à Escritura a tese do movimento da Terra; o cardeal Belarmino advertiu Galileu a não sustentar nem defender essa tese ${tag('fato')}. Em 1632, Galileu publicou o Diálogo sobre os dois máximos sistemas do mundo, que defendia o copernicanismo ${tag('fato')}. Em 1633, o Santo Ofício o condenou como "veementemente suspeito de heresia"; ele abjurou e passou o resto da vida em prisão domiciliar, em Arcetri, onde morreu em 1642 ${tag('fato')}.</p>
<h3>Mitos</h3>
<p>Galileu não foi torturado nem queimado; a frase "eppur si muove" ("e, no entanto, se move") não tem registro contemporâneo e é considerada lendária ${tag('fato')}. Por outro lado, a condenação foi real e injusta ${tag('interpretacao')}.</p>
<h3>Escritura e ciência</h3>
<p>Na Carta à grã-duquesa Cristina (1615), Galileu sustentou que a Escritura não pretende ensinar astronomia e citou a máxima de que o Espírito Santo quis ensinar como se vai para o céu, e não como vai o céu ${tag('fato')}. Essa posição é próxima da de Agostinho sobre a interpretação do Gênesis ${tag('interpretacao')}.</p>
<h3>A avaliação da Igreja</h3>
<p>A proibição geral de livros heliocêntricos foi retirada em 1757 ${tag('fato')}. Em 1992, após os trabalhos de uma comissão, João Paulo II reconheceu que os teólogos da época erraram ao julgar Galileu e falou de uma "trágica incompreensão recíproca" ${tag('fato')}.</p>`,
  vocabulario: [
    ['Congregação do Índice', 'Órgão romano que examinava e proibia livros.'],
    ['Santo Ofício', 'Congregação responsável pela doutrina da fé, que julgou Galileu.'],
    ['Abjuração', 'Renúncia formal a uma opinião condenada.'],
    ['Heliocentrismo', 'Tese do Sol no centro e da Terra em movimento.'],
    ['Carta a Cristina', 'Texto de Galileu sobre a relação entre Escritura e ciência (1615).'],
  ],
  exemplos: `<p><strong>Separando camadas:</strong> fato — Galileu foi condenado em 1633 e viveu em prisão domiciliar. Mito — foi torturado e disse "eppur si muove". Juízo teológico — os juízes erraram ao tratar uma questão de astronomia como questão de fé (avaliação de 1992). Juízo científico — as provas decisivas do movimento da Terra vieram depois de Galileu.</p>`,
  contexto: `<p><strong>No mundo:</strong> provas observacionais diretas do movimento da Terra, como a aberração da luz (1729) e a paralaxe estelar (1838), vieram depois de Galileu ${tag('fato')}. <strong>No Brasil:</strong> o caso é tema frequente em livros didáticos, nem sempre com as nuances históricas ${tag('interpretacao')}.</p>`,
  argumento: {
    titulo: 'Por que o caso Galileu não prova um conflito essencial entre fé e ciência', tag: 'argumento',
    premissas: ['O erro dos juízes foi tomar uma leitura literal da Escritura como exigência de fé numa questão científica.', 'A própria tradição (Agostinho) e o próprio Galileu já ofereciam um princípio para evitar esse erro.', 'A Igreja reconheceu o erro.'],
    conclusao: 'Logo, o caso mostra um erro histórico de juízo, não uma incompatibilidade de princípio entre fé e ciência.',
    nota: 'Reconhecer o erro é tão importante quanto desfazer o mito.',
  },
  objecoes: [
    { objecao: 'A Igreja estava certa porque Galileu não tinha provas suficientes.', tag: 'debate',
      resposta: 'É verdade que Galileu não tinha prova decisiva, e alguns argumentos dele (como o das marés) estavam errados. Mas a falta de prova justificaria cautela científica, não a condenação de uma tese astronômica como contrária à fé. O próprio juízo de 1992 reconhece o erro dos teólogos.' },
  ],
  aplicacao: `<p>Escreva o ensaio da etapa sobre o caso Galileu, usando documentos da época (decreto de 1616, sentença de 1633, Carta a Cristina) e o discurso de João Paulo II (1992), distinguindo fato, mito e juízo teológico.</p>`,
  fonte: {
    obra: 'Galileu Galilei, Carta à grã-duquesa Cristina de Lorena (1615); João Paulo II, discurso à Pontifícia Academia das Ciências (31 de outubro de 1992)', link: { url: 'https://www.vatican.va/content/john-paul-ii/fr/speeches/1992/october/documents/hf_jp-ii_spe_19921031_accademia-scienze.html', rotulo: 'João Paulo II — discurso de 31 de outubro de 1992' },
    orientacao: `<p>Leia os §§ 9–10 do discurso e identifique qual erro de método João Paulo II atribui à maioria dos teólogos. Registre a data e a finalidade de cada documento usado no ensaio. A carta de 1615, o decreto de 1616 e a sentença de 1633 precisam de cotejo direto (VERIFICAÇÃO PENDENTE nesta revisão).</p>`,
  },
  perguntas: [
    { p: 'O que aconteceu em 1616?', r: 'O livro de Copérnico foi suspenso e Galileu foi advertido por Belarmino.' },
    { p: 'Galileu foi torturado?', r: 'Não.' },
    { p: 'O que João Paulo II reconheceu em 1992?', r: 'Que os teólogos da época erraram ao julgar Galileu.' },
  ],
  exercicios: [
    mc('O Diálogo sobre os dois máximos sistemas é de:', ['1616', '1632', '1633', '1642'], 1, 'Publicação.'),
    mc('Em 1633, Galileu foi declarado:', ['Inocente', 'Veementemente suspeito de heresia', 'Santo', 'Herege relapso queimado'], 1, 'Sentença.'),
    mc('"Eppur si muove" é:', ['Registro da sentença', 'Lendária', 'Frase de Belarmino', 'Do Diálogo'], 1, 'Mito.'),
    mc('A paralaxe estelar foi medida em:', ['1633', '1729', '1838', '1992'], 2, 'Bessel.'),
    mc('O discurso de João Paulo II sobre Galileu é de:', ['1979', '1992', '2000', '1965'], 1, 'Comissão.'),
    disc('Escreva o ensaio sobre o caso Galileu distinguindo fato, mito e juízo teológico.', ['Fatos', 'Mitos', 'Juízos', 'Fontes']),
  ],
  resumo: ['1616: decreto e advertência.', '1632: Diálogo; 1633: condenação.', 'Mitos: tortura, "eppur si muove".', 'Carta a Cristina (1615).', '1757; 1992: reconhecimento do erro.'],
  referencias: [
    { texto: 'Galileu Galilei, Carta à grã-duquesa Cristina de Lorena (1615).' },
    { texto: 'João Paulo II, discurso à Pontifícia Academia das Ciências (1992).' },
    { texto: 'Santo Agostinho, Comentário literal ao Gênesis.' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o ensaio', 'Ler as fontes indicadas'],
  revisao: [['1633', 'Condenação.'], ['Mito', 'Sem tortura.'], ['1992', 'Erro reconhecido.']],
  avancado: {
    texto: `<h3>Agostinho e a leitura do Gênesis</h3>
<p>No Comentário literal ao Gênesis, Agostinho advertiu que é vergonhoso um cristão afirmar, em nome da Escritura, coisas sobre a natureza que contradizem o que se conhece com segurança por razão e experiência, expondo a fé ao ridículo ${tag('fato')}. Galileu citou Agostinho na Carta a Cristina ${tag('fato')}. O princípio está na base do ensino da Igreja sobre os gêneros literários da Escritura (Dei Verbum, 12) ${tag('doutrina')}.</p>`,
    leituras: [{ texto: 'Santo Agostinho, Comentário literal ao Gênesis, livro I.' }],
    exercicios: [
      mc('Galileu citou na Carta a Cristina:', ['Agostinho', 'Lutero', 'Calvino', 'Voltaire'], 0, 'Autoridade.'),
      mc('Agostinho advertia contra afirmar sobre a natureza o que contradiz:', ['A razão e a experiência seguras', 'A política', 'Os poetas', 'Nada'], 0, 'Princípio.'),
      mc('Os gêneros literários da Escritura são tratados em:', ['Dei Verbum, 12', 'Lumen gentium, 11', 'Gaudium et spes, 1', 'Rerum novarum'], 0, 'Concílio.'),
      disc('Aplique o princípio de Agostinho a um debate atual entre leitura bíblica e ciência.', ['Debate', 'Princípio', 'Aplicação', 'Avaliação'])],
  },
}),

aula({
  id: 'fi3-4', titulo: 'Determinismo, acaso, liberdade e o ajuste fino do universo', duracao: '150 min',
  aprendera: ['Distinguir determinismo, caos e indeterminismo quântico', 'Avaliar se o acaso físico explica a liberdade', 'Explicar o argumento do ajuste fino', 'Conhecer as respostas do multiverso e da teologia'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Se as leis físicas determinam tudo, somos livres? E por que as leis e constantes do universo permitem a vida?</p>
<h3>Determinismo e caos</h3>
<p>Na mecânica clássica, o estado presente determina o futuro, como imaginou Laplace ${tag('fato')}. A teoria do caos mostrou que certos sistemas determinísticos são tão sensíveis às condições iniciais que se tornam imprevisíveis na prática; Edward Lorenz descreveu esse comportamento em modelos meteorológicos (1963) ${tag('fato')}. Caos não é ausência de leis, mas limite de previsão ${tag('interpretacao')}.</p>
<h3>Indeterminismo quântico</h3>
<p>O formalismo usual fornece probabilidades para os possíveis resultados de uma medida. As interpretações divergem sobre se essa probabilidade corresponde a um indeterminismo fundamental ${tag('fato')}. Mas acaso não é liberdade: um ato livre não é um evento aleatório, e sim uma escolha por razões ${tag('argumento')}. A tradição cristã funda a liberdade na natureza racional da pessoa (CIC 1730–1733), não em lacunas da física ${tag('doutrina')}.</p>
<h3>Ajuste fino</h3>
<p>Muitos físicos observam que, se certas constantes (como a intensidade das forças fundamentais) fossem um pouco diferentes, não haveria estrelas estáveis, química complexa ou vida ${tag('interpretacao')}. Essa constatação é interpretada de três modos principais: necessidade física ainda desconhecida, multiverso com muitas constantes diferentes, ou desígnio ${tag('debate')}.</p>
<h3>Prudência</h3>
<p>Lemaître advertia contra usar teorias físicas como prova direta de verdades de fé ${tag('fato')}. O ajuste fino pode ser visto como sinal compatível com um Criador inteligente, mas não substitui os argumentos filosóficos sobre a existência de Deus ${tag('interpretacao')}.</p>`,
  vocabulario: [
    ['Determinismo', 'Tese de que o estado presente fixa o futuro.'],
    ['Caos', 'Sensibilidade extrema às condições iniciais em sistemas determinísticos.'],
    ['Indeterminismo quântico', 'Previsão apenas probabilística de resultados individuais.'],
    ['Ajuste fino', 'Observação de que constantes físicas permitem a vida dentro de faixas estreitas.'],
    ['Multiverso', 'Hipótese de muitos universos com propriedades diferentes.'],
  ],
  exemplos: `<p><strong>Efeito borboleta:</strong> num modelo de tempo, mudar a temperatura inicial na terceira casa decimal muda a previsão após algumas semanas. As equações são determinísticas, mas a previsão de longo prazo é impossível na prática, porque nunca medimos as condições com precisão infinita. Por isso previsões meteorológicas perdem confiabilidade com o prazo.</p>`,
  contexto: `<p><strong>No mundo:</strong> a expressão "efeito borboleta" popularizou-se a partir de uma palestra de Lorenz em 1972 ${tag('fato')}. <strong>No Brasil:</strong> o CPTEC/INPE usa modelos numéricos de previsão do tempo, sujeitos a esses limites ${tag('fato')}.</p>`,
  argumento: {
    titulo: 'Por que o acaso não explica a liberdade', tag: 'argumento',
    premissas: ['Um ato livre é escolhido pelo agente com base em razões.', 'Um evento aleatório não é escolhido por ninguém.', 'Substituir determinação por acaso não produz escolha racional.'],
    conclusao: 'Logo, a liberdade não se explica pelo indeterminismo físico, mas pela natureza racional da pessoa.',
    nota: 'Isso não nega que a física condicione a ação; nega que a esgote.',
  },
  objecoes: [
    { objecao: 'O multiverso elimina qualquer necessidade de explicação para o ajuste fino.', tag: 'debate',
      resposta: 'Uma explicação por seleção observacional teria de especificar como se distribuem as constantes, o que conta como condição para observadores e como os casos são ponderados. A presença de observadores limita o que podemos observar, mas a força da explicação depende desses pressupostos e da possibilidade de testar o modelo gerador. A pergunta sobre a origem da ordem se desloca, mas não desaparece. O debate continua aberto.' },
  ],
  aplicacao: `<p>Escreva um texto curto distinguindo determinismo, caos e indeterminismo quântico, e avalie com justiça às partes as três interpretações do ajuste fino.</p>`,
  fonte: {
    obra: 'Catecismo, §§ 1730–1733 (liberdade); Pierre-Simon Laplace, Ensaio filosófico sobre as probabilidades (1814), introdução', link: null,
    orientacao: `<p>No <a href="https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_3/i_freedom_and_responsibility.html">Catecismo, §§ 1730–1733</a>, localize a relação entre razão, vontade e responsabilidade. Em seguida, compare o alcance dessa afirmação com o determinismo de Laplace (VERIFICAÇÃO PENDENTE da passagem na edição indicada).</p>`,
  },
  perguntas: [
    { p: 'O que é o caos em física?', r: 'Sensibilidade extrema às condições iniciais em sistemas determinísticos.' },
    { p: 'Por que o acaso não explica a liberdade?', r: 'Porque um evento aleatório não é escolhido por razões.' },
    { p: 'Quais as três interpretações do ajuste fino?', r: 'Necessidade física desconhecida, multiverso ou desígnio.' },
  ],
  exercicios: [
    mc('O trabalho de Lorenz sobre caos em modelos do tempo é de:', ['1814', '1963', '1992', '1905'], 1, 'Meteorologia.'),
    mc('Caos significa:', ['Ausência de leis', 'Limite prático de previsão', 'Milagre', 'Erro de cálculo'], 1, 'Interpretação.'),
    mc('A liberdade, segundo o Catecismo, funda-se na:', ['Física quântica', 'Natureza racional da pessoa', 'Sorte', 'Química'], 1, 'CIC 1730.'),
    mc('O multiverso é hipótese:', ['Já confirmada', 'Difícil de testar', 'Refutada', 'Teológica'], 1, 'Debate.'),
    mc('Lemaître advertia contra:', ['Estudar física', 'Usar teorias físicas como prova direta da fé', 'Rezar', 'Medir'], 1, 'Prudência.'),
    disc('Distinga determinismo, caos e indeterminismo e avalie as três interpretações do ajuste fino.', ['Distinções', 'Ajuste fino', 'Avaliação', 'Prudência']),
  ],
  resumo: ['Determinismo clássico.', 'Caos: limite prático (Lorenz, 1963).', 'Indeterminismo quântico ≠ liberdade.', 'Ajuste fino: necessidade, multiverso, desígnio.', 'Prudência de Lemaître.'],
  referencias: [
    { texto: 'Catecismo da Igreja Católica (1992), §§ 1730–1733.', livro: 'cic' },
    { texto: 'Pierre-Simon Laplace, Ensaio filosófico sobre as probabilidades (1814).' },
    { texto: 'Stanley L. Jaki, The Road of Science and the Ways to God (1978).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o texto', 'Ler as fontes indicadas'],
  revisao: [['Caos', 'Previsão limitada.'], ['Acaso', 'Não é liberdade.'], ['Ajuste fino', 'Três leituras.']],
  avancado: {
    texto: `<h3>Entropia e a seta do tempo</h3>
<p>A segunda lei da termodinâmica afirma que a entropia de um sistema isolado tende a aumentar ${tag('fato')}. Isso dá uma direção ao tempo: ovos quebram, mas não se recompõem ${tag('fato')}. A baixíssima entropia do universo primitivo é considerada um dos grandes enigmas da cosmologia ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Richard Feynman, Lições de física, vol. 1 (termodinâmica).' }],
    exercicios: [
      mc('A entropia de um sistema isolado tende a:', ['Diminuir', 'Aumentar', 'Ficar sempre igual', 'Zerar'], 1, 'Segunda lei.'),
      mc('A segunda lei dá ao tempo uma:', ['Direção', 'Velocidade', 'Massa', 'Cor'], 0, 'Seta.'),
      mc('A entropia do universo primitivo era:', ['Muito baixa', 'Infinita', 'Igual à atual', 'Negativa'], 0, 'Enigma.'),
      disc('Explique a seta do tempo com um exemplo cotidiano e a segunda lei.', ['Exemplo', 'Entropia', 'Seta', 'Enigma'])],
  },
}),

avaliacao('fi3-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>Questões objetivas sobre mecanicismo, interpretações da mecânica quântica, o caso Galileu e os debates sobre determinismo e ajuste fino, e duas discursivas de síntese.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4 e identifique dúvidas conceituais.</li><li>Releia seu quadro das interpretações quânticas, distinguindo previsões, compromissos ontológicos e problemas em aberto.</li><li>Releia seu ensaio sobre Galileu e confira cada afirmação histórica nas fontes usadas.</li><li>Na prova, explicite premissas e limites; uma conclusão plausível sem evidência ou argumento não basta.</li></ul>`,
[
  disc('Compare três interpretações da mecânica quântica, mostrando o que é comum a todas (previsões) e o que as distingue (afirmações sobre a realidade), e explique o significado dos testes de Bell.', [
    'Identifica corretamente três interpretações ensinadas e descreve, para cada uma, ao menos um compromisso sobre o estado do sistema antes da medida; não confunde interpretação com previsão experimental.',
    'Expõe uma previsão ou resultado comum relevante e uma diferença ontológica real entre as interpretações, sem afirmar diferenças empíricas que o material não sustenta.',
    'Explica que os resultados de Bell restringem teorias que satisfazem condições de localidade e reproduzem as previsões quânticas; não conclui que Bell eliminou todo realismo, determinismo ou causalidade.',
    'Avalia pelo menos uma objeção ou limite da comparação e distingue resultado experimental, formalismo físico e interpretação filosófica.',
  ]),
  disc('Escreva sobre o caso Galileu distinguindo fatos documentados, mitos e o juízo de 1992, e tire uma lição para a relação entre fé e ciência hoje.', [
    'Organiza os episódios de 1616 e 1633 com cronologia correta e distingue documento contemporâneo de reconstrução posterior; localiza as fontes usadas.',
    'Separa fatos documentados de mitos e corrige pelo menos uma alegação popular com evidência, sem substituir uma simplificação por outra.',
    'Representa com precisão o discurso de João Paulo II de 1992 e limita a conclusão ao que o documento efetivamente reconhece sobre os erros de juízo da época.',
    'Formula uma lição atual que respeita os métodos próprios da investigação científica e da interpretação teológica, explicita uma premissa e reconhece um limite da analogia histórica.',
  ]),
], {
  criterios: [
    'Concluir a prova objetiva e usar o mapa de erros para revisar as aulas correspondentes.',
    'Responder às duas discursivas com argumentos, evidências e limites verificáveis segundo as rubricas; extensão do texto não conta como critério.',
    'Para cada afirmação histórica central, indicar fonte e passagem localizável; marcar como A CONFERIR qualquer dado sem confirmação.',
  ],
}),
];
