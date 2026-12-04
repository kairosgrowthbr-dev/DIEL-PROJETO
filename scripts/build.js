// Gera o site em site/diel/ a partir de catalogo.json.
//   site/diel/index.html                 -> home (banner + apresentação da loja)
//   site/diel/produtos/index.html        -> todos os produtos, em colunas por categoria
//   site/diel/produto/<slug>/index.html  -> página de cada produto
// Uso: npm run build
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const OUT = path.join(RAIZ, 'site', 'diel');
const FOTOS = path.join(OUT, 'produtos');
const ESPELHO = path.join(RAIZ, 'site', 'berzerk.com.br', 'index.html');
const dados = JSON.parse(fs.readFileSync(path.join(RAIZ, 'catalogo.json'), 'utf8'));
const LOJA = dados.loja || 'Black Dragons';
const fotos = fs.readdirSync(FOTOS).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
// Versão dos assets = hash do conteúdo (mesmo resultado no Windows e no Mac, sem diffs à toa).
const versao = require('crypto').createHash('md5')
  .update(['diel.css', 'diel.js'].map((f) => fs.readFileSync(path.join(OUT, 'assets', f), 'utf8').replace(/\r\n/g, '\n')).join('')).digest('hex').slice(0, 8);

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const valor = (n) => n.toFixed(2).replace('.', ',');
const emOferta = (p) => Number(p.precoDe) > p.preco;
const preco = (p, cls) => {
  const de = Number(p.precoDe) > p.preco ? Number(p.precoDe) : 0;
  const off = de ? Math.round((1 - p.preco / de) * 100) : 0;
  const pz = de ? (cls === 'price' ? `<i class="pz"><s>R$ ${valor(de)}</s></i>` : `<i class="pz">Oferta · de <s>R$ ${valor(de)}</s> por</i>`) : '';
  return `<p class="${cls}${de ? ' promo' : ''}">${pz}${de ? `<em>-${off}%</em>` : ''}<span><small>R$</small>${valor(p.preco)}</span></p>`;
};
const foto = (id) => { const f = fotos.find((n) => n.startsWith(id + '.')); return f ? '/produtos/' + encodeURIComponent(f) : null; };

const produtos = dados.produtos.map((p) => ({ ...p, slug: slug(p.marca + ' ' + p.nome), img: foto(p.id), cat: slug(p.categoria) }));
const cats = dados.categorias.filter((c) => produtos.some((p) => p.categoria === c));
const marcas = [...new Set(produtos.map((p) => p.marca))];
const doCat = (c) => produtos.filter((p) => p.categoria === c);
const zap = (dados.whatsapp || '').replace(/\D/g, '');
const atend = { nome: 'Atendimento', foto: '', ...(dados.atendente || {}) };

const ic = {
  busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  alvo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  escudo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
  tabela: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M12 9v12"/></svg>',
  verif: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 1.8 3-.2.9 2.9 2.5 1.7-1 2.8 1 2.8-2.5 1.7-.9 2.9-3-.2L12 22l-2.4-1.8-3 .2-.9-2.9-2.5-1.7 1-2.8-1-2.8 2.5-1.7.9-2.9 3 .2z"/><path d="m8.5 12 2.4 2.4 4.6-4.8" fill="none" stroke="#0b141a" stroke-width="2"/></svg>',
  enviar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.4 20.4 21 12 3.4 3.6 3.3 10l12.6 2-12.6 2z"/></svg>',
  raio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.4z"/></svg>'
};

const logo = (extra = '') => `<a class="logo" href="/" aria-label="${esc(LOJA)} — início"${extra}><b>${esc(LOJA)}</b><small>Suplementos</small></a>`;

function head(titulo, desc) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#050505">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/diel.css?v=${versao}">
</head>
<body>
<div class="bg" aria-hidden="true"><div class="bg__aura bg__aura--a"></div><div class="bg__aura bg__aura--b"></div><div class="bg__aura bg__aura--c"></div><div class="bg__dots"></div><div class="bg__glow"></div><canvas id="fx"></canvas><div class="bg__vig"></div><div class="bg__grain"></div></div>
<div class="prog" aria-hidden="true"><i></i></div>`;
}

function topo(atual) {
  const lk = (href, txt, id) => `<a href="${href}"${atual === id ? ' aria-current="page"' : ''}>${txt}</a>`;
  return `<header class="hd"><div class="wrap">
  <button class="ib menu-btn" data-menu aria-label="Abrir menu">${ic.menu}</button>
  ${logo()}
  <nav class="nav" aria-label="Principal">${lk('/', 'Início', 'home')}${lk('/produtos/', 'Produtos', 'produtos')}${cats.slice(0, 5).map((c) => `<a href="/produtos/#cat-${slug(c)}">${esc(c)}</a>`).join('')}</nav>
  <div class="hd__act">
    <button class="ib" data-busca-btn aria-label="Buscar produtos">${ic.busca}</button>
    <button class="ib" data-cart aria-label="Abrir carrinho">${ic.sacola}<span class="ct">0</span></button>
  </div>
