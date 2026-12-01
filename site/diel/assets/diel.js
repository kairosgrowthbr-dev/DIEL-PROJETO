/* DIEL Suplementos — interações: 3D, filtros, busca, carrinho, página de produto */
(function () {
  'use strict';
  var D = window.DIEL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var toque = window.matchMedia && matchMedia('(hover: none)').matches;
  var brl = function (n) { return 'R$ ' + n.toFixed(2).replace('.', ','); };

  /* ---------- inclinação 3D ---------- */
  function tilt(el, alvo, max) {
    if (reduz || toque || !el) return;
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
      cancelAnimationFrame(raf);
      el.classList.remove('is-tilt');
      alvo.style.setProperty('--rx', '0deg');
      alvo.style.setProperty('--ry', '0deg');
    });
  }
  $$('.card').forEach(function (c) { tilt(c, $('.card__in', c), 9); });
  var st = $('.stage');
  if (st) tilt(st, $('.stage__c', st), 16);

  /* ---------- revelar ao rolar ---------- */
  function revela(lista) {
    if (!('IntersectionObserver' in window) || reduz) { lista.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    lista.forEach(function (e, i) { e.style.setProperty('--d', ((i % 4) * 0.07) + 's'); io.observe(e); });
  }
  revela($$('.rv'));

  /* ---------- título 3D reage à rolagem ---------- */
  var t3 = $$('.t3d');
  if (t3.length && !reduz) {
    var tk = false;
    window.addEventListener('scroll', function () {
      if (tk) return; tk = true;
      requestAnimationFrame(function () {
        t3.forEach(function (t) {
          var r = t.getBoundingClientRect(), h = innerHeight;
          var p = Math.max(0, Math.min(1, (r.top) / h));
          t.style.setProperty('--tx3d', (p * 26).toFixed(1) + 'deg');
        });
        tk = false;
      });
    }, { passive: true });
    window.dispatchEvent(new Event('scroll'));
  }

  /* ---------- menu do celular ---------- */
  var mn = $('.mnav');
  function abreMenu(on) { if (!mn) return; mn.classList.toggle('on', on); document.body.style.overflow = on ? 'hidden' : ''; }
  $$('[data-menu]').forEach(function (b) { b.addEventListener('click', function () { abreMenu(true); }); });
  if (mn) mn.addEventListener('click', function (e) { if (e.target.closest('.mnav__bg,[data-close],a')) abreMenu(false); });

  /* ---------- catálogo: filtro, busca, ordenação ---------- */
  var grid = $('#grade');
  if (grid) {
    var cards = $$('.card', grid), grps = $$('.grp', grid), vazio = $('.empty', grid);
    var filtro = '*', termo = '', ordem = 'padrao';
    var norm = function (s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
    var ordemOriginal = Array.prototype.slice.call(grid.children);

    function aplica() {
      var vis = 0;
      cards.forEach(function (c) {
        var ok = (filtro === '*' || c.dataset.cat === filtro) && (!termo || norm(c.dataset.busca).indexOf(termo) > -1);
        c.hidden = !ok; if (ok) vis++;
      });
      var agrupar = ordem === 'padrao';
      grps.forEach(function (g) {
        g.hidden = !agrupar || !cards.some(function (c) { return !c.hidden && c.dataset.cat === g.dataset.cat; });
      });
      if (agrupar) ordemOriginal.forEach(function (n) { grid.appendChild(n); });
      else {
        var arr = cards.slice().sort(function (a, b) {
          if (ordem === 'menor') return a.dataset.preco - b.dataset.preco;
          if (ordem === 'maior') return b.dataset.preco - a.dataset.preco;
          return a.dataset.nome.localeCompare(b.dataset.nome, 'pt-BR');
        });
        arr.forEach(function (n) { grid.appendChild(n); });
        grid.appendChild(vazio);
      }
      vazio.hidden = vis > 0;
      $$('.chip').forEach(function (b) { b.classList.toggle('on', b.dataset.f === filtro); });
      var ch = $('.chip.on'); if (ch) { var pc = ch.parentNode; pc.scrollLeft = ch.offsetLeft - pc.offsetLeft - (pc.clientWidth - ch.clientWidth) / 2; }
      var cont = $('#contagem'); if (cont) cont.textContent = vis + (vis === 1 ? ' produto' : ' produtos');
    }
    $('.chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      filtro = b.dataset.f; aplica();
      if (b.scrollIntoView) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    });
    var bi = $('#busca');
    bi.addEventListener('input', function () { termo = norm(bi.value.trim()); aplica(); });
    $('#ordem').addEventListener('change', function (e) { ordem = e.target.value; aplica(); });

    function vaiPara(cat) {
      filtro = cat || '*'; aplica();
      var y = $('#catalogo').getBoundingClientRect().top + pageYOffset - 70;
      scrollTo({ top: y, behavior: reduz ? 'auto' : 'smooth' });
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="#cat-"]'); if (!a) return;
      var c = a.getAttribute('href').split('#cat-')[1];
      if (a.pathname !== location.pathname) return;
      e.preventDefault(); history.replaceState(null, '', '#cat-' + c); vaiPara(c === 'todos' ? '*' : c);
    });
    $$('[data-busca-btn]').forEach(function (b) { b.addEventListener('click', function () { vaiPara('*'); setTimeout(function () { bi.focus(); }, 450); }); });
    if (location.hash.indexOf('#cat-') === 0) { var h = location.hash.slice(5); setTimeout(function () { vaiPara(h === 'todos' ? '*' : h); }, 200); }
  } else {
    $$('[data-busca-btn]').forEach(function (b) { b.addEventListener('click', function () { location.href = '/#catalogo'; }); });
  }

  /* ---------- carrinho (salvo no navegador) ---------- */
  var KEY = 'diel-carrinho';
  function le() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function grava(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} desenha(); }
  var cart = $('.cart');
  function abreCarrinho(on) { if (!cart) return; cart.classList.toggle('on', on); document.body.style.overflow = on ? 'hidden' : ''; }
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
    var l = $('.cart__l', cart);
    l.innerHTML = c.length ? c.map(function (it, i) {
      return '<div class="ci"><img src="' + it.img + '" alt=""><div><b>' + it.nome + '</b><small>' + it.marca + (it.sabor ? ' · ' + it.sabor : '') + '</small>' +
        '<span class="q"><button data-i="' + i + '" data-a="-" aria-label="Diminuir">−</button><span>' + it.qtd + '</span><button data-i="' + i + '" data-a="+" aria-label="Aumentar">+</button></span></div>' +
        '<div><span class="pr">' + brl(it.qtd * it.preco) + '</span><button class="rm" data-i="' + i + '" data-a="x">remover</button></div></div>';
    }).join('') : '<p class="cart__e">Seu carrinho está vazio.<br>Escolha seus suplementos no catálogo.</p>';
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
    var sabor = '', qtd = 1;
    var fls = $$('.fl', pi);
    if (fls.length) { fls[0].classList.add('on'); sabor = fls[0].textContent; }
    fls.forEach(function (b) { b.addEventListener('click', function () { fls.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); sabor = b.textContent; }); });
    var qs = $('.qty span', pi);
    $$('.qty button', pi).forEach(function (b) {
      b.addEventListener('click', function () { qtd = Math.max(1, Math.min(20, qtd + (+b.dataset.d))); qs.textContent = qtd; });
    });
    $('#adicionar').addEventListener('click', function () {
      var p = D.produto, c = le();
      var ex = c.find(function (it) { return it.slug === p.slug && it.sabor === sabor; });
      if (ex) ex.qtd += qtd; else c.push({ slug: p.slug, nome: p.nome, marca: p.marca, preco: p.preco, img: p.img, sabor: sabor, qtd: qtd });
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
