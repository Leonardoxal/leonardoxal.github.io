// Avaliações independentes das aulas: provas de módulo, exercícios de lógica, comparações e avaliação final.
// Tipos de item:
//  mc        — múltipla escolha com explicação
//  disc      — discursiva, corrigida por rubrica de autoavaliação (aceita respostas diferentes bem fundamentadas)
//  premissas — classificar cada frase como premissa (p), conclusão (c) ou irrelevante (x)
//  validade  — dizer se o argumento é válido (a conclusão segue das premissas), independentemente da verdade

import { MODULOS } from './curriculo.js';
import { NOTA_MINIMA } from '../core.js';
import { aulaPorId as indiceAulas } from './aulas/indice.js';
import { QUESTOES_PROVAS } from './aulas/questoes-provas.js';
// as provas leem, de cada aula, o tipo e o id da prova (índice) e as questões (questoes-provas.js)
const aulaPorId = Object.fromEntries(Object.entries(indiceAulas).map(([id, a]) => [id, { ...a, exercicios: [], ...QUESTOES_PROVAS[id] }]));

const ESTATICAS = [
  {
    id: 'prova-ha1', titulo: 'Transferência — História da Arte I', tipo: 'prova', modulo: 'ha1', minimo: NOTA_MINIMA,
    descricao: 'Quatro situações inéditas verificam se o estudante distingue registro documental, observação formal, identificação iconográfica e interpretação; não substituem as questões essenciais nem as respostas discursivas.',
    itens: [
      { tipo: 'mc', enunciado: 'Num arquivo hipotético, um contrato de 1760 registra comitente, pagamento, materiais e prazo para um retábulo, mas não nomeia oficina ou executores. Qual conclusão é sustentada pelo documento?', opcoes: ['O mestre que assinou o contrato executou sozinho toda a obra conservada', 'O documento informa encomenda e condições; autoria e correspondência integral com a peça conservada exigem outras evidências', 'O retábulo preservado necessariamente foi concluído no prazo', 'A data do contrato é a data exata da última camada de pintura'], correta: 1,
        explicacao: 'O contrato sustenta o que registra sobre a encomenda. Não identifica autores ausentes do texto nem prova sozinho a execução, conclusão ou identidade material do objeto conservado.' },
      { tipo: 'mc', enunciado: 'Ao iniciar o registro de uma pintura hipotética, qual frase é uma descrição formal mais direta, sem antecipar tema ou intenção?', opcoes: ['Há quatro figuras diante de uma abertura em arco; a figura central ocupa maior área e recebe luz mais intensa', 'O patrono quis demonstrar que sua linhagem governava por direito divino', 'A cena representa necessariamente a conversão de um santo', 'O artista rejeitou a perspectiva por motivos políticos'], correta: 0,
        explicacao: 'A frase registra figuras, espaço, escala e luz. As demais propõem tema, intenção ou causalidade que precisariam de evidências e devem ser identificadas como interpretações.' },
      { tipo: 'mc', enunciado: 'Uma mesa longa com treze convivas permite propor a Última Ceia. Na distinção didática de Panofsky, reconhecer esse tema convencional corresponde principalmente a qual pergunta?', opcoes: ['Quais relações de cor são visíveis?', 'Que concepção de mundo a obra documenta?', 'Que tema narrativo convencional os motivos podem representar?', 'Qual oficina executou cada parte?'], correta: 2,
        explicacao: 'A identificação do tema convencional pertence ao nível iconográfico. Ela pode ser revista se atributos, inscrições, proveniência ou comparação não sustentarem a hipótese.' },
      { tipo: 'mc', enunciado: 'Uma comparação entre duas pinturas usa o par linear/pictórico de Wölfflin. Que conclusão respeita o alcance desse instrumento?', opcoes: ['A obra mais pictórica é necessariamente posterior e barroca', 'A obra linear representa uma função religiosa, e a pictórica uma função política', 'O par prova a intenção psicológica dos dois artistas', 'O par ajuda a descrever e comparar organização visual, mas não determina sozinho data, função ou intenção'], correta: 3,
        explicacao: 'Os pares de Wölfflin são categorias comparativas de forma. Cronologia, função e intenção requerem outras evidências e argumentos.' },
    ],
  },
  {
    id: 'prova-es3', titulo: 'Itens de transferência — Estatística III', tipo: 'prova', modulo: 'es3', minimo: NOTA_MINIMA,
    descricao: 'Três itens inéditos avaliam cálculo, interpretação e transferência. As questões objetivas são evidência parcial; a avaliação discursiva também exige pressupostos, denominadores e limites da conclusão.',
    itens: [
      { tipo: 'mc', enunciado: 'Em uma população hipotética de 10.000 pessoas, prevalência de uma condição é 2%, sensibilidade do teste 90% e especificidade 95%. Entre os resultados positivos, qual proporção esperada corresponde a pessoas com a condição?', opcoes: ['90/590 ≈ 15,3%', '180/670 ≈ 26,9%', '180/200 = 90%', '9.310/9.330 ≈ 99,8%'], correta: 1,
        explicacao: 'Há 200 pessoas com a condição: 180 verdadeiros positivos. Das 9.800 sem a condição, 5% são falsos positivos: 490. Logo, 180/(180+490) = 180/670 ≈ 26,9%. A sensibilidade é P(+|condição), não P(condição|+).' },
      { tipo: 'mc', enunciado: 'Um estudo exploratório informa p = 0,03 para uma hipótese nula, usando um teste e modelo especificados. Qual interpretação é defensável?', opcoes: ['A probabilidade de a hipótese nula ser verdadeira é 3%', 'A probabilidade de a hipótese alternativa ser verdadeira é 97%', 'Se a hipótese nula e os pressupostos do teste fossem verdadeiros, dados pelo menos tão incompatíveis com ela teriam probabilidade de 3%', 'O efeito observado é importante na prática e necessariamente causal'], correta: 2,
        explicacao: 'O valor-p é calculado condicionalmente à hipótese nula e ao modelo/teste. Não é probabilidade posterior das hipóteses, medida do tamanho do efeito, importância prática nem prova de causalidade.' },
      { tipo: 'mc', enunciado: 'Em dados hipotéticos, X tem sucesso em 9/10 casos leves e 1/10 graves; Y, em 80/100 leves e 0/1 grave. Qual descrição aritmética é correta?', opcoes: ['X supera Y no total porque vence nos dois estratos', 'Y supera X em ambos os estratos e no total', 'X supera Y em cada estrato, mas sua taxa total é 10/20 = 50%, abaixo de 80/101 ≈ 79,2% de Y', 'As taxas totais não podem ser calculadas sem randomização'], correta: 2,
        explicacao: 'As taxas por gravidade favorecem X (90% contra 80%; 10% contra 0%), mas os totais são X: 10/20 = 50%; Y: 80/101 ≈ 79,2%. A aritmética descritiva é calculável; atribuir a diferença a efeito causal exige desenho e pressupostos adicionais.' },
    ],
  },
  {
    id: 'prova-as1', titulo: 'Avaliação do Módulo AS1: observação, medida e inferência', tipo: 'prova', modulo: 'as1', minimo: NOTA_MINIMA,
    descricao: 'Quatro situações novas de transferência complementam as questões essenciais das aulas. As objetivas são evidência parcial; os cálculos e as sínteses devem distinguir dado, modelo, pressuposto e conclusão.',
    itens: [
      { tipo: 'mc', enunciado: 'Duas cidades recebem estações opostas no mesmo período do ano. Qual explicação física dá conta do padrão anual?', opcoes: ['A órbita elíptica faz o Sol aquecer mais os dois hemisférios ao mesmo tempo quando a Terra se aproxima', 'A inclinação do eixo terrestre muda o ângulo de incidência e a duração do dia ao longo da órbita', 'A rotação diária muda a duração do ano e inverte as estações entre hemisférios', 'A variação anual da atividade solar ilumina alternadamente cada hemisfério'], correta: 1,
        explicacao: 'A inclinação do eixo muda a altura solar e a duração da iluminação; a distância orbital não explica estações opostas simultâneas.' },
      { tipo: 'mc', enunciado: 'Uma estrela tem paralaxe anual de 0,20 segundo de arco. No modelo geométrico escolar, qual distância corresponde a essa medida?', opcoes: ['0,20 pc', '2 pc', '4 pc', '5 pc'], correta: 3,
        explicacao: 'd(pc) = 1/p(arcsec); 1/0,20 = 5 pc. A conversão é uma inferência geométrica e a incerteza da paralaxe deve ser considerada em dados reais.' },
      { tipo: 'mc', enunciado: 'Dois planetas orbitam a mesma estrela. No modelo de Kepler, o semieixo maior do segundo é quatro vezes o do primeiro. Qual é a razão entre seus períodos?', opcoes: ['2', '4', '6', '8'], correta: 3,
        explicacao: 'P² ∝ a³ para corpos orbitando a mesma massa central; portanto P₂/P₁ = (4³)^(1/2) = 8.' },
      { tipo: 'mc', enunciado: 'Num espectro calibrado, várias linhas estelares compatíveis aparecem em comprimentos de onda maiores que os valores de repouso. No regime de baixa velocidade, qual interpretação inicial é justificada?', opcoes: ['A fonte tem componente radial de afastamento, após corrigir o referencial; isso não identifica por si só a causa de todo redshift', 'A estrela está necessariamente mais fria e imóvel', 'A composição química mudou, pois o comprimento de onda depende apenas da abundância', 'A fonte se move transversalmente, sem componente na linha de visada'], correta: 0,
        explicacao: 'O redshift indica deslocamento; no regime não relativístico e após correções, estima-se componente radial. Temperatura e abundância não são inferidas desse sinal isolado.' },
    ],
  },
  {
    id: 'prova-an3', titulo: 'Avaliação do Módulo AN3: análise e transferência', tipo: 'prova', modulo: 'an3', minimo: NOTA_MINIMA,
    descricao: 'Questões de transferência sobre crítica de fontes, relativismo, liberdade religiosa e critérios de inculturação. Os itens objetivos automáticos das aulas continuam avaliando o essencial; não são, sozinhos, evidência de domínio profundo.',
    itens: [
      { tipo: 'mc', enunciado: 'Uma fonte missionária do século XVI classifica uma prática local como “superstição”, mas não registra a interpretação dos participantes. Qual conclusão é mais bem sustentada?', opcoes: ['A prática não tinha significado religioso para seus participantes', 'O relato é inútil por ter sido escrito por um missionário', 'A fonte documenta a classificação do autor; o sentido local exige evidências adicionais', 'Todos os participantes aceitavam a classificação do missionário'], correta: 2,
        explicacao: 'A fonte é evidência situada do olhar e do projeto de seu autor; não basta para inferir a interpretação coletiva dos participantes.' },
      { tipo: 'mc', enunciado: 'Uma equipe propõe adaptar uma celebração com música e gestos locais. Qual procedimento se aproxima melhor dos critérios conciliares?', opcoes: ['Presumir que toda expressão cultural deve entrar sem avaliação', 'Investigar sentido e participação locais, confrontar a proposta com as normas e encaminhá-la à autoridade competente', 'Substituir a forma local por uma forma estrangeira para garantir unidade', 'Considerar que a existência do costume equivale a aprovação eclesial'], correta: 1,
        explicacao: 'Sacrosanctum Concilium §§37–40 prevê adaptações dentro da unidade substancial do rito e com procedimentos e competências eclesiais.' },
      { tipo: 'mc', enunciado: 'Um grupo recebe catequese numa instituição em que o acesso a alimento depende de participar da instrução. O que se pode concluir inicialmente à luz de Dignitatis Humanae §10?', opcoes: ['A conversão foi necessariamente livre porque houve participação', 'A condição não afeta liberdade se o conteúdo ensinado for verdadeiro', 'Há uma questão séria sobre coerção que exige investigar as condições concretas e a possibilidade real de recusa', 'O documento conciliar prova que todos os casos históricos foram coercivos'], correta: 2,
        explicacao: 'O princípio exclui coerção no ato de fé; aplicar o princípio a um caso exige apurar fatos e não presumir a experiência dos envolvidos.' },
      { tipo: 'mc', enunciado: 'A existência de práticas morais diferentes em duas sociedades demonstra, por si só, que não há normas morais universais?', opcoes: ['Sim, diferença observada prova relativismo metaético', 'Não; descreve divergência, mas uma tese sobre validade universal exige argumento adicional', 'Sim, se cada sociedade tiver uma tradição antiga', 'Não; a divergência prova imediatamente a lei natural'], correta: 1,
        explicacao: 'Diversidade observada é dado antropológico; não decide sozinha uma tese metaética nem demonstra, sem argumento, uma teoria moral rival.' },
    ],
  },
  {
    id: 'prova-an4', titulo: 'Avaliação do Módulo AN4: antropologia no e do Brasil', tipo: 'prova', modulo: 'an4', minimo: NOTA_MINIMA,
    descricao: 'Síntese do módulo: além das questões essenciais das aulas, esta prova inclui situações de análise de fontes, escala de inferência, posição do pesquisador e distinção entre descrição antropológica e juízo normativo. As objetivas são evidência parcial; as discursivas exigem argumentação e referências localizáveis.',
    itens: [
      { tipo: 'mc', enunciado: 'Uma monografia antiga descreve práticas de um grupo com categorias racialistas, mas também registra cenas, nomes e observações. Como usar essa fonte?', opcoes: ['Aceitar suas categorias como descrição neutra porque o autor esteve presente', 'Descartar todo o documento, inclusive os dados que possam ser cotejados', 'Tratá-la como fonte situada: separar observação e interpretação do autor e confrontar os registros com outras fontes e vozes ausentes', 'Usar o texto para representar todos os grupos semelhantes, pois foi publicado como estudo científico'], correta: 2,
        explicacao: 'Presença de campo não torna neutras as categorias do pesquisador. A leitura crítica preserva o valor documental possível e verifica inferências, contexto e silêncios.' },
      { tipo: 'mc', enunciado: 'Uma pesquisadora observa duas vezes um mutirão num bairro rural e conclui que todos os grupos caipiras organizam o trabalho por reciprocidade. Qual é a principal falha?', opcoes: ['Recusar qualquer conclusão localizada até que todos os moradores sejam observados', 'Generalizar de um recorte pequeno para uma população heterogênea sem comparação nem evidência suficiente', 'Estender o resultado a toda a região porque a proximidade geográfica torna os casos equivalentes', 'Explicar o mutirão somente como sobrevivência de uma tradição, sem investigar as relações atuais'], correta: 1,
        explicacao: 'A observação pode sustentar descrição localizada. A generalização exige delimitar população e período, comparar casos e justificar a passagem entre evidência e conclusão.' },
      { tipo: 'mc', enunciado: 'Um pesquisador estuda um ambiente que lhe é familiar e afirma que conhecer pessoalmente os moradores garante uma descrição objetiva. Qual avaliação é mais adequada?', opcoes: ['Em contextos familiares, questionários padronizados eliminam por si só o efeito da posição do pesquisador', 'A convivência permite presumir sentidos compartilhados quando os participantes não os contestam', 'A familiaridade torna impossível produzir conhecimento válido sobre o grupo', 'Familiaridade não equivale a conhecimento: é preciso explicitar posição, procedimentos, diferenças internas e limites da inferência'], correta: 3,
        explicacao: 'A proximidade pode ajudar e também ocultar pressupostos. Reflexividade, registro e comparação tornam examinável como o pesquisador produziu a descrição.' },
      { tipo: 'mc', enunciado: 'Numa romaria, participantes atribuem sentido religioso a uma promessa. O que uma etnografia pode afirmar sem ultrapassar seu método?', opcoes: ['Pode registrar práticas e sentidos relatados, contextualizá-los e distinguir essa descrição de uma conclusão teológica sobre a verdade sobrenatural', 'Como a promessa é religiosa, a pesquisa deve ignorar os relatos dos participantes e usar somente documentos institucionais', 'Os relatos identificam sentidos atribuídos; a ocorrência sobrenatural pode ser decidida pela frequência com que aparece nas entrevistas', 'A aprovação pastoral de uma celebração basta para concluir que toda prática individual ligada a ela é doutrinariamente correta'], correta: 0,
        explicacao: 'A pesquisa antropológica descreve práticas, relatos e relações a partir de métodos situados. Juízos teológicos requerem seus próprios fundamentos e não são decididos apenas pela observação etnográfica.' },
    ],
  },
  {
    id: 'prova-an5', titulo: 'Avaliação integradora de Antropologia: transferência e análise', tipo: 'prova', modulo: 'an5', minimo: NOTA_MINIMA,
    descricao: 'Quatro situações novas complementam as questões essenciais das aulas AN1–AN5. A prova objetiva é evidência parcial; as respostas discursivas devem reconstruir fontes, métodos, argumentos, limites e conclusões proporcionais.',
    itens: [
      { tipo: 'mc', enunciado: 'Um dossiê de registro de patrimônio descreve uma prática em determinada época. Anos depois, praticantes divergem sobre sua representação pública e a prática mudou. Qual análise é mais rigorosa?', opcoes: ['O registro prova consenso permanente e define a forma autêntica que deve ser preservada', 'A divergência posterior demonstra que o dossiê era falso e deve ser descartado', 'Tratar o dossiê como fonte situada no tempo, confrontá-lo com vozes e registros atuais e não inferir unanimidade nem imutabilidade', 'Escolher qual praticante representa a comunidade com base na popularidade da versão'], correta: 2,
        explicacao: 'Um registro documenta um processo e uma representação institucional em certo contexto; não congela a prática nem prova consenso atual. Mudanças e divergências requerem evidências próprias.' },
      { tipo: 'mc', enunciado: 'Uma paciente relata que combina atendimento clínico e uma prática de cuidado familiar. Qual abordagem antropológica evita reduzir o caso a uma oposição simples?', opcoes: ['Tomar a combinação como evidência de que a paciente rejeita a medicina institucional e investigar apenas as razões dessa rejeição', 'Mapear sentidos, sequência de cuidados e critérios relatados, sem converter a descrição em diagnóstico ou prova de eficácia clínica', 'Classificar as duas práticas como igualmente eficazes porque ambas têm significado para a paciente', 'Tratar a prática familiar como superstição até que um ensaio clínico a confirme'], correta: 1,
        explicacao: 'A investigação pode descrever sentidos, itinerários e relações de cuidado; não diagnostica a paciente, não generaliza sobre a comunidade e não decide eficácia clínica sem método próprio.' },
      { tipo: 'mc', enunciado: 'Uma pesquisa sobre conflito territorial combina um decreto, um relatório antropológico e entrevistas públicas. Que cuidado analítico é necessário?', opcoes: ['Tomar o decreto como evidência suficiente da experiência local quando ele define o procedimento administrativo', 'Tratar o relatório como prova conclusiva do direito, desde que tenha sido produzido por especialista', 'Usar entrevistas para complementar a descrição, mas identificar quem falou, em que contexto e o que o recorte não representa', 'Distinguir o alcance de cada fonte — norma, método/recorte do relatório e relatos situados — e localizar o estado do processo antes de afirmar efeitos jurídicos'], correta: 3,
        explicacao: 'Fontes normativas, antropológicas e testemunhais têm gêneros e alcances distintos; a análise deve cotejá-las e não substituir a autoridade ou o processo jurídico competente.' },
      { tipo: 'mc', enunciado: 'Um estudante compara uma ata pública e um regulamento de uma associação, sem entrevistar pessoas. Qual conclusão é proporcional?', opcoes: ['Descrever regras e posições registradas, explicando autoria, data e contexto; distinguir o conteúdo documental da prática efetiva e do que permanece desconhecido', 'Usar a repetição de uma posição nas atas como prova de que todos os membros a apoiam', 'Inferir que a regra escrita é seguida na prática porque foi aprovada pela associação', 'Contar menções nos documentos e usar o resultado como frequência social, sem delimitar corpus ou unidade de análise'], correta: 0,
        explicacao: 'Documentos podem sustentar afirmações sobre seu conteúdo, produção e circulação; sozinhos não demonstram consenso, motivação privada ou frequência social.' },
    ],
  },
  {
    id: 'prova-m1', titulo: 'Prova do Módulo 1', tipo: 'prova', modulo: 'm1', minimo: NOTA_MINIMA,
    descricao: 'Questões de síntese do módulo.',
    itens: [
      { tipo: 'mc', enunciado: 'Qual par está corretamente relacionado?', opcoes: ['Teologia natural — parte da Revelação', 'Teologia revelada — parte do que Deus revelou e o investiga pela razão', 'Fideísmo — só a razão vale', 'Dogma — opinião de um teólogo'], correta: 1,
        explicacao: 'A teologia natural parte só da razão; fideísmo despreza a razão; dogma é verdade proposta como revelada de modo definitivo.' },
      { tipo: 'mc', enunciado: 'Segundo o CIC §156, milagres e profecias são:', opcoes: ['O motivo último da fé', 'Motivos de credibilidade', 'Revelações privadas', 'Dogmas'], correta: 1,
        explicacao: 'São sinais que mostram a razoabilidade da fé; o motivo último é a autoridade de Deus que revela.' },
      { tipo: 'mc', enunciado: 'Segundo Dei Verbum 10, o Magistério:', opcoes: ['Está acima da Palavra de Deus', 'Serve à Palavra de Deus', 'Pode criar novas revelações', 'É exercido por cada teólogo'], correta: 1,
        explicacao: 'DV 10 e CIC §86.' },
      { tipo: 'mc', enunciado: 'A terceira parte do Catecismo trata de:', opcoes: ['Oração', 'Sacramentos', 'Vida moral em Cristo', 'Credo'], correta: 2, explicacao: '§1691–2557.' },
      { tipo: 'mc', enunciado: 'A estrutura do Credo é:', opcoes: ['Cronológica', 'Trinitária', 'Alfabética', 'Moral'], correta: 1, explicacao: 'CIC §190: Pai, Filho, Espírito Santo.' },
      { tipo: 'mc', enunciado: 'Dizer que "o Filho é a mais alta das criaturas" corresponde a:', opcoes: ['Doutrina de Niceia', 'Arianismo', 'Modalismo', 'Calcedônia'], correta: 1, explicacao: 'Tese de Ário, rejeitada em Niceia (325).' },
      { tipo: 'mc', enunciado: 'O CIC §36 ensina que:', opcoes: ['Deus só é conhecido pela fé', 'Deus pode ser conhecido com certeza pela razão a partir das criaturas', 'Todos de fato conhecem Deus', 'A razão demonstra a Trindade'], correta: 1, explicacao: 'Retoma o Vaticano I; o §37 reconhece as dificuldades.' },
      { tipo: 'mc', enunciado: 'Um ser contingente é aquele que:', opcoes: ['Existe necessariamente', 'Poderia não existir', 'Não existe', 'É eterno'], correta: 1, explicacao: 'Definição usada no argumento da contingência.' },
      { tipo: 'premissas', enunciado: 'Classifique cada frase do argumento.', frases: ['Toda verdade procede de Deus.', 'A razão e a Revelação procedem de Deus.', 'Portanto, as verdades da razão e da Revelação não se contradizem.', 'Muitos cientistas são católicos.'], papeis: ['p', 'p', 'c', 'x'],
        explicacao: 'As duas primeiras sustentam a conclusão (introduzida por "portanto"). A última é verdadeira talvez, mas não participa do argumento.' },
      { tipo: 'disc', enunciado: 'Explique: "O que a Igreja Católica entende por fé, e por que ela afirma que a fé é razoável?" Use ao menos três referências ao Catecismo e apresente uma objeção. A extensão não substitui o cumprimento dos critérios da rubrica.',
        criterios: ['Define fé nas duas dimensões (CIC §150)', 'Explica graça e ato humano', 'Explica motivos de credibilidade', 'Apresenta objeção séria e responde com honestidade', 'Usa ao menos três referências corretas'] },
    ],
  },
  {
    id: 'logica-1', titulo: 'Exercícios de lógica I: premissas, conclusões e validade', tipo: 'logica', modulo: 'm4', minimo: NOTA_MINIMA,
    descricao: 'Treino preparatório para o Degrau 3. Pode ser feito desde já, junto com a aula de leitura ativa.',
    itens: [
      { tipo: 'premissas', enunciado: 'Classifique cada frase.', frases: ['Sócrates é homem.', 'Todo homem é mortal.', 'Logo, Sócrates é mortal.'], papeis: ['p', 'p', 'c'], explicacao: 'O clássico silogismo: duas premissas e a conclusão indicada por "logo".' },
      { tipo: 'premissas', enunciado: 'Classifique cada frase.', frases: ['A reunião foi cancelada,', 'pois o professor adoeceu', 'e ninguém mais tinha a chave da sala.'], papeis: ['c', 'p', 'p'], explicacao: 'A conclusão pode vir primeiro; "pois" introduz as premissas.' },
      { tipo: 'premissas', enunciado: 'Classifique cada frase.', frases: ['Choveu a noite toda.', 'O céu hoje está azul.', 'Por isso as ruas estão molhadas.'], papeis: ['p', 'x', 'c'], explicacao: 'O céu azul não sustenta a conclusão sobre as ruas molhadas.' },
      { tipo: 'validade', enunciado: 'O argumento é válido?', argumento: ['Todos os peixes voam.', 'Todo tubarão é peixe.', 'Logo, todo tubarão voa.'], valido: true,
        explicacao: 'Válido, embora com premissa falsa. Validade é a forma: se as premissas fossem verdadeiras, a conclusão seria. Um argumento válido com premissas verdadeiras é chamado sólido.' },
      { tipo: 'validade', enunciado: 'O argumento é válido?', argumento: ['Se chove, a rua fica molhada.', 'A rua está molhada.', 'Logo, choveu.'], valido: false,
        explicacao: 'Inválido: falácia da afirmação do consequente. A rua pode estar molhada por outra causa (alguém lavou a calçada).' },
      { tipo: 'validade', enunciado: 'O argumento é válido?', argumento: ['Se chove, a rua fica molhada.', 'A rua não está molhada.', 'Logo, não choveu.'], valido: true,
        explicacao: 'Válido: modus tollens. Negar o consequente permite negar o antecedente.' },
      { tipo: 'validade', enunciado: 'O argumento é válido?', argumento: ['Alguns filósofos são gregos.', 'Alguns gregos são marinheiros.', 'Logo, alguns filósofos são marinheiros.'], valido: false,
        explicacao: 'Inválido: os filósofos gregos e os gregos marinheiros podem ser grupos diferentes. O termo médio ("gregos") não é tomado universalmente em nenhuma premissa.' },
      { tipo: 'mc', enunciado: '"Você não pode criticar a Igreja porque você não vai à missa." Qual o erro?', opcoes: ['Ad hominem', 'Apelo à ignorância', 'Falso dilema', 'Nenhum'], correta: 0,
        explicacao: 'Ataca a pessoa em vez do argumento. Uma crítica pode ser correta ou errada independentemente de quem a faz.' },
      { tipo: 'mc', enunciado: '"Ninguém provou que Deus não existe; logo, Deus existe." Qual o erro?', opcoes: ['Ad hominem', 'Apelo à ignorância', 'Espantalho', 'Petição de princípio'], correta: 1,
        explicacao: 'Falta de prova contrária não é prova. O mesmo erro existe na versão inversa ("ninguém provou que existe; logo, não existe").' },
      { tipo: 'mc', enunciado: '"Ou você aceita tudo o que eu digo sobre política, ou você é inimigo da fé." Qual o erro?', opcoes: ['Falso dilema', 'Apelo à autoridade', 'Generalização apressada', 'Nenhum'], correta: 0,
        explicacao: 'Apresenta apenas duas opções quando há outras.' },
      { tipo: 'mc', enunciado: '"A Bíblia é verdadeira porque diz que é a Palavra de Deus, e a Palavra de Deus é verdadeira." Do ponto de vista lógico, o argumento:', opcoes: ['É uma petição de princípio, se usado para convencer quem ainda não aceita a autoridade da Bíblia', 'É um silogismo perfeito para qualquer público', 'É um ad hominem', 'É um falso dilema'], correta: 0,
        explicacao: 'Pressupõe o que quer provar. Note: a teologia católica não fundamenta a fé assim; recorre aos motivos de credibilidade e à Tradição (aula 2 e 3). Reconhecer o erro de um argumento não é rejeitar a tese.' },
      { tipo: 'mc', enunciado: '"Conheci dois padres arrogantes; os padres são arrogantes." Qual o erro?', opcoes: ['Generalização apressada', 'Ad hominem', 'Apelo à ignorância', 'Nenhum'], correta: 0, explicacao: 'Amostra pequena e não representativa.' },
    ],
  },
  {
    id: 'logica-2', titulo: 'Exercícios de lógica II (avançado): silogística, equivalências e falácias sutis', tipo: 'logica', modulo: 'm4', minimo: NOTA_MINIMA,
    descricao: 'Nível avançado do Degrau 3. Exige as regras do silogismo, o quadrado das oposições e a distinção entre forma e conteúdo.',
    itens: [
      { tipo: 'validade', enunciado: 'Válido?', argumento: ['Nenhum M é P.', 'Todo S é M.', 'Logo, nenhum S é P.'], valido: true, explicacao: 'Válido: modo Celarent da primeira figura.' },
      { tipo: 'validade', enunciado: 'Válido?', argumento: ['Todo P é M.', 'Todo S é M.', 'Logo, todo S é P.'], valido: false, explicacao: 'Inválido: o termo médio não está distribuído em nenhuma premissa (segunda figura com duas afirmativas). Ex.: todo cão é mamífero; todo gato é mamífero; logo todo gato é cão.' },
      { tipo: 'validade', enunciado: 'Válido?', argumento: ['Todo M é P.', 'Nenhum S é M.', 'Logo, nenhum S é P.'], valido: false, explicacao: 'Inválido: ilícito do termo maior — P está distribuído na conclusão (negativa), mas não na premissa maior. Ex.: todo cão é animal; nenhum gato é cão; logo nenhum gato é animal.' },
      { tipo: 'validade', enunciado: 'Válido?', argumento: ['Nenhum M é P.', 'Algum S é M.', 'Logo, algum S não é P.'], valido: true, explicacao: 'Válido: modo Ferio da primeira figura.' },
      { tipo: 'validade', enunciado: 'Válido? ("ou" no sentido inclusivo)', argumento: ['Ou ele estuda lógica ou estuda metafísica.', 'Ele estuda lógica.', 'Logo, não estuda metafísica.'], valido: false, explicacao: 'Inválido: afirmação do disjunto. Com "ou" inclusivo, ele pode estudar as duas. Já negar um disjunto e afirmar o outro (silogismo disjuntivo) é válido.' },
      { tipo: 'mc', enunciado: '"Se é homem, então é mortal" equivale logicamente a:', opcoes: ['Se é mortal, então é homem', 'Se não é homem, então não é mortal', 'Se não é mortal, então não é homem', 'É homem e é mortal'], correta: 2, explicacao: 'A contrapositiva é equivalente. As duas primeiras opções (conversa e inversa) não são equivalentes.' },
      { tipo: 'mc', enunciado: '"Nem todo filósofo é cético" equivale a:', opcoes: ['Nenhum filósofo é cético', 'Algum filósofo não é cético', 'Algum cético não é filósofo', 'Todo cético é filósofo'], correta: 1, explicacao: 'A negação de uma universal afirmativa (A) é a particular negativa (O): são contraditórias no quadrado das oposições.' },
      { tipo: 'mc', enunciado: 'No quadrado das oposições, "Todo S é P" e "Nenhum S é P" são:', opcoes: ['Contraditórias', 'Contrárias', 'Subcontrárias', 'Equivalentes'], correta: 1, explicacao: 'Contrárias: não podem ser ambas verdadeiras, mas podem ser ambas falsas.' },
      { tipo: 'mc', enunciado: '"O fim de uma coisa é sua perfeição; a morte é o fim da vida; logo a morte é a perfeição da vida." O erro é:', opcoes: ['Equivocação', 'Composição', 'Ad hominem', 'Nenhum'], correta: 0, explicacao: '"Fim" muda de sentido: finalidade na primeira premissa, término na segunda. Há quatro termos, não três.' },
      { tipo: 'mc', enunciado: '"Cada jogador do time é excelente; logo o time é excelente." O erro é:', opcoes: ['Divisão', 'Composição', 'Falso dilema', 'Petição de princípio'], correta: 1, explicacao: 'Composição: atribuir ao todo o que vale das partes. O contrário (do todo para as partes) é a divisão.' },
      { tipo: 'mc', enunciado: '"Sócrates é mortal porque é homem." Qual premissa está implícita (entimema)?', opcoes: ['Sócrates é grego', 'Todo homem é mortal', 'Alguns homens são mortais', 'Todo mortal é homem'], correta: 1, explicacao: 'Sem "todo homem é mortal" a conclusão não se segue. "Alguns homens" não basta; "todo mortal é homem" inverte a relação.' },
      { tipo: 'mc', enunciado: 'Concluir a existência de uma causa a partir de seus efeitos é, nos termos dos Analíticos Posteriores e de Tomás, uma demonstração:', opcoes: ['Propter quid', 'Quia', 'Dialética', 'Retórica'], correta: 1, explicacao: 'Quia: dos efeitos para a causa. Propter quid: da causa para os efeitos.' },
      { tipo: 'premissas', enunciado: 'Classifique (atenção à frase que só parece premissa).', frases: ['Todo ato livre é responsável,', 'e muitos filósofos discordam disso;', 'ora, a promessa é um ato livre;', 'portanto, quem promete responde pela promessa.'], papeis: ['p', 'x', 'p', 'c'], explicacao: 'A discordância dos filósofos é informação sobre o debate, não apoio à conclusão.' },
    ],
  },
  {
    id: 'comparacao-1', titulo: 'Comparação entre autores: o que é filosofar?', tipo: 'comparacao', modulo: 'm3', minimo: 0,
    descricao: 'Discursiva. Requer as aulas m1-1, m1-2 e m3-1, e idealmente a leitura da Apologia de Sócrates.',
    itens: [
      { tipo: 'disc', enunciado: 'Compare a atitude de Sócrates na Apologia (examinar as opiniões e reconhecer a própria ignorância) com o lema de Anselmo "a fé que busca compreender". Em que se parecem? Em que diferem? Qual o ponto de partida de cada um?',
        criterios: ['Expõe com fidelidade a atitude socrática', 'Expõe com fidelidade o lema de Anselmo', 'Identifica ao menos uma semelhança e uma diferença', 'Distingue ponto de partida racional e ponto de partida de fé', 'Conclui com justificação própria'] },
    ],
  },
  {
    id: 'final', titulo: 'Avaliação final: projeto de conclusão (Degrau 13)', tipo: 'final', modulo: 'm16', minimo: 0,
    descricao: 'Projeto de ensaio iniciado como rascunho. As caixas da rubrica registram autoavaliação; não geram nota nem comprovação independente. Demonstre as evidências no texto e registre lacunas de fonte ou argumento. Não se exige concordância com uma conclusão predeterminada.',
    itens: [
      { tipo: 'disc', enunciado: 'Escolha uma grande questão (ex.: Deus existe? O que é a verdade? Existe liberdade humana? Fé e razão podem entrar em contradição? O que caracteriza uma sociedade justa?) e escreva o ensaio final.',
        criterios: ['1. Pergunta e escopo: formula uma pergunta discutível em uma frase e delimita o aspecto que o ensaio investigará.', '2. Conceitos: define os termos decisivos, explica ambiguidades e mantém seu sentido estável ou justifica mudanças.', '3. Contexto: situa autores e passagens relevantes; distingue informação documentada, interpretação e hipótese histórica.', '4. Fontes primárias: identifica obra, edição/tradução e localizador; cita ou parafraseia com fidelidade e explica por que a fonte é pertinente à pergunta.', '5. Três argumentos: reconstrói separadamente três argumentos de fontes primárias com premissas e conclusões; indica o tipo de inferência e não atribui ao autor premissa própria sem aviso.', '6. Objeções: apresenta ao menos uma objeção forte com razões, identifica o alvo e responde, concede ou limita a tese com honestidade.', '7. Comparação: representa as posições com fidelidade e aplica critérios declarados; justifica assimetrias e não força uma pontuação única.', '8. Conclusão: responde à pergunta com razões e evidências, declara o que foi estabelecido e limita a conclusão ao que o ensaio sustenta, qualquer que seja a posição defendida.', '9. Bibliografia: fornece dados suficientes para localizar as obras citadas e permite conferir quais afirmações cada fonte apoia.',
          'Avançado (opcional): dialoga com pelo menos três estudos acadêmicos pertinentes e explica sua relevância e atualidade para o campo, indicando datas e limites.', 'Avançado (opcional): consulta uma passagem em grego ou latim, identifica edição/localizador e explica termos decisivos sem alegar fluência que não demonstrou.', 'Avançado (opcional): formula a objeção mais forte apoiada numa fonte adversária, apresenta-a de modo reconhecível e responde ao ponto real.', 'Avançado (opcional): registra uma arguição oral ou escrita, as críticas recebidas, as decisões tomadas e as alterações do ensaio; não apresenta autoavaliação como revisão externa.'] },
    ],
  },
];