</div></header>
<div class="mnav" aria-hidden="true"><div class="mnav__bg"></div><div class="mnav__p">
  ${logo()}
  <a class="lk" href="/">Início</a>
  <a class="lk" href="/produtos/">Todos os produtos<span>${produtos.length}</span></a>
  ${cats.map((c) => `<a class="lk" href="/produtos/#cat-${slug(c)}">${esc(c)}<span>${doCat(c).length}</span></a>`).join('')}
</div></div>`;
}

function rodape() {
  return `<footer class="ft"><div class="wrap">
  <div class="ft__g">
    <div>${logo()}<p>Suplementos originais das melhores marcas, para o seu treino e a sua rotina.</p></div>
    <div><h4>Loja</h4><ul>${zap ? `<li><a href="https://wa.me/${zap}" target="_blank" rel="noopener">WhatsApp</a></li>` : ""}<li><a href="/">Início</a></li><li><a href="/produtos/">Todos os produtos</a></li>${cats.slice(0, 2).map((c) => `<li><a href="/produtos/#cat-${slug(c)}">${esc(c)}</a></li>`).join('')}</ul></div>
    <div><h4>Categorias</h4><ul>${cats.slice(2).map((c) => `<li><a href="/produtos/#cat-${slug(c)}">${esc(c)}</a></li>`).join('')}</ul></div>
  </div>
  <div class="ft__b"><span>© ${new Date().getFullYear()} ${esc(LOJA)} Suplementos</span><span>Suplementos alimentares não substituem uma alimentação equilibrada.</span></div>
  ${dados.credito ? (() => { const [n1, ...n2] = dados.credito.nome.split(' '); return `<div class="ft__dev"><a class="dev3" href="${esc(dados.credito.url)}" target="_blank" rel="noopener" aria-label="Desenvolvido por ${esc(dados.credito.nome)}"><span class="dev3__por">Desenvolvido por</span><span class="dev3__mk"><img src="${dados.credito.logo}" alt="" width="18" height="22" loading="lazy"><span class="dev3__nm"><b>${esc(n1)}</b>${n2.length ? `<small>${esc(n2.join(' '))}</small>` : ''}</span></span></a></div>`; })() : ''}
</div></footer>
<aside class="cart" aria-label="Carrinho"><div class="cart__bg"></div><div class="cart__p">
  <div class="cart__h"><div><h3>Seu carrinho</h3><small class="cart__n">0 itens</small></div><button class="ib" data-close aria-label="Fechar carrinho">${ic.x}</button></div>
  <div class="cart__l"></div>
  <div class="cart__f">
    <div class="cart__sub"><span>Subtotal</span><span class="cart__subv">R$ 0,00</span></div>
    <div class="cart__tot"><span>Total</span><b>R$ 0,00</b></div>
    ${dados.whatsapp
      ? `<a class="btn btn--zap" id="finalizar" target="_blank" rel="noopener" aria-disabled="true">${ic.zap} Finalizar pelo WhatsApp</a><p class="note">Seu pedido vai pronto para o WhatsApp${atend.nome ? ' do ' + esc(atend.nome) : ''}.</p>`
      : `<a class="btn" id="finalizar" aria-disabled="true">Finalizar pedido</a><p class="note">Pedido online em breve.</p>`}
    <button class="btn btn--ghost" data-close>Continuar comprando</button>
  </div>
