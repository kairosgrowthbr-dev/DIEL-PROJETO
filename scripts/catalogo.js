// Gera a vitrine de produtos DIEL dentro de site/berzerk.com.br/index.html
// a partir de catalogo.json e das fotos em site/berzerk.com.br/produtos/.
// Uso: npm run catalogo
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const SITE = path.join(RAIZ, 'site', 'berzerk.com.br');
const INDEX = path.join(SITE, 'index.html');
const FOTOS = path.join(SITE, 'produtos');
const INICIO = '<!-- DIEL-CATALOGO:INICIO -->';
const FIM = '<!-- DIEL-CATALOGO:FIM -->';

const dados = JSON.parse(fs.readFileSync(path.join(RAIZ, 'catalogo.json'), 'utf8'));
const fotos = fs.existsSync(FOTOS) ? fs.readdirSync(FOTOS) : [];

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const brl = (n) => 'R$ ' + n.toFixed(2).replace('.', ',');
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function foto(id) {
  const f = fotos.find((n) => n.startsWith(id + '.'));
  return f ? '/produtos/' + encodeURIComponent(f) : null;
}

function card(p) {
  const img = foto(p.id);
  const sabores = p.sabores ? p.sabores.split(/,\s*/).map((x) => `<li>${esc(x)}</li>`).join('') : '';
  return `<article class="dcat__card" data-cat="${slug(p.categoria)}">
  <div class="dcat__img">${img
    ? `<img src="${img}" alt="${esc(p.nome + ' ' + p.marca + ' ' + p.tamanho)}" loading="lazy" width="800" height="800">`
    : `<span class="dcat__ph">${esc(p.marca)}</span>`}</div>
  <div class="dcat__tx">
    <p class="dcat__brand">${esc(p.marca)}<span class="dcat__size">${esc(p.tamanho)}</span></p>
    <h3 class="dcat__name">${esc(p.nome)}</h3>
    ${p.info ? `<p class="dcat__info">${esc(p.info)}</p>` : ''}
    ${sabores ? `<ul class="dcat__flav" aria-label="Sabores">${sabores}</ul>` : ''}
    <p class="dcat__price"><small>R$</small>${p.preco.toFixed(2).replace('.', ',')}</p>
  </div>
</article>`;
}

const grupos = dados.categorias.map((c) => {
  const itens = dados.produtos.filter((p) => p.categoria === c);
  if (!itens.length) return '';
  return `<h3 class="dcat__cat" data-cat="${slug(c)}"><i></i><b>${esc(c)}</b><span>${itens.length} ${itens.length > 1 ? 'produtos' : 'produto'}</span></h3>\n` + itens.map(card).join('\n');
}).join('\n');

const chips = ['Todos', ...dados.categorias].map((c, i) =>
  `<button type="button" class="dcat__chip${i === 0 ? ' is-on' : ''}" data-f="${i === 0 ? '*' : slug(c)}">${esc(c)}</button>`).join('');

