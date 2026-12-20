// Escola de Poker: bibliografia, áreas e os seis níveis. As aulas ficam em aulas/, por assunto; o formato está em ../formas.js.
// Estudo de decisão sob incerteza, nunca com aposta em dinheiro. Os gabaritos são conferidos em app/tests/ludoteca*.test.mjs.
import { montarNiveis } from '../formas.js';
import nucleo from './aulas/nucleo.js';
import probabilidade from './aulas/probabilidade.js';
import decisao from './aulas/decisao.js';
import situacoes from './aulas/situacoes.js';
import ruas from './aulas/ruas.js';
import potesGrandes from './aulas/potes-grandes.js';
import aDois from './aulas/a-dois.js';
import avancadas from './aulas/avancadas.js';
import jogos from './aulas/jogos.js';
import { PROVAS } from './aulas/provas.js';

export const FONTES = {
  sklansky: { autor: 'David Sklansky', titulo: 'The Theory of Poker', nota: 'Valor esperado, semiblefe e o teorema fundamental do poker.' },
  harrington: { autor: 'Dan Harrington e Bill Robertie', titulo: "Harrington on Hold'em", nota: 'Posição, faixas iniciais e tamanho das apostas.' },
  chen: { autor: 'Bill Chen e Jerrod Ankenman', titulo: 'The Mathematics of Poker', nota: 'Probabilidade, variância e equilíbrio.' },
  neumann: { autor: 'John von Neumann e Oskar Morgenstern', titulo: 'Theory of Games and Economic Behavior (1944)', nota: 'O blefe como parte necessária de uma estratégia ótima.' },
  tda: { autor: 'Poker Tournament Directors Association', titulo: 'TDA Rules', nota: 'Regras de referência para torneios presenciais.' },
  tomas: { autor: 'Santo Tomás de Aquino', titulo: 'Suma Teológica, II-II, q. 168, a. 2', nota: 'O repouso da alma no jogo e a virtude que o mede.', url: 'https://www.newadvent.org/summa/3168.htm' },
  sales: { autor: 'São Francisco de Sales', titulo: 'Introdução à Vida Devota, parte III, capítulos 31 e 32', nota: 'Aprova os jogos de habilidade com moderação e condena os de azar.' },
  catecismo: { autor: 'Igreja Católica', titulo: 'Catecismo da Igreja Católica, n. 2413', nota: 'Jogos de azar, apostas e o perigo da paixão do jogo.' },
  acevedo: { autor: 'Michael Acevedo', titulo: 'Modern Poker Theory (2019)', nota: 'Teoria moderna a partir de solvers.' },
  negreanu: { autor: 'Daniel Negreanu', titulo: "Power Hold'em Strategy (2008)", nota: 'Jogo de potes pequenos e leitura de situações.' },
  brokos: { autor: 'Andrew Brokos', titulo: 'Play Optimal Poker (2019)', nota: 'Teoria dos jogos explicada por jogos pequenos.' },
  malmuth: { autor: 'Mason Malmuth', titulo: 'Gambling Theory and Other Topics', nota: 'Aplicação do modelo de Harville ao valor das fichas em torneios.' },
  harville: { autor: 'David Harville', titulo: 'Assigning Probabilities to the Outcomes of Multi-Entry Competitions (Journal of the American Statistical Association, 1973)', nota: 'Chances de cada colocação a partir da chance de vencer.', url: 'https://doi.org/10.1080/01621459.1973.10482425' },
  duke: { autor: 'Annie Duke', titulo: 'Thinking in Bets (2018)', nota: 'Decisão e resultado, para além do jogo.' },
  tendler: { autor: 'Jared Tendler', titulo: 'The Mental Game of Poker (2011)', nota: 'Controle emocional e rotina.' },
  feller: { autor: 'William Feller', titulo: 'An Introduction to Probability Theory and Its Applications (1950)', nota: 'Clássico universitário de probabilidade.' },
  kahneman: { autor: 'Daniel Kahneman', titulo: 'Thinking, Fast and Slow (2011)', nota: 'Panorama dos vieses de julgamento.' },
  tversky71: { autor: 'Amos Tversky e Daniel Kahneman', titulo: 'Belief in the law of small numbers (Psychological Bulletin, 1971)', nota: 'A confiança excessiva em amostras pequenas.', url: 'https://doi.org/10.1037/h0031322' },
  tversky74: { autor: 'Amos Tversky e Daniel Kahneman', titulo: 'Judgment under Uncertainty: Heuristics and Biases (Science, 1974)', nota: 'Atalhos mentais e seus erros.', url: 'https://doi.org/10.1126/science.185.4157.1124' },
  baron: { autor: 'Jonathan Baron e John Hershey', titulo: 'Outcome bias in decision evaluation (1988)', nota: 'O julgamento da decisão pelo resultado.', url: 'https://doi.org/10.1037/0022-3514.54.4.569' },
  arkes: { autor: 'Hal Arkes e Catherine Blumer', titulo: 'The psychology of sunk cost (1985)', nota: 'O custo afundado.', url: 'https://doi.org/10.1016/0749-5978(85)90049-4' },
  nash: { autor: 'John Nash', titulo: 'Equilibrium points in n-person games (PNAS, 1950)', nota: 'Existência de equilíbrio.', url: 'https://doi.org/10.1073/pnas.36.1.48' },
  kuhn: { autor: 'Harold Kuhn', titulo: 'A Simplified Two-Person Poker (1950)', nota: 'O jogo de três cartas resolvido por inteiro.', url: 'https://doi.org/10.1515/9781400881727-010' },
  zinkevich: { autor: 'Martin Zinkevich e outros', titulo: 'Regret Minimization in Games with Incomplete Information (NIPS, 2007)', nota: 'O método por trás dos solvers.', url: 'https://papers.nips.cc/paper/2007/hash/08d98638c6fcd194a4b1e6992063e944-Abstract.html' },
  bowling: { autor: 'Michael Bowling e outros', titulo: "Heads-up limit hold'em poker is solved (Science, 2015)", nota: 'A versão com limite, entre dois jogadores.', url: 'https://doi.org/10.1126/science.1259433' },
  libratus: { autor: 'Noam Brown e Tuomas Sandholm', titulo: 'Superhuman AI for heads-up no-limit poker (Science, 2018)', nota: 'O programa Libratus.', url: 'https://doi.org/10.1126/science.aao1733' },
  pluribus: { autor: 'Noam Brown e Tuomas Sandholm', titulo: 'Superhuman AI for multiplayer poker (Science, 2019)', nota: 'O programa Pluribus.', url: 'https://doi.org/10.1126/science.aay2400' },
  ericsson: { autor: 'Anders Ericsson, Ralf Krampe e Clemens Tesch-Römer', titulo: 'The role of deliberate practice in the acquisition of expert performance (1993)', nota: 'Prática deliberada.', url: 'https://doi.org/10.1037/0033-295x.100.3.363' },
  roediger: { autor: 'Henry Roediger e Jeffrey Karpicke', titulo: 'Test-enhanced learning (2006)', nota: 'Lembrar consolida mais do que reler.', url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x' },
  cepeda: { autor: 'Nicholas Cepeda e outros', titulo: 'Distributed practice in verbal recall tasks (2006)', nota: 'Revisão de estudos sobre espaçamento.', url: 'https://doi.org/10.1037/0033-2909.132.3.354' },
};

/** Áreas usadas nos indicadores e nas recomendações. */
export const AREAS = { regras: 'Regras', decisao: 'Decisão e valor esperado', probabilidade: 'Probabilidade e combinatória', estatistica: 'Estatística e simulação', adversarios: 'Modelagem de adversários', jogos: 'Teoria dos jogos', temperanca: 'Domínio de si e vieses' };

const PLANO = [
  { id: 'p1', nome: 'Fundamentos', objetivo: 'Conhecer o sentido e os limites do jogo, as combinações, o andamento de uma mão e as primeiras contas.', aulas: ['p-medida', 'p-combinacoes', 'p-ruas', 'p-contagem', 'p-informacao'] },
  { id: 'p2', nome: 'Iniciante', objetivo: 'Escolher com que mãos jogar, usar a posição e calcular o que o flop costuma trazer.', aulas: ['p-maos-iniciais', 'p-posicao', 'p-outs', 'p-combinatoria', 'p-flops'] },
  { id: 'p3', nome: 'Intermediário', objetivo: 'Comparar chance e preço, calcular o valor esperado e conhecer o acaso e os próprios vieses.', aulas: ['p-preco', 'p-valor', 'p-blefe', 'p-esperanca', 'p-implicitas', 'p-cobrar', 'p-multiplos', 'p-variancia', 'p-vieses'] },
  { id: 'p4', nome: 'Avançado', objetivo: 'Pensar em faixas de mãos, atualizar crenças, planejar apostas e revisar com rigor estatístico.', aulas: ['p-faixas', 'p-faixas-posicao', 'p-big-blind', 'p-textura', 'p-novo-aumento', 'p-equilibrio', 'p-amostra', 'p-bayes', 'p-regressao', 'p-tamanhos', 'p-medias', 'p-pote-grande', 'p-plano', 'p-fichas-curtas', 'p-dominio', 'p-revisao'] },
  { id: 'p5', nome: 'Especialização', objetivo: 'Resolver jogos pequenos por inteiro, entender a indiferença e simular com honestidade.', aulas: ['p-matriz', 'p-kuhn', 'p-polarizacao', 'p-river', 'p-defesa-ruas', 'p-icm', 'p-fases-torneio', 'p-a-dois', 'p-empurrar', 'p-simulacao'] },
  { id: 'p6', nome: 'Elite', objetivo: 'Entender como se calcula um equilíbrio, o que os solvers não dizem e quando se afastar do centro.', aulas: ['p-cfr', 'p-solvers', 'p-exploracao', 'p-estudo'] },
];
export const NIVEIS = montarNiveis(PLANO, [...nucleo, ...probabilidade, ...decisao, ...situacoes, ...ruas, ...potesGrandes, ...aDois, ...avancadas, ...jogos], PROVAS);
