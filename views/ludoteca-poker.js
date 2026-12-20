// Jogar poker: mesa simulada de Texas Hold'em contra adversários do computador, histórico e revisão das decisões.
// Fichas virtuais gratuitas, sem compra, prêmio nem troca. Como no xadrez, a mesa vive no módulo e a tela se liga a ela.
import { esc, fmtData, link, novoId, toast } from '../ui.js';
import { avisoDeGravacao, gravarEscola, ler } from '../ludoteca/armazem.js';
import { adicionarErroDePartida } from '../ludoteca/progresso.js';
import { cartaHTML, cartasHTML, descrever, forca } from '../ludoteca/poker/cartas.js';
import { acoesLegais, agir, criarMesa, NOMES_RUA, novaMao, pote, visaoDe } from '../ludoteca/poker/mesa.js';
import { adversarios, decidir, DIFICULDADES, PERFIS } from '../ludoteca/poker/adversarios.js';
import { analisarDecisao, exercicioDaDecisao, fotografar, somarEstatisticas, TEMAS } from '../ludoteca/poker/analise.js';

const PAUSA = 750, PAUSA_RAPIDA = 180; // ms entre ações dos adversários; rápida depois que o estudante desiste
const migalha = (...resto) => `<nav class="migalha" aria-label="Você está em">${[link('ludoteca', 'Ludoteca'), link('ludoteca-poker', 'Poker'), ...resto].join(' / ')}</nav>`;
const abas = (atual) => `<nav class="abas-mapa" aria-label="Jogar">${[['jogar', 'Nova mesa'], ['historico', 'Histórico']].map(([id, n]) => `<a href="#ludoteca-poker.${id}"${id === atual ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`;
const aviso = () => (avisoDeGravacao() ? `<div class="aviso" role="alert">${esc(avisoDeGravacao())}</div>` : '');
const fichas = (n) => n.toLocaleString('pt-BR');
const comSinal = (n) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${fichas(Math.abs(n))}`;

/* ---------- Mesa em curso ---------- */
let sessao = null; // { mesa, dificuldade, decisoes, vista, relogio }
const emVista = (s) => Boolean(s.vista?.root.isConnected);
const salvar = (s) => gravarEscola('poker', (e) => ({ ...e, emCurso: { mesa: s.mesa, dificuldade: s.dificuldade, decisoes: s.decisoes } }));
const nome = (mesa, i) => (i === 0 ? 'Você' : mesa.jogadores[i].nome);

/** Frase de uma ação do registro, com a pessoa certa: "Você paga", "Inês paga". */
function frase(mesa, r) {
  const q = r.tipo === 'rua' ? '' : nome(mesa, r.i), tudo = r.allin ? ', com todas as fichas' : '';
  return { blind: () => `${q} põe ${fichas(r.valor)} de blind.`, desistir: () => `${q} desiste.`, passar: () => `${q} passa.`, pagar: () => `${q} paga ${fichas(r.valor)}${tudo}.`,
    apostar: () => `${q} aposta ${fichas(r.ate)}${tudo}.`, aumentar: () => `${q} aumenta para ${fichas(r.ate)}${tudo}.`, recompra: () => `${q} recebe fichas novas, de graça.`, rua: () => `${NOMES_RUA[r.rua]}.` }[r.tipo]();
}
function comecarMao(s) {
  s.mesa = novaMao(s.mesa);
  s.decisoes = [];
  seguir(s);
}
/** Grava, atualiza a tela e, se for a vez de um adversário, agenda a ação dele. */
function seguir(s) {
  clearTimeout(s.relogio);
  if (s.mesa.fase === 'fim') { concluirMao(s); return; }
  salvar(s);
  s.vista?.atualizar();
  if (s.mesa.vez === 0) return;
  s.relogio = setTimeout(() => {
    if (!emVista(s) || s !== sessao) return; // a mesa espera a volta do estudante
    const i = s.mesa.vez;
    s.mesa = agir(s.mesa, decidir(visaoDe(s.mesa, i), s.mesa.jogadores[i].perfil, s.dificuldade));
    seguir(s);
  }, s.mesa.jogadores[0].desistiu ? PAUSA_RAPIDA : PAUSA);
}
function concluirMao(s) {
  const analises = s.decisoes.map((f) => analisarDecisao(f));
  const decisoes = s.decisoes.map((f, i) => ({ ...f, analise: analises[i] }));
  s.ultima = { id: novoId('p'), data: Date.now(), dificuldade: s.dificuldade, saldo: s.mesa.resultado.saldo[0], visao: visaoDe(s.mesa, 0), decisoes, temas: [...new Set(analises.map((a) => a.tema).filter(Boolean))] };
  const { mesa, ultima } = s;
  gravarEscola('poker', (e) => ({ ...e, emCurso: { mesa, dificuldade: s.dificuldade, decisoes: [], ultima: ultima.id }, totais: somarEstatisticas(e.totais, mesa), historico: [...e.historico, ultima] }));
  s.vista?.atualizar();
}
function minhaAcao(s, acao) {
  if (s.mesa.fase !== 'jogo' || s.mesa.vez !== 0) return;
  const foto = fotografar(visaoDe(s.mesa, 0), acao);
  s.mesa = agir(s.mesa, acao);
  s.decisoes = [...s.decisoes, foto];
  seguir(s);
}

/* ---------- Nova mesa ---------- */
function jogar(e) {
  return `<header class="cab">${migalha('Jogar')}<h1>Nova mesa</h1><p class="sub">Texas Hold’em sem limite contra o computador. As fichas são só contagem de jogo: não se compram, não valem prêmio e voltam de graça quando acabam.</p></header>${abas('jogar')}${aviso()}
  ${e.emCurso ? `<div class="vazio"><p>Há uma mesa aberta, na mão ${e.emCurso.mesa.numero}, com ${fichas(e.emCurso.mesa.jogadores[0].fichas)} fichas suas.</p><p class="saidas">${link('ludoteca-poker.mesa', 'Voltar à mesa', 'btn primario')}</p></div>` : ''}
  <form class="lud-config"><div><fieldset><legend>Adversários na mesa</legend>${[1, 2, 3, 4, 5].map((n) => `<label class="opcao"><input type="radio" name="quantos" value="${n}"${n === 3 ? ' checked' : ''}> <span>${n}${n === 1 ? ' (um contra um)' : ''}</span></label>`).join('')}</fieldset>
    <fieldset><legend>Dificuldade</legend>${Object.entries(DIFICULDADES).map(([id, d], i) => `<label class="opcao"><input type="radio" name="dificuldade" value="${id}"${i ? '' : ' checked'}> <span><strong>${d.nome}</strong><br><span class="meta">${d.descricao}</span></span></label>`).join('')}</fieldset></div>
    <div><fieldset><legend>Comportamento</legend><label class="opcao"><input type="radio" name="perfil" value="variado" checked> <span><strong>Variado</strong><br><span class="meta">Cada adversário joga de um modo; descobri-lo faz parte do exercício.</span></span></label>${Object.entries(PERFIS).map(([id, p]) => `<label class="opcao"><input type="radio" name="perfil" value="${id}"> <span><strong>${p.nome}</strong><br><span class="meta">${p.descricao}</span></span></label>`).join('')}</fieldset>
    <p class="saidas"><button type="submit" class="btn primario grande">Sentar à mesa</button></p></div></form>
  <details class="lud-regras"><summary>Regras da mesa</summary><ul><li>Blinds de 10 e 20; cada jogador começa com 2.000 fichas.</li><li>Vale a melhor mão de cinco cartas entre as duas suas e as cinco da mesa.</li><li>O aumento mínimo é igual ao último aumento; não há limite máximo além das próprias fichas.</li><li>Um all-in menor do que o aumento mínimo não reabre as apostas a quem já falou.</li><li>Quem tem menos fichas disputa só o que cobriu; o resto forma potes paralelos.</li><li>Empates dividem o pote. A ficha que sobra vai ao primeiro à esquerda do botão.</li></ul><p>${link('ludoteca-poker.aula.p-ruas', 'Aula: o andamento de uma mão')}</p></details>`;
}
jogar.ligar = (root, ctx) => root.querySelector('form').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const f = new FormData(ev.target), emCurso = ler().poker.emCurso;
  if (emCurso?.mesa.fase === 'jogo' && !confirm('A mão em andamento será abandonada. Abrir outra mesa?')) return;
  const jogadores = [{ id: 'eu', nome: 'Você' }, ...adversarios(Number(f.get('quantos')), f.get('perfil'))];
  clearTimeout(sessao?.relogio);
  sessao = { mesa: criarMesa({ jogadores, botao: Math.floor(Math.random() * jogadores.length) }), dificuldade: Number(f.get('dificuldade')), decisoes: [], vista: null };
  comecarMao(sessao);
  ctx.nav('ludoteca-poker.mesa');
});

