// A rota: diagrama circular da tradição medieval (como as "rotae" de Santo Isidoro), com a teologia no centro
// e as demais áreas em volta. Os fios são as relações registradas na árvore do conhecimento, somadas por área.
import { RELACOES, TIPOS_RELACAO, noPorId } from './data/arvore.js';
import { AREAS, areaComSanto, ogiva, nomeDoSanto } from './pecas.js';
import { esc } from './ui.js';

const CENTRO = 500, RAIO = 392, MARCAS = 120;
const borda = AREAS.filter((a) => a.id !== 'teologia');
const lugar = (id) => {
  if (id === 'teologia') return [CENTRO, CENTRO];
  const angulo = (borda.findIndex((a) => a.id === id) / borda.length) * 2 * Math.PI - Math.PI / 2;
  return [CENTRO + RAIO * Math.cos(angulo), CENTRO + RAIO * Math.sin(angulo)];
};

/** Relações entre áreas diferentes: [área, área, relação], sem as da própria escada. */
const LACOS = RELACOES.filter((r) => !r.trilha).map((r) => [areaComSanto(r.de)?.id, areaComSanto(r.para)?.id, r]).filter(([a, b]) => a && b && a !== b);
const pares = [...new Map(LACOS.map(([a, b]) => [[a, b].sort().join('|'), [a, b]])).values()];

function fio([a, b]) {
  const [x1, y1] = lugar(a), [x2, y2] = lugar(b);
  const puxa = (p, q) => (p + q) / 2 + (CENTRO - (p + q) / 2) * 0.55;
  const meio = a === 'teologia' || b === 'teologia' ? [(x1 + x2) / 2, (y1 + y2) / 2] : [puxa(x1, x2), puxa(y1, y2)];
  return `<path class="fio" data-fio="${a} ${b}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${meio.map((v) => v.toFixed(1)).join(' ')} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
}

const graduacao = Array.from({ length: MARCAS }, (_, i) => {
  const t = (i / MARCAS) * 2 * Math.PI, fim = i % 12 ? (i % 6 ? 488 : 484) : 478;
  return `M${(CENTRO + 494 * Math.cos(t)).toFixed(1)} ${(CENTRO + 494 * Math.sin(t)).toFixed(1)}L${(CENTRO + fim * Math.cos(t)).toFixed(1)} ${(CENTRO + fim * Math.sin(t)).toFixed(1)}`;
}).join('');

/** @param {{links?: boolean, sel?: string}} [opcoes] links: cada medalhão abre a área; senão, seleciona-a na própria página */
export function rotaHTML({ links = false, sel = '' } = {}) {
  const medalhao = (a) => {
    const [x, y] = lugar(a.id);
    const miolo = `${ogiva(a.santo)}<span class="rota-nome">${esc(a.nome)}</span>`;
    const atributos = `class="medalhao ${a.id === 'teologia' ? 'centro' : ''}" style="left:${(x / 10).toFixed(2)}%;top:${(y / 10).toFixed(2)}%"`;
    return links ? `<a href="#area-${a.id}" ${atributos}>${miolo}</a>` : `<button type="button" data-rota="${a.id}" aria-pressed="${a.id === sel}" ${atributos}>${miolo}</button>`;
  };
  return `<div class="rota ${links ? 'pequena' : ''}"><svg viewBox="0 0 1000 1000" aria-hidden="true">
      <circle class="orla" cx="500" cy="500" r="494"/><circle class="orla fina" cx="500" cy="500" r="474"/><path class="graduacao" d="${graduacao}"/>
      <circle class="orla fina" cx="500" cy="500" r="${RAIO}"/><circle class="orla fina" cx="500" cy="500" r="150"/>
      ${pares.map(fio).join('')}</svg>${AREAS.map(medalhao).join('')}</div>`;
}

export function fichaDaArea(id) {
  const a = AREAS.find((x) => x.id === id);
  const lacos = LACOS.filter(([x, y]) => x === id || y === id);
  return `<h2>${esc(a.nome)}</h2><p class="santo-da-area">${esc(nomeDoSanto(a.santo))}</p><p>${esc(noPorId[id].desc)}</p>
    <p class="saidas"><a class="btn primario" href="#area-${id}">Abrir na árvore</a></p>
    <h3>${lacos.length ? 'Ligações com outras áreas' : 'Sem ligações registradas com outras áreas'}</h3>
    <ul class="lacos">${lacos.map(([x, y, r]) => `<li><button type="button" class="link-no" data-rota="${x === id ? y : x}">${esc(noPorId[x === id ? y : x].nome)}</button> <span class="meta">${esc(TIPOS_RELACAO[r.tipo])}: ${esc(noPorId[r.de].nome)} e ${esc(noPorId[r.para].nome)}</span><p>${esc(r.porque)}</p></li>`).join('')}</ul>`;
}

/** Seleção por clique; passar o ponteiro ou o foco só acende os fios da área. */
export function ligarRota(raiz) {
  const rota = raiz.querySelector('.rota:not(.pequena)'), ficha = raiz.querySelector('[data-ficha-rota]');
  if (!rota || !ficha) return;
  let sel = rota.querySelector('[aria-pressed="true"]')?.dataset.rota;
  const acender = (id) => rota.querySelectorAll('.fio').forEach((f) => f.classList.toggle('aceso', f.dataset.fio.split(' ').includes(id)));
  const escolher = (id) => {
    sel = id;
    rota.querySelectorAll('[data-rota]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.rota === id)));
    ficha.innerHTML = fichaDaArea(id);
    acender(id);
  };
  raiz.addEventListener('click', (ev) => { const b = ev.target.closest('[data-rota]'); if (b) { escolher(b.dataset.rota); rota.querySelector(`[data-rota="${sel}"]`).focus({ preventScroll: true }); } });
  for (const tipo of ['pointerover', 'focusin']) rota.addEventListener(tipo, (ev) => { const b = ev.target.closest('[data-rota]'); if (b) acender(b.dataset.rota); });
  rota.addEventListener('pointerleave', () => acender(sel));
  acender(sel);
}
