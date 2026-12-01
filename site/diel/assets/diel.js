/* Black Dragons Suplementos — interações: fundo animado, 3D, catálogo, carrinho, página de produto */
(function () {
  'use strict';
  var D = window.DIEL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toque = window.matchMedia && matchMedia('(hover: none)').matches;
  var brl = function (n) { return 'R$ ' + n.toFixed(2).replace('.', ','); };
  var root = document.documentElement;

  /* ---------- fundo: luz segue o cursor + brasas subindo ---------- */
  var mx = innerWidth / 2, my = innerHeight * 0.3;
  window.addEventListener('pointermove', function (e) {
    mx = e.clientX; my = e.clientY;
    root.style.setProperty('--mx', mx + 'px'); root.style.setProperty('--my', my + 'px');
  }, { passive: true });

  var cv = $('#fx');
  if (cv && cv.getContext && !reduz) {
    var cx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), P = [];
    var qtd = function () { return Math.round(Math.min(90, (innerWidth * innerHeight) / 16000)); };
    function nova(inicio) {
      var z = Math.random() * 0.85 + 0.15;
      return { x: Math.random() * W, y: inicio ? Math.random() * H : H + 10, z: z, r: (Math.random() * 1.6 + 0.6) * z * dpr,
        vy: (0.25 + Math.random() * 0.6) * z * dpr, fase: Math.random() * 6.28, osc: 0.4 + Math.random() * 0.8, a: 0.25 + Math.random() * 0.55 };
    }
    function tam() {
      W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
      var n = qtd(); P = []; for (var i = 0; i < n; i++) P.push(nova(true));
    }
    tam(); window.addEventListener('resize', tam);
    var t = 0, rodando = true;
    document.addEventListener('visibilitychange', function () { rodando = !document.hidden; if (rodando) requestAnimationFrame(passo); });
    function passo() {
      if (!rodando) return;
      t += 0.016; cx.clearRect(0, 0, W, H);
      var px = (mx / innerWidth - 0.5), py = (my / innerHeight - 0.5);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.y -= p.vy; p.x += Math.sin(t * p.osc + p.fase) * 0.3 * p.z;
        if (p.y < -10) P[i] = p = nova(false);
        var x = p.x - px * 40 * p.z * dpr, y = p.y - py * 30 * p.z * dpr;
        var a = p.a * (0.6 + 0.4 * Math.sin(t * 3 + p.fase)) * Math.min(1, p.y / (H * 0.25));
        cx.beginPath(); cx.arc(x, y, p.r, 0, 6.283);
        cx.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')'; cx.fill();
        if (p.z > 0.75) { cx.beginPath(); cx.arc(x, y, p.r * 4, 0, 6.283); cx.fillStyle = 'rgba(255,255,255,' + (a * 0.08).toFixed(3) + ')'; cx.fill(); }
      }
      requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  /* ---------- inclinação 3D ---------- */
  function tilt(el, alvo, max) {
    if (reduz || toque || !el || !alvo) return;
    var raf = 0;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        el.classList.add('is-tilt');
        alvo.style.setProperty('--ry', ((x - .5) * max * 2).toFixed(2) + 'deg');
        alvo.style.setProperty('--rx', ((.5 - y) * max * 2).toFixed(2) + 'deg');
        alvo.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        alvo.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      });
    });
    el.addEventListener('pointerleave', function () {
      cancelAnimationFrame(raf); el.classList.remove('is-tilt');
      alvo.style.removeProperty('--rx'); alvo.style.removeProperty('--ry');
    });
  }
  $$('.card').forEach(function (c) { tilt(c, $('.card__in', c), 9); });
  $$('.tile').forEach(function (c) { tilt(c, $('.tile__in', c), 7); });
  var st = $('.stage'); if (st) tilt(st, $('.stage__c', st), 16);
  var rw = $('.ring-wrap'); if (rw) tilt(rw, $('.ring', rw), 12);

  /* ---------- revelar ao rolar ---------- */
  function revela(lista) {
    if (!('IntersectionObserver' in window) || reduz) { lista.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    lista.forEach(function (e, i) { e.style.setProperty('--d', ((i % 4) * 0.07) + 's'); io.observe(e); });
  }
  revela($$('.rv'));

  /* ---------- títulos inclinam levemente com a rolagem ---------- */
  var t3 = $$('.h3d');
  if (t3.length && !reduz) {
    var tk = false;
    var on = function () {
      if (tk) return; tk = true;
      requestAnimationFrame(function () {
        t3.forEach(function (t) {
          var p = Math.max(0, Math.min(1, t.getBoundingClientRect().top / innerHeight));
          t.style.setProperty('--tx3d', (p * 14).toFixed(1) + 'deg');
        });
        tk = false;
      });
    };
    window.addEventListener('scroll', on, { passive: true }); on();
  }

  /* ---------- menu do celular ---------- */
  var mn = $('.mnav');
  function abreMenu(v) { if (!mn) return; mn.classList.toggle('on', v); document.body.style.overflow = v ? 'hidden' : ''; }
  $$('[data-menu]').forEach(function (b) { b.addEventListener('click', function () { abreMenu(true); }); });
  if (mn) mn.addEventListener('click', function (e) { if (e.target.closest('.mnav__bg,a')) abreMenu(false); });

  /* ---------- página de produtos: colunas, busca, ordem ---------- */
  var grade = $('#grade');
  var bi = $('#busca');
  if (grade && bi) {
    var cards = $$('.card', grade), secs = $$('.pcat', grade), vazio = $('.empty', grade), itens = $$('.side__it');
    var termo = '', ordem = 'padrao', travaSpy = 0;
    var norm = function (s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
    var casa = cards.map(function (c) { return { el: c, pai: c.parentNode }; });

    function marca(f) {
      itens.forEach(function (b) { b.classList.toggle('on', b.dataset.f === f); });
      var a = $('.side__it.on'); if (a && a.parentNode.scrollWidth > a.parentNode.clientWidth) {
        var pc = a.parentNode; pc.scrollLeft = a.offsetLeft - pc.offsetLeft - (pc.clientWidth - a.clientWidth) / 2;
      }
    }
    function aplica() {
      var vis = 0;
      cards.forEach(function (c) { var ok = !termo || norm(c.dataset.busca).indexOf(termo) > -1; c.hidden = !ok; if (ok) vis++; });
      if (ordem === 'padrao') {
        grade.classList.remove('flat');
        casa.forEach(function (o) { o.pai.appendChild(o.el); });
      } else {
        grade.classList.add('flat');
        var g0 = secs[0] && $('.grid', secs[0]);
        cards.slice().sort(function (a, b) {
          if (ordem === 'menor') return a.dataset.preco - b.dataset.preco;
          if (ordem === 'maior') return b.dataset.preco - a.dataset.preco;
          return a.dataset.nome.localeCompare(b.dataset.nome, 'pt-BR');
        }).forEach(function (n) { g0.appendChild(n); });
      }
      secs.forEach(function (s) { s.hidden = ordem === 'padrao' && !$$('.card', s).some(function (c) { return !c.hidden; }); });
      vazio.hidden = vis > 0;
      var ct = $('#contagem'); if (ct) ct.textContent = vis + (vis === 1 ? ' produto' : ' produtos');
    }
    bi.addEventListener('input', function () { termo = norm(bi.value.trim()); aplica(); });
    $('#ordem').addEventListener('change', function (e) { ordem = e.target.value; aplica(); });

    function vaiPara(f) {
      if (f !== '*' && ordem !== 'padrao') { ordem = 'padrao'; $('#ordem').value = 'padrao'; aplica(); }
      marca(f); travaSpy = Date.now() + 900;
      var alvo = f === '*' ? grade : document.getElementById('cat-' + f);
      if (!alvo) return;
      var off = innerWidth <= 900 ? 130 : 90;
      scrollTo({ top: alvo.getBoundingClientRect().top + pageYOffset - off, behavior: reduz ? 'auto' : 'smooth' });
    }
    $('.side__l').addEventListener('click', function (e) {
      var b = e.target.closest('.side__it'); if (!b) return;
      history.replaceState(null, '', b.dataset.f === '*' ? location.pathname : '#cat-' + b.dataset.f);
      vaiPara(b.dataset.f);
    });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#cat-"]'); if (!a || a.pathname !== location.pathname) return;
      e.preventDefault(); var c = a.getAttribute('href').split('#cat-')[1];
      history.replaceState(null, '', '#cat-' + c); vaiPara(c);
    });
    // destaca a categoria visível enquanto rola
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (Date.now() < travaSpy || ordem !== 'padrao') return;
        es.forEach(function (e) { if (e.isIntersecting) marca(e.target.dataset.cat); });
      }, { rootMargin: '-35% 0px -60% 0px' });
      secs.forEach(function (s) { io.observe(s); });
    }
    $$('[data-busca-btn]').forEach(function (b) { b.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(function () { bi.focus(); }, 350); }); });
    if (location.hash === '#busca') setTimeout(function () { bi.focus(); }, 300);
    else if (location.hash.indexOf('#cat-') === 0) { var h = location.hash.slice(5); setTimeout(function () { vaiPara(h); }, 150); }
  } else {
    $$('[data-busca-btn]').forEach(function (b) { b.addEventListener('click', function () { location.href = '/produtos/#busca'; }); });
  }

  /* ---------- carrinho (salvo no navegador) ---------- */
  var KEY = 'diel-carrinho';
  function le() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function grava(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} desenha(); }
  var cart = $('.cart');
  function abreCarrinho(v) { if (!cart) return; cart.classList.toggle('on', v); document.body.style.overflow = v ? 'hidden' : ''; }
  $$('[data-cart]').forEach(function (b) { b.addEventListener('click', function () { abreCarrinho(true); }); });
  if (cart) cart.addEventListener('click', function (e) {
    if (e.target.closest('.cart__bg,[data-close]')) return abreCarrinho(false);
    var b = e.target.closest('[data-i]'); if (!b) return;
    var c = le(), i = +b.dataset.i, a = b.dataset.a;
    if (a === '+') c[i].qtd++;
    if (a === '-') c[i].qtd = Math.max(1, c[i].qtd - 1);
    if (a === 'x') c.splice(i, 1);
    grava(c);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { abreCarrinho(false); abreMenu(false); } });

  function desenha() {
    var c = le(), n = 0, tot = 0;
    c.forEach(function (it) { n += it.qtd; tot += it.qtd * it.preco; });
    $$('.ct').forEach(function (b) { b.textContent = n; b.classList.toggle('on', n > 0); });
    if (!cart) return;
    $('.cart__l', cart).innerHTML = c.length ? c.map(function (it, i) {
      return '<div class="ci"><img src="' + it.img + '" alt=""><div><b>' + it.nome + '</b><small>' + it.marca + (it.sabor ? ' · ' + it.sabor : '') + '</small>' +
        '<span class="q"><button data-i="' + i + '" data-a="-" aria-label="Diminuir">−</button><span>' + it.qtd + '</span><button data-i="' + i + '" data-a="+" aria-label="Aumentar">+</button></span></div>' +
        '<div><span class="pr">' + brl(it.qtd * it.preco) + '</span><button class="rm" data-i="' + i + '" data-a="x">remover</button></div></div>';
    }).join('') : '<p class="cart__e">Seu carrinho está vazio.<br>Escolha seus suplementos nos produtos.</p>';
    $('.cart__tot b', cart).textContent = brl(tot);
    var fin = $('#finalizar', cart);
    if (fin) {
      fin.setAttribute('aria-disabled', c.length && D.whatsapp ? 'false' : 'true');
      if (D.whatsapp) {
        var msg = 'Olá! Quero fazer este pedido na ' + (D.loja || 'loja') + ':\n' + c.map(function (it) {
          return '• ' + it.qtd + 'x ' + it.marca + ' ' + it.nome + (it.sabor ? ' (' + it.sabor + ')' : '') + ' — ' + brl(it.qtd * it.preco);
        }).join('\n') + '\nTotal: ' + brl(tot);
        fin.href = 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(msg);
      }
    }
  }
  desenha();
  window.addEventListener('storage', function (e) { if (e.key === KEY) desenha(); });

  var toast = $('.toast'), tt;
  function avisa(t) { if (!toast) return; toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 2200); }

  /* ---------- página de produto ---------- */
  var pi = $('.pi');
  if (pi) {
    var sabor = '', q = 1;
    var fls = $$('.fl', pi);
    if (fls.length) { fls[0].classList.add('on'); sabor = fls[0].textContent; }
    fls.forEach(function (b) { b.addEventListener('click', function () { fls.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); sabor = b.textContent; }); });
    var qs = $('.qty span', pi);
    $$('.qty button', pi).forEach(function (b) {
      b.addEventListener('click', function () { q = Math.max(1, Math.min(20, q + (+b.dataset.d))); qs.textContent = q; });
    });
    $('#adicionar').addEventListener('click', function () {
      var p = D.produto, c = le();
      var ex = c.find(function (it) { return it.slug === p.slug && it.sabor === sabor; });
      if (ex) ex.qtd += q; else c.push({ slug: p.slug, nome: p.nome, marca: p.marca, preco: p.preco, img: p.img, sabor: sabor, qtd: q });
      grava(c);
      $$('[data-cart]').forEach(function (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
      avisa('Adicionado ao carrinho ✓');
    });
    var tabs = $$('.tab'), panels = $$('.panel');
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        tabs.forEach(function (x, j) { x.setAttribute('aria-selected', i === j); x.tabIndex = i === j ? 0 : -1; panels[j].hidden = i !== j; });
      });
      t.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return;
        var n = tabs[(i + k + tabs.length) % tabs.length]; n.click(); n.focus();
      });
    });
  }
})();