const QUESTOES_POR_AULA = 2;
/** Provas que encerram um percurso e cobrem também os módulos anteriores (módulo → módulos anteriores). */
export const INTEGRADORAS = { h5: ['h1', 'h2', 'h3', 'h4'], e5: ['e1', 'e2', 'e3', 'e4'], g5: ['g1', 'g2', 'g3', 'g4'], sb3: ['sb1', 'sb2', 'sb2b'], so5: ['so1', 'so2', 'so3', 'so4'], an5: ['an1', 'an2', 'an3', 'an4'], as5: ['as1', 'as2', 'as3', 'as4'], bi5: ['bi1', 'bi2', 'bi3', 'bi4'], cp5: ['cp1', 'cp2', 'cp3', 'cp4'], ca5: ['ca1', 'ca2', 'ca3', 'ca4'], ct5: ['ct1', 'ct2', 'ct3', 'ct4'], cu5: ['cu1', 'cu2', 'cu3', 'cu4'], dm5: ['dm1', 'dm2', 'dm3', 'dm4'], dr5: ['dr1', 'dr2', 'dr3', 'dr4'], ed5: ['ed1', 'ed2', 'ed3', 'ed4'], es5: ['es1', 'es2', 'es3', 'es4'], fi5: ['fi1', 'fi2', 'fi3', 'fi4'], ha5: ['ha1', 'ha2', 'ha3', 'ha4'], li5: ['li1', 'li2', 'li3', 'li4'], lt5: ['lt1', 'lt2', 'lt3', 'lt4'], lf5: ['lf1', 'lf2', 'lf3', 'lf4'], ma5: ['ma1', 'ma2', 'ma3', 'ma4'], mu5: ['mu1', 'mu2', 'mu3', 'mu4'], ps5: ['ps1', 'ps2', 'ps3', 'ps4'], qu5: ['qu1', 'qu2', 'qu3', 'qu4'], ri5: ['ri1', 'ri2', 'ri3', 'ri4'] };