</div></aside>
<div class="toast" role="status" aria-live="polite"></div>
${zap ? `<div class="wz">
  <div class="wz__win" role="dialog" aria-label="Conversa com ${esc(atend.nome)} no WhatsApp">
    <div class="wz__h"><img src="${atend.foto}" alt="" width="42" height="42"><div><b>${esc(atend.nome)} · ${esc(LOJA)} ${ic.verif}</b><small>online</small></div><button class="wz__x" aria-label="Fechar conversa">×</button></div>
    <div class="wz__b" aria-live="polite"><span class="wz__day">HOJE</span></div>
    <div class="wz__q"></div>
    <form class="wz__f"><input type="text" placeholder="Digite uma mensagem" aria-label="Mensagem" autocomplete="off"><button type="submit" aria-label="Enviar">${ic.enviar}</button></form>
  </div>
  <div class="wz__peek" role="button" tabindex="0"><b>${esc(atend.nome)} · ${esc(LOJA)}</b><span></span><button type="button" aria-label="Dispensar">×</button></div>
  <button class="wz__btn" aria-label="Conversar com ${esc(atend.nome)} no WhatsApp">${ic.zap}<span class="wz__n">1</span></button>
  <span class="wz__ico" hidden>${ic.zap}</span>
</div>` : ''}`;
}

function scripts(extra) {
  const D = { loja: LOJA, whatsapp: zap, atendente: atend.nome, foto: atend.foto, ...extra };
  return `<script>window.DIEL=${JSON.stringify(D).replace(/</g, '\\u003c')}</script>
<script src="/assets/diel.js?v=${versao}" defer></script>
</body>
</html>`;
}

function card(p) {
  const busca = [p.nome, p.marca, p.categoria, p.info, p.sabores, p.detalhe?.objetivo].join(' ');
  return `<a class="card rv" href="/produto/${p.slug}/" data-cat="${p.cat}" data-preco="${p.preco}" data-nome="${esc(p.nome)}" data-busca="${esc(busca)}">
  <div class="card__in">
    <div class="card__img">${emOferta(p) ? `<span class="card__off">${ic.raio}Oferta</span>` : ''}${p.img ? `<img src="${p.img}" alt="${esc(p.marca + ' ' + p.nome + ' ' + p.tamanho)}" loading="lazy" width="800" height="800">` : `<span class="card__ph">${esc(p.marca)}</span>`}</div>
    <div class="card__tx">
      <p class="card__br">${esc(p.marca)}<em>${esc(p.tamanho)}</em></p>
      <h3 class="card__nm">${esc(p.nome)}</h3>
      ${p.info ? `<p class="card__if">${esc(p.info)}</p>` : ''}
      <div class="card__ft">${preco(p, 'price')}<span class="card__go" aria-hidden="true">${ic.seta}</span></div>
    </div>
  </div>
</a>`;
}

// ---------- banner do topo: só o primeiro slide do slider antigo ----------
function fechaTag(s, i, tag) {
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g');
  re.lastIndex = i; let n = 0, m;
  while ((m = re.exec(s))) { n += m[0][1] === '/' ? -1 : 1; if (n === 0) return m.index + m[0].length; }
  return -1;
}
function banner() {
  if (!fs.existsSync(ESPELHO)) return '';
  const h = fs.readFileSync(ESPELHO, 'utf8');
  const a = h.indexOf('<section id="shopify-section-template--28389308170408__home_banner_slider');
  const b = h.indexOf('<div id="shopify-section-template--28389308170408__bw_prazo');
  if (a < 0 || b < a) return '';
  let s = h.slice(a, b);
  // remove do 2º slide em diante, as setas e as bolinhas
  const slides = []; let k = -1;
  while ((k = s.indexOf('<div class="combo-slide"', k + 1)) > -1) slides.push(k);
  if (slides.length > 1) s = s.slice(0, slides[1]) + s.slice(fechaTag(s, slides[slides.length - 1], 'div'));
  for (const sel of ['<button class="combo-nav', '<div class="combo-dots"']) {
    let i; while ((i = s.indexOf(sel)) > -1) s = s.slice(0, i) + s.slice(fechaTag(s, i, sel.includes('button') ? 'button' : 'div'));
  }
  return s.replace('data-hbs-slider', 'data-hbs-off').replace(/data-autoplay="\d+"/, 'data-autoplay="0"')
    .replace(/https?:\/\/(www\.)?berzerk\.com\.br\//g, '/')
    .replace(/\/\/(www\.)?berzerk\.com\.br\//g, '/')
    .replace(/href="\/(black|collections\/[^"]*)"/g, 'href="/produtos/"')
    .replace(/\bBerzerk\b/gi, LOJA);
}

// ---------- bloco "Tem dúvida?" com WhatsApp (produtos) ----------
function ajuda(msg) {
  if (!zap) return '';
  return `<div class="help rv">
  ${atend.foto ? `<div class="help__av"><img src="${atend.foto}" alt="" width="314" height="381" loading="lazy"><i aria-hidden="true"></i></div>` : ''}
  <div class="help__tx"><h3>Tem dúvida? Precisa de ajuda?</h3><p>Chame a ${esc(LOJA)} agora mesmo. ${atend.nome ? `O ${esc(atend.nome)} responde` : 'A gente responde'} no WhatsApp e te ajuda a escolher.</p></div>
  <div class="help__b"><a class="btn btn--zap" href="https://wa.me/${zap}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ic.zap} Chamar no WhatsApp</a>${atend.nome ? `<button type="button" class="btn btn--ghost" data-wz-open>Conversar com o ${esc(atend.nome)}</button>` : ''}</div>
