// Escola de Xadrez: bibliografia, áreas e os seis níveis. As aulas ficam em aulas/, por assunto; o formato está em ../formas.js.
// Os gabaritos são conferidos em app/tests/ludoteca*.test.mjs e em scripts/conferir-ludoteca.mjs (Stockfish).
import { montarNiveis } from '../formas.js';
import nucleo from './aulas/nucleo.js';
import tatica from './aulas/tatica.js';
import estrategia from './aulas/estrategia.js';
import finais from './aulas/finais.js';
import torres from './aulas/torres.js';
import estruturas from './aulas/estruturas.js';
import aberturas from './aulas/aberturas.js';
import motivos from './aulas/motivos.js';
import finaisPesados from './aulas/finais-pesados.js';
import planosTipicos from './aulas/planos-tipicos.js';
import aberturasUmaAUma from './aulas/aberturas-uma-a-uma.js';
import mestria from './aulas/mestria.js';
import partidas from './aulas/partidas.js';
import competicao from './aulas/competicao.js';
import { PROVAS } from './aulas/provas.js';

export const FONTES = {
  fide: { autor: 'FIDE', titulo: 'Laws of Chess (em vigor desde 2023)', nota: 'Regra oficial do jogo.', url: 'https://handbook.fide.com/chapter/E012023' },
  capablanca: { autor: 'José Raúl Capablanca', titulo: 'Chess Fundamentals (1921)', nota: 'Finais, mates e princípios, em linguagem direta.' },
  lasker: { autor: 'Emanuel Lasker', titulo: "Lasker's Manual of Chess", nota: 'Combinação, posição e a ideia de luta.' },
  nimzowitsch: { autor: 'Aaron Nimzowitsch', titulo: 'Meu Sistema (1925)', nota: 'Colunas abertas, sétima fila, bloqueio e profilaxia.' },
  tarrasch: { autor: 'Siegbert Tarrasch', titulo: 'The Game of Chess (Das Schachspiel, 1931)', nota: 'Do mate elementar ao meio-jogo.' },
  silman: { autor: 'Jeremy Silman', titulo: "Silman's Complete Endgame Course", nota: 'Finais organizados por força do estudante.' },
  dvoretsky: { autor: 'Mark Dvoretsky', titulo: "Dvoretsky's Endgame Manual", nota: 'Referência avançada de finais.' },
  vukovic: { autor: 'Vladimir Vuković', titulo: 'The Art of Attack in Chess', nota: 'Ataque ao roque e o sacrifício em h7.' },
  kotov: { autor: 'Alexander Kotov', titulo: 'Pense como um Grande Mestre', nota: 'Método de cálculo e lances candidatos.' },
  teresa: { autor: 'Santa Teresa de Ávila', titulo: 'Caminho de Perfeição, capítulo XVI', nota: 'O xadrez como imagem da vida de oração.' },
  shereshevsky: { autor: 'Mikhail Shereshevsky', titulo: 'Endgame Strategy', nota: 'Método prático de finais e de conversão.' },
  muller: { autor: 'Karsten Müller e Frank Lamprecht', titulo: 'Fundamental Chess Endings (2001)', nota: 'Finais teóricos, peça por peça.' },
  villa: { autor: 'Jesús de la Villa', titulo: '100 Endgames You Must Know (2008)', nota: 'Os finais que aparecem na prática.' },
  soltis: { autor: 'Andrew Soltis', titulo: 'Pawn Structure Chess (1976)', nota: 'Planos a partir das estruturas de peões.' },
  stean: { autor: 'Michael Stean', titulo: 'Simple Chess (1978)', nota: 'Estratégia posicional em poucos conceitos.' },
  yusupov: { autor: 'Artur Yusupov', titulo: 'Build Up Your Chess 1 (2008)', nota: 'Curso graduado de um treinador de elite.' },
  marin: { autor: 'Mihail Marin', titulo: 'Secrets of Chess Defence (2003)', nota: 'Recursos de quem defende.' },
  aagaard: { autor: 'Jacob Aagaard', titulo: 'Grandmaster Preparation: Calculation (2012)', nota: 'Cálculo em nível alto.' },
  aagaarddefesa: { autor: 'Jacob Aagaard', titulo: 'Practical Chess Defence (2006)', nota: 'Exercícios de defesa.' },
  webb: { autor: 'Simon Webb', titulo: 'Chess for Tigers (1978)', nota: 'Psicologia e decisões práticas em torneio.' },
  kasparov: { autor: 'Garry Kasparov', titulo: 'My Great Predecessors (2003)', nota: 'Partidas dos campeões mundiais, comentadas.' },
  karpov: { autor: 'Anatoly Karpov', titulo: 'My Best Games (1978)', nota: 'Partidas comentadas pelo próprio campeão.' },
  tal: { autor: 'Mikhail Tal', titulo: 'The Life and Games of Mikhail Tal', nota: 'Ataque, sacrifício e autocrítica.' },
  fischer: { autor: 'Bobby Fischer', titulo: 'My 60 Memorable Games (1969)', nota: 'Análise rigorosa, inclusive das partidas perdidas.' },
  carlsen: { autor: 'Adrian Mikhalchishin e Oleh Stetsko', titulo: 'Fighting Chess with Magnus Carlsen (2012)', nota: 'Estudo de terceiros sobre partidas de Carlsen. As aulas não atribuem a ele nenhum método.' },
  chasesimon: { autor: 'William Chase e Herbert Simon', titulo: 'Perception in chess (Cognitive Psychology, 1973)', nota: 'Memória de mestres em posições reais e embaralhadas.', url: 'https://doi.org/10.1016/0010-0285(73)90004-2' },
  ericsson: { autor: 'Anders Ericsson, Ralf Krampe e Clemens Tesch-Römer', titulo: 'The role of deliberate practice in the acquisition of expert performance (1993)', nota: 'Prática deliberada.', url: 'https://doi.org/10.1037/0033-295x.100.3.363' },
  roediger: { autor: 'Henry Roediger e Jeffrey Karpicke', titulo: 'Test-enhanced learning (2006)', nota: 'Lembrar consolida mais do que reler.', url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x' },
  cepeda: { autor: 'Nicholas Cepeda e outros', titulo: 'Distributed practice in verbal recall tasks (2006)', nota: 'Revisão de estudos sobre espaçamento.', url: 'https://doi.org/10.1037/0033-2909.132.3.354' },
  sterren: { autor: 'Paul van der Sterren', titulo: 'Fundamental Chess Openings (2009)', nota: 'Aberturas explicadas pelas ideias, uma a uma.' },
  lichess: { autor: 'Lichess', titulo: 'Banco aberto de problemas (CC0)', nota: 'Origem dos problemas do treino e de parte dos exercícios.', url: 'https://database.lichess.org/#puzzles' },
};

/** Áreas usadas nos indicadores e nas recomendações. */
export const AREAS = { tabuleiro: 'Tabuleiro e regras', tatica: 'Tática', mate: 'Mates e segurança do rei', calculo: 'Cálculo e visualização', aberturas: 'Aberturas', estrategia: 'Estratégia', defesa: 'Defesa', ataque: 'Ataque', finais: 'Finais', partidas: 'Partidas clássicas', competicao: 'Competição e método' };

const PLANO = [
  { id: 'x1', nome: 'Fundamentos', objetivo: 'Mover as peças sem erro, ver o tabuleiro inteiro, conhecer as regras especiais e dar os mates mais simples.', aulas: ['x-movimento', 'x-regras-especiais', 'x-valor-trocas', 'x-visao', 'x-atacantes', 'x-mates-basicos'] },
  { id: 'x2', nome: 'Iniciante', objetivo: 'Sair bem da abertura, proteger o rei e reconhecer os golpes e mates mais frequentes.', aulas: ['x-abertura', 'x-taticas', 'x-seguranca-rei', 'x-padroes-mate', 'x-descoberto', 'x-peca-presa', 'x-raio-x', 'x-f7', 'x-abertas'] },
  { id: 'x3', nome: 'Intermediário', objetivo: 'Calcular com método, vencer finais de peões, ler estruturas, converter vantagens e defender.', aulas: ['x-calculo', 'x-desvio', 'x-defensor', 'x-desobstrucao', 'x-visualizacao', 'x-finais-peoes', 'x-planos', 'x-peoes', 'x-semiabertas', 'x-fechadas', 'x-conversao', 'x-defesa', 'x-rei-centro', 'x-opera'] },
  { id: 'x4', nome: 'Avançado', objetivo: 'Dominar finais teóricos, conduzir ataques ao roque, jogar contra o plano do outro e montar um repertório.', aulas: ['x-finais-torres', 'x-finais-menores', 'x-bispos-opostos', 'x-maioria', 'x-par-bispos', 'x-casas', 'x-dama-final', 'x-finais-dama', 'x-torre-peao', 'x-torres-praticas', 'x-sacrificios', 'x-isolado', 'x-pendentes', 'x-roques-opostos', 'x-profilaxia', 'x-rubinstein', 'x-repertorio', 'x-minoria', 'x-espanhola', 'x-siciliana', 'x-francesa', 'x-cadeia', 'x-carokann', 'x-gambito-dama', 'x-indias'] },
  { id: 'x5', nome: 'Especialização', objetivo: 'Estudar combinações longas, zugzwang e estudos artísticos, com verificação crítica.', aulas: ['x-arvore', 'x-dois-bispos', 'x-qualidade', 'x-fortaleza', 'x-zugzwang', 'x-estudos', 'x-botvinnik'] },
  { id: 'x6', nome: 'Elite', objetivo: 'Trabalhar como quem compete: partidas de referência, relógio, cabeça e um programa de estudo próprio.', aulas: ['x-topalov', 'x-tempo', 'x-mente', 'x-alto-rendimento'] },
];
export const NIVEIS = montarNiveis(PLANO, [...nucleo, ...tatica, ...estrategia, ...finais, ...torres, ...estruturas, ...aberturas, ...motivos, ...finaisPesados, ...planosTipicos, ...aberturasUmaAUma, ...mestria, ...partidas, ...competicao], PROVAS);