/* ---------- Mesa ---------- */
function ultimaAcao(mesa, i) {
  const inicioDaRua = mesa.registro.findLastIndex((r) => r.tipo === 'rua');
  const r = mesa.registro.slice(inicioDaRua + 1).findLast((x) => x.i === i && x.tipo !== 'recompra');
  return r ? { blind: 'blind', desistir: 'desistiu', passar: 'passou', pagar: 'pagou', apostar: 'apostou', aumentar: 'aumentou' }[r.tipo] : '';
}
function assentoHTML(v, i) {
  const j = v.jogadores[i], fim = v.fase === 'fim', ganhou = fim && v.resultado.ganhos[i] > 0;
  const classes = ['assento', i === 0 && 'meu', j.desistiu && 'fora', v.vez === i && 'vez', ganhou && 'venceu'].filter(Boolean).join(' ');
  return `<li class="${classes}"><p class="assento-nome">${esc(nome(v, i))}${v.botao === i ? ' <abbr title="Botão: fala por último depois do flop">B</abbr>' : ''}</p>
    ${j.desistiu && i !== 0 ? '<span class="cartas"></span>' : cartasHTML(j.cartas)}
    <p class="assento-fichas">${fichas(j.fichas)} <span class="sr">fichas</span></p>
    <p class="assento-acao">${fim ? (ganhou ? `ganha ${fichas(v.resultado.ganhos[i])}` : '') : `${ultimaAcao(v, i)}${j.aposta && !j.desistiu ? ` ${fichas(j.aposta)}` : ''}`}</p>${fim && v.resultado.maos[i] ? `<p class="assento-mao">${esc(v.resultado.maos[i])}</p>` : ''}</li>`;
}
function acoesHTML(v) {
  const l = acoesLegais(v), total = pote(v);
  // atalhos: fração do pote depois de pagar, dentro do permitido
  const alvo = (f) => Math.max(l.min, Math.min(l.max, Math.round((v.apostaAtual + (total + l.aPagar) * f) / v.sb) * v.sb));
  return `<div class="lud-acoes"><p class="saidas">${l.passar ? '<button type="button" class="btn primario" data-acao="passar">Passar</button>' : `<button type="button" class="btn primario" data-acao="pagar">Pagar ${fichas(l.aPagar)}</button>`}<button type="button" class="btn" data-acao="desistir">Desistir</button></p>
    ${l.podeAumentar ? `<form class="lud-aumento"><label class="campo"><span>${l.aposta ? 'Apostar' : 'Aumentar para'} (de ${fichas(l.min)} a ${fichas(l.max)})</span><input type="number" name="ate" inputmode="numeric" min="${l.min}" max="${l.max}" step="1" value="${alvo(.5)}" required></label>
      <p class="saidas">${[['½ pote', alvo(.5)], ['Pote', alvo(1)], ['Tudo', l.max]].map(([r, n]) => `<button type="button" class="btn pequeno" data-ate="${n}">${r}</button>`).join('')}<button type="submit" class="btn">${l.aposta ? 'Apostar' : 'Aumentar'}</button></p></form>` : ''}</div>`;
}
function fimHTML(s) {
  const { mesa, ultima } = s, saldo = mesa.resultado.saldo[0];
  const vencedores = [...new Set(mesa.resultado.potes.flatMap((p) => p.vencedores))].map((i) => nome(mesa, i));
  const duvidas = ultima?.decisoes.filter((d) => d.analise.tema).length || 0;
  return `<div class="lud-fim"><p><strong>${vencedores.length > 1 ? `${vencedores.join(' e ')} dividem` : `${vencedores[0]} ${vencedores[0] === 'Você' ? 'ganha' : 'leva'}`} o pote.</strong> Seu saldo na mão: ${comSinal(saldo)}.</p>
    ${ultima?.decisoes.length ? `<p class="meta">${duvidas ? `${duvidas === 1 ? 'Uma decisão merece' : `${duvidas} decisões merecem`} revisão.` : 'Nenhuma decisão destoou do preço e da posição.'}</p>` : ''}
    <p class="saidas"><button type="button" class="btn primario" data-proxima>Próxima mão</button>${ultima?.decisoes.length ? link(`ludoteca-poker.mao.${ultima.id}`, 'Rever as decisões', 'btn') : ''}${link('ludoteca-poker.historico', 'Encerrar')}</p></div>`;
}
function telaMesa(e) {
  // a mesa guardada por outra aba ou por um backup importado vale mais do que a da memória
  if (!sessao || (e.emCurso && (e.emCurso.mesa.numero !== sessao.mesa.numero || e.emCurso.mesa.jogadores.length !== sessao.mesa.jogadores.length))) {
    sessao = e.emCurso ? { ...e.emCurso, vista: null, ultima: e.historico.find((h) => h.id === e.emCurso.ultima) } : null;
  }
  if (!sessao || !e.emCurso) return `<header class="cab">${migalha('Jogar')}<h1>Mesa</h1></header><p class="estado-vazio">Nenhuma mesa aberta. ${link('ludoteca-poker.jogar', 'Abrir uma')}</p>`;
  return `<header class="cab cab-jogo">${migalha('Jogar')}<h1>Mesa</h1></header>${aviso()}
  <div class="lud-mesa"><ul class="assentos" data-assentos aria-label="Adversários"></ul>
    <div class="lud-centro"><div data-comunitarias></div><p data-pote></p></div>
    <ul class="assentos" data-meu aria-label="Você"></ul></div>
  <p class="lud-estado" role="status" data-estado></p><div data-painel></div>
  <details class="lud-registro"><summary>Registro da mão</summary><ol data-registro></ol></details>
  <details><summary>Quem está à mesa</summary><ul>${sessao.mesa.jogadores.slice(1).map((j) => `<li><strong>${esc(j.nome)}</strong>: ${PERFIS[j.perfil].nome.toLowerCase()}. ${PERFIS[j.perfil].descricao}</li>`).join('')}</ul></details>`;
}
telaMesa.ligar = (root) => {
  const s = sessao;
  if (!s || !root.querySelector('[data-assentos]')) return;
  const $ = (q) => root.querySelector(q);
  s.vista = { root, atualizar() {
    const v = visaoDe(s.mesa, 0), minha = v.fase === 'jogo' && v.vez === 0, fim = v.fase === 'fim';
    $('[data-assentos]').innerHTML = v.jogadores.map((_, i) => (i ? assentoHTML(v, i) : '')).join('');
    $('[data-meu]').innerHTML = assentoHTML(v, 0);
    $('[data-comunitarias]').innerHTML = `<span class="cartas">${Array.from({ length: 5 }, (_, i) => (i < v.comunitarias.length ? cartaHTML(v.comunitarias[i]) : '<span class="carta vaga" aria-hidden="true"></span>')).join('')}</span>`;
    const minhaMao = v.comunitarias.length && !v.jogadores[0].desistiu ? ` · Você tem ${descrever(forca([...v.jogadores[0].cartas, ...v.comunitarias])).toLowerCase()}` : '';
    $('[data-pote]').innerHTML = `${NOMES_RUA[v.rua]} · Pote <strong>${fichas(pote(v))}</strong>${minhaMao}`;
    const ultimo = v.registro.at(-1);
    $('[data-estado]').textContent = fim ? '' : `${ultimo ? frase(v, ultimo) : ''} ${minha ? 'Sua vez.' : `${nome(v, v.vez)} está decidindo.`}`;
    $('[data-registro]').innerHTML = v.registro.map((r) => `<li${r.tipo === 'rua' ? ' class="rua"' : ''}>${esc(frase(v, r))}${r.cartas ? ` ${cartasHTML(r.cartas)}` : ''}</li>`).join('');
    const tinhaFoco = $('[data-painel]').contains(document.activeElement);
    $('[data-painel]').innerHTML = minha ? acoesHTML(v) : fim ? fimHTML(s) : '<div class="lud-acoes lud-espera" aria-hidden="true"></div>';
    if (minha || fim) { if (tinhaFoco || s.focar) $('[data-painel] .btn.primario')?.focus({ preventScroll: true }); s.focar = false; } else if (tinhaFoco) s.focar = true;
  } };
  $('[data-painel]').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-acao], [data-ate], [data-proxima]');
    if (!b) return;
    if (b.dataset.ate) { $('[name="ate"]').value = b.dataset.ate; return; }
    if ('proxima' in b.dataset) { comecarMao(s); return; }
    if (b.dataset.acao === 'desistir' && acoesLegais(s.mesa).passar && !confirm('Não há nada a pagar: você pode passar de graça. Desistir mesmo assim?')) return;
    minhaAcao(s, { tipo: b.dataset.acao });
  });
  $('[data-painel]').addEventListener('submit', (ev) => {
    ev.preventDefault();
    minhaAcao(s, { tipo: 'aumentar', ate: Number(new FormData(ev.target).get('ate')) });
  });
  if (s.mesa.fase === 'jogo') seguir(s); else s.vista.atualizar();
};