</div>`;
}

// ---------- faixa animada entre o banner e a apresentação (textos em catalogo.json -> "faixa") ----------
function faixa(itens = dados.faixa || [], extra = '', vezes = 4) {
  if (!itens.length) return '';
  const um = itens.map((t) => `<span>${esc(t)}</span>`).join('');
  return `<div class="ponte${extra}"><div class="tk" role="marquee" aria-label="${esc(itens.join(' · '))}"><div class="tk__trk">${um.repeat(vezes)}</div></div></div>`;
}

// ---------- home: apresentação ----------
const destaque = ['01-whey-max', '10-creatina-max', '08-crack-demons', '04-mass-titanium', '06-thermo-flame', '21-omega3-oficialfarma']
  .map((id) => produtos.find((p) => p.id === id)).filter((p) => p && p.img);
const anel = destaque.map((p, i) => `<a class="ring__it" href="/produto/${p.slug}/" style="--i:${i}" aria-label="${esc(p.marca + ' ' + p.nome)}"><img src="${p.img}" alt="" width="800" height="800"></a>`).join('');
const tiles = cats.map((c, i) => {
  const ps = doCat(c), capa = ps.find((p) => p.img), min = Math.min(...ps.map((p) => p.preco));
  return `<a class="tile rv" href="/produtos/#cat-${slug(c)}"><div class="tile__in">
    <div class="tile__img">${capa ? `<img src="${capa.img}" alt="" loading="lazy" width="800" height="800">` : ''}</div>
    <div class="tile__tx"><small>${ps.length} ${ps.length > 1 ? 'produtos' : 'produto'}</small><b>${esc(c)}</b><span>a partir de <strong>R$ ${valor(min)}</strong></span></div>
    <span class="tile__go" aria-hidden="true">${ic.seta}</span>
    <span class="tile__shine" aria-hidden="true"></span>
  </div></a>`;
}).join('');

const porId = (id) => produtos.find((p) => p.id === id && p.img);
const fan = ['03-whey-hd-blackskull', '08-crack-demons', '05-dark-mass', '01-whey-max', '06-thermo-flame'].map(porId).filter(Boolean)
  .map((p, i, a) => `<span class="fan__it" style="--i:${i - (a.length - 1) / 2};--ay:${Math.abs(i - (a.length - 1) / 2)};--z:${a.length - Math.abs(i - (a.length - 1) / 2) * 2}"><img src="${p.img}" alt="" loading="lazy" width="800" height="800"></span>`).join('');
const wheyRef = porId('01-whey-max') || produtos.find((p) => p.img && p.detalhe && p.detalhe.tabela);
const objetivos = [
  { nome: 'Ganhar massa', cat: 'whey-protein', frase: 'Ver whey e hipercalóricos', ids: ['01-whey-max', '04-mass-titanium', '10-creatina-max'] },
  { nome: 'Energia', cat: 'pre-treino', frase: 'Ver pré-treinos', ids: ['08-crack-demons', '09-horus-max', '07-cafeina-oficialfarma'] },
  { nome: 'Definição', cat: 'termogenico', frase: 'Ver termogênicos', ids: ['06-thermo-flame', '03-whey-hd-blackskull', '07-cafeina-oficialfarma'] },
  { nome: 'Saúde', cat: 'saude-e-vitaminas', frase: 'Ver saúde e vitaminas', ids: ['21-omega3-oficialfarma', '24-vitaminas-oficialfarma', '14-colageno-darklab'] }
].map((o) => ({ ...o, itens: o.ids.map(porId).filter(Boolean) }));

const home = `${head(`${LOJA} Suplementos`, dados.subtitulo)}
${topo('home')}
<main>
<div class="hero-slot">${banner()}</div>
${faixa()}

