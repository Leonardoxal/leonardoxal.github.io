// Componente compartilhado do santo de referência: recolhido mostra retrato e nome; aberto mostra a razão
// da associação, a natureza dela (patronagem, tema ou devoção), resumo, fontes e obras do santo no acervo.
import { SANTOS, NATUREZAS, SANTOS_DAS_ABAS } from '../data/santos.js';
import { ORDEM_AUTOR } from '../data/obras/index.js';
import { livroPorId } from '../data/livros.js';
import { esc, link } from '../ui.js';

// Cópias locais das imagens do Commons: carregá-las de lá gravava cookies de terceiros (WMF-Last-Access, GeoIP e outros).
const imagemURL = (chave) => `img/santos/${chave}.jpg`;
// a miniatura do resumo (40 px) não baixa a imagem de 250 px: recorte de 80x80 (tela 2x), cerca de 3 kB
const miniaturaURL = (chave) => `img/santos/mini/${chave}.jpg`;
const paginaCommons = (arquivo) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arquivo.replace(/ /g, '_'))}`;
// CC BY-SA exige autor, licença e link para ela; domínio público e CC0, não.
const CC_BY_SA = /^CC BY-SA (\d\.\d)/;
const creditoHTML = (s) => {
  const v = CC_BY_SA.exec(s.licenca)?.[1];
  const licenca = v ? externo(`https://creativecommons.org/licenses/by-sa/${v}/deed.pt-br`, s.licenca) : esc(s.licenca);
  return `${s.autorImagem ? `${esc(s.autorImagem)} · ` : ''}${licenca}`;
};
const externo = (url, texto) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="externo">${esc(texto)} ↗</a>`;

function obrasNoAcervo(s) {
  const ids = [...(s.livros || []), ...(s.autor ? ORDEM_AUTOR[s.autor] : [])].filter((id) => livroPorId[id]);
  if (!ids.length) return '';
  const mostrar = ids.slice(0, 3).map((id) => link(`livro-${id}`, esc(livroPorId[id].titulo))).join(' · ');
  return `<p class="meta"><strong>Obras no acervo:</strong> ${mostrar}${ids.length > 3 ? ` e mais ${ids.length - 3} na ${link('biblioteca', 'Biblioteca')}` : ''}</p>`;
}

/** @param {{santo: string, natureza: string, motivo: string}} ref */
export function santoHTML(ref, { compacto = false, retrato = false } = {}) {
  const s = SANTOS[ref.santo];
  if (!s) return '';
  return `<details class="santo${compacto ? ' compacto' : ''}">
    <summary><img src="${retrato ? imagemURL(ref.santo) : miniaturaURL(ref.santo)}" alt="" width="40" height="40" loading="${retrato ? 'eager' : 'lazy'}" decoding="async">
      <span><span class="santo-rot">Santo de referência</span><strong>${esc(s.nome)}</strong></span>
      <span class="chip santo-${ref.natureza}">${esc(NATUREZAS[ref.natureza])}</span></summary>
    <div class="santo-corpo">
      <figure><img src="${imagemURL(ref.santo)}" alt="Representação de ${esc(s.nome)}" width="120" loading="lazy" decoding="async">
        <figcaption>${externo(paginaCommons(s.imagem), 'Wikimedia Commons')} · ${creditoHTML(s)}</figcaption></figure>
      <div>
        <p><strong>Por que aqui:</strong> ${esc(ref.motivo)}</p>
        <p>${esc(s.resumo)} <span class="meta">(${esc(s.datas)})</span></p>
        ${ref.natureza === 'patronagem' && s.documento ? `<p class="meta"><strong>Documento:</strong> ${externo(s.documento.url, s.documento.rotulo)}</p>` : ''}
        <p class="meta"><strong>Para conhecer a vida e a obra:</strong> ${externo(s.fonte.url, s.fonte.rotulo)}</p>
        ${obrasNoAcervo(s)}
      </div>
    </div></details>`;
}

/** Santos de uma aba (pela rota exata, senão pela seção do menu). */
export const santosDaAba = (token, secao) => (SANTOS_DAS_ABAS[token] || SANTOS_DAS_ABAS[secao] || []).map((r) => santoHTML(r)).join('');
