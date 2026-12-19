// D.3 (composição incorporada da proposta D): nas abas, o santo de referência deixa de ser um selo de 40 px e ocupa o arco do cabeçalho.
// O conteúdo aberto (razão, natureza da associação, fontes, crédito da imagem) é o da tela atual, sem alteração.
import { santoHTML } from '../santo.js';
import { SANTOS_DAS_ABAS } from '../../data/santos.js';
import { ogiva, nomeDoSanto } from '../../pecas.js';
import { esc } from '../../ui.js';

export { santoHTML };

export function patronoHTML(ref) {
  const completo = santoHTML(ref);
  const corpo = completo.slice(completo.indexOf('<div class="santo-corpo">'), completo.lastIndexOf('</details>'));
  return `<details class="patrono"><summary>${ogiva(ref.santo, '', 'eager')}<span class="patrono-nome">${esc(nomeDoSanto(ref.santo))}</span><span class="patrono-rot">Por que este santo</span></summary>${corpo}</details>`;
}

// a Mediateca, agora com tela própria, conserva o santo da Biblioteca, de que faz parte
const aba = (nome) => (nome === 'mediateca' ? 'biblioteca' : nome);
export const santosDaAba = (token, secao) => (SANTOS_DAS_ABAS[aba(token)] || SANTOS_DAS_ABAS[aba(secao)] || []).map(patronoHTML).join('');
