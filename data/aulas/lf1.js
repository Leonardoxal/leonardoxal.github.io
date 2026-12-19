// Lógica formal I — validade, linguagem proposicional, tabelas-verdade e dedução natural (etapas 1 a 3 do percurso de Lógica formal).
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'lf1-1', titulo: 'O que é lógica formal: validade, verdade e forma', duracao: '150 min',
  aprendera: ['Distinguir validade e verdade', 'Reconhecer a forma lógica de um argumento', 'Distinguir dedução e indução', 'Situar a lógica formal na tradição da lógica'],
  prereq: ['Lógica (curso de filosofia, recomendado)'],
  explicacao: `
<h3>O problema</h3>
<p>"Todos os gatos voam; Mimi é um gato; logo, Mimi voa." O argumento é absurdo — ou é perfeitamente correto? Depende do que se pergunta.</p>
<h3>Validade e verdade</h3>
<p>Um argumento é válido quando é impossível que as premissas sejam verdadeiras e a conclusão falsa ${tag('fato')}. A verdade se diz das proposições; a validade, da ligação entre premissas e conclusão ${tag('fato')}. O argumento dos gatos é válido, mas tem premissa falsa; um argumento sólido é válido e tem premissas verdadeiras ${tag('fato')}.</p>
<h3>Forma lógica</h3>
<p>A validade depende da forma, não do assunto: "Todo A é B; x é A; logo, x é B" é válido para quaisquer A, B e x ${tag('fato')}. A lógica formal estuda essas formas com linguagens simbólicas ${tag('fato')}.</p>
<h3>Dedução e indução</h3>
<p>Na dedução válida, a conclusão segue necessariamente das premissas; na indução, as premissas tornam a conclusão provável, sem garanti-la ${tag('fato')}. A lógica formal clássica trata sobretudo da dedução ${tag('fato')}.</p>
<h3>Tradição</h3>
<p>Nos <a href="https://classics.mit.edu/Aristotle/prior.1.i.html">Primeiros analíticos</a> I.1, Aristóteles caracteriza o silogismo pela necessidade com que algo distinto decorre das premissas. Trata-se de um marco do estudo sistemático do raciocínio dedutivo ${tag('fato')}. No <a href="https://www.corpusthomisticum.org/cpa1.html">proêmio do Comentário aos Analíticos posteriores</a>, Tomás de Aquino descreve a lógica como arte que dirige o ato da razão para proceder com ordem, facilidade e sem erro ${tag('fato')}. A lógica formal contemporânea compartilha o interesse pela inferência, embora empregue outros recursos técnicos ${tag('interpretacao')}.</p>
<p>O proêmio compara a arte lógica às artes que orientam operações manuais. A analogia está no fato de que uma atividade pode ser dirigida por regras próprias, e o objeto imediato da lógica, nesse sentido, é a atividade da razão. Mais adiante, Tomás distingue examinar o silogismo pela forma e examinar uma demonstração que exige também proposições de determinado tipo. Leia a distinção no vocabulário do comentário. Ela oferece uma comparação histórica com a distinção moderna entre validade e verdade das premissas, mas uma demonstração aristotélica tem exigências que vão além da definição contemporânea de argumento sólido.</p>
<h3>Como construir um contraexemplo</h3>
<p>Um contraexemplo à validade dá uma interpretação em que todas as premissas são verdadeiras e a conclusão é falsa. Para construí-lo, comece pela conclusão e procure uma situação que a torne falsa sem violar as premissas. Considere: “Todos os gatos da casa são mamíferos. Todos os cães da casa são mamíferos. Logo, todos os gatos da casa são cães.” Escolha uma casa com um gato e um cão. As duas premissas se mantêm e a conclusão falha diante do gato. A propriedade comum de ser mamífero não estabelece que um dos grupos esteja incluído no outro.</p>
<p>Compare com “Todo indivíduo de A pertence a B. Todo indivíduo de B pertence a C. Logo, todo indivíduo de A pertence a C.” Tome um elemento qualquer de A. Pela primeira premissa, pertence a B; pela segunda, pertence a C. Como a escolha inicial não impôs outra condição, a conclusão vale para cada membro de A. Esse raciocínio explica por que procurar um contraexemplo é inútil aqui. Ele também explicita o que precisa ser mantido quando substituímos termos: as mesmas ocorrências de A, B e C devem continuar designando as mesmas classes ao longo de todo o argumento.</p>
<h3>Quando uma conclusão verdadeira engana</h3>
<p>Considere as frases “Todo quadrado tem quatro lados. Esta figura tem quatro lados. Logo, esta figura é um quadrado”. Se o desenho for de um quadrado, as três frases são verdadeiras. Mas um retângulo de lados dois e três mantém as premissas e torna a conclusão falsa. O problema está em converter uma condição necessária em suficiente. Ter quatro lados é necessário para ser quadrado, mas quatro lados admitem figuras com outras relações entre comprimentos e ângulos. Ao examinar um argumento, faça perguntas separadas: a inferência elimina alternativas e as premissas descrevem corretamente o caso?</p>
<p>Compare com o argumento “Se o acervo está fechado, a consulta presencial está suspensa. O acervo está fechado. Logo, a consulta presencial está suspensa”. A segunda premissa confirma precisamente a condição inicial. Pelas condições do exercício, não há situação em que ambas as premissas sejam verdadeiras e a conclusão falsa. Para saber se o argumento é sólido, ainda se deve conferir se a regra vale naquele acervo e se a informação sobre o fechamento está correta. Uma exceção expressa a uma regra administrativa pode invalidar a premissa condicional sem mudar a validade dessa forma de inferência.</p>
<h3>Formalizar envolve escolhas de interpretação</h3>
<p>Na frase “Todo aluno consultou um livro”, pode-se entender que cada aluno consultou algum livro, talvez diferente, ou que houve um mesmo livro consultado por todos. A diferença aparece quando duas pessoas escolhem obras distintas. O primeiro enunciado pode ser verdadeiro e o segundo falso. Se um argumento parte da primeira interpretação e passa para a segunda, muda uma relação importante apesar de repetir quase as mesmas palavras. A formalização obriga a explicitar a ordem das noções de “todo” e “algum”, mesmo antes de introduzir símbolos para elas.</p>
<p>A regra de substituição opera depois de fixarmos o que cada ocorrência representa. Uma palavra ambígua pode esconder termos diferentes. Se alguém diz “A manga está madura. A blusa tem manga. Logo, a parte da blusa está madura”, a primeira ocorrência designa uma fruta e a segunda, uma parte da roupa. Substituir as duas pelo mesmo símbolo apagaria essa mudança semântica e faria parecer que existe uma relação que nenhuma premissa afirmou. Para revisar a formalização, reescreva cada termo ambíguo com a acepção identificada antes de examinar a inferência.</p>
<h3>Raciocínio ampliativo e garantia dedutiva</h3>
<p>Suponha que se queira estimar se um equipamento funciona em dias úmidos. Dez ensaios bem-sucedidos são evidência favorável, mas ainda é possível que o próximo falhe. Pergunte se os dias testados eram semelhantes aos que se quer prever, se todos os ensaios foram registrados e se existia algum controle para distinguir um equipamento defeituoso de um problema do ambiente. Essas perguntas avaliam a força da evidência. Construir um cenário de falha futura mostra que falta garantia dedutiva, mas isso sozinho não mede se a previsão é bem fundamentada.</p>
<p>Para praticar a distinção, escreva o argumento na forma em que ele foi apresentado e, em seguida, uma versão que declare suas hipóteses. É diferente dizer “Observamos dez sucessos, portanto o próximo certamente funcionará” e dizer “Se as condições permanecerem semelhantes, os testes observados favorecem esperar sucesso”. A primeira expressão promete necessidade; a segunda oferece apoio condicionado à qualidade dos dados. A classificação deve tomar em conta o tipo de conclusão pretendida. Ao justificar, ofereça um cenário concreto que exponha a relação entre as premissas e a conclusão.</p>
<p>Um argumento indutivo pode conter etapas dedutivas. Se dez aparelhos foram submetidos ao mesmo ensaio e dois falharam, então oito passaram, desde que todos tenham sido classificados em exatamente um desses dois resultados. Essa contagem descreve a amostra. A previsão de que oito em cada dez aparelhos de um lote futuro passarão exige evidência sobre a representatividade da amostra e a estabilidade das condições. Separe os dois passos no relatório e indique qual conclusão se mantém quando a hipótese de representatividade é retirada. Assim a crítica a uma previsão não obriga a descartar a parte do cálculo que dependia apenas dos resultados registrados.</p>`,
  vocabulario: [
    ['Argumento', 'Conjunto de premissas e uma conclusão que delas se pretende seguir.'],
    ['Validade', 'Impossibilidade de premissas verdadeiras com conclusão falsa.'],
    ['Solidez', 'Validade com premissas verdadeiras.'],
    ['Forma lógica', 'Estrutura do argumento independente do assunto.'],
    ['Indução', 'Raciocínio cuja conclusão é provável, não necessária.'],
  ],
  exemplos: `<p><strong>Forma válida:</strong> todo mamífero é vertebrado, Mimi é um mamífero, logo Mimi é vertebrado. A premissa universal se aplica ao indivíduo nomeado. A mesma forma pode ser preenchida com premissas falsas, como no caso de Mimi.</p><p><strong>Forma inválida:</strong> se choveu, a rua ficou molhada. A rua está molhada. Logo, choveu. Imagine primeiro que de fato choveu: nesse caso, as premissas e a conclusão são verdadeiras. Imagine agora que o dia foi seco e a mangueira molhou a rua. Nessa situação, a regra condicional continua valendo, a rua está molhada e a conclusão é falsa. Esse segundo cenário é um contraexemplo à validade da inferência.</p>`,
  contexto: `<p>No Brasil, considere uma biblioteca escolar que divulga o horário de atendimento e as condições para empréstimo. Uma discussão sobre um atendimento pode misturar perguntas diferentes: o comunicado estava em vigor, o estudante cumpriu as condições e a decisão seguiu das regras anunciadas? Reconstruir a inferência ajuda a apontar de onde vem a discordância. Dois leitores podem concordar que uma conclusão segue da regra escrita e discordar sobre se a regra se aplica ao caso. Numa ficha, deixe espaço para escrever tanto a condição quanto a evidência sobre o caso concreto.</p><p>A leitura comparativa de Aristóteles e Tomás de Aquino ajuda a situar o estudo da forma em uma tradição dedicada a disciplinar o raciocínio. Faça uma anotação por fonte, identificando o gênero do texto, o problema tratado e o vocabulário empregado. Use separadamente a definição operatória desta aula para avaliar um argumento contemporâneo. Uma semelhança entre as perguntas não torna equivalentes os sistemas de um autor antigo, de um comentador medieval e de um manual contemporâneo.</p>`,
  argumento: {
    titulo: 'Por que a validade depende só da forma', tag: 'argumento',
    premissas: ['Se trocarmos os termos de um argumento válido por outros quaisquer, mantendo a estrutura, ele continua válido.', 'Isso mostra que a validade não depende do conteúdo.', 'Logo, depende da estrutura, isto é, da forma.'],
    conclusao: 'Logo, a validade é propriedade formal, estudável por linguagens simbólicas.',
    nota: 'A verdade das premissas, ao contrário, depende do conteúdo e do mundo.',
  },
  objecoes: [
    { objecao: 'A lógica formal é um jogo de símbolos sem relação com o pensamento real.', tag: 'debate',
      resposta: 'Os símbolos abstraem a forma dos raciocínios que fazemos em linguagem natural, para testá-la com rigor. Tomás via a lógica como arte do raciocínio; a lógica formal é instrumento dessa arte. O risco é esquecer a interpretação dos símbolos, não usá-los.' },
    { objecao: 'Um argumento só pode ser válido se a sua conclusão for verdadeira.', tag: 'debate',
      resposta: 'A validade veda a combinação de premissas todas verdadeiras com conclusão falsa. Se uma premissa for falsa, uma conclusão falsa é compatível com a validade da inferência. Para avaliar solidez, examine também as premissas.' },
  ],
  aplicacao: `<p>Escolha dez argumentos curtos e indique de onde vieram. Identifique a conclusão e numere as premissas, marcando hipóteses que precisou reconstruir. Se o raciocínio pretender ser dedutivo, apresente uma justificativa da validade ou um contraexemplo em que todas as premissas se mantenham. Em outra coluna, indique quais premissas você pôde verificar e com que evidência. Se houver uma generalização indutiva, examine como os exemplos foram escolhidos e que observação enfraqueceria a conclusão. Entregue a análise de pelo menos um caso em que a conclusão verdadeira não basta para validar a forma.</p>`,
  fonte: {
    obra: 'Irving Copi, Introdução à lógica, capítulo 1; Santo Tomás, Comentário aos Analíticos posteriores, proêmio', link: null,
    orientacao: `<p>Em <a href="https://classics.mit.edu/Aristotle/prior.1.i.html">Primeiros analíticos I.1</a>, localize o que precisa decorrer necessariamente das premissas. No <a href="https://www.corpusthomisticum.org/cpa1.html">proêmio de Tomás de Aquino</a>, compare a passagem sobre a arte que dirige o raciocínio com a distinção entre forma do silogismo e matéria da demonstração. Registre o que a comparação permite aproximar da definição moderna de validade e quais exigências pertencem à teoria aristotélica da demonstração.</p>`,
  },
  perguntas: [
    { p: 'Quando um argumento é válido?', r: 'Quando é impossível que as premissas sejam verdadeiras e a conclusão falsa.' },
    { p: 'O que é um argumento sólido?', r: 'Um argumento válido com premissas verdadeiras.' },
    { p: 'Como Tomás define a lógica?', r: 'Como arte que dirige o ato da razão para que proceda com ordem, facilidade e sem erro.' },
  ],
  exercicios: [
    mc('"Todos os gatos voam; Mimi é gato; logo, Mimi voa" é:', ['Válido e sólido', 'Válido, não sólido', 'Inválido', 'Indutivo'], 1, 'Premissa falsa.'),
    mc('"Se chove, molha; molhou; logo, choveu" é:', ['Válido', 'Inválido', 'Sólido', 'Tautologia'], 1, 'Afirmação do consequente.'),
    mc('A validade depende:', ['Do assunto', 'Da forma', 'Do autor', 'Da opinião'], 1, 'Formal.'),
    mc('Raciocínio cuja conclusão é só provável é:', ['Dedução', 'Indução', 'Tautologia', 'Silogismo'], 1, 'Tipos.'),
    mc('Um argumento válido pode ter conclusão falsa?', ['Sim, se alguma premissa for falsa', 'Nunca', 'Sempre', 'Só em indução'], 0, 'Definição.'),
    disc('Classifique dez argumentos quanto à validade e à verdade das premissas.', ['Argumentos', 'Validade', 'Verdade', 'Justificativa']),
  ],
  resumo: ['Validade ≠ verdade.', 'Sólido = válido + premissas verdadeiras.', 'Forma lógica.', 'Dedução × indução.', 'Aristóteles; Tomás: arte da razão.'],
  referencias: [
    { texto: 'Irving Copi, Introdução à lógica.', livro: 'copi-logica' },
    { texto: 'Aristóteles, Primeiros analíticos.', livro: 'aristoteles-analiticos' },
    { texto: 'Santo Tomás de Aquino, Comentário aos Analíticos posteriores.', livro: 'tomas-com-analiticos' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a classificação', 'Ler as fontes indicadas'],
  revisao: [['Válido', 'Forma.'], ['Sólido', 'Válido + verdadeiro.'], ['Indução', 'Provável.']],
  avancado: {
    texto: `<h3>Consequência lógica</h3>
<p>Alfred Tarski precisou em 1936 a noção de consequência lógica: uma conclusão é consequência das premissas quando toda interpretação que torna as premissas verdadeiras torna também a conclusão verdadeira ${tag('fato')}. Essa definição semântica é a base da noção moderna de validade ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Alfred Tarski, "Sobre o conceito de consequência lógica" (1936).' }],
    exercicios: [
      mc('A definição moderna de consequência lógica é de:', ['Tarski', 'Aristóteles', 'Boole', 'Copi'], 0, '1936.'),
      mc('Consequência lógica envolve todas as:', ['Interpretações', 'Opiniões', 'Línguas', 'Provas empíricas'], 0, 'Semântica.'),
      mc('Se uma interpretação torna as premissas verdadeiras e a conclusão falsa, o argumento é:', ['Válido', 'Inválido', 'Sólido', 'Indutivo'], 1, 'Contraexemplo.'),
      disc('Construa um contraexemplo (interpretação) que mostre a invalidade da afirmação do consequente.', ['Forma', 'Interpretação', 'Valores', 'Conclusão'])],
  },
}),

aula({
  id: 'lf1-2', titulo: 'A linguagem proposicional: conectivos e formalização', duracao: '150 min',
  aprendera: ['Usar os conectivos ¬, ∧, ∨, → e ↔', 'Formalizar frases do português', 'Tratar "só se", "a menos que" e "nem... nem"', 'Reconhecer fórmulas bem formadas'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>"Irei à festa só se você for." "Não sairei a menos que pare de chover." Frases assim confundem até bons leitores. A linguagem proposicional as torna exatas.</p>
<h3>Proposições e conectivos</h3>
<p>Proposições simples são representadas por letras (p, q, r) ${tag('fato')}. Os conectivos são: negação ¬ ("não"), conjunção ∧ ("e"), disjunção ∨ ("ou", inclusivo), condicional → ("se... então") e bicondicional ↔ ("se e somente se") ${tag('fato')}.</p>
<h3>Formalizar</h3>
<p>Com legenda p: "chove", q: "a rua molha": "se chove, a rua molha" é p → q ${tag('fato')}. "A rua molha se chove" também é p → q ${tag('fato')}. "Chove só se a rua molha" é p → q: o "só se" introduz a condição necessária, que vai para o consequente ${tag('fato')}. "Não saio a menos que pare de chover" equivale a "se não para de chover, não saio" ${tag('fato')}. "Nem p nem q" é ¬p ∧ ¬q ${tag('fato')}.</p>
<h3>Fórmulas bem formadas</h3>
<p>As regras de formação dizem o que é fórmula: letras são fórmulas; se A e B são fórmulas, ¬A, (A ∧ B), (A ∨ B), (A → B) e (A ↔ B) também são ${tag('fato')}. Parênteses evitam ambiguidade: (p ∧ q) → r é diferente de p ∧ (q → r) ${tag('fato')}.</p>
<h3>Construir a legenda antes da fórmula</h3>
<p>Uma letra representa uma afirmação completa no nível escolhido para a análise. Para “A biblioteca abre e o laboratório fecha”, escreva b para a primeira afirmação e l para a segunda, em vez de usar uma letra para “biblioteca” e outra para “laboratório”. Nomes sozinhos não recebem valores de verdade. Se as duas frases estiverem indexadas a dias diferentes, a legenda precisa informar as datas. Se b já significar “a biblioteca não abre”, escrever ¬b afirma, na leitura clássica, que ela abre. Ao escolher a legenda, evite introduzir uma negação que depois possa ser contada de novo sem perceber.</p>
<p>O que conta como átomo depende da pergunta. Ao investigar uma inferência entre “Todo acervo tem inventário” e “Todo acervo escolar tem inventário”, tratar cada frase como letra independente deixa invisível a relação entre as classes. A lógica proposicional examina a estrutura entre proposições inteiras. A análise de “todo” e da inclusão entre classes exige uma representação mais rica. Registre a escolha: ela diz quais distinções a fórmula mostrará e quais ficarão fora do exercício. Assim uma inferência que não aparece como válida na representação escolhida pode precisar de outro nível de análise.</p>
<h3>Decidir a direção da condição</h3>
<p>Se p significa “a reserva está confirmada” e q significa “o cadastro está ativo”, “a reserva está confirmada só se o cadastro está ativo” põe p antes da seta. Um caso de reserva confirmada com cadastro inativo viola a regra. Cadastro ativo com reserva ainda pendente não a viola. Essa comparação fornece um teste prático: imagine que a condição introduzida por “só se” falhou e pergunte qual conclusão é excluída. Agora reformule a frase como “para a reserva estar confirmada, é necessário que o cadastro esteja ativo”. A condição necessária continua sendo q.</p>
<p>Trocar “só se” por “se” muda a direção quando a ordem das duas orações permanece igual. “A reserva está confirmada se o cadastro está ativo” afirma q → p. A combinação q verdadeira e p falsa passa a violar a regra. Se um comunicado explicitar as duas condições, juntamos p → q e q → p em p ↔ q. Isso autoriza ler o bicondicional das duas maneiras. Não acrescente a volta só porque um aviso é lido no contexto de um procedimento conhecido. A direção adicional precisa aparecer no enunciado ou ser declarada como premissa separada.</p>
<p>Para “não saio a menos que pare de chover”, tome s como “saio” e c como “para de chover”. Se c for falsa, s precisa ser falsa. Escreva ¬c → ¬s. Pela contraposição clássica, também podemos escrever s → c. A frase não obriga ninguém a sair assim que a chuva parar. Imagine uma pessoa que ficaria em casa de qualquer forma. A chuva parar com s falsa é compatível com a regra. Algumas ocorrências de “a menos que” sugerem exclusões mais fortes pelo contexto; o exercício deve distinguir esse efeito adicional da tradução mínima.</p>
<h3>Disjunção, negação e escopo</h3>
<p>Se um regulamento aceita inscrição por formulário ou por carta, a disjunção inclusiva f ∨ c é satisfeita quando a pessoa usa qualquer um dos canais, inclusive ambos. Se o texto indicar “exatamente um”, a fórmula precisa excluir a combinação com os dois canais. Uma forma é (f ∨ c) ∧ ¬(f ∧ c). Teste o caso em que os dois são verdadeiros: a primeira parte é verdadeira e a segunda é falsa. Quando ambos são falsos, ocorre o inverso entre as partes. Só as duas situações com um canal satisfazem a fórmula inteira.</p>
<p>“Nem Ana nem Bia assinou” exige que cada assinatura esteja ausente. Escreva ¬a ∧ ¬b. Compare com “as duas não assinaram juntas”, que pode significar ¬(a ∧ b) quando o contexto trata da combinação de duas assinaturas. Imagine que Ana assinou e Bia não. A primeira formulação é falsa e a segunda, nessa leitura, é verdadeira. O teste permite distinguir alcance da negação e intenção do falante. Quando uma frase natural admitir outras leituras, escreva uma paráfrase para cada uma antes de escolher a tradução usada no argumento.</p>
<h3>Verificar a estrutura por subfórmulas</h3>
<p>Em (p ∧ q) → r, o conectivo principal é a seta: toda a conjunção entra como antecedente. Em p ∧ (q → r), a conjunção liga p a um condicional completo. Uma verificação rápida usa p falso, q verdadeiro e r falso. Na primeira fórmula, o antecedente é falso, o que torna verdadeiro o condicional material. Na segunda, p é falso, o que torna falsa a conjunção. A escolha dos parênteses produz consequências observáveis. Na prática, essa atribuição divergente vale mais como explicação do que simplesmente dizer que as fórmulas parecem diferentes.</p>
<p>Ao revisar uma fórmula, localize o conectivo principal e decomponha a expressão. Uma negação precisa de uma subfórmula. Os conectivos binários precisam de duas. Se a decomposição encontrar uma letra sozinha, chegou a um átomo. Se encontrar um conectivo sem uma das partes, a expressão está incompleta. Por exemplo, (p ∧) não descreve uma conjunção, pois falta a segunda fórmula. Escreva a árvore de formação de uma frase com dois conectivos e reconstrua a leitura de dentro para fora. A atividade distingue uma fórmula malformada de uma fórmula correta cuja interpretação não corresponde ao enunciado.</p>
<p>A revisão de uma tradução tem dois controles distintos. O primeiro verifica se a expressão respeita as regras da linguagem formal. O segundo testa se os casos admitidos pela expressão correspondem à leitura escolhida para a frase. Uma fórmula pode passar pelo primeiro controle e falhar no segundo. Para decidir, volte à legenda, leia o conectivo principal em voz alta e construa uma situação que separaria a tradução pretendida de uma tradução concorrente. Esse procedimento prepara as tabelas-verdade estudadas em seguida.</p>
<p>Por fim, compare a conjunção formal com “a luz apagou e o alarme disparou”. Inverter as letras preserva as condições de verdade da conjunção, mas a narrativa pode sugerir que a ordem descrita foi a ordem dos fatos. Se a cronologia for material para a investigação, registre-a como outra afirmação. Isso evita atribuir à conjunção um significado que depende do contexto.</p>`,
  vocabulario: [
    ['Proposição', 'Enunciado que pode ser verdadeiro ou falso.'],
    ['Conectivo', 'Operador que forma proposições compostas.'],
    ['Antecedente', 'Parte "se" do condicional.'],
    ['Consequente', 'Parte "então" do condicional.'],
    ['Fórmula bem formada', 'Expressão construída segundo as regras de formação.'],
  ],
  exemplos: `<p><strong>Condição necessária:</strong> um regulamento hipotético diz que o aluno é aprovado só se atingir a frequência mínima. Escreva a → f. O caso de um aluno frequente com nota insuficiente é compatível com essa regra. Já uma aprovação de aluno que não atingiu a frequência viola a condição.</p><p><strong>Condição dupla:</strong> uma sala fica disponível se e somente se estiver limpa e sem reserva. Use d ↔ (l ∧ r), com r para “está sem reserva”. Mesmo que a sala esteja limpa, uma reserva em vigor torna r falsa, logo a conjunção falha. Uma sala limpa e sem reserva satisfaz as duas condições e deve estar disponível pela outra direção do bicondicional.</p>`,
  contexto: `<p>No Brasil, um aviso de empréstimo em uma biblioteca pode informar que a retirada exige cadastro ou autorização especial. Antes de colocar o conectivo no papel, procure saber se os dois meios de satisfazer a condição podem coexistir. Pergunte também se a condição garante a retirada ou permite apenas examinar o pedido. A formalização é uma ferramenta para tornar essas perguntas precisas. Quando a redação for ambígua, documente as duas leituras e indique que detalhe permitiria resolvê-las.</p><p>Na matemática, definições em forma de condição necessária e suficiente permitem passar do termo definido ao seu critério e voltar. Em uma investigação empírica, um enunciado condicional pode expressar uma hipótese sobre dependência ou uma previsão, além da combinação de valores tratada pela lógica proposicional. Ao ler fontes, diferencie a convenção técnica sobre a seta de todas as relações que uma frase em português pode sugerir. A próxima aula estudará o procedimento que testa casos de verdade e falsidade, depois de estabelecida essa tradução.</p>`,
  argumento: {
    titulo: 'Por que formalizar evita erros', tag: 'argumento',
    premissas: ['A linguagem natural tem ambiguidades ("ou" inclusivo ou exclusivo, "só se").', 'A linguagem formal fixa um único sentido para cada conectivo.', 'Assim, a estrutura do raciocínio fica explícita e testável.'],
    conclusao: 'Logo, formalizar ajuda a evitar erros de raciocínio.',
    nota: 'A formalização exige cuidado: traduzir mal é errar antes de começar.',
  },
  objecoes: [
    { objecao: 'O condicional material (→) não corresponde ao "se... então" do português.', tag: 'debate',
      resposta: 'É verdade que o condicional material é verdadeiro sempre que o antecedente é falso, o que soa estranho em português. Na lógica proposicional clássica, o condicional material permite testar inferências como o modus ponens. Uma frase como “se eu tivesse saído cedo, teria chegado a tempo” envolve um cenário hipotético, e a tabela sozinha não testa a relação entre sair cedo e chegar a tempo.' },
    { objecao: 'Parênteses extras mudam apenas a aparência da fórmula.', tag: 'debate',
      resposta: 'O agrupamento define o escopo dos conectivos. As duas leituras são distintas se houver uma atribuição que torne uma verdadeira e a outra falsa. Um caso de teste demonstra a diferença.' },
  ],
  aplicacao: `<p>Formalize vinte frases e anote as legendas, com exemplos de “só se”, “a menos que” e “nem... nem”. Para duas frases ambíguas, escreva paráfrases alternativas, indique a fórmula correspondente a cada uma e dê uma situação que as diferencie. Para um condicional, explique que fato é necessário e qual combinação de valores o viola. Para uma expressão com três letras, decomponha a fórmula a partir do conectivo principal. Ao conferir com um colega, assinale se cada divergência se deve à legenda, à formação da expressão ou à interpretação da frase.</p>`,
  fonte: {
    obra: 'Irving Copi, Introdução à lógica, capítulos sobre lógica simbólica', link: null,
    orientacao: `<p>No <a href="https://forallx.openlogicproject.org/html/Ch5.html">capítulo 5 de forall x: Calgary</a>, localize os casos de condição necessária e da construção equivalente a “a menos que”. Reconstrua a equivalência para uma frase em português e indique uma implicação contextual que o condicional material não registra sozinho.</p>`,
  },
  perguntas: [
    { p: 'Como se formaliza "p só se q"?', r: 'p → q.' },
    { p: 'Como se formaliza "nem p nem q"?', r: '¬p ∧ ¬q.' },
    { p: 'Que conectivo representa "se e somente se"?', r: 'O bicondicional ↔.' },
  ],
  exercicios: [
    mc('"Se estudo, passo" é:', ['p ∧ q', 'p → q', 'q → p', 'p ∨ q'], 1, 'Condicional.'),
    mc('"Passo só se estudo" (p: passo; q: estudo):', ['p → q', 'q → p', 'p ∧ q', 'p ↔ q'], 0, 'Condição necessária.'),
    mc('"Nem chove nem venta":', ['¬(p ∧ q)', '¬p ∧ ¬q', '¬p ∨ ¬q', 'p → ¬q'], 1, 'Nem... nem.'),
    mc('O "ou" da lógica clássica é:', ['Exclusivo', 'Inclusivo', 'Indefinido', 'Condicional'], 1, 'Disjunção.'),
    mc('Os parênteses servem para:', ['Enfeitar', 'Evitar ambiguidade', 'Negar', 'Nada'], 1, 'Formação.'),
    disc('Formalize vinte frases do português com legenda, incluindo "só se" e "a menos que".', ['Legenda', 'Formalizações', 'Casos difíceis', 'Precisão']),
  ],
  resumo: ['¬, ∧, ∨, →, ↔.', '"Se p, q" e "q se p": p → q.', '"p só se q": p → q.', '"Nem p nem q": ¬p ∧ ¬q.', 'Regras de formação e parênteses.'],
  referencias: [
    { texto: 'Irving Copi, Introdução à lógica.', livro: 'copi-logica' },
    { texto: 'Cezar A. Mortari, Introdução à lógica (2001).' },
    { texto: 'Gottlob Frege, Conceitografia (1879).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar as formalizações', 'Ler a fonte indicada'],
  revisao: [['Só se', 'Consequente.'], ['Nem... nem', '¬p ∧ ¬q.'], ['∨', 'Inclusivo.']],
  avancado: {
    texto: `<h3>Condição necessária e suficiente</h3>
<p>Em p → q, p é condição suficiente de q e q é condição necessária de p ${tag('fato')}. "Ser quadrado é suficiente para ser retângulo" e "ser retângulo é necessário para ser quadrado" dizem o mesmo ${tag('fato')}. Confundir condição necessária e suficiente é fonte frequente de erros em debates ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Cezar A. Mortari, Introdução à lógica (2001).' }],
    exercicios: [
      mc('Em p → q, p é condição:', ['Necessária de q', 'Suficiente de q', 'Contraditória', 'Nenhuma'], 1, 'Suficiência.'),
      mc('Ser retângulo para ser quadrado é condição:', ['Suficiente', 'Necessária', 'Nenhuma', 'Contraditória'], 1, 'Necessidade.'),
      mc('"Oxigênio é necessário para o fogo" formaliza-se (f: fogo; o: oxigênio):', ['o → f', 'f → o', 'f ∧ o', 'o ↔ f'], 1, 'Necessária no consequente.'),
      disc('Encontre num debate público uma confusão entre condição necessária e suficiente e explique.', ['Debate', 'Formalização', 'Confusão', 'Correção'])],
  },
}),

aula({
  id: 'lf1-3', titulo: 'Tabelas-verdade: tautologias e validade', duracao: '150 min',
  aprendera: ['Construir tabelas-verdade', 'Classificar fórmulas em tautologia, contradição e contingência', 'Testar a validade por tabela', 'Reconhecer formas válidas e falácias formais'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Como saber, sem depender de intuição, se um argumento proposicional é válido? Uma tabela completa e corretamente calculada decide a questão para a formalização apresentada.</p>
<h3>Tabelas dos conectivos</h3>
<p>¬p é verdadeira quando p é falsa; p ∧ q só é verdadeira quando ambas o são; p ∨ q só é falsa quando ambas são falsas; p → q só é falsa quando p é verdadeira e q falsa; p ↔ q é verdadeira quando p e q têm o mesmo valor ${tag('fato')}.</p>
<h3>Construir</h3>
<p>Com n letras, a tabela tem 2<sup>n</sup> linhas: 2 letras, 4 linhas; 3 letras, 8 linhas ${tag('fato')}. Calcula-se o valor da fórmula em cada linha, das partes ao todo ${tag('fato')}.</p>
<h3>Classificar</h3>
<p>Tautologia é verdadeira em todas as linhas (p ∨ ¬p); contradição, falsa em todas (p ∧ ¬p); contingência, verdadeira em algumas e falsa em outras ${tag('fato')}.</p>
<h3>Testar a validade</h3>
<p>Um argumento é válido se não há linha com todas as premissas verdadeiras e a conclusão falsa ${tag('fato')}. O modus ponens (p → q, p ∴ q) é válido; a afirmação do consequente (p → q, q ∴ p) é inválida: na linha p falso, q verdadeiro, as premissas são verdadeiras e a conclusão falsa ${tag('fato')}.</p>
<h3>Separar a geração de linhas da avaliação</h3>
<p>Liste antes todas as letras usadas nas premissas e na conclusão. Para três letras, mantenha a primeira verdadeira em quatro linhas e falsa nas quatro restantes. Alterne a segunda em blocos de duas e a terceira a cada linha. Cada escolha para a primeira letra se combina com todas as escolhas das outras duas, sem repetições. Depois acrescente uma coluna por subfórmula que precisar calcular. Escreva o valor do conectivo principal por último. Se a mesma subfórmula reaparecer, reutilize sua coluna. A ordem de cálculo reduz o risco de tratar dois agrupamentos diferentes como se fossem iguais.</p>
<p>Diante de A → B como premissa, só a combinação A verdadeira e B falsa é excluída. Se A tiver várias letras, comece pela coluna de A, e faça o mesmo para B. Não procure uma linha com a conclusão falsa isoladamente. Verifique se nessa linha as premissas continuam todas verdadeiras, pois somente essa combinação é um contraexemplo. Ao terminar, separe o resultado sobre a validade do resultado sobre a verdade efetiva das proposições. A tabela enumera atribuições possíveis no modelo; identificar a situação real exige informação adicional.</p>
<h3>Tautologia, compatibilidade e consequência</h3>
<p>Uma tabela pode responder a perguntas diferentes. Uma fórmula é tautológica se a sua coluna final tem só valores verdadeiros. Um conjunto de premissas é compatível se existe ao menos uma linha em que todas são verdadeiras. Para testar uma consequência, examine apenas essas linhas e procure uma conclusão falsa. Se não houver nenhuma linha que satisfaça as premissas, a condição de validade é satisfeita por ausência de contraexemplo, mesmo que a conclusão seja falsa em várias linhas. Isso não permite usar a inferência como argumento sólido: premissas incompatíveis não podem ser todas verdadeiras na situação que se pretende descrever.</p>
<p>Considere p e ¬p como duas premissas. Quando p é verdadeira, a segunda é falsa. Quando p é falsa, a primeira é falsa. A tabela nunca oferece uma linha crítica. Compare com p e p → q. Agora há uma linha crítica, em que p e q são verdadeiras. A primeira reconstrução é válida pela incompatibilidade das premissas. A segunda é válida porque nas atribuições relevantes o valor da conclusão é forçado. Para explicar o resultado, indique qual dessas situações ocorreu em vez de apresentar apenas a palavra “válido”.</p>
<h3>Comparar duas fórmulas linha a linha</h3>
<p>Ao comparar p → q com ¬p ∨ q, calcule ambas para as quatro atribuições possíveis. Com p e q verdadeiras, a segunda expressão é satisfeita por q e o condicional é verdadeiro. Com p verdadeira e q falsa, nenhuma parte da disjunção é satisfeita e o condicional é falso. Nas duas linhas em que p é falsa, ¬p torna a disjunção verdadeira e o antecedente falso torna o condicional verdadeiro. As duas colunas coincidem. Se uma expressão equivalente substituir a outra dentro de um conectivo verofuncional, o valor da fórmula composta permanece igual em cada atribuição.</p>
<p>Compare agora o condicional com sua conversa, q → p. Quando p é falsa e q é verdadeira, o condicional original é verdadeiro e a conversa é falsa. Uma linha já decide que essa equivalência proposta falha. Para afirmar a equivalência, precisamos de um procedimento que cubra todas as linhas, ou de uma prova que explique por que a diferença é impossível. A mesma assimetria vale para testar validade: uma linha contrária basta para refutar, enquanto a ausência de contraexemplo precisa ser justificada por busca exaustiva ou por outro argumento completo.</p>
<h3>Uma consequência com três letras</h3>
<p>Teste p → q, q → r e p, com conclusão r. Em vez de preencher primeiro as oito linhas, procure as combinações críticas. A premissa p obriga p a ser verdadeira. Da primeira seta, q precisa ser verdadeira, e da segunda, r precisa ser verdadeira. Há uma única linha que satisfaz as três premissas. Ela também satisfaz a conclusão. Para confirmar pelo método completo, enumere as oito linhas e marque qual premissa falha em cada linha descartada. As duas soluções fazem a mesma verificação semântica, mas o caminho mais curto depende de justificar que nenhuma linha relevante foi omitida.</p>
<p>Faça uma alteração na segunda premissa e escreva r → q. A ordem mudou. Com p e q verdadeiras e r falsa, p → q continua verdadeira, e r → q é verdadeira por ter antecedente falso. As premissas sobrevivem e a conclusão r falha. Assim a troca de direção é uma alteração inferencial, mesmo quando as mesmas letras e setas permanecem à vista. Anote a atribuição completa na resposta para que o leitor possa reproduzir a verificação sem depender da interpretação em português.</p>
<h3>O alcance de um método decidível</h3>
<p>Com dez letras independentes, a tabela completa tem 1024 linhas. Com cada letra adicional, a contagem dobra. Ter um procedimento que termina em todo caso é uma propriedade diferente de poder aplicá-lo com pouca memória ou tempo em cada exercício. Quando uma tabela crescer demais, procure uma prova direta ou uma atribuição parcial que force o resultado buscado. Se usar uma atribuição parcial, diga por que as letras ainda livres não afetam a combinação relevante. Em problemas pequenos, a enumeração completa serve como conferência contra erros de atalhos.</p>
<p>No <em>Tractatus</em>, a proposição 4.31 apresenta esquemas de possibilidades de verdade, e 4.46 distingue dois extremos das condições de verdade. Compare essa exposição com a classificação atual de tautologia e contradição. Os exercícios modernos desta aula acrescentam uma pergunta sobre consequência entre premissas e conclusão. Use a numeração para registrar com precisão o que foi localizado no texto de Wittgenstein e deixe identificada como reconstrução a aplicação a um argumento apresentado aqui.</p>
<p>Uma verificação final consiste em transformar uma inferência com premissas p e q e conclusão r em (p ∧ q) → r. Essa seta é falsa exatamente na linha em que a conjunção é verdadeira e r é falsa. Logo, uma falha de validade corresponde a uma falsificação da fórmula. A equivalência permite conferir a mesma tabela de duas maneiras.</p>`,
  vocabulario: [
    ['Tabela-verdade', 'Tabela com os valores de uma fórmula em todas as combinações.'],
    ['Tautologia', 'Fórmula verdadeira em todas as linhas.'],
    ['Contradição', 'Fórmula falsa em todas as linhas.'],
    ['Contingência', 'Fórmula verdadeira em algumas linhas e falsa em outras.'],
    ['Falácia formal', 'Forma de argumento inválida que parece válida.'],
  ],
  exemplos: `<p><strong>Testando o modus tollens (p → q, ¬q ∴ ¬p):</strong> nas quatro linhas, procura-se uma em que p → q e ¬q sejam verdadeiras e ¬p falsa. Para ¬q ser verdadeira, q é falsa; para p → q ser verdadeira com q falsa, p tem de ser falsa; então ¬p é verdadeira. Na ordem VV, VF, FV, FF, só a última linha satisfaz as duas premissas, e nela ¬p é verdadeira.</p><p><strong>Um teste de consistência:</strong> para p ∨ q e ¬q, a linha VF satisfaz as duas premissas. Ela mostra que a possibilidade conjunta é diferente de as fórmulas serem verdadeiras em todas as linhas.</p>`,
  contexto: `<p>No Brasil, imagine que uma biblioteca local permita reservar livros apenas quando o cadastro estiver ativo. A regra, escrita como condicional, permite procurar um caso que a viole. Se a biblioteca usar condições adicionais, inclua cada uma antes de testar inferências sobre quem pode reservar. Uma tabela permite comparar duas formulações de um aviso sob as mesmas atribuições. Ela ajuda a encontrar casos em que pequenas diferenças na redação mudam o resultado operacional.</p><p>Na leitura histórica de Wittgenstein, registre a numeração das proposições que tratam da enumeração das possibilidades de verdade. Em seguida, confronte essa apresentação com um manual de lógica proposicional que aplique as tabelas a argumentos. Separe a passagem consultada da explicação dada pelo manual. A comparação permite reconhecer continuidades sem atribuir ao texto histórico toda a terminologia contemporânea. Mostre o resultado numa ficha com uma passagem, uma paráfrase e uma aplicação realizada com suas próprias letras. Anexe a atribuição que permite a outra pessoa conferir sua análise.</p>`,
  argumento: {
    titulo: 'Por que a tabela-verdade é um método de decisão', tag: 'argumento',
    premissas: ['Uma fórmula proposicional tem número finito de letras.', 'Logo, tem número finito de combinações de valores (2ⁿ).', 'Examinando todas, decide-se com certeza se é tautologia ou se um argumento é válido.'],
    conclusao: 'Logo, a lógica proposicional é decidível pelo método das tabelas.',
    nota: 'Na lógica de predicados, isso não vale em geral (Church e Turing, 1936).',
  },
  objecoes: [
    { objecao: 'Tabelas-verdade são inúteis porque ninguém raciocina assim.', tag: 'argumento',
      resposta: 'No dia a dia não fazemos tabelas, mas elas mostram com certeza quais formas são válidas, e treinam a percepção de falácias como a afirmação do consequente. São instrumento de verificação e de formação do juízo.' },
    { objecao: 'Se a conclusão for falsa em alguma linha, o argumento é inválido.', tag: 'debate',
      resposta: 'Confira nessa linha cada premissa. Só uma linha que satisfaça todas as premissas e falsifique a conclusão refuta a validade.' },
  ],
  aplicacao: `<p>Teste cinco argumentos por tabela-verdade, incluindo modus ponens, modus tollens, afirmação do consequente, negação do antecedente e silogismo disjuntivo. Declare a ordem das letras e identifique a coluna de cada premissa. Marque as linhas em que todas as premissas são verdadeiras. Se houver contraexemplo, transcreva a atribuição completa e confira cada coluna usada. Para os casos válidos, explique como a tabela garante que nenhuma linha admissível foi omitida. Por fim, compare um caso válido com premissas compatíveis a outro com premissas contraditórias e descreva o que muda na inspeção.</p>`,
  fonte: {
    obra: 'Ludwig Wittgenstein, Tractatus logico-philosophicus (1921), proposições 4.31 e seguintes', link: null,
    orientacao: `<p>No <a href="https://www.wittgensteinproject.org/w/index.php/Tractatus_Logico-Philosophicus_(English)">Tractatus</a>, localize os esquemas de 4.31 e os dois extremos de 4.46. No <a href="https://forallx.openlogicproject.org/html/Ch12.html">capítulo 12 de forall x: Calgary</a>, compare validade e possibilidade conjunta. Produza uma tabela que mostre a diferença entre premissas compatíveis e premissas incompatíveis.</p>`,
  },
  perguntas: [
    { p: 'Quantas linhas tem a tabela de uma fórmula com 3 letras?', r: '8.' },
    { p: 'Quando p → q é falsa?', r: 'Quando p é verdadeira e q falsa.' },
    { p: 'Por que a afirmação do consequente é inválida?', r: 'Porque há uma linha com premissas verdadeiras e conclusão falsa (p falso, q verdadeiro).' },
  ],
  exercicios: [
    mc('p ∨ ¬p é:', ['Contradição', 'Tautologia', 'Contingência', 'Inválida'], 1, 'Terceiro excluído.'),
    mc('Uma fórmula com 4 letras tem quantas linhas?', ['8', '12', '16', '32'], 2, '2⁴.'),
    mc('p → q, ¬p ∴ ¬q é:', ['Válido', 'Inválido (negação do antecedente)', 'Tautologia', 'Modus tollens'], 1, 'Falácia.'),
    mc('p ∨ q, ¬p ∴ q é:', ['Silogismo disjuntivo válido', 'Inválido', 'Contradição', 'Afirmação do consequente'], 0, 'Válido.'),
    mc('p ∧ q é verdadeira quando:', ['Uma é verdadeira', 'Ambas são verdadeiras', 'Ambas falsas', 'Sempre'], 1, 'Conjunção.'),
    disc('Teste cinco argumentos por tabela-verdade, identificando válidos e falácias.', ['Tabelas', 'Linhas críticas', 'Classificação', 'Explicação']),
  ],
  resumo: ['Tabelas dos cinco conectivos.', '2ⁿ linhas.', 'Tautologia, contradição, contingência.', 'Validade: nenhuma linha V... V/F.', 'Modus ponens e tollens; falácias.'],
  referencias: [
    { texto: 'Irving Copi, Introdução à lógica.', livro: 'copi-logica' },
    { texto: 'Ludwig Wittgenstein, Tractatus logico-philosophicus (1921).', livro: 'wittgenstein-tractatus' },
    { texto: 'Cezar A. Mortari, Introdução à lógica (2001).' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar as tabelas', 'Ler a fonte indicada'],
  revisao: [['2ⁿ', 'Linhas.'], ['p → q', 'Falsa só V/F.'], ['Afirmação do consequente', 'Inválida.']],
  avancado: {
    texto: `<h3>Leis de De Morgan</h3>
<p>As leis de De Morgan afirmam que ¬(p ∧ q) equivale a ¬p ∨ ¬q, e ¬(p ∨ q) equivale a ¬p ∧ ¬q ${tag('fato')}. Na prática: negar "fui à missa e ao mercado" é dizer "não fui à missa ou não fui ao mercado" ${tag('fato')}. Essas equivalências podem ser verificadas por tabela-verdade ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Irving Copi, Introdução à lógica.', livro: 'copi-logica' }],
    exercicios: [
      mc('¬(p ∧ q) equivale a:', ['¬p ∧ ¬q', '¬p ∨ ¬q', 'p ∨ q', 'p → q'], 1, 'De Morgan.'),
      mc('¬(p ∨ q) equivale a:', ['¬p ∧ ¬q', '¬p ∨ ¬q', 'p ∧ q', 'p ↔ q'], 0, 'De Morgan.'),
      mc('Negar "chove e faz frio" é:', ['Não chove e não faz frio', 'Não chove ou não faz frio', 'Chove ou faz frio', 'Nada'], 1, 'Aplicação.'),
      disc('Verifique por tabela-verdade as duas leis de De Morgan.', ['Tabela 1', 'Tabela 2', 'Comparação', 'Conclusão'])],
  },
}),

aula({
  id: 'lf1-4', titulo: 'Dedução natural: provar passo a passo', duracao: '150 min',
  aprendera: ['Aplicar regras de inferência básicas', 'Construir provas justificadas linha a linha', 'Usar a prova condicional e a redução ao absurdo', 'Comparar provas e tabelas'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Com muitas letras, tabelas ficam enormes (10 letras, 1.024 linhas). Precisamos de um método que imite o raciocínio passo a passo: a dedução natural.</p>
<h3>Regras básicas</h3>
<p>Modus ponens: de p → q e p, conclui-se q. Modus tollens: de p → q e ¬q, conclui-se ¬p. Silogismo hipotético: de p → q e q → r, conclui-se p → r. Silogismo disjuntivo: de p ∨ q e ¬p, conclui-se q. Conjunção: de p e q, conclui-se p ∧ q. Simplificação: de p ∧ q, conclui-se p. Adição: de p, conclui-se p ∨ q ${tag('fato')}.</p>
<h3>Uma prova</h3>
<p>Premissas: 1) p → q; 2) q → r; 3) p. Provar r. 4) q (1, 3, modus ponens). 5) r (2, 4, modus ponens) ${tag('fato')}. Cada linha cita as linhas usadas e a regra ${tag('fato')}.</p>
<h3>Prova condicional e absurdo</h3>
<p>Na prova condicional, para provar p → q, supõe-se p e deriva-se q; então descarta-se a suposição e conclui-se p → q ${tag('fato')}. Na redução ao absurdo, para provar ¬p, supõe-se p e deriva-se uma contradição ${tag('fato')}.</p>
<h3>Correção</h3>
<p>Para o cálculo proposicional clássico apresentado aqui, a correção garante que toda conclusão derivável é consequência semântica das premissas. A completude garante a direção inversa: toda consequência semântica tem uma derivação no cálculo completo ${tag('fato')}.</p>
<h3>Identificar o conectivo que uma regra introduz ou elimina</h3>
<p>Se uma linha contém p ∧ q, eliminar a conjunção permite escrever p em uma nova linha. O resultado preserva verdade porque uma conjunção verdadeira exige os dois componentes verdadeiros. Para introduzir p ∧ q, precisamos de duas linhas acessíveis, uma para cada componente. No caso da disjunção, de p podemos introduzir p ∨ q, pois p já basta para tornar a disjunção verdadeira. O inverso falha: quando p é falsa e q verdadeira, a disjunção permanece verdadeira. Para cada regra proposta, confronte premissas e conclusão com uma atribuição que tente separar seus valores.</p>
<p>Em p → (q ∧ r), o conectivo principal é a seta. Para obter q ∧ r por eliminação do condicional, precisamos também de p. Só depois podemos eliminar a conjunção para obter q. Marque três linhas distintas no caderno. Começar extraindo q diretamente da expressão condicionada ignora que ela pode ser verdadeira com p falsa e q falsa. Essa atribuição refuta a suposta regra abreviada que descartaria o antecedente. A prova válida registra tanto a aplicação da seta quanto a projeção de um componente da conjunção.</p>
<h3>Prova condicional e acesso a linhas</h3>
<p>Para obter p → r a partir de p → q e q → r, escreva essas fórmulas como premissas nas linhas 1 e 2. Abra uma subprova na linha 3 supondo p. Na linha 4, derive q pelas linhas 1 e 3. Na linha 5, derive r pelas linhas 2 e 4. Feche a subprova e escreva p → r na linha 6, citando o intervalo 3–5. A última linha afirma que r segue quando p é acrescentada. A hipótese local p nunca se tornou premissa permanente da prova. Copiar r da linha 5 para fora da subprova exigiria uma justificação que não dependesse de p.</p>
<p>Um teste de escopo consiste em perguntar que hipóteses permanecem abertas na linha onde queremos usar uma fórmula. A conclusão de uma subprova está disponível dentro dela e em subprovas internas, enquanto as hipóteses que a sustentam ainda valem. Depois que um bloco termina, uma regra apropriada pode citar o intervalo completo. Citar uma linha interna isoladamente esconderia de que suposição ela dependia. Num esquema no papel, use uma margem adicional para cada hipótese aberta e volte à margem anterior ao descarregá-la. O registro visual indica uma restrição da prova, em vez de apenas uma preferência de apresentação.</p>
<h3>Contradição e duas formas de raciocinar por absurdo</h3>
<p>Para derivar ¬p de p → q e ¬q, suponha p numa subprova e extraia q. Junte q com ¬q para obter uma contradição. Feche o bloco e escreva ¬p pela introdução da negação. A razão é que nenhuma atribuição que satisfaça as premissas iniciais pode satisfazer adicionalmente p. Na prova indireta clássica de p, o ponto de partida é outro: supõe-se ¬p e, se daí resulta uma contradição, infere-se p pela regra clássica de redução ao absurdo. Em sistemas que distinguem as regras, a introdução da negação não dá automaticamente esse último passo.</p>
<p>Considere agora uma tentativa de derivar q de p → q e ¬p usando o absurdo. Abra uma subprova com ¬q. Atribua falsidade a p e a q. O condicional continua verdadeiro e as duas negações são satisfeitas, de modo que as fórmulas da subprova são conjuntamente compatíveis. Nenhuma derivação correta pode tirar uma contradição daí. Uma inspeção da tabela protege contra gastar tempo tentando provar uma inferência inválida. A falácia é negar o antecedente quando se tenta obter ¬q diretamente, ou apelar a uma regra de absurdo sem ter derivado contradição quando se tenta obter q.</p>
<h3>Escolher uma estratégia pela forma da meta</h3>
<p>Se a meta for uma conjunção, separe os dois componentes e procure uma derivação para cada um. Se a meta for um condicional, experimente introduzir uma hipótese temporária com o antecedente. Se a meta for uma negação, verifique se supor a fórmula negada torna possível obter uma contradição. Depois de escolher uma estratégia de trás para frente, escreva a prova de cima para baixo. Confira cada linha quanto à regra, à disponibilidade das fórmulas citadas e ao alcance das hipóteses. A estratégia ajuda a achar uma prova; a conferência decide se a prova encontrada é aceitável.</p>
<p>A tabela organiza as atribuições possíveis e fornece um contraexemplo quando o argumento falha. A dedução mostra quais premissas e regras bastam para ligar a conclusão às hipóteses. A correção liga as duas perspectivas: se uma derivação for aceita, nenhuma atribuição pode satisfazer todas as premissas e falsificar a conclusão. A completude afirma que uma consequência semântica tem alguma prova. Ela não promete que toda tentativa de busca encontrará rapidamente essa prova. Em exercícios pequenos, tente os dois métodos e descreva o que cada apresentação torna mais fácil conferir.</p>
<h3>Provar por casos</h3>
<p>Suponha que sejam dadas p ∨ q, p → r e q → r. Para provar r, abra um bloco em que p é hipótese e derive r pela segunda premissa. Feche esse bloco. Abra outro, na mesma margem, supondo q, e derive r pela terceira premissa. Então use a eliminação da disjunção: cite a premissa p ∨ q e os dois blocos. A disjunção garante que ao menos uma hipótese de caso seja satisfeita, e cada caso foi suficiente para o mesmo resultado. A prova continua válida se as duas alternativas forem verdadeiras, porque a disjunção usada é inclusiva.</p>
<p>Uma tentativa incompleta derivaria r no primeiro bloco e usaria p ∨ q para passar diretamente à conclusão. Teste esse atalho com p falsa, q verdadeira e r falsa, conservando p → r. A disjunção e o condicional continuam verdadeiros. O caso ausente torna o atalho inválido. Outra tentativa abriria o bloco de q dentro do de p, fazendo a segunda derivação depender das duas hipóteses juntas. Observe que as linhas de cada ramo devem apoiar a mesma conclusão sob sua hipótese respectiva e as premissas comuns. Marcar as margens permite distinguir dois casos independentes de duas condições simultâneas.</p>`,
  vocabulario: [
    ['Regra de inferência', 'Padrão válido que autoriza passar de premissas a conclusão.'],
    ['Modus tollens', 'De p → q e ¬q, concluir ¬p.'],
    ['Prova condicional', 'Provar p → q supondo p e derivando q.'],
    ['Redução ao absurdo', 'Provar ¬p mostrando que p leva a contradição.'],
    ['Completude', 'Propriedade de um sistema que prova toda consequência.'],
  ],
  exemplos: `<p><strong>Um argumento do cotidiano:</strong> "Se a reunião é hoje, o padre vem; se o padre vem, há missa; não há missa. Logo, a reunião não é hoje." Com r, p, m: 1) r → p; 2) p → m; 3) ¬m. 4) r → m (1, 2, silogismo hipotético). 5) ¬r (4, 3, modus tollens).</p><p><strong>Versão expandida:</strong> suponha r em um bloco, derive p da primeira premissa e m da segunda. A terceira dá ¬m. Após obter a contradição, feche o bloco com ¬r. As duas apresentações têm a mesma conclusão. Na segunda, a hipótese local e o momento do descarregamento ficam explícitos.</p>`,
  contexto: `<p>Em cursos de lógica no Brasil, o manual de Cezar Mortari oferece uma referência em português para o estudo da dedução natural. Ao comparar manuais, faça uma tabela que emparelhe os nomes das regras e seus padrões. O que um manual chama de simplificação pode aparecer em outro como eliminação da conjunção. Uma regra apresentada como básica em certo curso pode ser demonstrada a partir de outras em um sistema diferente. A comparação exige olhar as premissas e a conclusão da regra, além do nome impresso.</p><p>Use como atividade interdisciplinar um argumento curto de um texto filosófico ou de um regulamento escolar. Identifique o que é afirmado explicitamente e marque cada premissa acrescentada para reconstruir a inferência. Depois formalize apenas a parte que possa ser representada por conectivos proposicionais. Quando houver uma hipótese temporária, escreva de que conclusão se quer verificar a dependência. A técnica permite discutir a inferência sem confundir a correção da prova com a autoridade do documento ou com a verdade das suas afirmações.</p>`,
  argumento: {
    titulo: 'Por que a redução ao absurdo é válida', tag: 'argumento',
    premissas: ['Uma contradição não pode ser verdadeira.', 'Se de p, junto com premissas aceitas, se deriva uma contradição, então p não pode ser verdadeira com elas.', 'Logo, aceitas as premissas, ¬p deve ser verdadeira.'],
    conclusao: 'Logo, a redução ao absurdo é método válido de prova.',
    nota: 'Aristóteles e Euclides já a usavam; a lógica intuicionista restringe certas formas dela.',
  },
  objecoes: [
    { objecao: 'Se a tabela-verdade decide tudo, provas são desnecessárias.', tag: 'argumento',
      resposta: 'Na lógica proposicional, a tabela decide, mas fica impraticável com muitas letras e não mostra o caminho do raciocínio. Na lógica de predicados, não há tabela que decida em geral. Provas são o método universal e mais próximo do raciocínio humano.' },
    { objecao: 'Se escrevi q dentro de uma subprova, posso reutilizá-la como linha independente depois de fechar o bloco.', tag: 'debate',
      resposta: 'A linha pode depender da hipótese local. Ao fechar o bloco, cite seu intervalo pela regra que descarrega a hipótese. Reutilize q fora apenas se houver uma derivação acessível de q sem aquela hipótese.' },
  ],
  aplicacao: `<p>Escreva três derivações. A partir de p ∧ q, prove q ∨ r. A partir de p → q e q → r, prove p → r usando um bloco condicional. A partir de p → q e ¬q, prove ¬p pela introdução da negação. Numere as linhas, marque premissas e hipóteses temporárias e cite a regra de cada passo. Confirme por tabela a validade de uma das três inferências. Para uma linha interna da sua prova, explique se ela pode ser usada fora do bloco e que justificação seria necessária.</p>`,
  fonte: {
    obra: 'Cezar A. Mortari, Introdução à lógica (2001), capítulos sobre dedução natural', link: null,
    orientacao: `<p>No <a href="https://forallx.openlogicproject.org/html/Ch17.html">capítulo 17 de forall x: Calgary</a>, localize a eliminação do condicional e compare com sua introdução. Marque quando a referência é a duas linhas e quando é a um intervalo que constitui uma subprova.</p>`,
  },
  perguntas: [
    { p: 'O que diz o modus tollens?', r: 'De p → q e ¬q, conclui-se ¬p.' },
    { p: 'Como se prova p → q por prova condicional?', r: 'Supondo p e derivando q, depois descartando a suposição.' },
    { p: 'Quem formulou a dedução natural em 1934?', r: 'Gentzen e Jaśkowski.' },
  ],
  exercicios: [
    mc('De p ∧ q, conclui-se p por:', ['Adição', 'Simplificação', 'Conjunção', 'Modus ponens'], 1, 'Regra.'),
    mc('De p → q e q → r, conclui-se:', ['r → p', 'p → r', 'p ∧ r', 'q'], 1, 'Silogismo hipotético.'),
    mc('Para provar ¬p, supõe-se p e deriva-se:', ['p', 'Uma contradição', 'q', 'Nada'], 1, 'Absurdo.'),
    mc('Um sistema que só prova consequências é:', ['Completo', 'Correto', 'Inconsistente', 'Decidível'], 1, 'Correção.'),
    mc('De p, conclui-se p ∨ q por:', ['Adição', 'Simplificação', 'Modus tollens', 'Conjunção'], 0, 'Regra.'),
    disc('Prove três argumentos por dedução natural, justificando cada linha.', ['Prova 1', 'Prova 2', 'Prova 3', 'Justificativas']),
  ],
  resumo: ['MP, MT, SH, SD, conjunção, simplificação, adição.', 'Linhas justificadas.', 'Prova condicional.', 'Redução ao absurdo.', 'Correção e completude.'],
  referencias: [
    { texto: 'Cezar A. Mortari, Introdução à lógica (2001).' },
    { texto: 'Irving Copi, Introdução à lógica.', livro: 'copi-logica' },
    { texto: 'Aristóteles, Primeiros analíticos.', livro: 'aristoteles-analiticos' },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar as provas', 'Ler a fonte indicada'],
  revisao: [['MT', 'p → q, ¬q ∴ ¬p.'], ['PC', 'Supor p.'], ['Absurdo', 'Contradição.']],
  avancado: {
    texto: `<h3>Árvores de refutação</h3>
<p>No método das árvores (tableaux), para testar um argumento, supõem-se as premissas verdadeiras e a conclusão falsa, e decompõem-se as fórmulas em ramos ${tag('fato')}. Se todos os ramos se fecham em contradição, o argumento é válido; um ramo aberto completamente desenvolvido fornece um contraexemplo ${tag('fato')}. O método foi desenvolvido por Evert Beth e Raymond Smullyan ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Cezar A. Mortari, Introdução à lógica (2001), capítulo sobre tablôs.' }],
    exercicios: [
      mc('Nas árvores, supõe-se a conclusão:', ['Verdadeira', 'Falsa', 'Indeterminada', 'Nada'], 1, 'Refutação.'),
      mc('Todos os ramos fechados indicam argumento:', ['Válido', 'Inválido', 'Contingente', 'Indutivo'], 0, 'Método.'),
      mc('Um ramo aberto fornece um:', ['Contraexemplo', 'Teorema', 'Axioma', 'Silogismo'], 0, 'Invalidade.'),
      disc('Teste a afirmação do consequente por árvore de refutação.', ['Montagem', 'Decomposição', 'Ramos', 'Conclusão'])],
  },
}),

avaliacao('lf1-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>A prova reúne objetivas do módulo e duas discursivas. Na primeira discursiva, mantenha a mesma legenda na tabela e na dedução. Na segunda, justifique cada classificação pelo padrão de inferência e pelo valor das premissas. Localize a definição atribuída a Tomás antes de relacioná-la aos exemplos.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4.</li><li>Refaça tabelas e provas.</li><li>Revise os casos de "só se" e "a menos que".</li></ul>`,
[
  disc('Formalize o argumento "Se a Igreja está aberta, o sacristão chegou; o sacristão só chega se o padre avisar; o padre não avisou; logo, a Igreja não está aberta", teste-o por tabela-verdade e prove-o por dedução natural.', ['Formalização', 'Tabela', 'Prova', 'Conclusão']),
  disc('Explique a diferença entre validade e verdade com quatro exemplos (combinações de validade e verdade das premissas) e relacione com a definição de lógica de Tomás de Aquino.', ['Exemplos', 'Distinção', 'Tomás', 'Clareza']),
]),
];