<section class="intro"><div class="wrap intro__g">
  <div class="intro__tx">
    <p class="eyebrow rv">${esc(LOJA)} · Suplementos</p>
    ${dados.promo ? `<p class="promo-pill rv">${ic.raio}${esc(dados.promo.titulo)}: ${esc((dados.promo.texto || '').toLowerCase())}</p>` : ''}
    <h1 class="h3d rv"><em>Força</em> para o seu treino.<br><span><em class="vinho">Resultado</em> na sua rotina.</span></h1>
    <p class="lead rv">Whey, creatina, pré-treino, vitaminas e acessórios das marcas que você já confia. Tudo num só lugar, com tabela nutricional e modo de uso de cada produto.</p>
    <div class="cta rv"><a class="btn" href="/produtos/">Conhecer os produtos ${ic.seta}</a><a class="btn btn--ghost" href="#categorias">Ver categorias</a></div>
    <ul class="stats rv"><li><b>${produtos.length}</b><span>produtos</span></li><li><b>${cats.length}</b><span>categorias</span></li><li><b>${marcas.length}</b><span>marcas</span></li></ul>
  </div>
  <div class="ring-wrap" aria-label="Produtos em destaque"><div class="ring" style="--n:${destaque.length}">${anel}</div><div class="ring__floor"></div><canvas class="raios" aria-hidden="true"></canvas></div>
</div></section>