const css = `
#diel-catalogo{position:relative;isolation:isolate;overflow:hidden;background:#040b1c;color:#e8f0ff;--dc-a:#2f7bff;--dc-c:#19e3ff;--dc-n:#040b1c;--dc-card:#0a1733;--dc-l:rgba(120,170,255,.2);--dc-mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,monospace}
#diel-catalogo::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(900px 480px at 85% -8%,rgba(47,123,255,.38),transparent 62%),radial-gradient(700px 420px at 0% 28%,rgba(25,227,255,.13),transparent 60%),radial-gradient(900px 600px at 60% 105%,rgba(47,123,255,.22),transparent 60%)}
#diel-catalogo::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.55;background-image:linear-gradient(rgba(120,170,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(120,170,255,.07) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:linear-gradient(#000,transparent 85%);mask-image:linear-gradient(#000,transparent 85%)}
#diel-catalogo .dcat__w{max-width:1480px;margin:0 auto;padding:clamp(48px,6vw,96px) clamp(16px,3vw,40px)}
#diel-catalogo .dcat__h{margin-bottom:clamp(22px,2.6vw,34px)}
#diel-catalogo .dcat__k{display:inline-flex;align-items:center;gap:9px;margin:0 0 14px;padding:7px 12px;border:1px solid rgba(25,227,255,.45);border-radius:2px;background:rgba(4,11,28,.7);font-family:var(--dc-mono);font-size:12.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--dc-c)}
#diel-catalogo .dcat__k::before{content:"//";opacity:.7}
#diel-catalogo .dcat__k i{width:8px;height:8px;background:var(--dc-c);box-shadow:0 0 10px var(--dc-c)}
#diel-catalogo .dcat__t{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:clamp(44px,5.6vw,88px);line-height:.92;text-transform:uppercase;margin:0;color:#fff!important;text-shadow:0 0 22px rgba(47,123,255,.55),0 0 2px rgba(25,227,255,.6)}
#diel-catalogo .dcat__s{margin:16px 0 0;font-size:clamp(15px,1.25vw,18px);line-height:1.45;color:#a9bbd8;max-width:560px}
#diel-catalogo .dcat__chips{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding:6px 2px 8px;margin-bottom:clamp(24px,2.8vw,38px)}
#diel-catalogo .dcat__chips::-webkit-scrollbar{display:none}
#diel-catalogo .dcat__chip{flex:none;font-family:var(--dc-mono);font-size:13.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:13px 20px;border-radius:2px;border:1px solid var(--dc-l);background:rgba(10,23,51,.7);color:#cfe0fb;cursor:pointer;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);transition:background .15s,color .15s,border-color .15s}
#diel-catalogo .dcat__chip:hover{border-color:var(--dc-c);color:#fff;background:rgba(47,123,255,.22)}
#diel-catalogo .dcat__chip.is-on{background:linear-gradient(90deg,var(--dc-a),var(--dc-c));border-color:transparent;color:#03102b}
#diel-catalogo .dcat__g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:clamp(14px,1.6vw,24px)}
#diel-catalogo .dcat__cat{grid-column:1/-1;display:flex;align-items:center;gap:14px;margin:clamp(28px,3.2vw,48px) 0 2px;font-weight:400}
#diel-catalogo .dcat__cat:first-child{margin-top:0}
#diel-catalogo .dcat__cat i{flex:none;width:10px;height:clamp(26px,2.6vw,36px);background:linear-gradient(180deg,var(--dc-c),var(--dc-a));box-shadow:0 0 14px rgba(25,227,255,.7)}
#diel-catalogo .dcat__cat b{font-family:Anton,Impact,sans-serif;font-weight:400;font-size:clamp(26px,2.8vw,40px);line-height:1;text-transform:uppercase;letter-spacing:.01em;color:#fff}
#diel-catalogo .dcat__cat::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(25,227,255,.55),rgba(47,123,255,.08));order:2}
#diel-catalogo .dcat__cat span{order:3;flex:none;font-family:var(--dc-mono);font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:#7f95ba}
#diel-catalogo .dcat__card{position:relative;display:flex;flex-direction:column;border:1px solid var(--dc-l);border-radius:14px;overflow:hidden;background:linear-gradient(180deg,#0d1d40,#081226);transition:transform .2s,box-shadow .2s,border-color .2s}
#diel-catalogo .dcat__card::after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,var(--dc-a),var(--dc-c));transform:scaleX(0);transform-origin:0 50%;transition:transform .25s}
#diel-catalogo .dcat__card:hover{transform:translateY(-5px);border-color:rgba(25,227,255,.75);box-shadow:0 0 0 1px rgba(25,227,255,.35),0 18px 44px rgba(25,160,255,.28)}
#diel-catalogo .dcat__card:hover::after{transform:scaleX(1)}
#diel-catalogo .dcat__img{position:relative;aspect-ratio:1/1;margin:10px 10px 0;border-radius:9px;background:#fff;display:flex;align-items:center;justify-content:center;padding:clamp(10px,1.2vw,16px);overflow:hidden}
#diel-catalogo .dcat__img img{width:100%;height:100%;object-fit:contain;transition:transform .3s}
#diel-catalogo .dcat__card:hover .dcat__img img{transform:scale(1.06)}
#diel-catalogo .dcat__ph{font-family:var(--dc-mono);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#8d97a8}
#diel-catalogo .dcat__tx{display:flex;flex-direction:column;gap:8px;padding:16px 18px 20px;flex:1}
#diel-catalogo .dcat__brand{margin:0;display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:var(--dc-mono);font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--dc-c)}
#diel-catalogo .dcat__size{flex:none;font-size:11px;font-weight:700;letter-spacing:.08em;padding:5px 9px;border-radius:2px;border:1px solid rgba(25,227,255,.45);background:rgba(25,227,255,.08);color:#d8f6ff}
#diel-catalogo .dcat__name{margin:0;font-size:19px;font-weight:800;line-height:1.2;color:#fff}
#diel-catalogo .dcat__info{margin:0;font-size:14px;line-height:1.4;color:#a9bbd8}
#diel-catalogo .dcat__flav{list-style:none;display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 0;padding:0}
#diel-catalogo .dcat__flav li{font-size:12px;font-weight:600;line-height:1;padding:6px 9px;border-radius:999px;background:rgba(120,170,255,.14);color:#d6e3f8}
#diel-catalogo .dcat__price{margin:auto 0 0;padding-top:14px;font-family:Anton,Impact,sans-serif;font-weight:400;font-size:34px;line-height:1;color:#fff;display:flex;align-items:baseline;gap:6px;text-shadow:0 0 16px rgba(47,123,255,.5)}
#diel-catalogo .dcat__price small{font-family:var(--dc-mono);font-size:14px;font-weight:700;color:var(--dc-c);text-shadow:none}
#diel-catalogo [hidden]{display:none!important}
@media(max-width:749px){
  #diel-catalogo .dcat__g{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
  #diel-catalogo .dcat__chip{font-size:12.5px;padding:11px 16px}
  #diel-catalogo .dcat__tx{padding:13px 14px 16px}
}
@media(max-width:479px){
  #diel-catalogo .dcat__g{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  #diel-catalogo .dcat__card{border-radius:12px}
  #diel-catalogo .dcat__img{margin:7px 7px 0;padding:8px;border-radius:7px}
  #diel-catalogo .dcat__tx{padding:11px 12px 14px;gap:6px}
  #diel-catalogo .dcat__brand{font-size:10px;letter-spacing:.08em;flex-wrap:wrap;gap:6px}
  #diel-catalogo .dcat__size{font-size:9.5px;padding:4px 6px;letter-spacing:.02em}
  #diel-catalogo .dcat__name{font-size:15px}
  #diel-catalogo .dcat__info{font-size:12.5px}
  #diel-catalogo .dcat__flav li{font-size:11px;padding:5px 7px}
  #diel-catalogo .dcat__price{font-size:26px}
  #diel-catalogo .dcat__cat span{display:none}
}`;

