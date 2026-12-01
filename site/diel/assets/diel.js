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
    var qtd = function () { return Math.round(Math.min(160, (innerWidth * innerHeight) / 9000)); };
    function nova(inicio) {
      var z = Math.random() * 0.85 + 0.15, red = Math.random() < 0.35;
      return { x: Math.random() * W, y: inicio ? Math.random() * H : H + 10, z: z, r: (Math.random() * 1.8 + 0.7) * z * dpr,
        vy: (0.3 + Math.random() * 0.75) * z * dpr, fase: Math.random() * 6.28, osc: 0.4 + Math.random() * 0.8, a: 0.3 + Math.random() * 0.6,
        cor: red ? '255,' + (40 + Math.round(Math.random() * 50)) + ',' + (60 + Math.round(Math.random() * 30)) : '255,255,255' };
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
        cx.fillStyle = 'rgba(' + p.cor + ',' + a.toFixed(3) + ')'; cx.fill();
        if (p.z > 0.6) { cx.beginPath(); cx.arc(x, y, p.r * 4.5, 0, 6.283); cx.fillStyle = 'rgba(' + p.cor + ',' + (a * 0.1).toFixed(3) + ')'; cx.fill(); }
      }
      requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  /* ---------- cabeçalho flutuante + barra de progresso ---------- */
  var hd = $('.hd'), prog = $('.prog i'), tkp = false;
  function rola() {
    if (tkp) return; tkp = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, pageYOffset / max)) : 0;
      if (prog) { prog.style.setProperty('--p', p.toFixed(4)); prog.parentNode.classList.toggle('on', p > 0.004); }
      if (hd) hd.classList.toggle('rolou', pageYOffset > 30);
      tkp = false;
    });
  }
  window.addEventListener('scroll', rola, { passive: true }); window.addEventListener('resize', rola); rola();

  /* ---------- raios sobre o anel 3D ---------- */
  var rc = $('.raios');
  if (rc && rc.getContext && !reduz) {
    var rx = rc.getContext('2d'), rwp = rc.parentNode, RW, RH, rd = Math.min(devicePixelRatio || 1, 2);
    var rtam = function () { RW = rc.width = rc.offsetWidth * rd; RH = rc.height = rc.offsetHeight * rd; };
    rtam(); window.addEventListener('resize', rtam);
    function caminho(x1, y1, x2, y2, des) {
      var pts = [[x1, y1], [x2, y2]];
      for (var k = 0; k < 6; k++) {
        var n = [pts[0]];
        for (var i = 1; i < pts.length; i++) {
          var a = pts[i - 1], b = pts[i], mxp = (a[0] + b[0]) / 2, myp = (a[1] + b[1]) / 2;
          n.push([mxp + (Math.random() - 0.5) * des, myp + (Math.random() - 0.5) * des * 0.35], b);
        }
        pts = n; des *= 0.55;
      }
      return pts;
    }
    function traca(pts, larg, alfa) {
      rx.beginPath(); rx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length; i++) rx.lineTo(pts[i][0], pts[i][1]);
      rx.lineJoin = 'miter';
      rx.shadowBlur = 26 * rd; rx.shadowColor = 'rgba(255,40,70,' + alfa + ')';
      rx.strokeStyle = 'rgba(255,70,95,' + (alfa * 0.8) + ')'; rx.lineWidth = larg * 3 * rd; rx.stroke();
      rx.shadowBlur = 10 * rd; rx.shadowColor = 'rgba(255,255,255,' + alfa + ')';
      rx.strokeStyle = 'rgba(255,255,255,' + alfa + ')'; rx.lineWidth = larg * rd; rx.stroke();
    }
    function raio() {
      if (document.hidden) return setTimeout(raio, 1500);
      var bolts = [], n = Math.random() < 0.35 ? 2 : 1;
      for (var j = 0; j < n; j++) {
        var x1 = RW * (0.2 + Math.random() * 0.6), x2 = RW * (0.3 + Math.random() * 0.4), y2 = RH * (0.38 + Math.random() * 0.18);
        var main = caminho(x1, 0, x2, y2, RW * 0.28), b = { main: main, ramos: [] };
        for (var r = 0; r < 3; r++) {
          var s = main[Math.floor(main.length * (0.25 + Math.random() * 0.5))];
          b.ramos.push(caminho(s[0], s[1], s[0] + (Math.random() - 0.5) * RW * 0.3, s[1] + RH * (0.08 + Math.random() * 0.14), RW * 0.08));
        }
        bolts.push(b);
      }
      var t0 = performance.now(), dur = 650;
      rwp.classList.add('flash');
      (function anima(t) {
        var k = (t - t0) / dur; rx.clearRect(0, 0, RW, RH);
        if (k >= 1) { rwp.classList.remove('flash'); return; }
        var alfa = k < 0.12 ? 1 : k < 0.22 ? 0.25 : k < 0.32 ? 0.95 : Math.max(0, 1 - (k - 0.32) / 0.68);
        bolts.forEach(function (b) { traca(b.main, 1.6, alfa); b.ramos.forEach(function (rm) { traca(rm, 0.8, alfa * 0.7); }); });
        if (k > 0.4) rwp.classList.remove('flash');
        requestAnimationFrame(anima);
      })(t0);
      setTimeout(raio, 1400 + Math.random() * 2600);
    }
    setTimeout(raio, 900);
  }

  /* ---------- inclinação 3D ---------- */
  // Movimento suave: o alvo segue o cursor com amortecimento (sem saltos), a área medida
  // não muda quando o card gira e sair/entrar rápido pela borda não faz o card "trocar de lado".
  function tilt(el, alvo, max, baseX) {
    if (reduz || toque || !el || !alvo) return;
    baseX = baseX || 0;
    var cx = 0, cy = 0, tx = 0, ty = 0, rodando = false, dentro = false, saida = 0, rect = null;
    function medir() { rect = el.getBoundingClientRect(); }
    function passo() {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      alvo.style.setProperty('--rx', (baseX + cx).toFixed(2) + 'deg');
      alvo.style.setProperty('--ry', cy.toFixed(2) + 'deg');
      if (dentro || Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) requestAnimationFrame(passo);
      else { rodando = false; el.classList.remove('is-tilt'); if (!baseX) { alvo.style.removeProperty('--rx'); alvo.style.removeProperty('--ry'); } }
    }
    function liga() { if (!rodando) { rodando = true; el.classList.add('is-tilt'); requestAnimationFrame(passo); } }
    el.addEventListener('pointerenter', function () { clearTimeout(saida); dentro = true; medir(); liga(); });
    el.addEventListener('pointermove', function (e) {
      if (!rect) medir();
      var x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      var y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      tx = (.5 - y) * max * 2; ty = (x - .5) * max * 2;
      alvo.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      alvo.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      dentro = true; liga();
    });
    el.addEventListener('pointerleave', function () {
      clearTimeout(saida);
      saida = setTimeout(function () { dentro = false; tx = 0; ty = 0; rect = null; liga(); }, 140);
    });
    window.addEventListener('scroll', function () { rect = null; }, { passive: true });
  }
  $$('.card').forEach(function (c) { tilt(c, $('.card__in', c), 8); });
  $$('.tile').forEach(function (c) { tilt(c, $('.tile__in', c), 6); });
  var stb = $('.stage'); if (stb) tilt(stb, $('.stage__c', stb), 11);
  var rw = $('.ring-wrap'); if (rw) tilt(rw, $('.ring', rw), 6, -8);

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
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { abreCarrinho(false); abreMenu(false); if (window.__wzFecha) window.__wzFecha(); } });

  var novoItem = '';
  function desenha() {
    var c = le(), n = 0, tot = 0;
    c.forEach(function (it) { n += it.qtd; tot += it.qtd * it.preco; });
    $$('.ct').forEach(function (b) { b.textContent = n; b.classList.toggle('on', n > 0); });
    if (!cart) return;
    var lixo = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
    $('.cart__l', cart).innerHTML = c.length ? c.map(function (it, i) {
      return '<div class="ci' + (novoItem === it.slug + '|' + it.sabor ? ' novo' : '') + '"><a href="/produto/' + it.slug + '/" class="ci__img"><img src="' + it.img + '" alt=""></a>' +
        '<div class="ci__tx"><small>' + it.marca + '</small><b>' + it.nome + '</b>' + (it.sabor ? '<span class="ci__sab">' + it.sabor + '</span>' : '') +
        '<span class="q"><button data-i="' + i + '" data-a="-" aria-label="Diminuir">−</button><span>' + it.qtd + '</span><button data-i="' + i + '" data-a="+" aria-label="Aumentar">+</button></span></div>' +
        '<div class="ci__r"><button class="rm" data-i="' + i + '" data-a="x" aria-label="Remover">' + lixo + '</button><span class="pr">' + brl(it.qtd * it.preco) + '</span>' +
        (it.qtd > 1 ? '<small class="un">' + brl(it.preco) + ' cada</small>' : '') + '</div></div>';
    }).join('') : '<div class="cart__e"><span class="cart__eic">' + ($('[data-cart] svg') ? $('[data-cart] svg').outerHTML : '') + '</span><b>Seu carrinho está vazio</b><p>Escolha seus suplementos e eles aparecem aqui.</p><a class="btn btn--ghost btn--sm" href="/produtos/">Ver produtos</a></div>';
    novoItem = '';
    cart.classList.toggle('vazio', !c.length);
    var cn = $('.cart__n', cart); if (cn) cn.textContent = n + (n === 1 ? ' item' : ' itens');
    var sv = $('.cart__subv', cart); if (sv) sv.textContent = brl(tot);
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

  /* ---------- Diel no WhatsApp: conversa simulada que leva ao WhatsApp de verdade ---------- */
  var wz = $('.wz');
  if (wz && D.whatsapp) {
    var nome = D.atendente || 'Diel', corpo = $('.wz__b', wz), qr = $('.wz__q', wz), stt = $('.wz__h small', wz);
    var peek = $('.wz__peek', wz), badge = $('.wz__n', wz), iniciou = false, aberto = false;
    var hora = function () { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
    var escH = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var linkZap = function (txt) { return 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(txt); };
    var PZ = D.produto, car = le(), totCar = car.reduce(function (s, it) { return s + it.qtd * it.preco; }, 0), nCar = car.reduce(function (s, it) { return s + it.qtd; }, 0);
    var h = new Date().getHours(), saud = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';

    var gancho = PZ ? 'Curtiu o ' + PZ.nome + '? Posso te ajudar 👊'
      : nCar ? 'Vi que tem ' + nCar + (nCar > 1 ? ' itens' : ' item') + ' no seu carrinho. Fecho com você?'
      : D.pagina === 'produtos' ? 'Precisa de ajuda pra escolher? Me chama!' : saud + '! Bora montar seu stack? 💪';
    $('span', peek).textContent = gancho;

    function bolha(html, quem) {
      var m = document.createElement('div'); m.className = 'wz__m ' + quem;
      m.innerHTML = html + '<time>' + hora() + '</time>'; corpo.appendChild(m); corpo.scrollTop = corpo.scrollHeight; return m;
    }
    function digita(ms) {
      return new Promise(function (ok) {
        stt.textContent = 'digitando…'; stt.classList.add('dig');
        var t = document.createElement('div'); t.className = 'wz__typing'; t.innerHTML = '<i></i><i></i><i></i>';
        corpo.appendChild(t); corpo.scrollTop = corpo.scrollHeight;
        setTimeout(function () { t.remove(); stt.textContent = 'online'; stt.classList.remove('dig'); ok(); }, ms);
      });
    }
    function fala(lista) {
      return lista.reduce(function (pr, html) {
        return pr.then(function () { return digita(Math.min(1900, 500 + html.replace(/<[^>]+>/g, '').length * 22)); }).then(function () { bolha(html, 'dele'); });
      }, Promise.resolve());
    }
    function botoes(op) {
      qr.innerHTML = '';
      op.forEach(function (o) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = o.t;
        b.addEventListener('click', function () { responde(o.t, o.msg); });
        qr.appendChild(b);
      });
    }
    function chamaZap(msg) {
      return fala(['Perfeito! Te chamo agora no meu WhatsApp, é só tocar no botão 👇']).then(function () {
        var a = document.createElement('a'); a.className = 'wz__go'; a.href = linkZap(msg); a.target = '_blank'; a.rel = 'noopener';
        a.innerHTML = $('.wz__ico', wz).innerHTML + ' Continuar no WhatsApp';
        corpo.appendChild(a); corpo.scrollTop = corpo.scrollHeight;
        setTimeout(function () { window.open(a.href, '_blank', 'noopener'); }, 1200);
      });
    }
    function responde(txt, msg) {
      qr.innerHTML = ''; bolha(escH(txt), 'eu'); chamaZap(msg || txt);
    }
    function inicia() {
      if (iniciou) return; iniciou = true;
      var abre = ['Olá! Aqui é o <strong>' + escH(nome) + '</strong>, da <strong>' + escH(D.loja) + '</strong> 🐉'];
      var ops;
      if (PZ) {
        abre.push('Vi que você está olhando o <strong>' + escH(PZ.nome) + '</strong> da ' + escH(PZ.marca) + ':' +
          '<a class="prod" href="#" onclick="return false"><img src="' + PZ.img + '" alt=""><span><b>' + escH(PZ.nome) + ' ' + escH(PZ.tamanho || '') + '</b><br>R$ ' + PZ.preco.toFixed(2).replace('.', ',') + '</span></a>');
        abre.push('Quer que eu separe um pra você? Também tiro qualquer dúvida sobre sabor, uso ou resultado.');
        ops = [{ t: 'Quero comprar esse', msg: 'Olá ' + nome + '! Quero comprar o ' + PZ.marca + ' ' + PZ.nome + ' ' + (PZ.tamanho || '') + ' (R$ ' + PZ.preco.toFixed(2).replace('.', ',') + ').' },
          { t: 'Tenho uma dúvida', msg: 'Olá ' + nome + '! Tenho uma dúvida sobre o ' + PZ.marca + ' ' + PZ.nome + '.' }];
      } else if (nCar) {
        abre.push('Vi que você já separou <strong>' + nCar + (nCar > 1 ? ' itens' : ' item') + '</strong> no carrinho (R$ ' + totCar.toFixed(2).replace('.', ',') + '). Fecho seu pedido agora mesmo!');
        ops = [{ t: 'Fechar meu pedido', msg: 'Olá ' + nome + '! Quero fechar este pedido:\n' + car.map(function (it) { return '• ' + it.qtd + 'x ' + it.marca + ' ' + it.nome + (it.sabor ? ' (' + it.sabor + ')' : ''); }).join('\n') + '\nTotal: R$ ' + totCar.toFixed(2).replace('.', ',') },
          { t: 'Tirar uma dúvida', msg: 'Olá ' + nome + '! Tenho uma dúvida antes de fechar meu pedido.' }];
      } else {
        abre.push(D.pagina === 'produtos' ? 'Tá procurando whey, creatina ou pré-treino? Me fala seu objetivo que eu te indico o melhor.' : 'Me conta seu objetivo que eu te indico os produtos certos 💪');
        ops = [{ t: 'Ganhar massa', msg: 'Olá ' + nome + '! Quero ganhar massa muscular. O que você me indica?' },
          { t: 'Secar / definir', msg: 'Olá ' + nome + '! Quero secar e definir. O que você me indica?' },
          { t: 'Mais energia no treino', msg: 'Olá ' + nome + '! Quero mais energia no treino. O que você me indica?' }];
      }
      fala(abre).then(function () { botoes(ops); });
    }
    function abre(v) {
      aberto = v; wz.classList.toggle('aberto', v); peek.classList.remove('on'); badge.classList.remove('on');
      if (v) { inicia(); setTimeout(function () { $('.wz__f input', wz).focus({ preventScroll: true }); }, 400); }
    }
    window.__wzFecha = function () { if (aberto) abre(false); };
    $$('[data-wz-open]').forEach(function (b) { b.addEventListener('click', function () { abre(true); }); });
    $('.wz__btn', wz).addEventListener('click', function () { abre(!aberto); });
    $('.wz__x', wz).addEventListener('click', function () { abre(false); });
    peek.addEventListener('click', function (e) { if (e.target.closest('button')) { peek.classList.remove('on'); e.stopPropagation(); return; } abre(true); });
    $('.wz__f', wz).addEventListener('submit', function (e) {
      e.preventDefault(); var i = $('input', this), v = i.value.trim(); if (!v) return; i.value = '';
      if (!iniciou) { iniciou = true; }
      responde(v, 'Olá ' + nome + '! ' + v);
    });
    // a mensagem aparece sozinha depois de alguns segundos, como uma notificação
    var visto = false; try { visto = sessionStorage.getItem('wz-visto') === '1'; } catch (e) {}
    setTimeout(function () {
      if (aberto) return; badge.classList.add('on');
      if (!visto) { peek.classList.add('on'); try { sessionStorage.setItem('wz-visto', '1'); } catch (e) {} setTimeout(function () { peek.classList.remove('on'); }, 9000); }
    }, PZ ? 4500 : 6000);
  }

  /* ---------- bento "por que": luz no cursor, números contando, abas de objetivo ---------- */
  $$('.bx, .dqx__it, .help').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--x', (e.clientX - r.left) + 'px'); b.style.setProperty('--y', (e.clientY - r.top) + 'px');
    });
  });
  var scan = $('.scan');
  if (scan) {
    var conta = function () {
      $$('b[data-n]', scan).forEach(function (el) {
        var alvo = parseFloat(el.dataset.n), dec = +el.dataset.d, t0 = performance.now();
        (function f(t) {
          var k = Math.min(1, (t - t0) / 1300), v = alvo * (1 - Math.pow(1 - k, 3));
          el.textContent = dec ? v.toFixed(1).replace('.', ',') : Math.round(v);
          if (k < 1) requestAnimationFrame(f);
        })(t0);
      });
    };
    if ('IntersectionObserver' in window && !reduz) {
      var ios = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { conta(); ios.disconnect(); } }, { threshold: 0.4 });
      ios.observe(scan);
    } else conta();
  }
  $$('.obj').forEach(function (o) {
    var bs = $$('.obj__tabs button', o), ps = $$('.obj__p', o), auto = 0;
    function vai(i) {
      bs.forEach(function (b, j) { b.setAttribute('aria-selected', i === j); });
      ps.forEach(function (p, j) { p.classList.toggle('on', i === j); });
    }
    bs.forEach(function (b, i) { b.addEventListener('click', function () { clearInterval(auto); vai(i); }); });
    // troca sozinho enquanto ninguém mexe
    var atual = 0;
    if (!reduz) auto = setInterval(function () { if (document.hidden) return; atual = (atual + 1) % bs.length; vai(atual); }, 4500);
    o.addEventListener('pointerenter', function () { clearInterval(auto); });
  });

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
      novoItem = p.slug + '|' + sabor;
      grava(c);
      $$('[data-cart]').forEach(function (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
      abreCarrinho(true);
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
