// Gera o site DIEL em site/diel/ a partir de catalogo.json.
//   site/diel/index.html                 -> home (slider + catálogo)
//   site/diel/produto/<slug>/index.html  -> página de cada produto
// Uso: npm run build
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const OUT = path.join(RAIZ, 'site', 'diel');
const ESPELHO = path.join(RAIZ, 'site', 'berzerk.com.br', 'index.html');
const dados = JSON.parse(fs.readFileSync(path.join(RAIZ, 'catalogo.json'), 'utf8'));
const LOJA = dados.loja || 'DIEL';
const fotos = fs.readdirSync(path.join(OUT, 'produtos'));
// Versão dos assets = hash do conteúdo (mesmo resultado no Windows e no Mac, sem diffs à toa).
const versao = require('crypto').createHash('md5')
  .update(['diel.css', 'diel.js'].map((f) => fs.readFileSync(path.join(OUT, 'assets', f), 'utf8').replace(/\r\n/g, '\n')).join('')).digest('hex').slice(0, 8);

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const valor = (n) => n.toFixed(2).replace('.', ',');
const foto = (id) => { const f = fotos.find((n) => n.startsWith(id + '.')); return f ? '/produtos/' + encodeURIComponent(f) : null; };

const produtos = dados.produtos.map((p) => ({ ...p, slug: slug(p.marca + ' ' + p.nome), img: foto(p.id), cat: slug(p.categoria) }));
const cats = dados.categorias.filter((c) => produtos.some((p) => p.categoria === c));

const ic = {
  busca: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  alvo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.4z"/></svg>'
};

function head(titulo, desc) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#060606">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/diel.css?v=${versao}">
</head>
<body>`;
}

function topo(home) {
  const link = (c) => `${home ? '' : '/'}#cat-${slug(c)}`;
  return `<header class="hd"><div class="wrap">
  <button class="ib menu-btn" data-menu aria-label="Abrir menu">${ic.menu}</button>
  <a class="logo" href="/" aria-label="${esc(LOJA)} — início"><b>${esc(LOJA)}</b><small>Suplementos</small></a>
  <nav class="nav" aria-label="Categorias">${cats.map((c) => `<a href="${link(c)}">${esc(c)}</a>`).join('')}</nav>
  <div class="hd__act">
    <button class="ib" data-busca-btn aria-label="Buscar produtos">${ic.busca}</button>
    <button class="ib" data-cart aria-label="Abrir carrinho">${ic.sacola}<span class="ct">0</span></button>
  </div>
</div></header>
<div class="mnav" aria-hidden="true"><div class="mnav__bg"></div><div class="mnav__p">
  <a class="logo" href="/"><b>${esc(LOJA)}</b><small>Suplementos</small></a>
  ${cats.map((c) => { const n = produtos.filter((p) => p.categoria === c).length; return `<a class="lk" href="${link(c)}">${esc(c)}<span>${n}</span></a>`; }).join('')}
</div></div>`;
}

function rodape() {
  return `<footer class="ft"><div class="wrap">
  <div class="ft__g">
    <div><p class="ft__big" aria-hidden="true">${esc(LOJA)}</p><p>Suplementos das melhores marcas para o seu treino e a sua rotina.</p></div>
    <div><h4>Categorias</h4><ul>${cats.slice(0, 4).map((c) => `<li><a href="/#cat-${slug(c)}">${esc(c)}</a></li>`).join('')}</ul></div>
    <div><h4>Mais</h4><ul>${cats.slice(4).map((c) => `<li><a href="/#cat-${slug(c)}">${esc(c)}</a></li>`).join('')}<li><a href="/#catalogo">Todos os produtos</a></li></ul></div>
  </div>
  <div class="ft__b"><span>© ${new Date().getFullYear()} ${esc(LOJA)} Suplementos</span><span>Suplementos alimentares não substituem uma alimentação equilibrada.</span></div>
</div></footer>
<aside class="cart" aria-label="Carrinho"><div class="cart__bg"></div><div class="cart__p">
  <div class="cart__h"><h3>Carrinho</h3><button class="ib" data-close aria-label="Fechar carrinho">${ic.x}</button></div>
  <div class="cart__l"></div>
  <div class="cart__f">
    <div class="cart__tot"><span>Total</span><b>R$ 0,00</b></div>
    ${dados.whatsapp
      ? `<a class="btn" id="finalizar" target="_blank" rel="noopener" aria-disabled="true">${ic.zap} Finalizar pelo WhatsApp</a>`
      : `<a class="btn" id="finalizar" aria-disabled="true">Finalizar pedido</a><p class="note">Pedido online em breve.</p>`}
    <button class="btn btn--ghost" data-close>Continuar comprando</button>
  </div>
</div></aside>
<div class="toast" role="status" aria-live="polite"></div>`;
}

function scripts(extra) {
  const D = { loja: LOJA, whatsapp: (dados.whatsapp || '').replace(/\D/g, ''), ...extra };
  return `<script>window.DIEL=${JSON.stringify(D).replace(/</g, '\\u003c')}</script>
<script src="/assets/diel.js?v=${versao}" defer></script>
</body>
</html>`;
}