/**
 * Prova de cada módulo: duas questões objetivas de cada aula de conteúdo (as primeiras do questionário,
 * para revisitar o essencial), mais as discursivas de síntese escritas na aula de avaliação.
 * Itens escritos à mão para o módulo (ESTATICAS com o mesmo id) entram primeiro.
 */
function provaDoModulo(m) {
  const av = aulaPorId[m.aulas[m.aulas.length - 1].id];
  if (av?.tipo !== 'avaliacao' || av.prova !== `prova-${m.id}`) return null;
  const extra = ESTATICAS.find((e) => e.id === av.prova);
  // prova integradora: reúne também as aulas dos módulos anteriores da mesma disciplina
  const modulosCobertos = [...(INTEGRADORAS[m.id] || []).map((id) => MODULOS.find((x) => x.id === id)), m];
  const conteudo = modulosCobertos.flatMap((x) => x.aulas).map((a) => aulaPorId[a.id]).filter((a) => a && a.tipo !== 'avaliacao');
  // cada questão guarda a aula de origem: um erro indica o que revisar
  const auto = conteudo.flatMap((a) => a.exercicios.filter((e) => e.tipo === 'mc').slice(0, QUESTOES_POR_AULA).map((e) => ({ ...e, aula: a.id })));
  const transferencia = av.transferencias || [];
  const discursivas = [...(extra?.itens.filter((i) => i.tipo === 'disc') || []), ...(av.discursivas || [])];
  return {
    id: av.prova, titulo: `Prova do Módulo ${m.n}: ${m.titulo}`, tipo: 'prova', modulo: m.id, minimo: NOTA_MINIMA,
    descricao: transferencia.length
      ? `${conteudo.length} aulas cobertas; ${auto.length} itens essenciais, ${transferencia.length} itens inéditos de transferência e ${discursivas.length} discursivas. A nota automática considera os itens objetivos; use a rubrica das discursivas para revisar a própria argumentação.`
      : `${conteudo.length} aulas cobertas: questões objetivas de cada aula e questões discursivas de síntese.`,
    itens: [...(extra?.itens.filter((i) => i.tipo !== 'disc') || []), ...auto, ...(extra?.itens.filter((i) => i.tipo === 'disc') || []), ...av.discursivas, ...transferencia],
  };
}

