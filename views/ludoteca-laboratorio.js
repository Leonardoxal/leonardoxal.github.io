// Laboratórios das aulas de poker. Cada um declara a natureza do que mostra: cálculo exato, simulação ou modelo simplificado.
import { esc } from '../ui.js';
import { baralho, cartas, cartasHTML, forca } from '../ludoteca/poker/cartas.js';
import { sortear } from '../ludoteca/progresso.js';
import { chanceDePrejuizo, equidadeExata, equilibrioDeKuhn, exploracaoDeKuhn, margem95, melhorRespostaDeKuhn, trajetorias, treinarKuhn, valorDeKuhn } from '../ludoteca/poker/teoria.js';

const br = (x, casas = 1) => x.toFixed(casas).replace('.', ',').replace(/^-(?=0(,0+)?$)/, '').replace('-', '−');
const pct = (x) => `${br(100 * x)}%`;
const campo = (nome, rotulo, attrs) => `<label class="campo"><span>${rotulo}</span><input name="${nome}" ${attrs}></label>`;
const formulario = (campos, botao) => `<form class="lud-lab" novalidate>${campos}<button type="submit" class="btn primario">${botao}</button></form><div data-saida role="status"></div>`;

/** Liga o formulário: `calcular(valores)` devolve HTML ou lança um erro com a explicação para o estudante. */
function ligar(alvo, html, calcular) {
  alvo.innerHTML = html;
  const form = alvo.querySelector('form'), saida = alvo.querySelector('[data-saida]');
  const rodar = () => {
    try { saida.innerHTML = calcular(Object.fromEntries(new FormData(form))); } catch (e) { saida.innerHTML = `<p class="feedback erro">${esc(e.message)}</p>`; }
  };
  form.addEventListener('submit', (ev) => { ev.preventDefault(); rodar(); });
  rodar();
}
function numeroEntre(texto, min, max, nome) {
  const v = Number(String(texto).trim().replace(',', '.'));
  if (String(texto).trim() === '' || !(v >= min && v <= max)) throw new Error(`${nome}: use um número de ${min} a ${max}.`);
  return v;
}

