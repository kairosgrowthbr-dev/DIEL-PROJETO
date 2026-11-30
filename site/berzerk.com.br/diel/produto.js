// Página de produto DIEL: /produto/<slug> (dados em /diel/produtos.json).
(function () {
  const D = window.DIEL;
  const raiz = document.getElementById('dp');
  document.getElementById('dp-ano').textContent = new Date().getFullYear();
  if (!D || !raiz) return;
  const { reais, parcelas, pix, carregar, ordenar, esc, cartao, cfg } = D;

  const m = location.pathname.match(/^\/produto\/([^/?#]+)/);
  const slug = m ? decodeURIComponent(m[1]) : new URLSearchParams(location.search).get('p') || '';

  function naoEncontrado() {
    document.title = 'Produto não encontrado · DIEL';
    raiz.removeAttribute('aria-busy');
    raiz.innerHTML = `<section class="dp-vazio">
  <h1>Produto não encontrado</h1>
  <p>Esse produto pode ter saído do catálogo ou o endereço está incompleto.</p>
  <a class="dp-btn" href="/">Ver todos os produtos</a>
</section>`;
  }

  carregar().then(({ categorias, produtos }) => {
    const p = produtos.find((x) => x.slug === slug);
    if (!p) return naoEncontrado();

    const cat = categorias.find((c) => c.id === p.categoria);
    const fotos = (p.fotos || []).filter(Boolean);
    const tamanhos = (p.tamanhos || []).filter(Boolean);
    const cores = (p.cores || []).filter(Boolean);
    const antigo = p.preco_antigo && p.preco_antigo > p.preco ? p.preco_antigo : 0;
    const parc = parcelas(p.preco);
    const noPix = pix(p.preco);
    const zap = String(cfg().whatsapp || '').replace(/\D/g, '');

    document.title = `${p.nome} · DIEL`;

    const opcoes = (titulo, nome, lista) =>
      lista.length
        ? `<fieldset class="dp-opt" data-opt="${nome}">
  <legend>${titulo} <span class="dp-opt__sel" data-sel></span></legend>
  <div class="dp-opt__list">${lista
    .map((v) => `<label><input type="radio" name="${nome}" value="${esc(v)}"${lista.length === 1 ? ' checked' : ''}><span>${esc(v)}</span></label>`)
    .join('')}</div>
</fieldset>`
        : '';

    const parecidos = ordenar(produtos.filter((x) => x.slug !== p.slug && x.categoria === p.categoria)).slice(0, 4);

    raiz.removeAttribute('aria-busy');
    raiz.innerHTML = `<div class="dp-main">
  <div class="dp-gal">
    <div class="dp-gal__track" tabindex="0" aria-label="Fotos do produto">
      ${(fotos.length ? fotos : [''])
        .map((f, i) => `<figure class="dp-gal__slide">${f ? `<img src="${esc(f)}" alt="${esc(p.nome)} — foto ${i + 1}"${i ? ' loading="lazy"' : ''}>` : '<span class="dp-gal__nofoto">Foto em breve</span>'}</figure>`)
        .join('')}
    </div>
    ${fotos.length > 1 ? `<div class="dp-gal__dots" aria-hidden="true">${fotos.map((_, i) => `<span${i ? '' : ' class="on"'}></span>`).join('')}</div>
    <div class="dp-gal__thumbs">${fotos
      .map((f, i) => `<button type="button" class="dp-gal__thumb${i ? '' : ' on'}" data-i="${i}" aria-label="Ver foto ${i + 1}"><img src="${esc(f)}" alt="" loading="lazy"></button>`)
      .join('')}</div>` : ''}
  </div>

  <div class="dp-info">
    ${cat ? `<p class="dp-cat">${esc(cat.nome)}</p>` : ''}
    <h1 class="dp-nome">${esc(p.nome)}</h1>
    <div class="dp-preco">${antigo ? `<s>${reais(antigo)}</s>` : ''}<b>${reais(p.preco)}</b></div>
    ${parc ? `<p class="dp-parc">${esc(parc)}</p>` : ''}
    ${noPix ? `<p class="dp-pix">${esc(noPix)}</p>` : ''}
    ${opcoes('Tamanho', 'tamanho', tamanhos)}
    ${opcoes('Cor', 'cor', cores)}
    <p class="dp-aviso" data-aviso hidden></p>
    ${zap
      ? `<a class="dp-btn dp-btn--full" data-comprar href="#" target="_blank" rel="noopener">Comprar pelo WhatsApp</a>`
      : `<span class="dp-btn dp-btn--full dp-btn--off">Consultar disponibilidade</span>`}
    ${p.descricao ? `<div class="dp-desc"><h2>Descrição</h2>${String(p.descricao).split(/\n{2,}/).map((t) => `<p>${esc(t).replace(/\n/g, '<br>')}</p>`).join('')}</div>` : ''}
  </div>
</div>
${parecidos.length ? `<section class="dp-mais">
  <h2 class="dl-sec__t">Você também pode gostar</h2>
  <div class="dl-grid">${parecidos.map(cartao).join('')}</div>
</section>` : ''}`;

    // Opções: mostra o valor escolhido ao lado do título.
    raiz.querySelectorAll('.dp-opt').forEach((fs) => {
      const sel = fs.querySelector('[data-sel]');
      const atual = () => (fs.querySelector('input:checked') || {}).value || '';
      sel.textContent = atual();
      fs.addEventListener('change', () => {
        sel.textContent = atual();
        const av = raiz.querySelector('[data-aviso]');
        if (av) av.hidden = true;
      });
    });

    // Comprar pelo WhatsApp: exige tamanho/cor quando há opções.
    const btn = raiz.querySelector('[data-comprar]');
    if (btn) {
      btn.addEventListener('click', (e) => {
        const val = (n) => (raiz.querySelector(`input[name="${n}"]:checked`) || {}).value || '';
        const falta = [tamanhos.length && !val('tamanho') && 'o tamanho', cores.length && !val('cor') && 'a cor'].filter(Boolean);
        if (falta.length) {
          e.preventDefault();
          const av = raiz.querySelector('[data-aviso]');
          av.textContent = `Escolha ${falta.join(' e ')} para continuar.`;
          av.hidden = false;
          return;
        }
        const linhas = [
          `Olá! Quero comprar: *${p.nome}*`,
          val('tamanho') && `Tamanho: ${val('tamanho')}`,
          val('cor') && `Cor: ${val('cor')}`,
          `Preço: ${reais(p.preco)}`,
          location.href,
        ].filter(Boolean);
        btn.href = `https://api.whatsapp.com/send?phone=${zap}&text=${encodeURIComponent(linhas.join('\n'))}`;
      });
    }

    // Galeria: trilho com scroll-snap (dedo no celular), miniaturas e pontinhos.
    const track = raiz.querySelector('.dp-gal__track');
    const slides = [...raiz.querySelectorAll('.dp-gal__slide')];
    const thumbs = [...raiz.querySelectorAll('.dp-gal__thumb')];
    const dots = [...raiz.querySelectorAll('.dp-gal__dots span')];
    const marcar = (i) => {
      thumbs.forEach((t, k) => t.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    };
    const ir = (i) => {
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      marcar(i);
    };
    thumbs.forEach((t) => t.addEventListener('click', () => ir(Number(t.dataset.i))));
    let raf = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => marcar(Math.round(track.scrollLeft / Math.max(1, track.clientWidth))));
    }, { passive: true });
    track.addEventListener('keydown', (e) => {
      const atual = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
      if (e.key === 'ArrowRight' && atual < slides.length - 1) ir(atual + 1);
      if (e.key === 'ArrowLeft' && atual > 0) ir(atual - 1);
    });

    // Zoom ao passar o mouse (só com mouse de verdade).
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      slides.forEach((s) => {
        const img = s.querySelector('img');
        if (!img) return;
        s.addEventListener('mousemove', (e) => {
          const r = s.getBoundingClientRect();
          img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
          s.classList.add('zoom');
        });
        s.addEventListener('mouseleave', () => s.classList.remove('zoom'));
      });
    }
  });
})();
