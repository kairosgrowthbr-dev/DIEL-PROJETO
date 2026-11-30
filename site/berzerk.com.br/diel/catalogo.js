// Vitrine DIEL na página inicial. Com produtos.json vazio, não muda nada.
(function () {
  if (!window.DIEL) return;
  const { carregar, ordenar, esc, cartao } = window.DIEL;

  carregar().then(({ categorias, produtos }) => {
    if (!produtos.length) return;

    // Seções de produto do site original: grade .bzh__g com cartões .product-item.
    const originais = [...document.querySelectorAll('section.bzh')].filter((s) =>
      s.querySelector('.bzh__g .product-item')
    );
    const blocos = originais.map((s) => s.closest('.shopify-section') || s);

    // Categorias na ordem definida; produtos com categoria desconhecida vão para "Produtos".
    const cats = [...categorias].sort((a, b) => (a.ordem || 0) - (b.ordem || 0));
    const ids = new Set(cats.map((c) => c.id));
    const soltos = produtos.filter((p) => !ids.has(p.categoria));
    if (soltos.length) cats.push({ id: '__outros', nome: 'Produtos' });

    const vitrine = document.createElement('div');
    vitrine.className = 'dl-vitrine';
    vitrine.innerHTML = cats
      .map((c) => {
        const lista = ordenar(c.id === '__outros' ? soltos : produtos.filter((p) => p.categoria === c.id));
        if (!lista.length) return '';
        return `<section class="dl-sec" id="cat-${esc(c.id)}">
  <div class="dl-sec__h"><h2 class="dl-sec__t">${esc(c.nome)}</h2><span class="dl-sec__n">${lista.length} ${lista.length === 1 ? 'produto' : 'produtos'}</span></div>
  <div class="dl-grid">${lista.map(cartao).join('')}</div>
</section>`;
      })
      .join('');

    const ancora = blocos[0];
    if (ancora && ancora.parentNode) ancora.parentNode.insertBefore(vitrine, ancora);
    else (document.querySelector('main') || document.body).appendChild(vitrine);
    blocos.forEach((b) => (b.style.display = 'none'));
  });
})();
