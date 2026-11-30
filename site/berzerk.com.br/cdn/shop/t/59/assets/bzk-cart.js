/* Berzerk · carrinho (gaveta): order bumps, troca de tamanho na linha, prazo por CEP. */
(function () {
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var brl = function (c) { return "R$ " + (c / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var routes = window.routes || {};
  var ADD = routes.cart_add_url || "/cart/add", CHANGE = routes.cart_change_url || "/cart/change", UPDATE = routes.cart_update_url || "/cart/update";

  /* toast */
  var toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "bzk-toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 2400);
  }

  /* re-render da gaveta com o HTML que a Shopify devolve em `sections` */
  function cartEl() { return document.querySelector("cart-notification"); }
  function refresh(sectionHtml) {
    var el = document.getElementById("minicart-form");
    if (el && sectionHtml) { var html = new DOMParser().parseFromString(sectionHtml, "text/html"), nf = html.querySelector("#minicart-form"); if (nf) el.innerHTML = nf.innerHTML; }
    var c = cartEl(); if (c && typeof c.cartAction === "function") c.cartAction();
    fetch("/cart.js", { credentials: "same-origin" }).then(function (r) { return r.json(); }).then(function (cart) {
      $$(".cart-count").forEach(function (e) { e.innerHTML = e.classList.contains("cart-count-drawer") ? "(" + cart.item_count + ")" : (cart.item_count > 100 ? "~" : cart.item_count); });
      if (document.querySelector("header-total-price") && document.querySelector("header-total-price").updateTotal) document.querySelector("header-total-price").updateTotal(cart);
    }).catch(function () {});
    if (window.BlsLazyloadImg && BlsLazyloadImg.init) { try { BlsLazyloadImg.init(); } catch (e) {} }
  }
  function post(url, body) {
    return fetch(url, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }
  function addVariant(id, qty) {
    return post(ADD, { items: [{ id: +id, quantity: qty || 1 }], sections: ["minicart-form"], sections_url: location.pathname }).then(function (j) {
      if (j && j.status) { toast(j.description || j.message || "Não foi possível adicionar."); return false; }
      refresh(j && j.sections && j.sections["minicart-form"]); return true;
    }).catch(function () { toast("Falha de conexão. Tente de novo."); return false; });
  }
  /* troca de tamanho em UMA requisição: zera a linha antiga e define a quantidade da variante nova (somando o que já havia) */
  function swapVariant(key, id, qty, existing) {
    var updates = {}; updates[key] = 0; updates[id] = (+existing || 0) + (+qty || 1);
    return post(UPDATE, { updates: updates, sections: ["minicart-form"], sections_url: location.pathname }).then(function (j) {
      if (!j || j.status) { toast((j && (j.description || j.message)) || "Não foi possível trocar o tamanho."); return false; }
      refresh(j.sections && j.sections["minicart-form"]); return true;
    }).catch(function () { toast("Falha de conexão. Tente de novo."); return false; });
  }
  function openCart() { var c = cartEl(); if (c && typeof c.open === "function") c.open(); }

  /* ---------- prazo por CEP ---------- */
  var F = [["SP", 1000, 19999], ["RJ", 20000, 28999], ["ES", 29000, 29999], ["MG", 30000, 39999], ["BA", 40000, 48999], ["SE", 49000, 49999], ["PE", 50000, 56999], ["AL", 57000, 57999], ["PB", 58000, 58999], ["RN", 59000, 59999], ["CE", 60000, 63999], ["PI", 64000, 64999], ["MA", 65000, 65999], ["PA", 66000, 68899], ["AP", 68900, 68999], ["AM", 69000, 69299], ["RR", 69300, 69399], ["AM", 69400, 69899], ["AC", 69900, 69999], ["DF", 70000, 72799], ["GO", 72800, 72999], ["DF", 73000, 73699], ["GO", 73700, 76799], ["RO", 76800, 76999], ["TO", 77000, 77999], ["MT", 78000, 78899], ["MS", 79000, 79999], ["PR", 80000, 87999], ["SC", 88000, 89999], ["RS", 90000, 99999]];
  var DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  var pad = function (n) { return String(n).length < 2 ? "0" + n : String(n); };
  var fd = function (d) { return DIAS[d.getDay()] + ", " + pad(d.getDate()) + "/" + pad(d.getMonth() + 1); };
  var ufDe = function (c) { var p = +c.slice(0, 5); for (var i = 0; i < F.length; i++) if (p >= F[i][1] && p <= F[i][2]) return F[i][0]; return null; };
  function getInfo() { try { return JSON.parse(localStorage.getItem("bzk_cep_info") || "null"); } catch (e) { return null; } }
  function renderPrazo() {
    var box = $("[data-bzk-prazo]"); if (!box) return;
    var res = $("[data-bzk-prazo-res]", box), form = $("[data-bzk-prazo-form]", box), txt = $("[data-bzk-prazo-txt]", box), inp = $("[data-bzk-prazo-in]", box);
    var PR = {}; try { PR = JSON.parse(box.getAttribute("data-prazos") || "{}"); } catch (e) {}
    var cep = ""; try { cep = localStorage.getItem("bzk_cep") || ""; } catch (e) {}
    var dig = cep.replace(/\D/g, ""), uf = dig.length === 8 ? ufDe(dig) : null;
    if (uf && PR[uf]) {
      var d = new Date(); d.setDate(d.getDate() + Math.max(3, Math.floor(+PR[uf])));
      var info = getInfo(), where = info && info.cep === dig && info.city ? info.city + " - " + uf : uf;
      txt.innerHTML = "Chega até <b>" + fd(d) + "</b> · " + esc(where);
      res.hidden = false; form.hidden = true;
      if (!(info && info.cep === dig)) fetch("https://viacep.com.br/ws/" + dig + "/json/").then(function (r) { return r.json(); }).then(function (j) { if (j && !j.erro) { try { localStorage.setItem("bzk_cep_info", JSON.stringify({ cep: dig, city: j.localidade })); } catch (e) {} txt.innerHTML = "Chega até <b>" + fd(d) + "</b> · " + esc(j.localidade + " - " + uf); } }).catch(function () {});
    } else {
      var tog = $("[data-bzk-prazo-tog]", box), open = box.classList.contains("open");
      res.hidden = true; if (tog) { tog.hidden = false; tog.setAttribute("aria-expanded", open ? "true" : "false"); } form.hidden = !open; if (inp && cep) inp.value = cep;
    }
  }

  /* CEP digitado na página de produto: atualiza o prazo da gaveta na hora */
  document.addEventListener("bzk:cep", function () { renderPrazo(); });

  /* ---------- eventos (delegados: o #minicart-form é re-renderizado a cada mudança) ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    var b;
    if ((b = t.closest("[data-bzk-size-toggle]"))) { var box = b.parentNode.querySelector(".bzk-ci__sizes"); if (box) { box.hidden = !box.hidden; b.setAttribute("aria-expanded", box.hidden ? "false" : "true"); } return; }
    if ((b = t.closest("[data-bzk-swap]"))) {
      if (b.disabled || b.classList.contains("cur") || b.classList.contains("loading")) return;
      var ci = b.closest(".bzk-ci"), lbl = ci && ci.querySelector(".bzk-ci__tog b"), old = lbl ? lbl.textContent : "", novo = b.textContent.trim();
      if (lbl) lbl.textContent = novo; var szs = ci && ci.querySelector(".bzk-ci__sizes"); if (szs) szs.hidden = true; b.classList.add("loading");
      swapVariant(b.getAttribute("data-key"), b.getAttribute("data-variant"), +b.getAttribute("data-qty") || 1, b.getAttribute("data-existing")).then(function (ok) {
        if (ok) toast("Tamanho trocado para " + novo); else { if (lbl) lbl.textContent = old; b.classList.remove("loading"); }
      });
      return;
    }
    if ((b = t.closest("[data-bzk-bump-add]"))) {
      var row = b.closest("[data-bzk-bump]"), sel = row && row.querySelector(".bzk-ob__sel"), vid = b.getAttribute("data-bzk-bump-add") || (sel && sel.value);
      if (!vid || b.disabled) return; b.disabled = true;
      var wasAdded = row.classList.contains("added"), oldHtml = b.innerHTML;
      row.classList.add("added"); b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg> No carrinho';
      toast(row.querySelector(".bzk-ob__t b").textContent.trim() + " adicionada");
      addVariant(vid).then(function (ok) { b.disabled = false; if (!ok) { if (!wasAdded) row.classList.remove("added"); b.innerHTML = oldHtml; } });
      return;
    }
    if ((b = t.closest("[data-bzk-obs-prev], [data-bzk-obs-next]"))) {
      var row = b.closest("[data-bzk-bumps]").querySelector("[data-bzk-obs-row]"), card = row && row.querySelector(".bzk-ob");
      if (row) {
        var step = (row.clientWidth || 300) * (b.hasAttribute("data-bzk-obs-prev") ? -1 : 1);
        var cur = row.hasAttribute("data-alvo") ? +row.getAttribute("data-alvo") : row.scrollLeft;
        var alvo = Math.max(0, Math.min(row.scrollWidth - row.clientWidth, cur + step));
        row.setAttribute("data-alvo", alvo); row.scrollTo({ left: alvo, behavior: "smooth" });
        clearTimeout(row.__alvoT); row.__alvoT = setTimeout(function () { row.removeAttribute("data-alvo"); }, 700);
      }
      return;
    }
    if ((b = t.closest("[data-bzk-prazo-edit]"))) { var bx = b.closest("[data-bzk-prazo]"); bx.classList.add("open"); $("[data-bzk-prazo-res]", bx).hidden = true; var tg = $("[data-bzk-prazo-tog]", bx); if (tg) { tg.hidden = false; tg.setAttribute("aria-expanded", "true"); } $("[data-bzk-prazo-form]", bx).hidden = false; var i = $("[data-bzk-prazo-in]", bx); if (i) i.focus(); return; }
    if ((b = t.closest("[data-bzk-prazo-tog]"))) { var bx2 = b.closest("[data-bzk-prazo]"), op = !bx2.classList.contains("open"); bx2.classList.toggle("open", op); b.setAttribute("aria-expanded", op ? "true" : "false"); $("[data-bzk-prazo-form]", bx2).hidden = !op; if (op) { var i2 = $("[data-bzk-prazo-in]", bx2); if (i2) i2.focus(); } return; }
  });
  document.addEventListener("input", function (e) { var i = e.target; if (i && i.matches && i.matches("[data-bzk-prazo-in]")) { var v = i.value.replace(/\D/g, "").slice(0, 8); if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5); i.value = v; } });
  document.addEventListener("submit", function (e) {
    var f = e.target; if (!f.matches || !f.matches("[data-bzk-prazo-form]")) return;
    e.preventDefault(); var i = $("[data-bzk-prazo-in]", f), dig = (i.value || "").replace(/\D/g, "");
    if (dig.length !== 8 || !ufDe(dig)) { f.classList.add("err"); return; }
    f.classList.remove("err"); try { localStorage.setItem("bzk_cep", i.value); localStorage.removeItem("bzk_cep_info"); } catch (x) {}
    var bx3 = f.closest("[data-bzk-prazo]"); if (bx3) bx3.classList.remove("open");
    renderPrazo();
  });

  /* contador "n/N" dos bumps (um card por vez) */
  document.addEventListener("scroll", function (e) {
    var row = e.target; if (!row.matches || !row.matches("[data-bzk-obs-row]")) return;
    var n = row.parentNode.querySelector("[data-bzk-obs-n]"), w = row.clientWidth || 1;
    if (n) n.textContent = (Math.round(row.scrollLeft / w) + 1) + "/" + row.getAttribute("data-total");
  }, true);

  /* carrossel dos bumps: arrastar com o mouse (só ponteiro fino; no toque o scroll nativo já resolve) */
  var drag = null;
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    var row = e.target.closest && e.target.closest("[data-bzk-obs-row]"); if (!row) return;
    drag = { row: row, x: e.clientX, left: row.scrollLeft, moved: false };
  });
  document.addEventListener("pointermove", function (e) {
    if (!drag) return; var dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 4) return;
    drag.moved = true; drag.row.classList.add("dragging"); drag.row.scrollLeft = drag.left - dx; e.preventDefault();
  });
  document.addEventListener("pointerup", function () { if (drag) { var r = drag.row; setTimeout(function () { r.classList.remove("dragging"); }, 0); } drag = null; });
  document.addEventListener("click", function (e) { var row = e.target.closest && e.target.closest("[data-bzk-obs-row]"); if (row && row.classList.contains("dragging")) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* re-render do #minicart-form → recalcula o prazo */
  /* bilhetes de desconto: rasga só os que foram liberados desde a última vez (faixa guardada na sessão) */
  function bilhetes() {
    var w = document.querySelector("[data-bzk-bil]"); if (!w) return;
    var n = +w.getAttribute("data-n") || 0, prev = 0;
    try { prev = +sessionStorage.getItem("bzk_bil") || 0; sessionStorage.setItem("bzk_bil", n); } catch (x) {}
    if (n > prev) w.querySelectorAll(".bzk-tk.ok").forEach(function (t) { if (+t.getAttribute("data-i") > prev) { t.style.setProperty("animation-delay", "0s"); t.classList.add("rasga"); } });
  }

  /* cupom do bilhete: copia o código */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-bzk-cupom]"); if (!b) return;
    e.preventDefault();
    var c = b.getAttribute("data-bzk-cupom"), em = b.querySelector("em");
    var ok = function () { b.classList.add("ok"); if (em) em.textContent = "Copiado"; setTimeout(function () { b.classList.remove("ok"); if (em) em.textContent = "Copiar"; }, 2000); };
    /* sem permissão de área de transferência (navegador do Instagram/TikTok): cai no execCommand */
    var velho = function () { var t = document.createElement("textarea"); t.value = c; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(t); t.select(); t.setSelectionRange(0, c.length); var r = false; try { r = document.execCommand("copy"); } catch (x) {} t.remove(); if (r) ok(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).then(ok, velho); else velho();
  });

  function boot() {
    renderPrazo(); bilhetes();
    var mf = document.getElementById("minicart-form");
    if (mf && !mf.__bzkObs && window.MutationObserver) { mf.__bzkObs = new MutationObserver(function () { clearTimeout(mf.__bzkT); mf.__bzkT = setTimeout(function () { renderPrazo(); bilhetes(); }, 60); }); mf.__bzkObs.observe(mf, { childList: true }); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  window.bzkCart = { addVariant: addVariant, refresh: refresh, openCart: openCart };
})();