/* ---------- Histórico e estatísticas ---------- */
const porcento = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : '—');
function historico(e) {
  const t = e.totais;
  return `<header class="cab">${migalha('Jogar')}<h1>Histórico de mãos</h1><p class="sub">Para rever decisões, não para contar ganhos. Não altera notas nem o percurso das aulas.</p></header>${abas('historico')}${aviso()}
  ${t.maos ? `<div class="balanco"><dl><div><dt>mãos jogadas</dt><dd>${fichas(t.maos)}</dd></div><div><dt>entra no pote</dt><dd>${porcento(t.entradas, t.maos)}</dd></div><div><dt>aumenta antes do flop</dt><dd>${porcento(t.aumentos, t.maos)}</dd></div><div><dt>vence ao mostrar</dt><dd>${porcento(t.mostradasGanhas, t.mostradas)}</dd></div></dl>
    <p class="meta">Saldo acumulado: ${comSinal(Math.round(t.blinds))} big blinds${t.maos < 1000 ? '. Com menos de mil mãos, esse número mede sobretudo a sorte' : ''}. ${link('ludoteca-poker.aula.p-revisao', 'Como ler estas medidas')}</p></div>
  <section><h2>Mãos recentes</h2><div class="tabela-wrap"><table><thead><tr><th>Data</th><th>Suas cartas</th><th>Mesa</th><th>Saldo</th><th>A rever</th><th></th></tr></thead><tbody>${[...e.historico].reverse().slice(0, 100).map((h) => `<tr><td>${fmtData(h.data)}</td><td>${cartasHTML(h.visao.jogadores[0].cartas, 'mini')}</td><td>${h.visao.comunitarias.length ? cartasHTML(h.visao.comunitarias, 'mini') : '—'}</td><td class="num-tab">${comSinal(h.saldo)}</td><td>${h.temas.map((x) => esc(TEMAS[x].nome)).join('; ') || '—'}</td><td>${link(`ludoteca-poker.mao.${h.id}`, 'Rever')}</td></tr>`).join('')}</tbody></table></div></section>` : `<p class="estado-vazio">Nenhuma mão terminada. ${link('ludoteca-poker.jogar', 'Abrir uma mesa')}</p>`}`;
}

