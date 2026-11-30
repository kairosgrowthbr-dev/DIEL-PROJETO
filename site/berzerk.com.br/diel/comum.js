// Funções usadas pela vitrine (catalogo.js) e pela página de produto (produto.js).
(function () {
  const cfg = () => window.DIEL_CONFIG || {};

  const reais = (centavos) =>
    (Number(centavos || 0) / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // "ou 6x de R$ 21,65 sem juros" (vazio se não fizer sentido parcelar).
  function parcelas(centavos) {
    const max = Math.max(1, Math.floor(Number(cfg().parcelas_max) || 1));
    if (max < 2 || !centavos) return '';
    return `ou ${max}x de ${reais(Math.ceil(centavos / max))} sem juros`;
  }

  function pix(centavos) {
    const pct = Number(cfg().desconto_pix_pct) || 0;
    if (pct <= 0 || !centavos) return '';
    return `${reais(Math.round(centavos * (1 - pct / 100)))} no Pix (${pct}% off)`;
  }

  let cache = null;
  function carregar() {
    if (!cache) {
      cache = fetch('/diel/produtos.json', { cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : { categorias: [], produtos: [] }))
        .catch(() => ({ categorias: [], produtos: [] }))
        .then((d) => ({
          categorias: Array.isArray(d.categorias) ? d.categorias : [],
          produtos: (Array.isArray(d.produtos) ? d.produtos : []).filter((p) => p && p.slug && p.nome),
        }));
    }
    return cache;
  }

  // Destaques primeiro, depois a ordem do arquivo.
  const ordenar = (lista) =>
    lista.map((p, i) => [p, i]).sort((a, b) => (b[0].destaque ? 1 : 0) - (a[0].destaque ? 1 : 0) || a[1] - b[1]).map((x) => x[0]);

  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Cartão de produto (mesmo HTML na vitrine e em "Você também pode gostar").
  function cartao(p) {
    const foto = (p.fotos && p.fotos[0]) || '';
    const antigo = p.preco_antigo && p.preco_antigo > p.preco ? `<s class="dl-card__old">${reais(p.preco_antigo)}</s>` : '';
    const parc = parcelas(p.preco);
    return `<a class="dl-card" href="/produto/${encodeURIComponent(p.slug)}">
  <span class="dl-card__img">${foto ? `<img src="${esc(foto)}" alt="${esc(p.nome)}" loading="lazy">` : ''}</span>
  <span class="dl-card__name">${esc(p.nome)}</span>
  <span class="dl-card__price">${antigo}<b>${reais(p.preco)}</b></span>
  ${parc ? `<span class="dl-card__parc">${esc(parc)}</span>` : ''}
</a>`;
  }

  window.DIEL = { reais, parcelas, pix, carregar, ordenar, esc, cartao, cfg };
})();