const js = `(function(){var r=document.getElementById('diel-catalogo');if(!r)return;
function filtra(f){var ok=false;r.querySelectorAll('.dcat__chip').forEach(function(c){var on=c.getAttribute('data-f')===f;c.classList.toggle('is-on',on);if(on){ok=true;if(c.scrollIntoView)c.scrollIntoView({block:'nearest',inline:'center'})}});
if(!ok)return filtra('*');r.querySelectorAll('.dcat__g [data-cat]').forEach(function(el){el.hidden=f!=='*'&&el.getAttribute('data-cat')!==f});}
function vai(f){filtra(f);var y=r.getBoundingClientRect().top+window.pageYOffset-70;window.scrollTo({top:y,behavior:'smooth'});}
r.querySelector('.dcat__chips').addEventListener('click',function(e){var b=e.target.closest('.dcat__chip');if(b)filtra(b.getAttribute('data-f'));});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="#cat-"]');if(!a)return;e.preventDefault();
var f=a.getAttribute('href').split('#cat-')[1]||'*';var k=a.closest('.bzkm');if(k){var c=k.querySelector('[data-bzkm-close]');if(c)c.click();}
if(history.replaceState)history.replaceState(null,'','#cat-'+f);vai(f==='todos'?'*':f);},true);
if(location.hash.indexOf('#cat-')===0){var f0=location.hash.slice(5);setTimeout(function(){vai(f0==='todos'?'*':f0)},300);}})();`;

const bloco = `${INICIO}
<div id="shopify-section-diel-catalogo" class="shopify-section"><style>${css}</style>
<section id="diel-catalogo" class="dcat">
  <div class="dcat__w">
    <div class="dcat__h"><p class="dcat__k"><i></i>Catálogo DIEL</p><h2 class="dcat__t">${esc(dados.titulo)}</h2><p class="dcat__s">${esc(dados.subtitulo)}</p></div>
    <div class="dcat__chips" role="toolbar" aria-label="Filtrar por categoria">${chips}</div>
    <div class="dcat__g">
${grupos}
    </div>
  </div>
</section>
<script>${js}</script></div>
${FIM}`;