function card(p) {
  const busca = [p.nome, p.marca, p.categoria, p.info, p.sabores, p.detalhe?.objetivo].join(' ');
  return `<a class="card rv" href="/produto/${p.slug}/" data-cat="${p.cat}" data-preco="${p.preco}" data-nome="${esc(p.nome)}" data-busca="${esc(busca)}">
  <div class="card__in">
    <div class="card__img">${p.img ? `<img src="${p.img}" alt="${esc(p.marca + ' ' + p.nome + ' ' + p.tamanho)}" loading="lazy" width="800" height="800">` : `<span class="card__ph">${esc(p.marca)}</span>`}</div>
    <div class="card__tx">
      <p class="card__br">${esc(p.marca)}<em>${esc(p.tamanho)}</em></p>
      <h3 class="card__nm">${esc(p.nome)}</h3>
      ${p.info ? `<p class="card__if">${esc(p.info)}</p>` : ''}
      <div class="card__ft"><p class="price"><small>R$</small>${valor(p.preco)}</p><span class="card__go" aria-hidden="true">${ic.seta}</span></div>
    </div>
  </div>
</a>`;
}

// ---------- slider do topo (mantido do site antigo, sem a marca) ----------
function slider() {
  if (!fs.existsSync(ESPELHO)) return '';
  const h = fs.readFileSync(ESPELHO, 'utf8');
  const a = h.indexOf('<section id="shopify-section-template--28389308170408__home_banner_slider');
  const b = h.indexOf('<div id="shopify-section-template--28389308170408__bw_prazo');
  if (a < 0 || b < a) return '';
  return h.slice(a, b)
    .replace(/https?:\/\/(www\.)?berzerk\.com\.br\//g, '/')
    .replace(/\/\/(www\.)?berzerk\.com\.br\//g, '/')
    .replace(/href="\/(black|collections\/[^"]*)"/g, 'href="#catalogo"')
    .replace(/\bBerzerk\b/gi, LOJA);
}

// ---------- home ----------
const grupos = cats.map((c) => {
  const itens = produtos.filter((p) => p.categoria === c);
  return `<h3 class="grp" data-cat="${slug(c)}"><b>${esc(c)}</b><span>${itens.length} ${itens.length > 1 ? 'produtos' : 'produto'}</span></h3>\n${itens.map(card).join('\n')}`;
}).join('\n');
const chips = [['*', 'Todos', produtos.length], ...cats.map((c) => [slug(c), c, produtos.filter((p) => p.categoria === c).length])]
  .map(([f, n, q], i) => `<button type="button" class="chip${i === 0 ? ' on' : ''}" data-f="${f}">${esc(n)}<i>${q}</i></button>`).join('');

const home = `${head(`${LOJA} Suplementos`, dados.subtitulo)}
${topo(true)}
<main>
<div class="hero-slot">${slider()}</div>
<section class="cat" id="catalogo">
  <div class="grain"></div>
  <div class="wrap">
    <div class="cat__head">
      <div><h2 class="t3d">${esc(dados.titulo)}</h2><p class="cat__sub">${esc(dados.subtitulo)} <span id="contagem">${produtos.length} produtos</span>.</p></div>
      <div class="tools">
        <label class="search"><span class="sr">Buscar</span>${ic.busca}<input id="busca" type="search" placeholder="Buscar whey, creatina, marca…" autocomplete="off"></label>
        <label><span class="sr">Ordenar</span><select id="ordem" class="sel"><option value="padrao">Por categoria</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome (A–Z)</option></select></label>
      </div>
    </div>
    <div class="chips" role="toolbar" aria-label="Filtrar por categoria">${chips}</div>
    <div class="grid" id="grade">
${grupos}
      <p class="empty" hidden>Nenhum produto encontrado. Tente outra busca.</p>
    </div>
  </div>
</section>
</main>
${rodape()}
${scripts({})}`;

fs.writeFileSync(path.join(OUT, 'index.html'), home);

// ---------- páginas de produto ----------
fs.rmSync(path.join(OUT, 'produto'), { recursive: true, force: true });
produtos.forEach((p, i) => {
  const d = p.detalhe || {};
  const sabores = p.sabores ? p.sabores.split(/,\s*/) : [];
  const temVD = (d.tabela || []).some((r) => r[2]);
  const ehNutri = !d.tabelaTitulo;
  const linhas = (d.tabela || []).map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td>${temVD ? `<td>${esc(r[2])}</td>` : ''}</tr>`).join('');
  const tabela = `<table class="nt">
  <caption>${esc(d.tabelaTitulo || 'Informação nutricional')}${d.porcao ? ` · porção de ${esc(d.porcao)}` : ''}</caption>
  <thead><tr><th>${ehNutri ? 'Quantidade por porção' : 'Item'}</th><th>${ehNutri ? 'Valor' : 'Detalhe'}</th>${temVD ? '<th>%VD*</th>' : ''}</tr></thead>
  <tbody>${linhas}</tbody>
  ${ehNutri && temVD ? `<tfoot><tr><td colspan="3">*% Valores Diários com base em uma dieta de 2.000 kcal. ** VD não estabelecido.</td></tr></tfoot>` : ''}
</table>${ehNutri ? '<p class="ref">Valores de referência. Confira sempre o rótulo do produto.</p>' : ''}`;
  const rel = produtos.filter((x) => x.categoria === p.categoria && x !== p).concat(produtos.filter((x) => x.categoria !== p.categoria)).slice(0, 4);
  const ant = produtos[(i - 1 + produtos.length) % produtos.length], prox = produtos[(i + 1) % produtos.length];
  const fatos = [[p.tamanho, 'Embalagem'], [d.porcao ? d.porcao.replace(/\s*\(.*\)/, '') : p.categoria, d.porcao ? 'Porção' : 'Categoria'], [p.marca, 'Marca']];
  const passos = (d.modoUso || '').split(/(?<=\.)\s+/).filter(Boolean);

  const html = `${head(`${p.marca} ${p.nome} ${p.tamanho} | ${LOJA} Suplementos`, d.resumo || p.info)}
${topo(false)}
<main class="pdp">
  <div class="grain"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Você está em"><a href="/">Início</a><span>/</span><a href="/#cat-${p.cat}">${esc(p.categoria)}</a><span>/</span><b>${esc(p.nome)}</b></nav>
    <div class="pdp__g">
      <div class="stage">
        <div class="stage__c">${p.img ? `<img src="${p.img}" alt="${esc(p.marca + ' ' + p.nome + ' ' + p.tamanho)}" width="800" height="800">` : `<span class="card__ph">${esc(p.marca)}</span>`}<span class="stage__ring" aria-hidden="true"></span></div>
        <div class="stage__floor" aria-hidden="true"></div>
        <p class="stage__hint">Passe o mouse para girar</p>
      </div>
      <div class="pi">
        <p class="pi__br">${esc(p.marca)}<span class="pill">${esc(p.categoria)}</span><span class="pill">${esc(p.tamanho)}</span></p>
        <h1>${esc(p.nome)}</h1>
        ${d.resumo ? `<p class="pi__lead">${esc(d.resumo)}</p>` : ''}
        <p class="pi__price"><small>R$</small>${valor(p.preco)}</p>
        ${d.objetivo ? `<div class="pi__goal">${ic.alvo}<div><small>Objetivo</small><b>${esc(d.objetivo)}</b></div></div>` : ''}
        ${sabores.length ? `<div class="opt"><span>Sabor</span><div class="opt__l">${sabores.map((s) => `<button type="button" class="fl">${esc(s.charAt(0).toUpperCase() + s.slice(1))}</button>`).join('')}</div></div>` : ''}
        <div class="buy">
          <div class="qty" aria-label="Quantidade"><button type="button" data-d="-1" aria-label="Diminuir">−</button><span>1</span><button type="button" data-d="1" aria-label="Aumentar">+</button></div>
          <button type="button" class="btn" id="adicionar">${ic.sacola} Adicionar ao carrinho</button>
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
      <div class="panel" role="tabpanel" id="t1" aria-labelledby="b1">
        <div><h3>O que é</h3><p>${esc(d.resumo || p.info)}</p>${d.objetivo ? `<p><b>Indicado para:</b> ${esc(d.objetivo).toLowerCase()}.</p>` : ''}${d.composicao ? `<p><b>Composição:</b> ${esc(d.composicao)}</p>` : ''}</div>
        <div><h3>Destaques</h3><ul class="ben">${(d.beneficios || []).map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>
      </div>
      <div class="panel" role="tabpanel" id="t2" aria-labelledby="b2" hidden>
        <div>${tabela}</div>
        <div><h3>${ehNutri ? 'Por porção' : 'Detalhes'}</h3><ul class="ben">${(d.tabela || []).slice(0, 4).map((r) => `<li>${esc(r[1])} · ${esc(r[0])}</li>`).join('')}</ul></div>
      </div>
      <div class="panel" role="tabpanel" id="t3" aria-labelledby="b3" hidden>
        <div><h3>Como usar</h3><ol class="steps">${passos.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>
        <div><h3>Atenção</h3><p>${esc(d.avisos || '')}</p><p class="warn">Consulte um nutricionista ou médico antes de usar suplementos, principalmente se for gestante, lactante, criança ou tiver alguma condição de saúde.</p></div>
      </div>
    </section>
  </div>
</main>
<section class="rel"><div class="wrap">
  <div class="rel__h"><h2>Você também pode gostar</h2><div class="pn"><a href="/produto/${ant.slug}/">← ${esc(ant.nome)}</a><a href="/produto/${prox.slug}/">${esc(prox.nome)} →</a></div></div>
  <div class="grid">${rel.map(card).join('\n')}</div>
</div></section>
${rodape()}
${scripts({ produto: { slug: p.slug, nome: p.nome, marca: p.marca, preco: p.preco, img: p.img || '' } })}`;

  const dir = path.join(OUT, 'produto', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
});

const semFoto = produtos.filter((p) => !p.img).map((p) => p.id);
console.log(`Site gerado em site/diel: home + ${produtos.length} páginas de produto.${semFoto.length ? ' Sem foto: ' + semFoto.join(', ') : ''}`);