/* ---------- Revisão de uma mão ---------- */
const ACOES = { desistir: 'desistiu', passar: 'passou', pagar: 'pagou', aumentar: 'apostou ou aumentou' };
function mao(e, id) {
  const h = e.historico.find((x) => x.id === id);
  if (!h) return `<header class="cab">${migalha(link('ludoteca-poker.historico', 'Histórico'))}<h1>Mão</h1></header><p class="estado-vazio">Esta mão não está mais no histórico.</p>`;
  const v = h.visao;
  return `<header class="cab">${migalha(link('ludoteca-poker.historico', 'Histórico'))}<h1>Revisão da mão</h1><p class="sub">Avalie cada decisão pelo que se sabia na hora, não pelo resultado.</p></header>${aviso()}
  <div class="cartas-exercicio"><figure>${cartasHTML(v.jogadores[0].cartas)}<figcaption>Suas cartas</figcaption></figure>${v.comunitarias.length ? `<figure>${cartasHTML(v.comunitarias)}<figcaption>Mesa</figcaption></figure>` : ''}</div>
  <section><h2>Suas decisões</h2>${h.decisoes.length ? `<ol class="lud-decisoes">${h.decisoes.map((d, i) => {
    const naFila = e.erros.some((x) => x.id === `p-${id}-${i}`);
    return `<li><p class="num">${NOMES_RUA[d.rua]} · pote de ${fichas(d.pote)}${d.aPagar ? ` · ${fichas(d.aPagar)} a pagar` : ''}</p><p>Você <strong>${ACOES[d.acao]}</strong>${d.ate ? ` (${fichas(d.ate)})` : ''}. ${esc(d.analise.texto)}</p>${d.analise.tema ? `<p class="saidas"><span class="chip alerta">${esc(TEMAS[d.analise.tema].nome)}</span>${link(`ludoteca-poker.aula.${TEMAS[d.analise.tema].aula}`, 'Ver a aula')}<button type="button" class="btn pequeno" data-treinar="${i}"${naFila ? ' disabled' : ''}>${naFila ? 'Na revisão' : 'Transformar em exercício'}</button></p>` : ''}</li>`;
  }).join('')}</ol><p class="meta">A chance é estimada por simulação contra as mãos prováveis de cada adversário. É uma aproximação didática, não um cálculo de equilíbrio.</p>` : '<p class="estado-vazio">Você não precisou decidir nesta mão.</p>'}</section>
  <section><h2>O que aconteceu</h2><ol class="lud-registro-lista">${v.registro.map((r) => `<li${r.tipo === 'rua' ? ' class="rua"' : ''}>${esc(frase(v, r))}${r.cartas ? ` ${cartasHTML(r.cartas, 'mini')}` : ''}</li>`).join('')}</ol>
    ${v.resultado.mostra ? `<ul class="lista-curta">${v.jogadores.flatMap((j, i) => (v.resultado.maos[i] ? [`<li>${esc(nome(v, i))}: ${cartasHTML(j.cartas, 'mini')} ${esc(v.resultado.maos[i])}${v.resultado.ganhos[i] ? ` · ganha ${fichas(v.resultado.ganhos[i])}` : ''}</li>`] : [])).join('')}</ul>` : ''}<p>Seu saldo: <strong>${comSinal(h.saldo)}</strong>.</p></section>
  <p class="saidas">${e.emCurso ? link('ludoteca-poker.mesa', 'Voltar à mesa', 'btn primario') : ''}${link('ludoteca-poker.historico', 'Histórico')}</p>`;
}
mao.ligar = (root, ctx, id) => root.addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-treinar]');
  if (!b) return;
  const d = ler().poker.historico.find((x) => x.id === id).decisoes[Number(b.dataset.treinar)];
  gravarEscola('poker', (e) => adicionarErroDePartida(e, { id: `${id}-${b.dataset.treinar}`, aula: TEMAS[d.analise.tema].aula, exercicio: exercicioDaDecisao(d, d.analise) }));
  b.disabled = true;
  b.textContent = 'Na revisão';
  toast('A decisão entrou na Revisão de erros.');
});

export const telas = { jogar, mesa: telaMesa, historico, mao };
