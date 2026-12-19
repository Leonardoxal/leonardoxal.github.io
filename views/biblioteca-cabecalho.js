// Cabeçalho da biblioteca e mediateca. Fica fora de views/mediateca.js para o roteador (app.js) desenhá-lo enquanto o
// catálogo das obras ainda está chegando: os números vêm do resumo leve, gerado do mesmo catálogo, e o texto é o mesmo
// da tela pronta, para a troca não deslocar a página.
import { TOTAL_OBRAS, OBRAS_COM_VERSOES } from '../data/obras-resumo.js';
import { link } from '../ui.js';

export const cabecalhoBibliotecaHTML = () => `<header class="cab"><h1>Biblioteca e mediateca</h1>
    <p class="sub">${TOTAL_OBRAS} obras num catálogo único: os 607 livros da trilha de leitura e as obras das bibliografias e das listas, de todos os tipos de mídia. Cada obra tem um só registro; edições, traduções e volumes aparecem dentro dela (${OBRAS_COM_VERSOES} obras reúnem mais de um registro). Campos sem informação aparecem como "não informado"; nada é preenchido por suposição.</p>
    <p class="meta">A sequência de leitura dos 607 livros, com filtros por autor, dificuldade e prioridade, continua em ${link('trilha', 'Trilha de leitura')}.</p></header>`;