let html = fs.readFileSync(INDEX, 'utf8');
if (html.includes(INICIO)) {
  const a = html.indexOf(INICIO), b = html.indexOf(FIM) + FIM.length;
  html = html.slice(0, a) + bloco + html.slice(b);
} else {
  // Primeira vez: substitui as vitrines de camisetas (Mais vendidos ... Shorts) pelo catálogo.
  const a = html.indexOf('<div id="shopify-section-template--28389308170408__h_mais_vendidos"');
  const b = html.indexOf('<div id="shopify-section-template--28389308170408__instagram_feed');
  if (a < 0 || b < 0 || b < a) throw new Error('Não achei as seções de produtos para substituir.');
  html = html.slice(0, a) + bloco + '\n' + html.slice(b);
}
// ----- Menu do topo (desktop e celular) e lista do rodapé: categorias do catálogo -----
const MENU_A = '<!-- DIEL-MENU:INICIO -->', MENU_B = '<!-- DIEL-MENU:FIM -->';
const itensMenu = dados.categorias.filter((c) => dados.produtos.some((p) => p.categoria === c));
const liMenu = itensMenu.map((c) => `<li class="level0 single">
              <menu-item class="relative static-1025 flex justify-between align-center border-bottom border-bottom-1025-0 header-color  px-15">
                <a class="no-underline py-10 relative lh-normal inline-flex min-h-55 min-h-1025-50 z-1 align-center heading-style" href="/#cat-${slug(c)}" aria-label="${esc(c)}">
                  <span>${esc(c)}</span></a></menu-item></li>`).join('\n');
const blocoMenu = `${MENU_A}\n${liMenu}\n${MENU_B}`;
let trocas = 0;
if (html.includes(MENU_A)) {
  html = html.replace(/<!-- DIEL-MENU:INICIO -->[\s\S]*?<!-- DIEL-MENU:FIM -->/g, () => { trocas++; return blocoMenu; });
} else {
  // Primeira vez: troca os links de coleções de roupa dentro de cada <nav class="... navigation ...">.
  html = html.replace(/<nav\b[^>]*\bnavigation\b[^>]*>[\s\S]*?<\/nav>/g, (nav) =>
    nav.replace(/<li\s+class="level0 single"\s*>[\s\S]*<menu-item[\s\S]*?<\/menu-item><\/li>/, () => { trocas++; return blocoMenu; }));
}
const liRodape = itensMenu.map((c) => `<li><a href="/#cat-${slug(c)}">${esc(c)}</a></li>`).join('');
html = html.replace(/<p class="bzr__h">(Coleções|Categorias)<\/p>\s*<ul class="bzr__ls">[\s\S]*?<\/ul>/,
  `<p class="bzr__h">Categorias</p>\n          <ul class="bzr__ls">${liRodape}</ul>`);
// ----- Menu lateral do celular -----
{
  const ini = html.indexOf('<section id="shopify-section-sections--28389300240552__menu_lateral"');
  const fim = ini < 0 ? -1 : html.indexOf('</section>', ini);
  if (ini >= 0 && fim > ini) {
    let sec = html.slice(ini, fim);
    const m = sec.match(/(<div class="bzkm-scroll">\s*<nav>)([\s\S]*?)(<\/nav>)/);
    if (m) {
      const chev = (m[2].match(/<span class="bzkm-chev"[^>]*>[\s\S]*?<\/span>/) || [''])[0];
      const itens = itensMenu.map((c) => {
        const ps = dados.produtos.filter((p) => p.categoria === c);
        const min = Math.min(...ps.map((p) => p.preco));
        return `<div class="bzkm-item" ><a class="bzkm-head" href="/#cat-${slug(c)}"><span class="bzkm-media" aria-hidden="true"></span>
              <span class="bzkm-veil" aria-hidden="true"></span>
              <span class="bzkm-txt"><span class="bzkm-eyebrow" style="color:#19e3ff">${ps.length} ${ps.length > 1 ? 'PRODUTOS' : 'PRODUTO'}</span><span class="bzkm-title">${esc(c.toUpperCase())}</span><span class="bzkm-preco">${ps.length > 1 ? 'a partir de ' : ''}<b>${brl(min)}</b></span></span>
              ${chev}</a></div>`;
      }).join('');
      sec = sec.replace(m[0], m[1] + itens + m[3]);
      html = html.slice(0, ini) + sec + html.slice(fim);
      trocas++;
    }
  }
}
console.log(`Menus atualizados: ${trocas}.`);

fs.writeFileSync(INDEX, html);
const comFoto = dados.produtos.filter((p) => foto(p.id)).length;
console.log(`Catálogo gerado: ${dados.produtos.length} produtos (${comFoto} com foto).`);
