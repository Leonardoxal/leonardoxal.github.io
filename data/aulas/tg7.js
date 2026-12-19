// Teologia VII — Doutrina Social da Igreja (fase teológica, degrau 2).
// Origem e princípios; trabalho, propriedade e economia; política e paz; família, vida e ecologia integral.
import { tag } from '../fontes.js';
import { aula, avaliacao, mc, disc } from './_modelo.js';

export const AULAS = [
aula({
  id: 'tg7-1', titulo: 'Origem e princípios da Doutrina Social', duracao: '150 min',
  aprendera: ['Situar a Rerum novarum e as grandes encíclicas sociais', 'Enunciar os princípios permanentes da Doutrina Social', 'Explicar o bem comum e a subsidiariedade', 'Distinguir princípios, critérios de juízo e diretrizes de ação'],
  prereq: ['Teologia VI (módulo T6)'],
  explicacao: `
<h3>O problema</h3>
<p>A Igreja deve falar de economia e política, ou isso extrapola sua missão?</p>
<h3>Origem</h3>
<p>A Rerum novarum, de Leão XIII (1891), tratou da "questão operária" da Revolução Industrial, defendendo o salário justo, o direito de associação e a propriedade privada contra o socialismo ${tag('fato')}. Seguiram-se Quadragesimo anno (Pio XI, 1931), Mater et magistra (1961) e Pacem in terris (1963) de João XXIII, Populorum progressio (Paulo VI, 1967), Laborem exercens (1981), Sollicitudo rei socialis (1987) e Centesimus annus (1991) de João Paulo II, Caritas in veritate (Bento XVI, 2009), Laudato si' (2015) e Fratelli tutti (2020) de Francisco ${tag('fato')}.</p>
<p>A leitura direta da Rerum novarum mostra que o diagnóstico tem dois lados ${tag('fato')}. De um lado, Leão XIII denuncia que "o monopólio do trabalho e dos papéis de crédito" se tornou o quinhão de um pequeno número de ricos, "que impõem assim um jugo quase servil à imensa multidão dos proletários". De outro, rejeita a solução socialista, que instiga nos pobres "o ódio invejoso contra os que possuem" e pretende suprimir toda propriedade particular; substituir a providência paterna pela do Estado, diz, vai "contra a justiça natural" e quebra os laços da família. Quem cita só uma metade transforma a encíclica em programa partidário. O mesmo texto valoriza as associações de socorro mútuo e outras iniciativas particulares que socorrem os operários, viúvas e órfãos, antecipando o que depois se chamaria subsidiariedade. A Centesimus annus, n. 5, relê a abertura da encíclica e lembra que as "coisas novas" que lhe deram o nome "estavam longe de ser positivas" ${tag('fato')}.</p>
<h3>Princípios</h3>
<p>O Compêndio da Doutrina Social da Igreja (2004) apresenta como princípios permanentes a dignidade da pessoa humana, o bem comum, o destino universal dos bens, a subsidiariedade, a participação e a solidariedade ${tag('fato')}. O bem comum é "o conjunto das condições da vida social que permitem aos grupos e a cada membro alcançar mais plena e facilmente a própria perfeição" (Gaudium et spes 26; CIC 1906) ${tag('doutrina')}.</p>
<p>O texto do Compêndio permite precisar a lista ${tag('fato')}. O n. 160 chama de "verdadeiros e próprios gonzos" do ensinamento social quatro princípios: a dignidade da pessoa humana, "no qual todos os demais princípios têm fundamento", o bem comum, a subsidiariedade e a solidariedade. Os outros dois aparecem como desdobramentos: o destino universal dos bens é apresentado como uma das "múltiplas implicações do bem comum" (n. 171), e a participação como "consequência característica da subsidiariedade" (n. 189). A lista de seis corresponde às seções do capítulo; a hierarquia interna mostra que não são seis princípios soltos, mas uma estrutura com um fundamento. O n. 161 acrescenta que esses princípios têm caráter geral e permanente e se aplicam das relações interpessoais às relações entre povos.</p>
<p>O CIC §1906 dá a definição de bem comum, e os §1907–1909 dizem que ela inclui três elementos: o respeito da pessoa e dos seus direitos fundamentais, o bem-estar social e o desenvolvimento, e a paz, como "permanência e segurança de uma ordem justa" ${tag('doutrina')}. O §1912 fixa a direção: "a ordem das coisas deve estar subordinada à ordem das pessoas, e não o inverso" ${tag('doutrina')}. O bem comum não é a soma dos interesses nem o interesse do Estado; é um conjunto de condições que serve a cada pessoa.</p>
<h3>Subsidiariedade</h3>
<p>Pio XI formulou: uma sociedade de ordem superior não deve interferir na vida interna de uma de ordem inferior, privando-a de suas competências, mas deve apoiá-la em caso de necessidade (Quadragesimo anno 79; CIC 1883) ${tag('doutrina')}.</p>
<p>A formulação exata de cada texto merece atenção ${tag('fato')}. Pio XI, na Quadragesimo anno, chamou-o de "solene princípio da filosofia social": assim como é injusto subtrair aos indivíduos o que podem fazer com a própria iniciativa para confiá-lo à coletividade, também é injusto "passar para uma sociedade maior e mais elevada o que sociedades menores e inferiores podiam conseguir"; o fim natural da sociedade é "coadjuvar os seus membros, não destruí-los nem absorvê-los". A frase citada no CIC §1883, sobre a sociedade de ordem superior que não deve interferir na de ordem inferior mas apoiá-la, é a formulação da Centesimus annus, n. 48, aplicada às críticas ao "Estado assistencial" ${tag('fato')}. O §1883 a introduz como resposta a um perigo: "uma intervenção exagerada do Estado pode constituir uma ameaça à liberdade e às iniciativas pessoais". O princípio tem, portanto, dois lados: impede a absorção e exige o apoio. Ler só o primeiro produz uma recusa de toda ação pública; ler só o segundo, um Estado que substitui tudo.</p>
<h3>Solidariedade</h3>
<p>A Sollicitudo rei socialis, n. 38, dá a definição que o vocabulário desta aula usa ${tag('fato')}. Parte de um fato: a interdependência entre pessoas e povos, econômica, cultural, política e religiosa. Quando essa interdependência é reconhecida como categoria moral, a resposta correlativa, "como atitude moral e social e como virtude, é a solidariedade". E precisa o que ela não é: "não é um sentimento de compaixão vaga ou de enternecimento superficial pelos males sofridos" por outros; "é a determinação firme e perseverante de se empenhar pelo bem comum, ou seja, pelo bem de todos e de cada um, porque todos nós somos verdadeiramente responsáveis por todos". O mesmo número liga a solidariedade à superação das "estruturas de pecado", nascidas da avidez do lucro e da sede de poder. A definição evita dois erros: reduzir a solidariedade a emoção, e separá-la da subsidiariedade. As duas se completam: a solidariedade sem subsidiariedade tende ao assistencialismo que absorve; a subsidiariedade sem solidariedade tende ao abandono.</p>
<h3>Natureza</h3>
<p>A Doutrina Social pertence ao campo da teologia moral; não é uma "terceira via" entre capitalismo e socialismo (Sollicitudo rei socialis 41) ${tag('doutrina')}. Ela oferece princípios de reflexão, critérios de juízo e diretrizes de ação; a aplicação concreta cabe muitas vezes ao juízo prudencial dos leigos ${tag('doutrina')}.</p>
<p>O n. 41 da Sollicitudo rei socialis é explícito ${tag('fato')}. A Igreja "não tem soluções técnicas" para o subdesenvolvimento; "não propõe sistemas ou programas econômicos e políticos, nem manifesta preferências por uns ou por outros", contanto que a dignidade humana seja respeitada. Mas é "perita em humanidade", e por isso a sua doutrina social "pertence não ao domínio da ideologia, mas da teologia e especialmente da teologia moral", e o seu ensino "faz parte da missão evangelizadora da Igreja". O Compêndio, n. 7, retoma os três níveis: "os princípios de reflexão, os critérios de julgamento e as diretrizes de ação" ${tag('fato')}. A distinção é decisiva para ler qualquer documento social: os princípios orientam o juízo moral, e as propostas concretas precisam ser avaliadas à luz deles e dos fatos. Católicos podem divergir sobre meios compatíveis com esses princípios. A divergência sobre os meios ainda precisa de razões: indique os efeitos esperados, as pessoas afetadas e as evidências que poderiam levar a rever a proposta.</p>
<h3>Ponto Brasil: a Campanha da Fraternidade</h3>
<p>Considere um caso hipotético. Numa paróquia brasileira, durante a Campanha da Fraternidade, um paroquiano diz que a Igreja deveria "ficar na sacristia" e não falar de economia; outro afirma que a Campanha obriga todos os católicos a apoiar uma lei específica em discussão no Congresso. Responda aos dois com a Sollicitudo rei socialis, n. 41, e o Compêndio, n. 7 e 160, distinguindo princípio, critério de juízo e diretriz. O caso não descreve campanha, lei ou pessoa real.</p>`,
  vocabulario: [
    ['Bem comum', 'Condições sociais que permitem a todos alcançar sua perfeição.'],
    ['Subsidiariedade', 'O nível superior não substitui o inferior, mas o apoia.'],
    ['Solidariedade', 'Determinação firme de empenhar-se pelo bem comum.'],
    ['Destino universal dos bens', 'Os bens da criação destinam-se a todos.'],
    ['Juízo prudencial', 'Aplicação concreta dos princípios a situações particulares.'],
    ['Participação', 'Contribuição de cada cidadão à vida comum; consequência da subsidiariedade (Compêndio 189).'],
    ['Questão operária', 'Problema social da Revolução Industrial tratado pela Rerum novarum.'],
  ],
  exemplos: `<p><strong>Subsidiariedade na escola:</strong> o Estado pode financiar a educação, mas a subsidiariedade pede que respeite o direito primário dos pais de educar os filhos e a liberdade de iniciativas educativas da sociedade. O princípio limita tanto o abandono quanto a absorção.</p><p><strong>Uma citação pela metade:</strong> um panfleto cita a Rerum novarum só contra o socialismo; outro, só contra o "jugo quase servil" imposto aos proletários. A encíclica diz as duas coisas, no início, e quem a resume por uma delas muda o seu sentido.</p><p><strong>Princípio e diretriz:</strong> dois católicos concordam que o salário deve permitir uma vida digna, mas discordam sobre a forma de reajuste do salário mínimo. O primeiro ponto é princípio; o segundo, juízo prudencial, em que a divergência é legítima (Compêndio 7; Sollicitudo 41).</p>`,
  contexto: `<p><strong>No mundo:</strong> o Compêndio foi publicado pelo Pontifício Conselho Justiça e Paz em 2004 ${tag('fato')}. <strong>No Brasil:</strong> a CNBB promove anualmente a Campanha da Fraternidade, de alcance nacional desde 1964, frequentemente com temas sociais ${tag('fato')}.</p><p>A aula abre o módulo de Doutrina Social, depois de tg4 ter estudado a lei natural, a justiça e os mandamentos. A Doutrina Social aplica esses princípios morais à vida econômica e política, e por isso o Catecismo a trata dentro do sétimo mandamento (§2419–2449) e da comunidade humana (§1877–1948). As encíclicas foram conferidas no site do Vaticano (Rerum novarum, Quadragesimo anno, Sollicitudo rei socialis, Centesimus annus) e o Compêndio na versão portuguesa da Santa Sé; o texto português da Quadragesimo anno não traz a numeração dos parágrafos, que segue a edição usual. As datas e a história da Campanha da Fraternidade e as datas das demais encíclicas citadas não foram conferidas nesta revisão.</p>`,
  argumento: {
    titulo: 'Por que a Igreja fala de questões sociais', tag: 'argumento',
    premissas: ['A Igreja tem a missão de anunciar o Evangelho e a verdade sobre o homem.', 'A vida social, econômica e política afeta a dignidade humana e a salvação das pessoas.', 'O juízo moral sobre essas realidades pertence à moral cristã.'],
    conclusao: 'Logo, a Doutrina Social é parte da missão evangelizadora, sem que a Igreja proponha soluções técnicas próprias.',
    nota: 'Centesimus annus 5 e 54; Compêndio da DSI 60–71. A conclusão tem duas partes, e a segunda é tão importante quanto a primeira: Sollicitudo rei socialis 41 diz que a Igreja não propõe sistemas nem programas econômicos. Quem aceita a primeira parte e ignora a segunda transforma a doutrina em programa de partido.',
  },
  objecoes: [
    { objecao: 'A Doutrina Social é de esquerda (ou de direita).', tag: 'debate',
      resposta: 'Ela critica tanto o coletivismo que nega a propriedade e a iniciativa quanto o individualismo que ignora a solidariedade e o destino universal dos bens. Grupos políticos costumam citar apenas a parte que lhes convém. Ler as encíclicas inteiras é o melhor antídoto.' },
    { objecao: 'Religião não deve opinar sobre economia; isso é assunto técnico.', tag: 'debate',
      resposta: 'A Sollicitudo rei socialis, n. 41, concorda que a Igreja não tem soluções técnicas, mas afirma que não se pode reduzir a um problema técnico o que envolve a dignidade humana. O juízo moral sobre fins e meios não é técnico; a escolha dos instrumentos, muitas vezes, é. A objeção acerta sobre os instrumentos e erra ao estender a conclusão aos fins.' },
    { objecao: 'A subsidiariedade é só uma justificativa para reduzir o Estado.', tag: 'debate',
      resposta: 'O princípio exige também que a sociedade maior apoie a menor "em caso de necessidade" (CIC 1883) e que a autoridade pública faça o que "só a ela compete" (Quadragesimo anno). Ele critica a absorção e o abandono. Quem o usa só para cortar apoio lê metade da fórmula.' },
  ],
  aplicacao: `<p>Leia a Rerum novarum, nn. 1–20, e faça uma ficha: problema, diagnóstico, princípios afirmados e propostas.</p><p>Na ficha, registre os dois lados do diagnóstico (o "jugo quase servil" e a crítica à solução socialista) e indique um ponto em que a encíclica antecipa a subsidiariedade. Depois classifique cada proposta como princípio, critério de juízo ou diretriz (Compêndio 7). Termine com uma objeção à encíclica e diga se ela atinge um princípio ou uma diretriz histórica, justificando com o texto e com a Sollicitudo rei socialis, n. 41.</p>`,
  fonte: {
    obra: 'Leão XIII, Rerum novarum (1891), nn. 1–20',
    link: { url: 'https://www.vatican.va/content/leo-xiii/pt/encyclicals/documents/hf_l-xiii_enc_15051891_rerum-novarum.html', rotulo: 'Texto no site da Santa Sé' },
    orientacao: `<p>Observe como Leão XIII critica ao mesmo tempo o socialismo e a exploração dos operários.</p><p>Depois leia o Compêndio, n. 160–161, 171 e 189, e a Sollicitudo rei socialis, n. 41, e anote a diferença entre princípio, critério de juízo e diretriz de ação.</p>`,
  },
  perguntas: [
    { p: 'De quando é a Rerum novarum?', r: '1891, de Leão XIII.' },
    { p: 'O que é subsidiariedade?', r: 'O nível superior não substitui o inferior, mas o apoia em caso de necessidade.' },
    { p: 'A DSI é uma terceira via?', r: 'Não; pertence à teologia moral.' },
  ],
  exercicios: [
    mc('A subsidiariedade foi formulada na:', ['Quadragesimo anno', 'Rerum novarum', 'Laudato si\'', 'Pacem in terris'], 0, 'Pio XI, 1931.'),
    mc('O Compêndio da DSI é de:', ['2004', '1891', '1991', '2015'], 0, 'Justiça e Paz.'),
    mc('A definição de bem comum está em:', ['Gaudium et spes 26', 'Dei Verbum 10', 'Lumen gentium 8', 'Sacrosanctum Concilium 10'], 0, 'CIC 1906.'),
    mc('A Laborem exercens é de:', ['João Paulo II', 'Leão XIII', 'Paulo VI', 'Francisco'], 0, '1981.'),
    mc('A aplicação concreta cabe muitas vezes:', ['Ao juízo prudencial dos leigos', 'Só ao papa', 'Ao Estado', 'A ninguém'], 0, 'Prudência.'),
    disc('Entregue a ficha da Rerum novarum, nn. 1–20, com os dois lados do diagnóstico e a classificação das propostas em princípios, critérios de juízo e diretrizes (Compêndio 7).', ['Problema e diagnóstico com os dois lados', 'Princípios afirmados com o texto', 'Propostas classificadas', 'Objeção e juízo final']),
  ],
  resumo: ['Rerum novarum (1891).', 'Seis princípios.', 'Bem comum (GS 26).', 'Subsidiariedade (QA 79).', 'Teologia moral, não terceira via.'],
  referencias: [
    { texto: 'Pontifício Conselho Justiça e Paz, Compêndio da Doutrina Social da Igreja (2004).', link: { url: 'https://www.vatican.va/roman_curia/pontifical_councils/justpeace/documents/rc_pc_justpeace_doc_20060526_compendio-dott-soc_po.html', rotulo: 'Compêndio da DSI (Vaticano)' } },
    { texto: 'João Paulo II, Centesimus annus (1991).', livro: 'jp2-centesimus', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_01051991_centesimus-annus.html', rotulo: 'Centesimus annus (Vaticano)' } },
    { texto: 'Catecismo da Igreja Católica, §§ 1877–1948 e 2419–2449.', livro: 'cic', link: { url: 'https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap2_1877-1948_po.html', rotulo: 'Catecismo §1877–1948 (Vaticano)' } },
    { texto: 'Pio XI, Quadragesimo anno (1931); João Paulo II, Sollicitudo rei socialis (1987), n. 41.', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_30121987_sollicitudo-rei-socialis.html', rotulo: 'Sollicitudo rei socialis (Vaticano)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a ficha', 'Ler a fonte indicada', 'Explicar a estrutura dos princípios a partir do Compêndio 160, 171 e 189', 'Distinguir princípio, critério de juízo e diretriz de ação'],
  revisao: [['1891', 'Rerum novarum.'], ['QA 79', 'Subsidiariedade.'], ['GS 26', 'Bem comum.'], ['Compêndio 160', 'Quatro "gonzos": dignidade, bem comum, subsidiariedade, solidariedade.'], ['SRS 41', 'Não sistemas técnicos; teologia moral.']],
  avancado: {
    texto: `<h3>As raízes tomistas</h3>
<p>Leão XIII, que já havia recomendado Tomás na Aeterni Patris (1879), apoiou-se na tradição tomista: a propriedade é legítima, mas o uso dos bens deve servir também aos outros (Suma Teológica II-II, q. 66, a. 2) ${tag('fato')}. Tomás chega a afirmar que, em necessidade extrema, todas as coisas são comuns (II-II, q. 66, a. 7) ${tag('fato')}. A Doutrina Social desenvolve essa tradição em contexto industrial ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Santo Tomás de Aquino, Suma Teológica, II-II, q. 66.', livro: 'suma-ii-ii' }],
    exercicios: [
      mc('Tomás trata da propriedade em:', ['II-II, q. 66', 'I, q. 2', 'III, q. 75', 'I-II, q. 109'], 0, 'Fonte.'),
      mc('Em necessidade extrema, todas as coisas são:', ['Comuns', 'Do Estado', 'Do rei', 'Proibidas'], 0, 'a. 7.'),
      mc('O uso dos bens deve servir:', ['Também aos outros', 'Só ao dono', 'Só ao Estado', 'A ninguém'], 0, 'a. 2.'),
      disc('Explique a doutrina tomista da propriedade e sua retomada na Rerum novarum.', ['Tomás', 'Leão XIII', 'Continuidade', 'Juízo'])],
  },
}),

aula({
  id: 'tg7-2', titulo: 'Trabalho, propriedade e economia', duracao: '150 min',
  aprendera: ['Explicar a dignidade do trabalho segundo a Laborem exercens', 'Explicar a propriedade privada e sua "hipoteca social"', 'Explicar o juízo da Centesimus annus sobre o mercado', 'Aplicar a Doutrina Social a problemas econômicos brasileiros'],
  prereq: ['Aula anterior'],
  explicacao: `
<h3>O problema</h3>
<p>O mercado é bom ou mau? O que é um salário justo?</p>
<h3>O trabalho</h3>
<p>A Laborem exercens (1981) afirma que o trabalho é para o homem, e não o homem para o trabalho, e ensina a prioridade do trabalho sobre o capital ${tag('doutrina')}. O sujeito do trabalho é a pessoa, e por isso o trabalho tem dignidade própria ${tag('doutrina')}.</p>
<p>A encíclica distingue dois sentidos ${tag('fato')}. No sentido objetivo, o trabalho é a técnica, os instrumentos, o que se produz. No sentido subjetivo, tratado no n. 6 ("o homem, sujeito do trabalho"), é a ação de uma pessoa que, trabalhando, se realiza e se forma. A dignidade do trabalho vem do segundo sentido: não depende de o serviço ser socialmente prestigiado, mas de ser feito por uma pessoa. O CIC §2428 resume: "o valor primordial do trabalho pertence ao próprio homem, seu autor e destinatário. O trabalho é para o homem e não o homem para o trabalho" ${tag('doutrina')}. A consequência é crítica: um sistema que trata o trabalhador como simples custo de produção inverte a ordem, qualquer que seja o seu nome.</p>
<h3>A prioridade do trabalho</h3>
<p>Os n. 12 e 15 desenvolvem a tese ${tag('fato')}. O n. 15 chama-a de "postulado que pertence à ordem da moral social", e acrescenta que ela tem importância-chave tanto no sistema fundado na propriedade privada dos meios de produção quanto naquele em que essa propriedade foi limitada "mesmo radicalmente". O argumento dessa seção é chamado "personalista": as pessoas que trabalham devem ser tratadas como sujeitos que participam ativamente da empresa, e não só como peças. A tese não opõe trabalho e capital como inimigos; o mesmo número diz que o trabalho, num certo sentido, é inseparável do capital. Afirma uma ordem: o capital é instrumento, e o instrumento serve a quem trabalha.</p>
<h3>Propriedade</h3>
<p>A Igreja defende a propriedade privada como garantia da liberdade e da autonomia pessoal (CIC 2401–2406) ${tag('doutrina')}. João Paulo II falou de uma "hipoteca social" sobre a propriedade (Sollicitudo rei socialis 42) ${tag('fato')}.</p>
<p>O texto do n. 42 mostra a lógica ${tag('fato')}. Primeiro, o princípio: "os bens deste mundo são originariamente destinados a todos". Depois, a propriedade: o direito à propriedade privada "é válido e necessário, mas não anula o valor de tal princípio". Daí a imagem: sobre a propriedade "grava uma hipoteca social", isto é, nela se reconhece, "como qualidade intrínseca, uma função social, fundada e justificada precisamente pelo princípio da destinação universal dos bens". O CIC §2403 diz o mesmo com outras palavras: o destino universal dos bens "continua a ser primordial", embora o bem comum exija respeito à propriedade privada; e o §2404 retoma Gaudium et spes: quem usa os bens deve considerá-los "não só como próprios, mas também como comuns", e o proprietário é "administrador da providência de Deus" ${tag('doutrina')}. A hipoteca não suprime a propriedade; qualifica o seu uso.</p>
<h3>Mercado</h3>
<p>A Centesimus annus (1991) reconhece o mercado livre como instrumento eficaz para colocar recursos e responder às necessidades, desde que enquadrado num sólido contexto jurídico que o ponha a serviço da liberdade humana integral (CA 34 e 42) ${tag('doutrina')}. Ela critica também o "Estado assistencial" que substitui a sociedade (CA 48) ${tag('doutrina')}.</p>
<p>As duas frases precisam ser lidas inteiras ${tag('fato')}. O n. 34 diz que o livre mercado "parece ser o instrumento mais eficaz para dinamizar os recursos e corresponder eficazmente às necessidades", e logo acrescenta: isso vale apenas para as necessidades "solvíveis" e os recursos "comercializáveis"; "existem numerosas carências humanas sem acesso ao mercado", e é "estrito dever de justiça" não deixá-las sem resposta. O n. 42 responde à pergunta sobre o capitalismo com uma distinção: se por capitalismo se entende um sistema que reconhece o papel positivo da empresa, do mercado e da propriedade, a resposta é positiva, embora fosse melhor falar de "economia de mercado" ou "economia livre"; se se entende uma liberdade econômica "não enquadrada num sólido contexto jurídico" que a ponha a serviço da liberdade humana integral, "a resposta é sem dúvida negativa". O CIC §2425 resume o equilíbrio: regular a economia só pela planificação centralizada perverte os laços sociais; regulá-la só pela lei do mercado "é faltar à justiça social" ${tag('doutrina')}.</p>
<h3>Salário justo</h3>
<p>O salário justo deve permitir ao trabalhador e à sua família uma vida digna (CIC 2434) ${tag('doutrina')}. A Caritas in veritate (2009) propôs a "lógica do dom" e a gratuidade também na atividade econômica ${tag('fato')}.</p>
<p>A Laborem exercens, n. 19, chama a justa remuneração de "problema-chave da ética social" e diz que a justiça de um sistema socioeconômico deve ser apreciada, "no fim de contas, segundo a maneira como é equitativamente remunerado o trabalho nesse sistema" ${tag('fato')}. A razão é o destino universal dos bens: o salário é o meio concreto pelo qual a maioria das pessoas tem acesso aos bens destinados a todos. O CIC §2434 acrescenta que recusar ou reter o salário justo "pode constituir grave injustiça", e que o cálculo considera ao mesmo tempo as necessidades de cada um e a sua contribuição, as funções, a produtividade, a situação da empresa e o bem comum ${tag('doutrina')}. Não há, portanto, uma fórmula única; há critérios que a prudência deve combinar.</p>
<p>O princípio já estava na Rerum novarum, numa passagem que responde a uma objeção liberal ${tag('fato')}. Patrão e operário, diz Leão XIII, podem fazer as convenções que quiserem e acordar o valor do salário; mas "acima da sua livre vontade está uma lei de justiça natural, mais elevada e mais antiga": o salário "não deve ser insuficiente para assegurar a subsistência do operário sóbrio e honrado". E acrescenta que, se o trabalhador, constrangido pela necessidade ou pelo medo de um mal maior, aceita condições duras que não pode recusar, "isto é sofrer uma violência". O argumento não nega o valor do contrato; nega que o acordo formal baste quando uma das partes não tem alternativa real. É a mesma estrutura do juízo da Centesimus annus sobre o mercado: instrumento legítimo, mas não critério último da justiça.</p>
<h3>Justiça e dom</h3>
<p>A Caritas in veritate acrescenta um passo ${tag('fato')}. No n. 6, diz que a caridade "exige a justiça", o reconhecimento dos direitos legítimos, e ao mesmo tempo "supera a justiça e completa-a com a lógica do dom e do perdão"; a cidade dos homens não se move apenas por relações de direitos e deveres, mas também por relações de gratuidade, misericórdia e comunhão. No n. 36, aplica isso à economia: além dos princípios tradicionais da ética social, como transparência, honestidade e responsabilidade, "o princípio de gratuidade e a lógica do dom como expressão da fraternidade podem e devem encontrar lugar dentro da atividade econômica normal". O texto não substitui a justiça pela generosidade; exige primeiro a justiça e mostra que ela não esgota as relações humanas, nem mesmo no mercado.</p>
<h3>Ponto Brasil: informalidade</h3>
<p>Considere um caso hipotético. Um pequeno empresário brasileiro afirma que não pode registrar os funcionários porque os encargos o levariam à falência; um sindicalista responde que toda informalidade é exploração. Analise as duas posições com a Laborem exercens 19, a Centesimus annus 34 e 48 e o CIC 2434, distinguindo o princípio do salário justo e os meios para alcançá-lo. O caso não descreve empresa real nem dá orientação trabalhista ou tributária.</p>`,
  vocabulario: [
    ['Prioridade do trabalho', 'O trabalho, ação da pessoa, tem precedência sobre o capital.'],
    ['Hipoteca social', 'Função social que pesa sobre a propriedade privada.'],
    ['Salário justo', 'Remuneração que permite vida digna ao trabalhador e à família.'],
    ['Estado assistencial', 'Estado que substitui a sociedade em vez de apoiá-la.'],
    ['Lógica do dom', 'Gratuidade como dimensão da vida econômica.'],
    ['Sentido subjetivo do trabalho', 'O trabalho como ação da pessoa que o realiza (Laborem exercens 6).'],
    ['Necessidades solvíveis', 'Necessidades que podem pagar um preço; o mercado não atende às demais (Centesimus annus 34).'],
  ],
  exemplos: `<p><strong>Função social da propriedade no Brasil:</strong> a Constituição de 1988 afirma que a propriedade atenderá a sua função social (art. 5º, XXIII). A ideia tem paralelo com a doutrina da "hipoteca social", embora o direito constitucional tenha fontes e interpretações próprias.</p><p><strong>O mercado e o remédio raro:</strong> um medicamento para uma doença rara não é produzido porque poucos podem pagar. É o caso que a Centesimus annus, n. 34, descreve: necessidade real sem acesso ao mercado. A encíclica não condena o mercado por isso; diz que a justiça exige outra resposta.</p><p><strong>Capitalismo, sim ou não?</strong> Um debate exige que se responda com uma palavra. O n. 42 distingue dois sentidos do termo, com respostas opostas. Para testar o critério, imagine duas propostas que ampliem a liberdade de abrir empresas: uma reduz exigências duplicadas e mantém a fiscalização de contratos de trabalho; a outra elimina o canal de cobrança de salários atrasados. A comparação pede que se avaliem tanto o espaço para a iniciativa quanto a proteção jurídica de quem trabalha. A encíclica fornece critérios para o juízo, enquanto a eficácia de cada medida depende de evidência.</p>`,
  contexto: `<p><strong>No mundo:</strong> a Centesimus annus foi publicada no centenário da Rerum novarum, após a queda dos regimes comunistas do Leste europeu ${tag('fato')}. <strong>No Brasil:</strong> o salário mínimo foi instituído no governo Vargas, em 1940 ${tag('fato')}.</p><p>A aula aplica os princípios de tg7-1 à economia. A Laborem exercens foi publicada no nonagésimo aniversário da Rerum novarum, num tempo de conflitos sobre o trabalho em vários países; a Centesimus annus, depois de 1989, avaliou o fim dos regimes marxistas sem canonizar o sistema vencedor. As encíclicas e o Catecismo foram conferidos no site do Vaticano. O dispositivo constitucional brasileiro e a data do salário mínimo vêm da versão anterior da aula e não foram conferidos nesta revisão, porque o site do Planalto recusou acesso automatizado em sessão anterior; os dados econômicos da aplicação devem ser buscados em fonte oficial. A numeração da Rerum novarum varia entre edições, por isso a passagem sobre o salário é citada sem número.</p>`,
  argumento: {
    titulo: 'Por que o trabalho tem prioridade sobre o capital', tag: 'argumento',
    premissas: ['O capital é um conjunto de meios de produção.', 'Os meios existem para servir às pessoas.', 'O trabalho é ação da pessoa.'],
    conclusao: 'Logo, o trabalho tem prioridade sobre o capital, que é instrumento.',
    nota: 'Laborem exercens 12. A encíclica (n. 15) apresenta a tese como postulado da moral social e não como teoria econômica do valor; ela não decide, sozinha, como repartir o resultado de uma empresa, mas proíbe tratar a pessoa que trabalha como simples meio.',
  },
  objecoes: [
    { objecao: 'Defender o mercado contradiz a opção pelos pobres.', tag: 'debate',
      resposta: 'A Centesimus annus reconhece a eficácia do mercado e, ao mesmo tempo, lembra que existem necessidades humanas que não encontram lugar nele (CA 34). A questão é enquadrar o mercado juridicamente e moralmente. Economistas católicos divergem sobre o grau de intervenção, e essa divergência é legítima.' },
    { objecao: 'A hipoteca social é um modo disfarçado de negar a propriedade.', tag: 'debate',
      resposta: 'A Sollicitudo rei socialis, n. 42, afirma que o direito à propriedade privada "é válido e necessário", e o CIC §2403 pede respeito a ele. A hipoteca qualifica o uso, não nega o título. A objeção confunde função social com expropriação.' },
    { objecao: 'Salário justo é conceito vago; só o mercado define salários.', tag: 'debate',
      resposta: 'O CIC §2434 dá critérios: necessidades, contribuição, funções, produtividade, situação da empresa e bem comum. Não é uma fórmula, mas não é vazio. A Centesimus annus, n. 34, lembra que o mercado não atende necessidades sem poder de compra, de modo que a sua remuneração não é, por si, o critério último.' },
  ],
  aplicacao: `<p>Escolha um problema econômico brasileiro (informalidade, desemprego, tributação, concentração de terra) e analise-o com dois princípios da Doutrina Social e dados de fonte oficial (IBGE, IPEA).</p><p>Indique a fonte e a data dos dados e o que eles medem. Aplique um texto desta aula (Laborem exercens 6, 15 ou 19; Sollicitudo 42; Centesimus annus 34 ou 42; CIC 2403 ou 2434) e distinga o que o princípio exige do que depende de juízo prudencial sobre meios. Termine com uma objeção à sua própria análise.</p>`,
  fonte: {
    obra: 'João Paulo II, Centesimus annus (1991), capítulo IV (nn. 30–43)', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_01051991_centesimus-annus.html', rotulo: 'Centesimus annus (Vaticano)' },
    orientacao: `<p>Observe a distinção entre o mercado como instrumento e uma visão que o absolutiza.</p><p>Leia com atenção os n. 34 e 42 e anote as duas condições que o texto acrescenta ao elogio do mercado. Depois compare com a Laborem exercens, n. 19, sobre a justa remuneração, e com o CIC §2425.</p>`,
  },
  perguntas: [
    { p: 'O que ensina a Laborem exercens?', r: 'A prioridade do trabalho sobre o capital.' },
    { p: 'O que é a hipoteca social?', r: 'A função social que pesa sobre a propriedade privada.' },
    { p: 'Como a Centesimus annus avalia o mercado?', r: 'Como instrumento eficaz, enquadrado num contexto jurídico e moral.' },
  ],
  exercicios: [
    mc('"Hipoteca social" aparece na:', ['Sollicitudo rei socialis', 'Rerum novarum', 'Dei Verbum', 'Humanae vitae'], 0, 'SRS 42.'),
    mc('A Centesimus annus é de:', ['1991', '1981', '2009', '1931'], 0, 'Centenário.'),
    mc('A função social da propriedade está na Constituição, art. 5º, inciso:', ['XXIII', 'VI', 'XLVII', 'I'], 0, 'Brasil.'),
    mc('O salário mínimo no Brasil foi instituído em:', ['1940', '1988', '1964', '1889'], 0, 'Vargas.'),
    mc('A "lógica do dom" está na:', ['Caritas in veritate', 'Rerum novarum', 'Pacem in terris', 'Laborem exercens'], 0, '2009.'),
    disc('Analise um problema econômico brasileiro com dois princípios e dados oficiais, citando a fonte e a data dos dados, um texto da aula e a distinção entre princípio e juízo prudencial sobre meios.', ['Problema delimitado', 'Princípios com texto localizado', 'Dados com fonte e data', 'Juízo que distingue princípio e meios']),
  ],
  resumo: ['Trabalho para o homem.', 'Prioridade sobre o capital.', 'Propriedade com hipoteca social.', 'Mercado enquadrado.', 'Salário justo.'],
  referencias: [
    { texto: 'João Paulo II, Centesimus annus (1991).', livro: 'jp2-centesimus', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_01051991_centesimus-annus.html', rotulo: 'Centesimus annus (Vaticano)' } },
    { texto: 'Santo Tomás de Aquino, Sobre a compra e a venda.', livro: 'tomas-compra-venda' },
    { texto: 'Catecismo da Igreja Católica, §§ 2401–2449.', livro: 'cic', link: { url: 'https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap2_2196-2557_po.html', rotulo: 'Catecismo §2196–2557 (Vaticano)' } },
    { texto: 'João Paulo II, Laborem exercens (1981), n. 6, 12, 15 e 19.', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_14091981_laborem-exercens.html', rotulo: 'Laborem exercens (Vaticano)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a análise', 'Ler a fonte indicada', 'Ler Centesimus annus 34 e 42 com as condições que o texto acrescenta', 'Explicar a hipoteca social sem confundi-la com negação da propriedade'],
  revisao: [['LE', 'Trabalho.'], ['SRS 42', 'Hipoteca social.'], ['CA', 'Mercado.'], ['CA 42', 'Dois sentidos de capitalismo, duas respostas.'], ['LE 19', 'Justa remuneração: critério da justiça de um sistema.']],
  avancado: {
    texto: `<h3>O preço justo na escolástica</h3>
<p>Tomás tratou da justiça nas trocas, condenando vender acima do justo valor por fraude (Suma Teológica II-II, q. 77) ${tag('fato')}. Os teólogos de Salamanca, como Luis de Molina e Domingo de Soto, analisaram preços, moeda e câmbio no século XVI ${tag('fato')}. Alguns historiadores do pensamento econômico, como Joseph Schumpeter, reconheceram nessas análises precursores da economia moderna ${tag('fato')}.</p>`,
    leituras: [{ texto: 'Santo Tomás de Aquino, Sobre a compra e a venda.', livro: 'tomas-compra-venda' }],
    exercicios: [
      mc('Tomás trata da fraude na compra e venda em:', ['II-II, q. 77', 'I, q. 1', 'III, q. 1', 'I-II, q. 94'], 0, 'Fonte.'),
      mc('Analistas de preços e moeda em Salamanca:', ['Molina e Soto', 'Ockham e Escoto', 'Lutero e Calvino', 'Smith e Ricardo'], 0, 'Século XVI.'),
      mc('Reconheceu os escolásticos como precursores:', ['Schumpeter', 'Marx', 'Keynes', 'Friedman'], 0, 'História do pensamento.'),
      disc('Explique a doutrina do preço justo e sua relevância hoje.', ['Tomás', 'Salamanca', 'Hoje', 'Juízo'])],
  },
}),

aula({
  id: 'tg7-3', titulo: 'Política, Estado e paz', duracao: '150 min',
  aprendera: ['Explicar a origem e os limites da autoridade política', 'Explicar a relação entre Igreja e comunidade política', 'Conhecer as condições da legítima defesa (guerra justa)', 'Explicar a contribuição da Pacem in terris'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Qual a relação entre fé e política, Igreja e Estado?</p>
<h3>Autoridade</h3>
<p>A autoridade é exigida pela ordem moral e vem de Deus, mas a escolha do regime e dos governantes é deixada à livre vontade dos cidadãos (CIC 1897–1901; GS 74) ${tag('doutrina')}. A autoridade só se exerce legitimamente quando busca o bem comum por meios moralmente lícitos; leis injustas não obrigam em consciência (CIC 1902–1903) ${tag('doutrina')}.</p>
<p>Os parágrafos do Catecismo formam um argumento em passos ${tag('doutrina')}. O §1897 parte de uma necessidade: a sociedade não está bem constituída sem uma autoridade legítima que cuide do bem comum, e define autoridade como a qualidade pela qual pessoas ou instituições dão leis e ordens e esperam obediência. O §1899 cita Rm 13,1–2: a autoridade exigida pela ordem moral "emana de Deus". O §1901 impede uma conclusão apressada: dizer que a autoridade vem de Deus não legitima um regime ou um governante determinado, porque "a determinação dos regimes políticos, tal como a designação dos seus dirigentes, devem ser deixados à livre vontade dos cidadãos"; a diversidade de regimes é admissível, desde que sirvam ao bem legítimo da comunidade. O §1902 acrescenta que a autoridade "não recebe de si mesma a legitimidade moral" e deve agir como "força moral fundada na liberdade". O §1903 tira a consequência: leis injustas "não podem obrigar as consciências", e nesse caso a autoridade "degenera em opressão". A Gaudium et spes, n. 74, dá o fundamento: a comunidade política existe "em vista do bem comum", no qual "encontra a sua completa justificação e significado" ${tag('doutrina')}.</p>
<h3>Carl Schmitt: quem decide na exceção?</h3>
<p>No início de <em>Teologia política</em>, cap. I, Carl Schmitt localiza a soberania na decisão sobre a exceção. O caso-limite revela, para ele, uma dimensão da autoridade que a rotina pode ocultar: quem pode declarar que a situação deixou de ser normal e decidir a resposta? A pergunta ajuda a localizar o poder decisório. A <em>Gaudium et spes</em> 74 formula uma pergunta diferente: a decisão está ordenada ao bem comum e respeita os limites morais e a ordem jurídica legítima? Imagine que uma autoridade suspenda reuniões públicas após uma enchente. Identifique o órgão que tomou a decisão. Em seguida, avalie sua competência, as razões apresentadas para a medida, sua duração e a possibilidade de revisão. A primeira resposta identifica quem decidiu; as demais permitem julgar o exercício da autoridade.</p>
<h3>Duas espécies de lei injusta</h3>
<p>Tomás distingue dois casos, e a distinção evita tanto a obediência cega quanto a desobediência fácil (Suma I-II, q. 96, a. 4) ${tag('fato')}. Uma lei é justa pelo fim, quando se ordena ao bem comum; pelo autor, quando não excede o poder de quem a faz; e pela forma, quando distribui os encargos com igualdade proporcional. Pode ser injusta, primeiro, por contrariar o bem humano num desses três aspectos: são "atos de violência mais do que leis", e Tomás cita Agostinho, "uma lei que não é justa parece não ser lei". Essas leis não obrigam em consciência, "a não ser talvez para evitar escândalo ou perturbação", caso em que alguém pode até ceder o seu direito. Segundo, pode ser injusta por contrariar o bem divino, como as leis de tiranos que levam à idolatria: estas "de modo algum devem ser observadas", porque "importa obedecer antes a Deus que aos homens" (At 5,29). O CIC §2242 retoma a segunda espécie: o cidadão é obrigado em consciência a não seguir prescrições contrárias à ordem moral, aos direitos fundamentais ou ao Evangelho ${tag('doutrina')}. A diferença tem consequência prática: diante de uma lei apenas onerosa e injusta, a prudência pode aconselhar a obediência; diante de uma lei que manda fazer o mal, não.</p>
<h3>Igreja e Estado</h3>
<p>A comunidade política e a Igreja são independentes e autônomas, cada uma em seu campo, mas ambas servem à vocação das mesmas pessoas (GS 76) ${tag('doutrina')}. O Vaticano II, na Dignitatis humanae (1965), afirmou o direito à liberdade religiosa ${tag('fato')}.</p>
<p>O n. 76 da Gaudium et spes começa por uma distinção que costuma ser esquecida ${tag('doutrina')}: é de grande importância, sobretudo numa sociedade pluralista, distinguir claramente "as atividades que os fiéis, isoladamente ou em grupo, desempenham em próprio nome como cidadãos guiados pela sua consciência de cristãos, e aquelas que exercitam em nome da Igreja e em união com os seus pastores". A Igreja, continua, "de modo algum se confunde com a sociedade nem está ligada a qualquer sistema político determinado", e é "sinal e salvaguarda da transcendência da pessoa humana". O n. 75 lembra aos cidadãos "o direito e simultaneamente o dever" de votar em vista do bem comum. A Dignitatis humanae, n. 2, define a liberdade religiosa como imunidade de coação: em matéria religiosa, ninguém seja forçado a agir contra a consciência "nem impedido de proceder segundo a mesma, em privado e em público, só ou associado com outros, dentro dos devidos limites", e funda esse direito "na própria dignidade da pessoa humana" ${tag('doutrina')}. A liberdade religiosa não é indiferença sobre a verdade; é a recusa da coação.</p>
<h3>Guerra e paz</h3>
<p>O Catecismo enumera condições rigorosas para a legítima defesa pela força militar: dano grave, duradouro e certo; ineficácia dos outros meios; probabilidade séria de êxito; não provocar males maiores do que o mal a eliminar (CIC 2309) ${tag('doutrina')}. A avaliação dessas condições cabe ao juízo prudencial dos responsáveis pelo bem comum ${tag('doutrina')}.</p>
<p>O §2308 coloca as condições no seu lugar: cada cidadão e governante deve trabalhar para evitar as guerras; enquanto subsistir o perigo e não houver autoridade internacional competente, não se pode negar aos governos, "uma vez esgotados todos os recursos de negociações pacíficas", o direito de legítima defesa ${tag('doutrina')}. O §2309 exige que as quatro condições estejam presentes "ao mesmo tempo", e acrescenta que o poder dos meios modernos de destruição pesa muito na avaliação da última. O vocabulário importa: o Catecismo fala de "legítima defesa pela força das armas", e não de uma licença geral para a guerra. A tradição da guerra justa, estudada no aprofundamento, é um conjunto de limites, não um argumento a favor do conflito.</p>
<h3>Pacem in terris</h3>
<p>João XXIII, em 1963, dirigiu a encíclica "a todos os homens de boa vontade" e fundou a paz nos direitos e deveres da pessoa ${tag('fato')}.</p>
<p>O texto se organiza a partir de um princípio enunciado no n. 9: "cada ser humano é pessoa, isto é, natureza dotada de inteligência e vontade livre", e por isso tem direitos e deveres que emanam "direta e simultaneamente de sua própria natureza", "universais, invioláveis e inalienáveis" ${tag('fato')}. O n. 30 acrescenta a correlação: a um direito natural de uma pessoa corresponde nos outros o dever de reconhecê-lo, e quem reivindica direitos esquecendo os deveres se assemelha "a quem constrói um edifício com uma das mãos e, com a outra, o destrói". Sobre a guerra, o n. 126 registra a convicção de que as controvérsias entre povos devem ser resolvidas por negociação, ligada ao "terrível poder de destruição das armas modernas", e afirma que "não é mais possível pensar que nesta nossa era atômica a guerra seja um meio apto para ressarcir direitos violados" ${tag('fato')}. Os n. 137 e seguintes falam de poderes públicos com autoridade mundial, instituídos "de comum acordo entre todos os povos e não com a imposição da força". A encíclica termina com a tarefa confiada "a todos os homens de boa vontade" (n. 162): restaurar a convivência na verdade, na justiça, no amor e na liberdade. A comparação com o CIC §2309 mostra uma continuidade: a legítima defesa não é negada, mas as condições, diante das armas modernas, tornam-se mais difíceis de cumprir.</p>
<h3>Ponto Brasil: o católico e o voto</h3>
<p>Considere um caso hipotético. Numa eleição municipal no Brasil, um grupo de paroquianos quer que o pároco indique do altar em quem votar; outro grupo diz que a fé não tem nada a ver com o voto. Responda aos dois com GS 75 e 76, distinguindo a ação dos fiéis como cidadãos e a ação em nome da Igreja, e indique que critérios morais podem orientar o voto sem indicar partidos. O caso não descreve paróquia, candidato ou partido real, nem trata de normas eleitorais.</p>`,
  vocabulario: [
    ['Autoridade', 'Poder legítimo de mandar em vista do bem comum.'],
    ['Lei injusta', 'Lei contrária à ordem moral, que não obriga em consciência.'],
    ['Liberdade religiosa', 'Imunidade de coação em matéria religiosa (Dignitatis humanae).'],
    ['Guerra justa', 'Tradição que estabelece condições para o uso legítimo da força.'],
    ['Laicidade', 'Distinção entre a esfera política e a religiosa.'],
    ['Objeção de consciência', 'Recusa de cumprir prescrição contrária à ordem moral (CIC 2242).'],
    ['Legítima defesa', 'Uso da força armada sob condições estritas e simultâneas (CIC 2309).'],
  ],
  exemplos: `<p><strong>Voto e consciência:</strong> a Doutrina Social não indica partidos, mas oferece critérios para avaliar programas. A Congregação para a Doutrina da Fé, na nota de 2002 sobre a participação dos católicos na vida política, lembrou que certas questões, como a defesa da vida, são exigências éticas fundamentais.</p><p><strong>Uma lei onerosa e uma lei iníqua:</strong> um tributo distribuído com desigualdade e uma ordem de denunciar vizinhos por sua religião são ambos injustos, mas não do mesmo modo. Tomás (I-II, q. 96, a. 4) admite obedecer ao primeiro para evitar escândalo; o segundo "de modo algum" deve ser observado.</p><p><strong>Autoridade e governante:</strong> alguém cita Rm 13 para dizer que todo governante deve ser obedecido em tudo. O CIC §1901 e §1903 distinguem a origem da autoridade e a legitimidade dos atos: a autoridade vem de Deus, mas uma lei injusta não obriga a consciência.</p>`,
  contexto: `<p><strong>No mundo:</strong> a Pacem in terris foi publicada em abril de 1963, meses depois da crise dos mísseis de Cuba ${tag('fato')}. <strong>No Brasil:</strong> a separação entre Igreja e Estado foi estabelecida após a Proclamação da República, pelo decreto 119-A de 1890 ${tag('fato')}.</p><p>A aula aplica os princípios de tg7-1 à política e retoma a lei natural de tg4-2: a autoridade e a lei humana são medidas pela lei moral. O Catecismo, a Gaudium et spes, a Dignitatis humanae e a Suma foram conferidos no site do Vaticano e no New Advent. A nota doutrinal de 2002, o decreto brasileiro de 1890 e as datas da Pacem in terris vêm da versão anterior da aula e não foram conferidos nesta revisão. A aula não oferece orientação eleitoral nem jurídica; examina critérios morais e a distinção entre a ação dos fiéis como cidadãos e a ação da Igreja como tal.</p>`,
  argumento: {
    titulo: 'Por que a lei injusta não obriga', tag: 'argumento',
    premissas: ['A lei é ordenação da razão para o bem comum.', 'Uma "lei" contrária ao bem moral não é ordenação da razão.', 'Logo, ela tem aparência de lei, mas não força de lei moral.'],
    conclusao: 'Logo, a lei injusta não obriga em consciência, embora a desobediência exija prudência.',
    nota: 'Santo Tomás, Suma Teológica I-II, q. 96, a. 4; Agostinho: "lei injusta não parece ser lei". A cláusula da prudência está no próprio texto: leis injustas contra o bem humano podem ser obedecidas para evitar escândalo ou perturbação; leis que mandam agir contra o bem divino nunca.',
  },
  objecoes: [
    { objecao: 'A religião deve ficar fora da política num Estado laico.', tag: 'debate',
      resposta: 'O Estado laico não professa religião oficial, mas os cidadãos religiosos têm o mesmo direito de argumentar no espaço público. A Igreja propõe argumentos que pretende acessíveis à razão de todos. O equilíbrio entre laicidade e liberdade religiosa é tema de debate jurídico e filosófico.' },
    { objecao: 'Se cada um pode desobedecer a leis que julga injustas, a ordem social desaparece.', tag: 'debate',
      resposta: 'Tomás exige critérios (fim, autor, forma) e aconselha obedecer a leis injustas contra o bem humano para evitar escândalo ou perturbação; só as que mandam contra o bem divino nunca obrigam (I-II, q. 96, a. 4). O CIC §2242 limita a recusa a prescrições contrárias à ordem moral, aos direitos fundamentais ou ao Evangelho. A objeção atinge uma desobediência por preferência, não a doutrina.' },
    { objecao: 'A teoria da guerra justa serve para justificar qualquer guerra.', tag: 'debate',
      resposta: 'O CIC §2309 exige quatro condições ao mesmo tempo e pede que sejam ponderadas "com rigor", e o §2308 começa pelo dever de evitar as guerras. Abusos históricos existiram; mostram mau uso dos critérios, não que os critérios autorizem tudo.' },
  ],
  aplicacao: `<p>Leia Gaudium et spes 73–76 e escreva uma página sobre o papel do católico leigo na política brasileira, sem indicar partidos.</p><p>Use a distinção do n. 76 entre a ação dos fiéis como cidadãos e a ação em nome da Igreja, o dever de votar do n. 75 e o critério do bem comum do n. 74. Inclua um exemplo de lei que você considere injusta, diga a que espécie pertence segundo Tomás (I-II, q. 96, a. 4) e que resposta seria prudente. Não descreva pessoas reais.</p>`,
  fonte: {
    obra: 'Concílio Vaticano II, Gaudium et spes, nn. 73–76', link: { url: 'https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651207_gaudium-et-spes_po.html', rotulo: 'Gaudium et spes (Vaticano)' },
    orientacao: `<p>Observe a distinção entre a ação dos cristãos como cidadãos e a ação da Igreja como tal (n. 76).</p><p>Depois leia no Catecismo os §1897–1903 em sequência e marque onde o texto distingue a origem da autoridade, a escolha do regime e a legitimidade dos atos. Compare com a Suma I-II, q. 96, a. 4, e anote as duas espécies de lei injusta.</p>`,
  },
  perguntas: [
    { p: 'De onde vem a autoridade política?', r: 'É exigida pela ordem moral e vem de Deus; o regime é escolhido pelos cidadãos.' },
    { p: 'Qual documento afirmou a liberdade religiosa?', r: 'A Dignitatis humanae (1965).' },
    { p: 'Onde estão as condições da legítima defesa militar?', r: 'No CIC 2309.' },
  ],
  exercicios: [
    mc('A Pacem in terris é de:', ['1963', '1891', '1991', '2020'], 0, 'João XXIII.'),
    mc('Leis injustas:', ['Não obrigam em consciência', 'Obrigam sempre', 'Só obrigam os fiéis', 'São irrelevantes'], 0, 'CIC 1903.'),
    mc('A separação Igreja-Estado no Brasil veio em:', ['1890', '1824', '1934', '1988'], 0, 'Decreto 119-A.'),
    mc('Uma das condições do CIC 2309:', ['Probabilidade séria de êxito', 'Vitória certa', 'Aprovação popular', 'Lucro'], 0, 'Guerra.'),
    mc('Igreja e comunidade política são:', ['Independentes e autônomas', 'Idênticas', 'Inimigas', 'Subordinadas uma à outra'], 0, 'GS 76.'),
    disc('Escreva sobre o papel do leigo na política brasileira, usando GS 74–76, a distinção entre ação como cidadão e ação em nome da Igreja e um exemplo de lei injusta classificado segundo Tomás, sem indicar partidos.', ['Usa GS 73–76 com precisão', 'Aplica princípios e a distinção do n. 76', 'Sem partidarismo nem pessoas reais', 'Juízo prudente sobre a lei injusta']),
  ],
  resumo: ['Autoridade para o bem comum.', 'Lei injusta não obriga.', 'Igreja e Estado autônomos.', 'Liberdade religiosa.', 'Condições do CIC 2309.'],
  referencias: [
    { texto: 'Concílio Vaticano II, Gaudium et spes (1965) e Dignitatis humanae (1965).', link: { url: 'https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651207_dignitatis-humanae_po.html', rotulo: 'Dignitatis humanae (Vaticano)' } },
    { texto: 'Santo Agostinho, A Cidade de Deus.', livro: 'agostinho-cidade' },
    { texto: 'Santo Tomás de Aquino, Suma Teológica, I-II, q. 90–96.', livro: 'suma-i-ii', link: { url: 'https://www.newadvent.org/summa/2096.htm', rotulo: 'Suma I-II, q. 96 (New Advent, inglês)' } },
    { texto: 'Catecismo da Igreja Católica, §§ 1897–1904, 2242 e 2307–2317.', livro: 'cic', link: { url: 'https://www.vatican.va/archive/cathechism_po/index_new/p3s1cap2_1877-1948_po.html', rotulo: 'Catecismo §1877–1948 (Vaticano)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar o texto', 'Ler a fonte indicada', 'Distinguir as duas espécies de lei injusta (I-II, q. 96, a. 4)', 'Distinguir a ação dos fiéis como cidadãos e a ação em nome da Igreja (GS 76)'],
  revisao: [['Autoridade', 'Bem comum.'], ['DH', 'Liberdade religiosa.'], ['CIC 2309', 'Legítima defesa.'], ['Lei injusta', 'Contra o bem humano: pode ceder-se para evitar escândalo; contra o bem divino: nunca.'], ['GS 76', 'Fiéis como cidadãos e Igreja como tal.']],
  avancado: {
    texto: `<h3>A guerra justa em Tomás</h3>
<p>Tomás exige três condições para a guerra justa: autoridade do príncipe, causa justa e intenção reta (Suma Teológica II-II, q. 40, a. 1) ${tag('fato')}. A tradição posterior, com Vitória e Suárez, acrescentou critérios como a proporcionalidade e a conduta na guerra ${tag('fato')}. Os papas recentes insistiram cada vez mais na dificuldade de aplicar esses critérios às armas modernas ${tag('interpretacao')}.</p>`,
    leituras: [{ texto: 'Santo Tomás de Aquino, Suma Teológica, II-II, q. 40.', livro: 'suma-ii-ii' }],
    exercicios: [
      mc('As três condições de Tomás são autoridade, causa justa e:', ['Intenção reta', 'Vitória certa', 'Lucro', 'Aprovação do povo'], 0, 'II-II, q. 40.'),
      mc('Desenvolveram a tradição no século XVI:', ['Vitória e Suárez', 'Ockham e Escoto', 'Hobbes e Locke', 'Marx e Engels'], 0, 'Salamanca.'),
      mc('Os papas recentes insistem na:', ['Dificuldade de aplicar os critérios hoje', 'Facilidade', 'Obsolescência total', 'Guerra santa'], 0, 'Armas modernas.'),
      disc('Aplique as condições da guerra justa a um conflito histórico.', ['Condições', 'Caso', 'Aplicação', 'Juízo'])],
  },
}),

aula({
  id: 'tg7-4', titulo: 'Família, vida e ecologia integral', duracao: '150 min',
  aprendera: ['Explicar a família como célula da sociedade', 'Explicar a defesa da vida na Doutrina Social', 'Explicar a ecologia integral da Laudato si\'', 'Relacionar os temas pela dignidade da pessoa'],
  prereq: ['Aulas anteriores do módulo'],
  explicacao: `
<h3>O problema</h3>
<p>Família, defesa da vida e meio ambiente são causas separadas ou partes de uma mesma visão?</p>
<h3>Família</h3>
<p>A família é a célula original da vida social (CIC 2207) ${tag('doutrina')}. O princípio de subsidiariedade pede que o Estado apoie a família sem substituí-la (CIC 2209–2211) ${tag('doutrina')}. A Familiaris consortio (1981) e a Amoris laetitia (2016) são documentos centrais sobre a família ${tag('fato')}.</p>
<p>O §2207 explica por que a família é "célula originária": é a sociedade natural em que homem e mulher são chamados ao dom de si no amor e no dom da vida, e a autoridade, a estabilidade e as relações no seu interior são fundamentos da liberdade, da segurança e da fraternidade na sociedade ${tag('doutrina')}. O §2209 aplica a subsidiariedade estudada em tg7-1 com os seus dois lados: a família "deve ser ajudada e defendida por medidas sociais apropriadas", e, quando não pode cumprir as suas funções, os outros corpos sociais têm o dever de ajudá-la; mas "as comunidades mais vastas abster-se-ão de lhe usurpar" as prerrogativas ${tag('doutrina')}. O §2211 lista o que a comunidade política deve garantir, entre outras coisas a liberdade de fundar um lar, ter filhos e educá-los segundo as próprias convicções morais e religiosas, e a proteção da estabilidade do vínculo conjugal ${tag('doutrina')}. A Laudato si', n. 157, retoma o mesmo ponto dentro da ecologia integral: entre os grupos intermédios que o bem comum pressupõe, "destaca-se de forma especial a família enquanto célula basilar da sociedade" ${tag('doutrina')}.</p>
<h3>Vida</h3>
<p>A Evangelium vitae (1995), de João Paulo II, afirmou o valor inviolável da vida humana, do concebimento à morte natural ${tag('fato')}. A defesa da vida é apresentada como fundamento dos outros direitos ${tag('doutrina')}.</p>
<p>A encíclica começa pela Encarnação: no acontecimento da salvação revela-se o amor de Deus e "o valor incomparável de cada pessoa humana" (n. 2) ${tag('fato')}. A defesa da vida não é, portanto, um tema setorial da moral sexual, mas consequência da antropologia cristã. No n. 20, João Paulo II descreve o risco político: quando tudo se torna negociável, "inclusivamente o primeiro dos direitos fundamentais, o da vida", o direito à vida pode ser "posto em discussão ou negado com base num voto parlamentar ou na vontade de uma parte, mesmo que seja maioritária"; o "direito" deixa de o ser, porque já não está fundado "sobre a inviolável dignidade da pessoa, mas fica sujeito à vontade do mais forte" ${tag('fato')}. O n. 21 situa a raiz mais profunda da oposição entre "cultura da vida" e "cultura da morte" no "eclipse do sentido de Deus e do homem" ${tag('fato')}. O argumento retoma o de tg7-3: a autoridade e a lei humana recebem a sua legitimidade da ordem moral, não do número de votos.</p>
<h3>Ecologia integral</h3>
<p>A Laudato si' (2015), de Francisco, propõe a "ecologia integral": a crise ambiental e a crise social são uma só crise socioambiental (LS 139) ${tag('doutrina')}. O papa critica o "paradigma tecnocrático" e uma cultura do descarte que atinge coisas e pessoas ${tag('fato')}. Ele afirma que "tudo está interligado" ${tag('fato')}.</p>
<p>O texto do n. 139 é preciso: "não há duas crises separadas, uma ambiental e outra social, mas uma única e complexa crise socioambiental", e as diretrizes para a solução exigem "uma abordagem integral para combater a pobreza, devolver a dignidade aos excluídos e, simultaneamente, cuidar da natureza" ${tag('fato')}. O n. 137 apresenta o capítulo IV como reflexão sobre os elementos de uma ecologia integral "que inclua claramente as dimensões humanas e sociais". O n. 101 anuncia o exame da "raiz humana da crise ecológica", localizada no paradigma tecnocrático e no lugar que nele ocupa o ser humano ${tag('fato')}. E o n. 156 liga a ecologia integral ao princípio de tg7-1: ela "é inseparável da noção de bem comum", definido com as mesmas palavras do Catecismo ${tag('fato')}. O vocabulário é novo; os princípios são os mesmos.</p>
<h3>Descarte e domínio</h3>
<p>Duas categorias da encíclica ligam o ambiente às pessoas ${tag('fato')}. No n. 22, os problemas ambientais estão "intimamente ligados à cultura do descarte, que afeta tanto os seres humanos excluídos como as coisas que se convertem rapidamente em lixo"; o texto contrapõe o ciclo dos ecossistemas, em que os resíduos de uns alimentam outros, ao sistema industrial, que não aprendeu a reaproveitar o que produz. No n. 106, o "problema fundamental" é o modo como a humanidade assumiu a tecnologia segundo "um paradigma homogêneo e unidimensional", no qual o sujeito trata a realidade como algo "informe, totalmente disponível para a manipulação". A crítica não é à técnica, que a encíclica reconhece como fruto da criatividade humana, mas à técnica sem limite moral. A mesma lógica, que trata a natureza como disponível, trata também os frágeis como descartáveis: é o que o n. 123 chama de cultura do relativismo, que leva a usar o outro como "mero objeto".</p>
<h3>Unidade</h3>
<p>A Laudato si' liga a defesa do ambiente à defesa do embrião humano (LS 120) ${tag('fato')}. A dignidade da pessoa é o fio que une família, vida e criação ${tag('interpretacao')}.</p>
<p>Os textos falam por si ${tag('fato')}. O n. 117 diz que, quando não se reconhece "a importância dum pobre, dum embrião humano, duma pessoa com deficiência", dificilmente se saberá escutar os gritos da natureza: "tudo está interligado". O n. 120 tira a consequência: "uma vez que tudo está relacionado, também não é compatível a defesa da natureza com a justificação do aborto". O n. 91 aplica o mesmo princípio na direção oposta: a preocupação com o ambiente deve estar unida "ao amor sincero pelos seres humanos e a um compromisso constante com os problemas da sociedade", e perde sentido quando convive com o desprezo pelos pobres. A encíclica recusa, assim, duas seleções: a de quem defende a natureza e relativiza a vida humana, e a de quem defende a vida humana e trata a criação como mero recurso. O CIC §2415 já dizia que o sétimo mandamento "exige o respeito pela integridade da criação", e o §2418, que é contrário à dignidade humana fazer sofrer inutilmente os animais ${tag('doutrina')}.</p>
<h3>Ciência e moral</h3>
<p>Sobre o alcance da encíclica, o n. 61 é explícito: "sobre muitas questões concretas, a Igreja não tem motivo para propor uma palavra definitiva e entende que deve escutar e promover o debate honesto entre os cientistas, respeitando a diversidade de opiniões" ${tag('fato')}. Ao mesmo tempo, afirma que basta olhar a realidade com sinceridade para ver a deterioração da casa comum. A distinção de tg7-1 entre princípio e diretriz vale aqui: o dever de cuidar da criação é princípio; a escolha de políticas concretas é juízo prudencial, em que católicos podem divergir.</p>
<h3>Ponto Brasil: a cidade e o rio</h3>
<p>Considere um caso hipotético. Numa cidade brasileira, famílias pobres vivem às margens de um rio poluído. Um grupo propõe remover as famílias para recuperar o rio; outro, deixar tudo como está para não prejudicar as famílias. Analise o caso com a Laudato si', n. 139 e 156–157, e o CIC §2209, mostrando por que a ecologia integral recusa as duas soluções parciais e que informações faltariam para uma proposta concreta. Separe três perguntas: de onde vêm os poluentes e quem está exposto; que riscos existem para as famílias se elas permanecerem ou forem reassentadas; e como as famílias participariam da decisão. Compare medidas de saneamento e redução da fonte da poluição com as opções de proteção habitacional, indicando que evidência poderia mudar seu juízo. O caso não descreve cidade, rio ou política pública real.</p>`,
  vocabulario: [
    ['Célula da sociedade', 'A família como primeira comunidade natural.'],
    ['Cultura do descarte', 'Atitude que trata coisas e pessoas como descartáveis.'],
    ['Ecologia integral', 'Visão que une ambiente, sociedade, economia e cultura.'],
    ['Paradigma tecnocrático', 'Primado da técnica e do domínio sobre a natureza e o homem.'],
    ['Cultura da vida', 'Expressão da Evangelium vitae.'],
    ['Crise socioambiental', 'Uma única crise, ambiental e social ao mesmo tempo (Laudato si\' 139).'],
    ['Grupos intermédios', 'Comunidades entre o indivíduo e o Estado, como a família (Laudato si\' 157; CIC 2209).'],
  ],
  exemplos: `<p><strong>Desperdício de alimentos e fome:</strong> a Laudato si' observa que o desperdício de alimentos é como roubá-los da mesa do pobre (LS 50, citando uma audiência de Francisco). Um mesmo problema é ambiental, econômico e moral, e mostra a ideia de ecologia integral.</p><p><strong>Uma seleção de causas:</strong> um militante defende os animais e a floresta, mas considera irrelevante a vida do embrião; outro defende o embrião e despreza a poluição de um bairro pobre. A Laudato si', n. 117 e 120, recusa as duas seleções com o mesmo princípio: tudo está relacionado.</p><p><strong>A maioria e o direito:</strong> um plebiscito fictício decide que certa categoria de pessoas não tem direito à vida. A Evangelium vitae, n. 20, responde que um direito que depende da vontade do mais forte deixa de ser direito.</p>`,
  contexto: `<p><strong>No mundo:</strong> a Laudato si' é datada de 24 de maio de 2015, antes da Conferência do Clima de Paris ${tag('fato')}. <strong>No Brasil:</strong> o Sínodo para a Amazônia (2019) e a exortação Querida Amazonia (2020) trataram da região e de seus povos ${tag('fato')}.</p><p>A aula fecha o módulo de Doutrina Social mostrando que família, vida e criação não são capítulos soltos, mas aplicações dos mesmos princípios: dignidade da pessoa, bem comum, subsidiariedade e solidariedade (tg7-1). A Laudato si', a Evangelium vitae e o Catecismo foram conferidos no site do Vaticano. As datas e o contexto das conferências do clima, do Sínodo e da Querida Amazonia, e o conteúdo da Familiaris consortio e da Amoris laetitia, vêm da versão anterior da aula e não foram conferidos nesta revisão. A aula não pretende resolver questões científicas sobre o clima, como a própria encíclica (n. 61), nem avaliar políticas ambientais brasileiras concretas.</p>`,
  argumento: {
    titulo: 'Por que tudo está interligado', tag: 'argumento',
    premissas: ['O ser humano é parte da criação e depende dela.', 'As decisões econômicas e técnicas afetam a criação e as pessoas, sobretudo os pobres.', 'A dignidade humana inclui condições ambientais e sociais de vida.'],
    conclusao: 'Logo, a proteção do ambiente, a justiça social e a defesa da vida são inseparáveis.',
    nota: 'Laudato si\' 137–162. O argumento mostra que os temas não podem ser separados por princípio; não decide, sozinho, a prioridade entre eles num caso concreto, que depende de juízo prudencial (Laudato si\' 61).',
  },
  objecoes: [
    { objecao: 'A Igreja não tem competência para falar de clima.', tag: 'debate',
      resposta: 'A Laudato si\' declara que a Igreja não pretende resolver questões científicas e que reconhece o debate entre especialistas (LS 61, 188). Ela se apoia no consenso científico de sua época e oferece critérios morais. A discussão sobre políticas concretas é legítima e permanece aberta.' },
    { objecao: 'Unir aborto e ecologia é misturar temas para ganhar apoio.', tag: 'debate',
      resposta: 'O n. 120 não usa um tema para promover o outro; deriva os dois do mesmo princípio: a acolhida dos frágeis. O n. 91 faz o mesmo na direção inversa, exigindo amor aos pobres de quem defende o ambiente. A objeção supõe que os temas sejam independentes, o que é justamente o ponto em discussão.' },
    { objecao: 'Defender a família contradiz a liberdade individual.', tag: 'debate',
      resposta: 'O CIC §2211 apresenta a proteção da família como garantia de liberdades: fundar um lar, ter filhos, educá-los segundo as próprias convicções, professar a fé. O §2209 proíbe às comunidades maiores usurpar as funções da família. A doutrina protege a liberdade das famílias contra a absorção, inclusive pelo Estado.' },
  ],
  aplicacao: `<p>Leia o capítulo IV da Laudato si' (nn. 137–162). Escolha uma realidade brasileira (uma cidade, um bioma, um problema urbano) e analise-a com a categoria de ecologia integral.</p><p>Mostre as dimensões envolvidas (ambiental, econômica, social, cultural, da vida cotidiana), use o n. 139 e o n. 156 e indique o papel da família e dos grupos intermédios (n. 157; CIC 2209). Diga o que é princípio e o que depende de juízo prudencial, e cite a fonte dos dados que usar. Termine respondendo a uma objeção.</p>`,
  fonte: {
    obra: 'Francisco, Laudato si\' (2015), capítulo IV', link: { url: 'https://www.vatican.va/content/francesco/pt/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html', rotulo: 'Laudato si\' (Vaticano)' },
    orientacao: `<p>Observe as dimensões da ecologia integral: ambiental, econômica, social, cultural e da vida cotidiana.</p><p>Leia também os n. 117 e 120 e compare com a Evangelium vitae, n. 20: qual princípio une os dois textos?</p>`,
  },
  perguntas: [
    { p: 'O que é a família segundo o CIC 2207?', r: 'A célula original da vida social.' },
    { p: 'De quando é a Evangelium vitae?', r: '1995.' },
    { p: 'O que é ecologia integral?', r: 'Visão que une ambiente e sociedade numa só crise socioambiental.' },
  ],
  exercicios: [
    mc('A Laudato si\' é de:', ['2015', '1991', '2009', '2020'], 0, 'Francisco.'),
    mc('"Tudo está interligado" é ideia da:', ['Laudato si\'', 'Rerum novarum', 'Humanae vitae', 'Dei Verbum'], 0, 'Ecologia integral.'),
    mc('A Familiaris consortio é de:', ['1981', '2016', '1965', '1931'], 0, 'João Paulo II.'),
    mc('O Sínodo para a Amazônia foi em:', ['2019', '2015', '2007', '1992'], 0, 'Querida Amazonia.'),
    mc('A Laudato si\' liga a ecologia à defesa do:', ['Embrião humano', 'Mercado livre', 'Estado mínimo', 'Lucro'], 0, 'LS 120.'),
    disc('Analise uma realidade brasileira com a categoria de ecologia integral, usando Laudato si\' 139 e 156–157 e o CIC 2209, distinguindo princípio e juízo prudencial e citando a fonte dos dados.', ['Realidade delimitada', 'Dimensões da ecologia integral', 'Fontes localizadas e dados com origem', 'Juízo que distingue princípio e meios']),
  ],
  resumo: ['Família: célula da sociedade.', 'Evangelium vitae (1995).', 'Laudato si\' (2015).', 'Ecologia integral.', 'Dignidade une tudo.'],
  referencias: [
    { texto: 'Francisco, Laudato si\' (2015).', link: { url: 'https://www.vatican.va/content/francesco/pt/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html', rotulo: 'Laudato si\' (Vaticano)' } },
    { texto: 'João Paulo II, Evangelium vitae (1995).', link: { url: 'https://www.vatican.va/content/john-paul-ii/pt/encyclicals/documents/hf_jp-ii_enc_25031995_evangelium-vitae.html', rotulo: 'Evangelium vitae (Vaticano)' } },
    { texto: 'Catecismo da Igreja Católica, §§ 2201–2233 e 2415–2418.', livro: 'cic', link: { url: 'https://www.vatican.va/archive/cathechism_po/index_new/p3s2cap2_2196-2557_po.html', rotulo: 'Catecismo §2196–2557 (Vaticano)' } },
  ],
  criterios: ['Acertar pelo menos 80% do questionário', 'Entregar a análise', 'Ler a fonte indicada', 'Explicar a crise socioambiental única (Laudato si\' 139) e a ligação com o bem comum (156)', 'Mostrar por que a encíclica recusa seleções de causas (117, 120, 91)'],
  revisao: [['CIC 2207', 'Célula.'], ['1995', 'Evangelium vitae.'], ['2015', 'Laudato si\'.'], ['LS 139', 'Uma única e complexa crise socioambiental.'], ['EV 20', 'Direito à vida não depende do voto da maioria.']],
  avancado: {
    texto: `<h3>Fratelli tutti</h3>
<p>Na Fratelli tutti (2020), Francisco trata da fraternidade e da amizade social, usando a parábola do bom samaritano como chave ${tag('fato')}. A encíclica retoma a crítica ao populismo e ao liberalismo individualista, e reafirma a inadmissibilidade da pena de morte ${tag('fato')}. Ela foi recebida com elogios e críticas, sobretudo sobre seu juízo a respeito da guerra justa ${tag('debate')}.</p>`,
    leituras: [{ texto: 'Catecismo da Igreja Católica, §§ 1939–1942 (solidariedade).', livro: 'cic' }],
    exercicios: [
      mc('A Fratelli tutti é de:', ['2020', '2015', '2013', '2009'], 0, 'Francisco.'),
      mc('A parábola-chave é a do:', ['Bom samaritano', 'Filho pródigo', 'Semeador', 'Talento'], 0, 'Lc 10.'),
      mc('A recepção da encíclica foi:', ['Com elogios e críticas', 'Unânime', 'Nula', 'Proibida'], 0, 'Debate.'),
      disc('Explique a proposta de amizade social da Fratelli tutti e um ponto controverso.', ['Proposta', 'Bom samaritano', 'Controvérsia', 'Juízo'])],
  },
}),

avaliacao('tg7-5', 'Avaliação do módulo', `
<h3>O que esta prova avalia</h3>
<p>Questões objetivas sobre os documentos e princípios da Doutrina Social, e duas discursivas que pedem juízo fundamentado.</p>
<p>As duas produções pedem que você aplique princípios a situações novas, cite passagens localizadas e distinga princípio, critério de juízo e diretriz de ação. Lembrar datas e nomes de encíclicas é necessário, mas não basta para demonstrar domínio.</p>
<h3>Antes de começar</h3>
<ul><li>Revise os cartões das aulas 1 a 4.</li><li>Revise a lista cronológica das encíclicas sociais.</li><li>Recupere de memória as distinções principais (os quatro "gonzos" do Compêndio 160 e seus desdobramentos; subsidiariedade como limite e como apoio; solidariedade como virtude e não sentimento; sentido subjetivo do trabalho; hipoteca social; dois sentidos de capitalismo; duas espécies de lei injusta; ação dos fiéis como cidadãos e ação da Igreja; crise socioambiental única) e só depois confira nos cartões.</li><li>Localize Rerum novarum (diagnóstico e salário); Quadragesimo anno (subsidiariedade); Sollicitudo rei socialis 38, 41 e 42; Centesimus annus 34, 42 e 48; Laborem exercens 6, 15 e 19; Compêndio 7, 160, 171 e 189; CIC 1883, 1897–1903, 1906, 2242, 2309, 2425 e 2434; Gaudium et spes 74–76; Laudato si' 117, 120 e 139. Os links estão nas aulas.</li><li>Não use referências A CONFERIR como fatos demonstrados.</li></ul>
<h3>Como responder</h3>
<p>Para cada afirmação, indique o texto que a sustenta e diga se é princípio, critério de juízo ou diretriz. Apresente dados apenas com fonte e data. Formule a melhor objeção à sua própria posição e reconheça onde católicos podem divergir legitimamente. Não indique partidos nem descreva pessoas ou instituições reais.</p>
<p>Na análise do problema brasileiro, indique o local, o período e o grupo que cada dado descreve. Explique o que o indicador permite afirmar e que informação adicional ajudaria a comparar duas medidas possíveis. Se duas medidas atenderem ao mesmo princípio, diga que resultado esperado ou efeito sobre os grupos afetados justificaria preferir uma delas.</p>
<h3>Correção por evidência e revisão</h3>
<p>Para cada critério, marque atendido quando houver distinção correta, inferência justificada e fonte interpretada; parcial quando faltar uma dessas evidências; não demonstrado quando houver só afirmação ou contradição não resolvida. Citar uma encíclica sem explicar a passagem não satisfaz o critério. A sugestão externa de IA permanece separada da conferência humana e não confirma domínio automaticamente. A prova não exige serviço pago.</p>
<p>Após a correção, registre um erro conceitual e reescreva a parte insuficiente. Na revisão de retenção, alguns dias depois, aplique as mesmas distinções a uma variante (por exemplo, outro problema brasileiro, ou outro princípio) sem copiar a resposta anterior, e confira depois nas fontes. Acesso, envio e confiança subjetiva não equivalem a aprovação nem a competência demonstrada.</p>`,
[
  disc('Aplique os princípios de bem comum, subsidiariedade e solidariedade a um problema brasileiro concreto, com dados de fonte oficial. Indique a fonte e a data dos dados, cite CIC 1883 e 1906, Quadragesimo anno e Sollicitudo rei socialis 38, e distinga o que o princípio exige do que depende de juízo prudencial sobre meios (Compêndio 7). Responda a uma objeção.', ['Princípios explicados com texto localizado', 'Problema delimitado', 'Dados com fonte e data', 'Juízo prudencial que distingue princípio e meios']),
  disc('Mostre como a Doutrina Social critica tanto o coletivismo quanto o individualismo, com citações das encíclicas. Use a Rerum novarum (dois lados do diagnóstico), Centesimus annus 34 e 42 (dois sentidos de capitalismo) e o CIC 2425. Caso fictício: um debatedor diz que a Doutrina Social é socialista; outro, que é liberal. Corrija os dois.', ['Crítica ao coletivismo com texto', 'Crítica ao individualismo com texto', 'Citações localizadas e interpretadas', 'Equilíbrio que corrige os dois debatedores']),
]),
];