const PROVAS = MODULOS.map(provaDoModulo).filter(Boolean);

/** Avaliação abrangente que encerra a fase teológica (exigida para concluir o degrau 2). */
const MODULOS_TEOLOGICOS = ['m1', 'm2', 'm2b'];
const SINTESE_TEOLOGICA = {
  id: 'sintese-teologica', titulo: 'Avaliação de síntese da fase teológica', tipo: 'final', modulo: 'm2b', minimo: NOTA_MINIMA,
  descricao: 'Questões objetivas de todas as aulas da fase teológica (Módulos 1, 2 e 2B) e duas discursivas de síntese. Aprovada, libera a formação multidisciplinar.',
  itens: [
    ...MODULOS.filter((m) => MODULOS_TEOLOGICOS.includes(m.id)).flatMap((m) => m.aulas.map((a) => aulaPorId[a.id]).filter((a) => a && a.tipo !== 'avaliacao')
      .flatMap((a) => a.exercicios.filter((e) => e.tipo === 'mc').slice(0, 1).map((e) => ({ ...e, aula: a.id })))),
    { tipo: 'disc', enunciado: 'Explique, com referências ao Catecismo, como Escritura, Tradição e Magistério se relacionam na transmissão da Revelação, e por que a fé não se opõe à razão.', criterios: ['Define os três termos com precisão', 'Cita o Catecismo ou a Dei Verbum', 'Explica a relação entre fé e razão com um argumento', 'Distingue doutrina de interpretação particular'] },
    { tipo: 'disc', enunciado: 'Mostre como os Padres da Igreja e Santo Agostinho prepararam a teologia posterior: escolha dois problemas (por exemplo, o mal, a graça, a Trindade ou o tempo) e exponha a resposta e o argumento de cada um. Use passagens localizadas (por exemplo, Ireneu, Contra as Heresias III, 3; Agostinho, Confissões VII, 9 e 12, A Doutrina Cristã II, 40, A Cidade de Deus XII, 6–7, O Livre-Arbítrio III, 3–4; Boécio, Consolação V, prosa 6), diga o que cada argumento prova e o que não prova, e responda a uma objeção. Citar uma obra sem explicar a passagem não satisfaz os critérios.', criterios: ['Escolhe dois problemas e os situa historicamente', 'Expõe as respostas com fidelidade às fontes', 'Reconstrói ao menos um argumento', 'Conclusão fundamentada', 'Indica o limite de cada argumento e responde a uma objeção'] },
  ],
};
/** Áreas das avaliações conjuntas: rótulo e para onde o estudante vai revisar quando ficar abaixo da nota. */
export const AREAS_CONJUNTAS = {
  historia: { rotulo: 'História', href: 'disciplina-historia' }, geografia: { rotulo: 'Geografia', href: 'disciplina-geografia' },
  economia: { rotulo: 'Economia', href: 'disciplina-economia' }, sociologia: { rotulo: 'Sociologia', href: 'disciplina-sociologia' },
  politica: { rotulo: 'Ciência Política', href: 'area-ciencia-politica' }, filosofia: { rotulo: 'Filosofia', href: 'area-filo-antiga' },
  simbologia: { rotulo: 'Simbologia', href: 'disciplina-simbologia' },
};
const mcA = (area, enunciado, opcoes, correta, explicacao) => ({ tipo: 'mc', area, enunciado, opcoes, correta, explicacao });

