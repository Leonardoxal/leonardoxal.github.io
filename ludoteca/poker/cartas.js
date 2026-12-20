// Cartas e força das mãos. Uma carta é um inteiro de 0 a 51: valor = c >> 2 (0 = dois, 12 = ás), naipe = c & 3.
export const VALORES = '23456789TJQKA';
export const NAIPES = 'cdhs'; // paus, ouros, copas, espadas
const NOMES_VALOR = ['dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'valete', 'dama', 'rei', 'ás'];
const PLURAIS = ['dois', 'três', 'quatros', 'cincos', 'seis', 'setes', 'oitos', 'noves', 'dez', 'valetes', 'damas', 'reis', 'ases'];
const NOMES_NAIPE = ['paus', 'ouros', 'copas', 'espadas'];

/** "Ah Kd" → [50, 45]. Recusa carta desconhecida ou repetida. */
export function cartas(texto) {
  const r = texto.trim().split(/\s+/).filter(Boolean).map((t) => {
    const v = VALORES.indexOf(t[0]), n = NAIPES.indexOf(t[1]);
    if (t.length !== 2 || v < 0 || n < 0) throw new Error(`Carta inválida: ${t}`);
    return v * 4 + n;
  });
  if (new Set(r).size !== r.length) throw new Error(`Carta repetida: ${texto}`);
  return r;
}
export const texto = (c) => VALORES[c >> 2] + NAIPES[c & 3];
export const nomeDaCarta = (c) => `${NOMES_VALOR[c >> 2]} de ${NOMES_NAIPE[c & 3]}`;
export const baralho = () => Array.from({ length: 52 }, (_, i) => i);

/** Inteiro uniforme em [0, n), do gerador criptográfico do navegador, sem o viés do resto da divisão. */
export function sorteioSeguro(n) {
  const teto = Math.floor(2 ** 32 / n) * n;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0] >= teto);
  return buf[0] % n;
}
/** Fisher-Yates. `inteiro(n)` devolve um inteiro em [0, n); os testes passam um gerador com semente. */
export function embaralhar(lista, inteiro = sorteioSeguro) {
  const r = [...lista];
  for (let i = r.length - 1; i > 0; i--) { const j = inteiro(i + 1); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

export const CATEGORIAS = ['Carta alta', 'Um par', 'Dois pares', 'Trinca', 'Sequência', 'Flush', 'Full house', 'Quadra', 'Straight flush'];
const RODA = 0b1000000001111; // A-2-3-4-5

/** Maior carta de uma sequência na máscara de valores; -1 se não há. */
function topoDaSequencia(mascara) {
  for (let t = 12; t >= 4; t--) if (((mascara >> (t - 4)) & 31) === 31) return t;
  return (mascara & RODA) === RODA ? 3 : -1;
}
const juntar = (categoria, ...v) => [0, 1, 2, 3, 4].reduce((s, i) => s * 16 + (v[i] ?? 0), categoria);

/** Força da melhor mão de cinco cartas entre cinco, seis ou sete. Número maior vence; igual empata. */
export function forca(mao) {
  const n = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], naipes = [0, 0, 0, 0], qtd = [0, 0, 0, 0];
  let valores = 0;
  for (const c of mao) { const v = c >> 2, s = c & 3; n[v]++; naipes[s] |= 1 << v; qtd[s]++; valores |= 1 << v; }
  const s = qtd.findIndex((q) => q >= 5);
  if (s >= 0) { const t = topoDaSequencia(naipes[s]); if (t >= 0) return juntar(8, t); }
  let quadra = -1, trinca = -1, par = -1, par2 = -1;
  for (let v = 12; v >= 0; v--) {
    if (n[v] === 4) { if (quadra < 0) quadra = v; }
    else if (n[v] === 3 && trinca < 0) trinca = v;
    else if (n[v] >= 2) { if (par < 0) par = v; else if (par2 < 0) par2 = v; }
  }
  const altas = (quantas, ...fora) => { const r = []; for (let v = 12; v >= 0 && r.length < quantas; v--) if (n[v] && !fora.includes(v)) r.push(v); return r; };
  if (quadra >= 0) return juntar(7, quadra, ...altas(1, quadra));
  if (trinca >= 0 && par >= 0) return juntar(6, trinca, par);
  if (s >= 0) { const r = []; for (let v = 12; r.length < 5; v--) if (naipes[s] >> v & 1) r.push(v); return juntar(5, ...r); }
  const t = topoDaSequencia(valores);
  if (t >= 0) return juntar(4, t);
  if (trinca >= 0) return juntar(3, trinca, ...altas(2, trinca));
  if (par2 >= 0) return juntar(2, par, par2, ...altas(1, par, par2));
  if (par >= 0) return juntar(1, par, ...altas(3, par));
  return juntar(0, ...altas(5));
}
export const categoria = (f) => Math.floor(f / 16 ** 5);

/** Descrição em português: "Dois pares, reis e setes". */
export function descrever(f) {
  const cat = categoria(f), v = [4, 3, 2, 1, 0].map((i) => Math.floor(f / 16 ** i) % 16);
  const detalhe = [() => NOMES_VALOR[v[0]], () => PLURAIS[v[0]], () => `${PLURAIS[v[0]]} e ${PLURAIS[v[1]]}`, () => PLURAIS[v[0]], () => `até ${NOMES_VALOR[v[0]]}`,
    () => `${NOMES_VALOR[v[0]]} alto`, () => `${PLURAIS[v[0]]} com ${PLURAIS[v[1]]}`, () => PLURAIS[v[0]], () => (v[0] === 12 ? 'royal' : `até ${NOMES_VALOR[v[0]]}`)][cat]();
  return `${CATEGORIAS[cat]}, ${detalhe}`;
}

/** "AKs", "77", "T9o": a classe da mão inicial, entre as 169 possíveis. */
export function classe([a, b]) {
  const [x, y] = a >> 2 >= b >> 2 ? [a, b] : [b, a];
  const v = VALORES[x >> 2] + VALORES[y >> 2];
  return v[0] === v[1] ? v : v + ((x & 3) === (y & 3) ? 's' : 'o');
}

/** Fórmula de Bill Chen para a força da mão inicial (The Mathematics of Poker usa modelos próprios; esta é a regra prática dele). */
export function pontosChen([a, b]) {
  const alto = Math.max(a >> 2, b >> 2), baixo = Math.min(a >> 2, b >> 2);
  const base = alto === 12 ? 10 : alto === 11 ? 8 : alto === 10 ? 7 : alto === 9 ? 6 : (alto + 2) / 2;
  if (alto === baixo) return Math.max(5, base * 2);
  const buraco = alto - baixo - 1;
  let p = base + ((a & 3) === (b & 3) ? 2 : 0) - [0, 1, 2, 4][Math.min(buraco, 3)] - (buraco >= 4 ? 1 : 0);
  if (buraco <= 1 && alto < 10) p += 1;
  return Math.ceil(p);
}
// Fração das 1326 mãos iniciais com pontuação maior ou igual: 0,05 = está entre as 5% melhores pela fórmula.
const PERCENTIL = (() => {
  const conta = new Map();
  for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++) { const p = pontosChen([a, b]); conta.set(p, (conta.get(p) || 0) + 1); }
  let soma = 0;
  return new Map([...conta].sort((x, y) => y[0] - x[0]).map(([p, n]) => [p, (soma += n) / 1326]));
})();
export const percentil = (mao) => PERCENTIL.get(pontosChen(mao));