const LINHAS = 12;
export function graficoHTML(linhas) {
  const L = 600, A = 240, todos = linhas.flat(), alto = Math.max(1, ...todos), baixo = Math.min(-1, ...todos), n = linhas[0].length;
  const y = (v) => ((alto - v) / (alto - baixo)) * A;
  const pontos = (l) => [0, ...l].map((v, i) => `${((i / n) * L).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const abaixo = linhas.filter((l) => l.at(-1) < 0).length;
  return `<figure class="lud-grafico"><svg viewBox="0 0 ${L} ${A}" preserveAspectRatio="none" role="img" aria-label="${linhas.length} trajetórias simuladas; ${abaixo} terminam abaixo de zero."><line x1="0" x2="${L}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}"/>${linhas.map((l) => `<polyline points="${pontos(l)}"/>`).join('')}</svg>
    <figcaption>Saldo, de ${br(baixo, 0)} a ${br(alto, 0)} big blinds. A linha tracejada é o zero.</figcaption></figure>`;
}
function variancia(alvo) {
  ligar(alvo, formulario(campo('media', 'Vantagem em 100 mãos (big blinds)', 'inputmode="decimal" value="5"') + campo('desvio', 'Desvio em 100 mãos (big blinds)', 'inputmode="decimal" value="90"') + campo('maos', 'Mãos', 'inputmode="numeric" value="10000"'), 'Simular outra vez'), (v) => {
    const p = { media: numeroEntre(v.media, -50, 50, 'Vantagem'), desvio: numeroEntre(v.desvio, 1, 300, 'Desvio'), maos: numeroEntre(v.maos, 200, 100000, 'Mãos') };
    const linhas = trajetorias({ ...p, quantas: LINHAS });
    return `${graficoHTML(linhas)}<p><strong>Simulação:</strong> ${linhas.filter((l) => l.at(-1) < 0).length} de ${LINHAS} jogadores iguais terminaram abaixo de zero.</p>
      <p><strong>Modelo normal:</strong> a chance de terminar abaixo de zero é de ${pct(chanceDePrejuizo(p))}. A média esperada é de ${br((p.media * p.maos) / 100, 0)} big blinds, com desvio de ${br(p.desvio * Math.sqrt(p.maos / 100), 0)}.</p>`;
  });
}

function lerCartas(texto, quantas, nome) {
  let c;
  try { c = cartas(texto.trim()); } catch { throw new Error(`${nome}: escreva como “Ah Kd” (c paus, d ouros, h copas, s espadas).`); }
  if (!quantas.includes(c.length)) throw new Error(`${nome}: são ${quantas.join(', ').replace(/, (\d+)$/, ' ou $1')} cartas.`);
  return c;
}
export function simularDuelo(a, b, mesa, n, rng = Math.random) {
  const usadas = new Set([...a, ...b, ...mesa]), resto = baralho().filter((c) => !usadas.has(c));
  let soma = 0;
  for (let i = 0; i < n; i++) { const m = [...mesa, ...sortear(resto, 5 - mesa.length, rng)], x = forca([...a, ...m]), y = forca([...b, ...m]); soma += x > y ? 1 : x === y ? .5 : 0; }
  return soma / n;
}
function equidade(alvo) {
  ligar(alvo, formulario(campo('a', 'Primeira mão', 'value="Ah Kh" autocomplete="off" spellcheck="false"') + campo('b', 'Segunda mão', 'value="Qs Qc" autocomplete="off" spellcheck="false"') + campo('mesa', 'Mesa (vazia, 3, 4 ou 5 cartas)', 'value="Jh 7h 2c" autocomplete="off" spellcheck="false"') + campo('n', 'Sorteios', 'inputmode="numeric" value="1000"'), 'Calcular'), (v) => {
    const a = lerCartas(v.a, [2], 'Primeira mão'), b = lerCartas(v.b, [2], 'Segunda mão'), mesa = v.mesa.trim() ? lerCartas(v.mesa, [3, 4, 5], 'Mesa') : [];
    if (new Set([...a, ...b, ...mesa]).size !== a.length + b.length + mesa.length) throw new Error('Há uma carta repetida.');
    const n = Math.round(numeroEntre(v.n, 10, 20000, 'Sorteios')), p = simularDuelo(a, b, mesa, n);
    return `<p>${cartasHTML(a)} contra ${cartasHTML(b)}${mesa.length ? ` na mesa ${cartasHTML(mesa)}` : ', antes do flop'}</p>
      <p><strong>Simulação:</strong> ${pct(p)} para a primeira mão, com margem de ${br(100 * margem95(p, n))} pontos.</p>
      <p><strong>Cálculo exato:</strong> ${mesa.length ? `${pct(equidadeExata(a, b, mesa))}. Todas as cartas por vir foram contadas.` : 'antes do flop são 1.712.304 mesas; aqui só se simula.'}</p>`;
  });
}

const CARTAS_KUHN = ['valete', 'dama', 'rei'];
const controle = (nome, rotulo, valor) => `<label class="campo"><span>${rotulo}</span><input type="range" name="${nome}" min="0" max="100" value="${valor}"><output data-de="${nome}">${valor}%</output></label>`;
function kuhn(alvo) {
  ligar(alvo, formulario(controle('blefe', 'O segundo blefa com o valete', 33) + controle('paga', 'O segundo paga com a dama', 33), 'Voltar ao equilíbrio'), (v) => {
    const segundo = { ...equilibrioDeKuhn()[1], '0p': v.blefe / 100, '1b': v.paga / 100 };
    // 33% no controle representa um terço: sem isso o próprio equilíbrio pareceria explorável
    for (const k of ['0p', '1b']) if (segundo[k] === .33) segundo[k] = 1 / 3;
    const centro = valorDeKuhn(equilibrioDeKuhn()[0], segundo), melhor = melhorRespostaDeKuhn(0, segundo), e = melhor.estrategia, ganho = melhor.valor - centro;
    const diz = (c) => (e[c] ? 'aposta' : `passa e, diante de aposta, ${e[`${c}pb`] ? 'paga' : 'desiste'}`);
    return `<p>Resultado do primeiro jogador, em centésimos de ficha por mão (cálculo exato): <strong>${br(100 * centro)}</strong> seguindo o equilíbrio; <strong>${br(100 * melhor.valor)}</strong> com a melhor resposta.</p>
      ${ganho < 1e-9 ? '<p>O segundo está no equilíbrio: nenhuma mudança do primeiro melhora o resultado.</p>' : `<p>Uma melhor resposta: ${[0, 1, 2].map((c) => `com o ${CARTAS_KUHN[c]}, ${diz(c)}`.replace('o dama', 'a dama')).join('; ')}.</p>`}`;
  });
  const form = alvo.querySelector('form');
  const mostrar = () => form.querySelectorAll('output').forEach((o) => { o.value = `${form.elements[o.dataset.de].value}%`; });
  form.addEventListener('input', () => { mostrar(); form.requestSubmit(); });
  form.querySelector('button').addEventListener('click', () => { form.elements.blefe.value = 33; form.elements.paga.value = 33; mostrar(); });
}

function cfr(alvo) {
  ligar(alvo, formulario(`<label class="campo"><span>Rodadas de treino</span><select name="n">${[1, 10, 100, 1000, 10000].map((n) => `<option value="${n}"${n === 100 ? ' selected' : ''}>${n.toLocaleString('pt-BR')}</option>`).join('')}</select></label>`, 'Treinar'), (v) => {
    const par = treinarKuhn(Number(v.n)), [a, b] = par;
    const linhas = [['Primeiro, valete: aposta (blefe)', a[0], 'de 0 a 33%'], ['Primeiro, dama: aposta', a[1], '0%'], ['Primeiro, rei: aposta', a[2], 'três vezes o blefe'], ['Segundo, valete após passe: aposta', b['0p'], '33%'], ['Segundo, dama diante de aposta: paga', b['1b'], '33%']];
    return `<div class="tabela-wrap"><table><thead><tr><th scope="col">Situação</th><th scope="col">Aprendido</th><th scope="col">Equilíbrio</th></tr></thead><tbody>${linhas.map(([n, x, eq]) => `<tr><th scope="row">${n}</th><td>${pct(x)}</td><td>${eq}</td></tr>`).join('')}</tbody></table></div>
      <p>Quanto os dois lados ainda poderiam ganhar desviando: <strong>${br(100 * exploracaoDeKuhn(par), 2)}</strong> centésimos de ficha por mão. No equilíbrio seria zero.</p>`;
  });
}

const LABORATORIOS = {
  variancia: [variancia, 'Cada linha é um jogador com a mesma vantagem. Só o acaso os separa. É um modelo simplificado, com resultados normais e independentes.'],
  equidade: [equidade, 'Compare a amostra com a conta completa, e veja a margem encolher quando aumentam os sorteios. As duas mãos são conhecidas, o que na mesa nunca acontece.'],
  kuhn: [kuhn, 'Poker de três cartas, resolvido por inteiro. Mude o segundo jogador e veja a melhor resposta do primeiro. Os números valem só para este jogo.'],
  cfr: [cfr, 'O programa começa sem saber nada e joga contra si mesmo o poker de três cartas, pela minimização de arrependimento.'],
};
export function montarLaboratorio(alvo, nome) {
  const [montar, texto] = LABORATORIOS[nome];
  alvo.innerHTML = `<p class="meta">${texto} Fichas virtuais, sem valor.</p><div></div>`;
  montar(alvo.lastElementChild);
}
export const NOMES_LABORATORIO = Object.keys(LABORATORIOS);