/** Unidade interdisciplinar: a civilização romana vista por várias disciplinas (fase multidisciplinar). */
const CONJUNTA_ROMA = {
  id: 'conjunta-roma', titulo: 'Avaliação conjunta: a civilização romana', tipo: 'conjunta', minimo: NOTA_MINIMA, requerFase2: true,
  descricao: 'Questões de História, Geografia, Economia, Sociologia, Ciência Política, Filosofia e Simbologia sobre um mesmo objeto, e uma síntese. Cada área precisa atingir a nota mínima: uma não compensa a outra.',
  itens: [
    mcA('historia', 'Segundo a tradição romana, Roma foi fundada em:', ['753 a.C.', '509 a.C.', '27 a.C.', '476 d.C.'], 0, 'Data tradicional (cronologia de Varrão). 509 a.C. é o início tradicional da República; 27 a.C., o principado de Augusto; 476, a deposição do último imperador do Ocidente.'),
    mcA('historia', 'O ano convencional do fim do Império Romano do Ocidente é:', ['395', '410', '476', '1453'], 2, 'Em 476 Odoacro depôs Rômulo Augústulo. 395 é a divisão do Império, 410 o saque de Roma por Alarico e 1453 a queda de Constantinopla.'),
    mcA('geografia', 'O mar que os romanos chamavam "mare nostrum" era o:', ['Mar Negro', 'Mediterrâneo', 'Mar do Norte', 'Mar Vermelho'], 1, 'O Império cercava todo o Mediterrâneo, eixo de suas comunicações e de seu comércio.'),
    mcA('geografia', 'Junto com o Danúbio, que rio marcou por longo tempo a fronteira do Império com os povos germânicos?', ['Nilo', 'Tibre', 'Reno', 'Eufrates'], 2, 'Reno e Danúbio formaram a fronteira fluvial do norte (o limes).'),
    mcA('economia', 'No fim da República, a mão de obra principal das grandes propriedades (latifúndios) da Itália era:', ['Assalariada', 'Escrava', 'Servil, presa à terra como na Idade Média', 'Cooperativa'], 1, 'As conquistas trouxeram grande número de escravos às grandes propriedades; a servidão medieval é posterior.'),
    mcA('economia', 'A moeda de prata padrão da República e do Alto Império era o:', ['Denário', 'Dracma', 'Florim', 'Soldo de ouro'], 0, 'O denário; o soldo de ouro (solidus) é de Constantino; a dracma é grega; o florim, medieval.'),
    mcA('sociologia', 'As duas ordens da sociedade romana arcaica eram:', ['Senhores e servos', 'Patrícios e plebeus', 'Clérigos e leigos', 'Burgueses e proletários'], 1, 'O "conflito das ordens" entre patrícios e plebeus marca os primeiros séculos da República.'),
    mcA('sociologia', 'A relação em que um cidadão poderoso protegia dependentes em troca de apoio chamava-se:', ['Clientela', 'Vassalagem', 'Corporação', 'Casta'], 0, 'Patrono e clientes: vínculo pessoal de proteção e apoio, inclusive político.'),
    mcA('politica', 'Os magistrados supremos da República, eleitos anualmente em dupla, eram os:', ['Tribunos', 'Cônsules', 'Censores', 'Imperadores'], 1, 'Dois cônsules por ano, para que nenhum concentrasse o poder.'),
    mcA('politica', 'Por convenção, o principado de Augusto começa em:', ['44 a.C.', '27 a.C.', '14 d.C.', '69 d.C.'], 1, 'Em 27 a.C. o Senado concedeu a Otaviano o título de Augusto; 44 a.C. é a morte de César; 14 d.C., a morte de Augusto.'),
    mcA('filosofia', 'O filósofo estoico, conselheiro de Nero, autor das Cartas a Lucílio, foi:', ['Epicteto', 'Sêneca', 'Lucrécio', 'Cícero'], 1, 'Sêneca. Epicteto era ex-escravo e mestre estoico; Lucrécio, epicurista; Cícero, eclético e orador.'),
    mcA('filosofia', 'O imperador que escreveu as Meditações (Para si mesmo) foi:', ['Trajano', 'Adriano', 'Marco Aurélio', 'Constantino'], 2, 'Marco Aurélio, imperador e estoico (161–180).'),
    mcA('simbologia', 'Segundo Lactâncio e Eusébio, Constantino adotou um sinal cristão antes da batalha:', ['de Ácio', 'da Ponte Mílvia', 'de Adrianópolis', 'de Zama'], 1, 'Ponte Mílvia (312). Os dois autores narram o episódio de modos diferentes; veja o símbolo "Cruz" no Laboratório.'),
    mcA('simbologia', 'O acróstico ΙΧΘΥΣ ("peixe") significa:', ['Jesus Cristo, Filho de Deus, Salvador', 'Paz, luz e vida', 'Pai, Filho e Espírito', 'Roma eterna'], 0, 'Iēsoûs Christòs Theoû Hyiòs Sōtḗr; Agostinho o explica em A Cidade de Deus XVIII,23.'),
    { tipo: 'disc', enunciado: 'Síntese: explique a crise do século III ou a cristianização do Império usando pelo menos quatro das áreas acima. Indique o que é fato documentado, o que é interpretação e onde as áreas se explicam mutuamente.', criterios: ['Usa quatro áreas com conteúdo próprio', 'Cita fontes ou dados', 'Distingue fato e interpretação', 'Mostra relações entre as áreas'] },
  ],
};

export const AVALIACOES = [...PROVAS, SINTESE_TEOLOGICA, CONJUNTA_ROMA, ...ESTATICAS.filter((e) => !PROVAS.some((p) => p.id === e.id))];
export const avaliacaoPorId = Object.fromEntries(AVALIACOES.map((a) => [a.id, a]));