/**
 * Parte do pote que a mão ganha em média (empate divide), por simulação.
 * @param {number[]} mao @param {number[]} mesa cartas comunitárias já abertas
 * @param {number[]} faixas para cada adversário, a fração de mãos iniciais com que ele continuaria (1 = qualquer mão)
 */
export function equidade(mao, mesa, faixas, simulacoes = 400, aleatorio = Math.random) {
  const usadas = new Set([...mao, ...mesa]);
  const resto = baralho().filter((c) => !usadas.has(c));
  let soma = 0;
  for (let s = 0; s < simulacoes; s++) {
    let fim = resto.length;
    const tirar = () => { const i = Math.floor(aleatorio() * fim); const c = resto[i]; resto[i] = resto[--fim]; resto[fim] = c; return c; };
    const rivais = faixas.map((faixa) => {
      // o limite só evita laço infinito numa faixa vazia; baixo demais, encheria as faixas estreitas de mãos quaisquer
      for (let t = 0; ; t++) {
        const antes = fim, par = [tirar(), tirar()];
        if (faixa >= 1 || t >= 5000 || percentil(par) <= faixa) return par;
        fim = antes;
      }
    });
    const completa = [...mesa];
    while (completa.length < 5) completa.push(tirar());
    const minha = forca([...mao, ...completa]);
    let iguais = 1;
    for (const r of rivais) { const f = forca([...r, ...completa]); if (f > minha) { iguais = 0; break; } if (f === minha) iguais++; }
    if (iguais) soma += 1 / iguais;
  }
  return soma / simulacoes;
}

const CORES = ['preto', 'rubro', 'rubro', 'preto'];
const DESENHOS = [
  '<path d="M12 3a4.2 4.2 0 0 0-3.6 6.4A4.3 4.3 0 1 0 10.9 16c-.1 2-.9 3.6-2.4 5h7c-1.5-1.4-2.3-3-2.4-5a4.3 4.3 0 1 0 2.5-6.600A4.2 4.2 0 0 0 12 3z"/>',
  '<path d="M12 2.5 19 12l-7 9.500L5 12z"/>',
  '<path d="M12 21C6 16 3 12.5 3 8.800A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 9 1.800C21 12.5 18 16 12 21z"/>',
  '<path d="M12 2.500C8 7.5 3.5 10 3.5 14a4.2 4.2 0 0 0 7.2 2.900c-.2 1.7-.9 3.1-2.2 4.100h7c-1.3-1-2-2.4-2.2-4.100A4.2 4.2 0 0 0 20.5 14c0-4-4.5-6.5-8.5-11.500z"/>',
];
const ROTULO = { T: '10', J: 'J', Q: 'Q', K: 'K', A: 'A' };
/** Carta em HTML. Sem argumento, o verso. */
export function cartaHTML(c, cls = '') {
  if (c === undefined || c === null) return `<span class="carta verso ${cls}"><span class="sr">carta fechada</span></span>`;
  const v = VALORES[c >> 2];
  return `<span class="carta ${CORES[c & 3]} ${cls}"><span class="sr">${nomeDaCarta(c)}</span><b aria-hidden="true">${ROTULO[v] || v}</b><svg viewBox="0 0 24 24" aria-hidden="true">${DESENHOS[c & 3]}</svg></span>`;
}
export const cartasHTML = (lista, cls = '') => `<span class="cartas ${cls}">${lista.map((c) => cartaHTML(c)).join('')}</span>`;