<section class="why"><div class="wrap">
  <div class="sec-h"><div><p class="eyebrow">Por que ${esc(LOJA)}</p><h2 class="h3d h3d--md">Mais que suplemento. <span>Orientação.</span></h2></div></div>
  <div class="bento">
    <article class="bx bx--marcas rv">
      <div class="bx__tx"><span class="bx__ic">${ic.escudo}</span><h3>Marcas originais</h3><p>${esc(marcas.slice(0, 4).join(', '))} e mais. As marcas que dominam as academias, num só lugar.</p>
        <ul class="bx__chips">${marcas.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></div>
      <div class="fan" aria-hidden="true">${fan}</div>
    </article>
    <article class="bx bx--tabela rv">
      <div class="bx__tx"><span class="bx__ic">${ic.tabela}</span><h3>Tudo explicado</h3><p>Cada produto com tabela nutricional, objetivo e modo de uso. Você sabe exatamente o que está tomando.</p>
        <a class="bx__lk" href="/produto/${wheyRef.slug}/">Ver a tabela completa ${ic.seta}</a></div>
      <div class="scan">
        <div class="scan__h"><img src="${wheyRef.img}" alt="" width="800" height="800"><div><small>${esc(wheyRef.marca)}</small><b>${esc(wheyRef.nome)}</b><span>Porção de ${esc(wheyRef.detalhe.porcao)}</span></div></div>
        <table class="scan__t">${wheyRef.detalhe.tabela.map((r) => { const n = parseFloat(String(r[1]).replace(',', '.')); const un = String(r[1]).replace(/^[\d.,]+\s*/, ''); return `<tr><td>${esc(r[0])}</td><td><b data-n="${n}" data-d="${String(r[1]).includes(',') ? 1 : 0}">0</b>${esc(un ? (un.startsWith('k') ? ' ' + un : un) : '')}</td><td>${esc(r[2])}</td></tr>`; }).join('')}</table>
        <span class="scan__laser" aria-hidden="true"></span>
      </div>
    </article>
    <article class="bx bx--obj rv">
      <div class="bx__tx"><span class="bx__ic">${ic.raio}</span><h3>Para cada objetivo</h3><p>Escolha o seu e veja o que combina com ele.</p></div>
      <div class="obj">
        <div class="obj__tabs" role="tablist">${objetivos.map((o, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-o="${i}">${esc(o.nome)}</button>`).join('')}</div>
        ${objetivos.map((o, i) => `<div class="obj__p${i === 0 ? ' on' : ''}" data-o="${i}">
          <div class="obj__cards">${o.itens.map((p, k) => `<a class="obj__c" href="/produto/${p.slug}/" style="--k:${k}"><img src="${p.img}" alt="${esc(p.marca + ' ' + p.nome)}" loading="lazy" width="800" height="800"><span>${esc(p.nome)}</span></a>`).join('')}</div>
          <a class="bx__lk" href="/produtos/#cat-${o.cat}">${esc(o.frase)} ${ic.seta}</a>
        </div>`).join('')}
      </div>
    </article>
  </div>
</div></section>

<section class="cats" id="categorias"><div class="wrap">
  <div class="sec-h"><div><p class="eyebrow">Categorias</p><h2 class="h3d h3d--md">Escolha o seu objetivo</h2></div><a class="btn btn--ghost btn--sm" href="/produtos/">Ver tudo ${ic.seta}</a></div>
  <div class="tiles">${tiles}</div>
</div></section>

${zap && atend.foto ? `<section class="ceo"><div class="wrap ceo__g">
  <div class="ceo__foto rv"><div class="ceo__frame"><img src="${atend.foto}" alt="${esc(atend.nome)}, ${esc(atend.cargo || 'CEO')} da ${esc(LOJA)}" loading="lazy" width="314" height="381"><span class="ceo__on"><i></i> online agora</span></div><div class="ceo__ring" aria-hidden="true"></div><div class="ceo__orb" aria-hidden="true"></div><div class="ceo__orb2" aria-hidden="true"></div></div>
  <div class="ceo__tx">
    <p class="eyebrow rv">${esc(atend.cargo || 'CEO')} da ${esc(LOJA)}</p>
    <h2 class="h3d h3d--md rv">Fale direto com o <em>${esc(atend.nome)}</em>.</h2>
    <p class="lead rv">Ficou na dúvida entre um whey e outro? Não sabe qual pré-treino aguenta? Chama o ${esc(atend.nome)}: ele te responde no WhatsApp e monta com você o stack certo para o seu objetivo.</p>
    <div class="cta rv"><button type="button" class="btn btn--zap" data-wz-open>${ic.zap} Conversar com o ${esc(atend.nome)} agora</button><a class="btn btn--ghost" href="/produtos/">Ver produtos</a></div>
  </div>
</div></section>` : ''}

<section class="band"><div class="wrap band__in rv">
  <div><h2 class="h3d h3d--md">Pronto para evoluir?</h2><p>${produtos.length} produtos separados por categoria, com preço e detalhes.</p></div>
  <a class="btn" href="/produtos/">Ir para os produtos ${ic.seta}</a>
</div></section>
</main>
${rodape()}
${scripts({ pagina: 'home' })}`;
fs.writeFileSync(path.join(OUT, 'index.html'), home);

// ---------- página de produtos (colunas: categorias | produtos) ----------
const secoes = cats.map((c) => {
  const ps = doCat(c);
  return `<section class="pcat" id="cat-${slug(c)}" data-cat="${slug(c)}">
  <div class="pcat__h"><h2>${esc(c)}</h2><span>${ps.length} ${ps.length > 1 ? 'produtos' : 'produto'}</span></div>
  <div class="grid">${ps.map(card).join('\n')}</div>
</section>`;
}).join('\n');
const lateral = [['*', 'Todos', produtos.length], ...cats.map((c) => [slug(c), c, doCat(c).length])]
  .map(([f, n, q], i) => `<button type="button" class="side__it${i === 0 ? ' on' : ''}" data-f="${f}"><span>${esc(n)}</span><i>${q}</i></button>`).join('');

const pagProdutos = `${head(`Produtos | ${LOJA} Suplementos`, `Todos os suplementos da ${LOJA}, por categoria.`)}
${topo('produtos')}
<main class="pp">
  <div class="wrap">
    <div class="pp__h">
      <div><nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><b>Produtos</b></nav><h1 class="h3d h3d--md">Produtos</h1><p class="lead"><span id="contagem">${produtos.length} produtos</span> em ${cats.length} categorias.</p></div>
      <div class="tools">
        <label class="search"><span class="sr">Buscar</span>${ic.busca}<input id="busca" type="search" placeholder="Buscar whey, creatina, marca…" autocomplete="off"></label>
        <label><span class="sr">Ordenar</span><select id="ordem" class="sel"><option value="padrao">Ordem da loja</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome (A–Z)</option></select></label>
      </div>
    </div>
    <div class="pp__g">
      <aside class="side" aria-label="Categorias"><p class="side__t">Categorias</p><div class="side__l" role="toolbar">${lateral}</div></aside>
      <div class="pp__main" id="grade">
${secoes}
        <p class="empty" hidden>Nenhum produto encontrado. Tente outra busca.</p>
      </div>
    </div>
    ${ajuda('Olá! Preciso de ajuda para escolher um suplemento.')}
  </div>
</main>
${rodape()}
${scripts({ pagina: 'produtos' })}`;
// a pasta /produtos já guarda as fotos; a página fica em produtos/index.html
fs.writeFileSync(path.join(FOTOS, 'index.html'), pagProdutos);

// ---------- páginas de produto ----------
fs.rmSync(path.join(OUT, 'produto'), { recursive: true, force: true });
produtos.forEach((p, i) => {
  const d = p.detalhe || {};
  const sabores = p.sabores ? p.sabores.split(/,\s*/) : [];
  const temVD = (d.tabela || []).some((r) => r[2]);
  const ehNutri = !d.tabelaTitulo;
  const pct = (v) => { const n = parseFloat(String(v || '').replace(',', '.')); return isNaN(n) ? null : Math.min(100, n); };
  const linhas = (d.tabela || []).map((r) => {
    const v = pct(r[2]);
    return `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td>${temVD ? `<td class="vd">${v === null ? '<em>—</em>' : `<span class="vd__bar"><i style="--v:${v}%"></i></span><b>${esc(r[2])}</b>`}</td>` : ''}</tr>`;
  }).join('');
  const tabela = `<div class="lbl">
  <div class="lbl__h"><b>${esc(d.tabelaTitulo || 'Informação nutricional')}</b>${d.porcao ? `<span>Porção de ${esc(d.porcao)}</span>` : ''}</div>
  <table class="nt">
  <thead><tr><th>${ehNutri ? 'Quantidade por porção' : 'Item'}</th><th>${ehNutri ? 'Valor' : 'Detalhe'}</th>${temVD ? '<th>%VD*</th>' : ''}</tr></thead>
  <tbody>${linhas}</tbody>
  </table>
  ${ehNutri && temVD ? `<p class="lbl__f">*% Valores Diários com base em uma dieta de 2.000 kcal. Seus valores podem ser maiores ou menores. — VD não estabelecido.</p>` : ''}
</div>${ehNutri ? '<p class="ref">Valores de referência. Confira sempre o rótulo do produto.</p>' : ''}`;
  const stats = (d.tabela || []).slice(0, 3).map((r) => {
    const v = pct(r[2]);
    return `<div class="st"><span class="st__ring" style="--v:${v === null ? 0 : v}"><b>${v === null ? '—' : esc(r[2])}</b></span><div><strong>${esc(r[1])}</strong><small>${esc(r[0])}</small></div></div>`;
  }).join('');
  const icBen = [ic.raio, ic.escudo, ic.alvo, ic.tabela];
  const rel = produtos.filter((x) => x.categoria === p.categoria && x !== p).concat(produtos.filter((x) => x.categoria !== p.categoria)).slice(0, 4);
  const ant = produtos[(i - 1 + produtos.length) % produtos.length], prox = produtos[(i + 1) % produtos.length];
  const fatos = [[p.tamanho, 'Embalagem'], [d.porcao ? d.porcao.replace(/\s*\(.*\)/, '') : 'Pronto para usar', 'Porção']]
    .concat(sabores.length > 1 ? [[sabores.length + ' sabores', 'Opções']] : []);
  const passos = (d.modoUso || '').split(/(?<=\.)\s+/).filter(Boolean);

  const html = `${head(`${p.marca} ${p.nome} ${p.tamanho} | ${LOJA} Suplementos`, d.resumo || p.info)}
${topo('')}
<main class="pdp">
  <div class="wrap">
    <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><a href="/produtos/#cat-${p.cat}">${esc(p.categoria)}</a><span>/</span><b>${esc(p.nome)}</b></nav>
    <div class="pdp__g">
      <div class="stage">
        <div class="stage__box">
          <div class="stage__c">${p.img ? `<img src="${p.img}" alt="${esc(p.marca + ' ' + p.nome + ' ' + p.tamanho)}" width="800" height="800">` : `<span class="card__ph">${esc(p.marca)}</span>`}<span class="stage__ring" aria-hidden="true"></span></div>
          <div class="stage__floor" aria-hidden="true"></div>
          <p class="stage__hint">Passe o mouse para girar</p>
        </div>
        ${faixa(['Tele-entrega', 'Pedido rápido', 'Tudo explicado'], ' ponte--mini', 8)}
      </div>
      <div class="pi">
        <p class="pi__br">${esc(p.marca)}<span class="pill">${esc(p.categoria)}</span></p>
        <h1 class="h3d h3d--md">${esc(p.nome)}</h1>
        ${d.resumo ? `<p class="pi__lead">${esc(d.resumo)}</p>` : ''}
        ${preco(p, 'pi__price')}
        ${emOferta(p) ? `<p class="pi__promo">${ic.raio}<span><b>Oferta: economize R$ ${valor(p.precoDe - p.preco)}</b>${esc((dados.promo && dados.promo.texto) || 'Preço especial por tempo limitado')}</span></p>` : ''}
        ${d.objetivo ? `<div class="pi__goal">${ic.alvo}<div><small>Objetivo</small><b>${esc(d.objetivo)}</b></div></div>` : ''}
        ${sabores.length ? `<div class="opt"><span>Sabor</span><div class="opt__l">${sabores.map((s) => `<button type="button" class="fl">${esc(s.charAt(0).toUpperCase() + s.slice(1))}</button>`).join('')}</div></div>` : ''}
        <div class="buy">
          <div class="qty" aria-label="Quantidade"><button type="button" data-d="-1" aria-label="Diminuir">−</button><span>1</span><button type="button" data-d="1" aria-label="Aumentar">+</button></div>
          <button type="button" class="btn btn--buy" id="adicionar">${ic.sacola} Adicionar ao carrinho</button>
        </div>
        <div class="facts">${fatos.map(([b, s]) => `<div class="fact"><b>${esc(b)}</b><small>${esc(s)}</small></div>`).join('')}</div>
      </div>
    </div>

    <section class="tabs">
      <div class="tabs__b" role="tablist" aria-label="Detalhes do produto">
        <button class="tab" role="tab" aria-selected="true" aria-controls="t1" id="b1">Descrição</button>
        <button class="tab" role="tab" aria-selected="false" aria-controls="t2" id="b2" tabindex="-1">${ehNutri ? 'Tabela nutricional' : 'Especificações'}</button>
        <button class="tab" role="tab" aria-selected="false" aria-controls="t3" id="b3" tabindex="-1">Modo de uso</button>
      </div>
      <div class="panel panel--desc" role="tabpanel" id="t1" aria-labelledby="b1">
        <div class="desc">
          <div class="desc__tx"><h3>Sobre o produto</h3><p>${esc(d.descricao || d.resumo || p.info)}</p>${d.composicao ? `<p class="desc__comp"><b>Composição:</b> ${esc(d.composicao)}</p>` : ''}</div>
          <ul class="desc__chips">
            ${d.paraQuem ? `<li>${ic.alvo}<span><small>Para quem é</small>${esc(d.paraQuem)}</span></li>` : ''}
            ${d.combinaCom ? `<li>${ic.raio}<span><small>Combina com</small>${esc(d.combinaCom)}</span></li>` : ''}
          </ul>
        </div>
        ${(d.beneficios || []).length ? `<div class="dqx">
          <div class="dqx__h"><p class="eyebrow">Destaques</p><h3>Por que escolher ${esc(p.nome)}</h3></div>
          <ul class="dqx__g">${d.beneficios.map((b, k) => `<li class="dqx__it" style="--k:${k}"><span class="dqx__ic">${icBen[k % icBen.length]}</span><b>${esc(b)}</b><i class="dqx__ok" aria-hidden="true">✓</i></li>`).join('')}</ul>
        </div>` : ''}
      </div>
      <div class="panel" role="tabpanel" id="t2" aria-labelledby="b2" hidden>
        <div>${tabela}</div>
        <div><h3>${ehNutri ? 'Por porção' : 'Detalhes'}</h3>${ehNutri ? `<div class="sts">${stats}</div>` : `<ul class="dq">${(d.tabela || []).map((r, k) => `<li style="--k:${k}"><span class="dq__ic">${icBen[k % icBen.length]}</span><b>${esc(r[1])}<small>${esc(r[0])}</small></b></li>`).join('')}</ul>`}</div>
      </div>
      <div class="panel" role="tabpanel" id="t3" aria-labelledby="b3" hidden>
        <div><h3>Como usar</h3><ol class="steps">${passos.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
        <div><h3>Atenção</h3><p>${esc(d.avisos || '')}</p><p class="warn">Consulte um nutricionista ou médico antes de usar suplementos, principalmente se for gestante, lactante, criança ou tiver alguma condição de saúde.</p></div>
      </div>
    </section>
  </div>
</main>
<section class="rel"><div class="wrap">
  <div class="rel__h"><h2 class="h3d h3d--sm">Você também pode gostar</h2><div class="pn"><a href="/produto/${ant.slug}/">← ${esc(ant.nome)}</a><a href="/produto/${prox.slug}/">${esc(prox.nome)} →</a></div></div>
  <div class="grid">${rel.map(card).join('\n')}</div>
  ${ajuda(`Olá! Tenho uma dúvida sobre o ${p.marca} ${p.nome} ${p.tamanho}.`)}
</div></section>
${rodape()}
${scripts({ pagina: 'produto', produto: { slug: p.slug, nome: p.nome, marca: p.marca, preco: p.preco, img: p.img || '', tamanho: p.tamanho, categoria: p.categoria } })}`;

  const dir = path.join(OUT, 'produto', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
});

const semFoto = produtos.filter((p) => !p.img).map((p) => p.id);
if (dados._aviso && produtos.some((p) => Number(p.precoDe) > p.preco)) console.warn('ATENÇÃO: ' + dados._aviso);
console.log(`Site gerado em site/diel: home + /produtos/ + ${produtos.length} páginas de produto.${semFoto.length ? ' Sem foto: ' + semFoto.join(', ') : ''}`);
