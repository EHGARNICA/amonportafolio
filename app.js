/* =====================================================================
   Portafolio de Amon · lógica de la página
   No necesitas editar este archivo. Los videos, categorías y contactos
   se cambian en el bloque "EDITA AQUÍ" de index.html.
   ===================================================================== */
(function () {
  "use strict";

  var CFG = window.AMON || {};
  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!reduceMotion.matches) doc.classList.add("motion-ok");

  /* ---------------------------------------------------------------
     Utilidades
     --------------------------------------------------------------- */

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
        else if (k === "class") node.className = v;
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function svgIcon(path, size) {
    var s = size || 24;
    var wrap = document.createElement("span");
    wrap.innerHTML = '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true" focusable="false">' + path + "</svg>";
    return wrap.firstChild;
  }
  var ICON_PLAY = '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>';
  var ICON_LEFT = '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
  var ICON_RIGHT = '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
  var ICON_OUT = '<path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';

  function slug(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "cat";
  }

  function lowerFirst(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* ---------------------------------------------------------------
     Detección de enlaces: YouTube, Shorts, TikTok, Instagram
     Acepta "enlace" o "enlace | Título opcional"
     --------------------------------------------------------------- */

  var YT_ID = /^[A-Za-z0-9_-]{11}$/;

  function parseEntry(entry) {
    var raw = "", title = "";
    if (entry && typeof entry === "object") {
      raw = entry.url || entry.enlace || "";
      title = entry.titulo || entry.title || "";
    } else {
      var s = String(entry || "");
      var bar = s.indexOf("|");
      raw = bar < 0 ? s : s.slice(0, bar);
      title = bar < 0 ? "" : s.slice(bar + 1);
    }
    raw = raw.trim();
    title = String(title).trim();
    if (!raw) return null;
    if (!/^https?:\/\//i.test(raw)) raw = "https://" + raw;

    var u;
    try { u = new URL(raw); } catch (e) { return null; }
    var host = u.hostname.toLowerCase().replace(/^(www|m|music)\./, "");
    var item = { url: u.href, title: title, type: "link", host: host };

    if (host === "youtu.be") {
      var idA = u.pathname.split("/")[1] || "";
      if (YT_ID.test(idA)) { item.type = "youtube"; item.id = idA; }
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      var m = u.pathname.match(/^\/(shorts|embed|live|v)\/([A-Za-z0-9_-]{11})/);
      var idB = m ? m[2] : (u.searchParams.get("v") || "");
      if (YT_ID.test(idB)) {
        item.type = "youtube";
        item.id = idB;
        item.short = !!(m && m[1] === "shorts");
      }
    } else if (host === "tiktok.com" || /\.tiktok\.com$/.test(host)) {
      item.type = "tiktok";
    } else if (host === "instagram.com" || /\.instagram\.com$/.test(host)) {
      item.type = "instagram";
    }

    if (item.type === "youtube") {
      item.watch = item.short
        ? "https://www.youtube.com/shorts/" + item.id
        : "https://www.youtube.com/watch?v=" + item.id;
    }
    return item;
  }

  // Disponible en la consola para revisar enlaces: AMON_detectar("https://...")
  window.AMON_detectar = parseEntry;

  /* ---------------------------------------------------------------
     WhatsApp y enlaces de cotización
     --------------------------------------------------------------- */

  var waNumber = String(CFG.whatsapp || "").replace(/\D/g, "");
  var baseMsg = CFG.mensajeWhatsApp || "Hola Amon, vi tu portafolio y quiero cotizar una edición.";

  function waLink(msg) {
    return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(msg);
  }

  function setQuoteLink(a, msg) {
    if (waNumber) {
      a.href = waLink(msg);
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.href = "#contacto";
      a.removeAttribute("target");
    }
  }

  document.querySelectorAll(".js-quote").forEach(function (a) { setQuoteLink(a, baseMsg); });

  /* ---------------------------------------------------------------
     Logo y contacto
     --------------------------------------------------------------- */

  if (CFG.logo) {
    document.querySelectorAll(".js-logo").forEach(function (img) { img.src = CFG.logo; });
  }

  var status = document.querySelector(".copy-status");

  if (waNumber) {
    var waRow = document.querySelector('[data-contact="whatsapp"]');
    waRow.hidden = false;
    waRow.querySelector(".js-wa-text").textContent = String(CFG.whatsappTexto || "").trim() || "+" + waNumber;
    waRow.querySelector(".js-wa-link").href = waLink(baseMsg);
  }

  var dcInvite = String(CFG.discordInvitacion || "").trim();
  var dcUser = String(CFG.discordUsuario || "").trim();
  if (dcInvite || dcUser) {
    var dcRow = document.querySelector('[data-contact="discord"]');
    dcRow.hidden = false;
    dcRow.querySelector(".js-dc-text").textContent = dcUser || dcInvite.replace(/^https?:\/\//, "");
    if (dcInvite) {
      var dcLink = dcRow.querySelector(".js-dc-link");
      dcLink.hidden = false;
      dcLink.href = /^https?:\/\//.test(dcInvite) ? dcInvite : "https://" + dcInvite;
    }
    if (dcUser) {
      var dcCopy = dcRow.querySelector(".js-dc-copy");
      dcCopy.hidden = false;
      dcCopy.addEventListener("click", function () { copyText(dcUser, "Usuario de Discord copiado: " + dcUser); });
    }
  }

  if (CFG.x) {
    var xUrl = /^https?:\/\//.test(CFG.x) ? CFG.x : "https://" + CFG.x;
    var xHandle = xUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    document.querySelectorAll(".js-x-link").forEach(function (a) { a.href = xUrl; });
    var xText = document.querySelector(".js-x-text");
    if (xText) xText.textContent = xHandle;
    var footX = document.querySelector(".foot-links .js-x-link");
    if (footX) footX.textContent = "X @" + xHandle.split("/").pop();
  } else {
    var xRow = document.querySelector('[data-contact="x"]');
    if (xRow) xRow.hidden = true;
  }

  function copyText(text, okMsg) {
    function done(ok) {
      if (status) status.textContent = ok ? okMsg : "No se pudo copiar. Selecciona el texto y cópialo: " + text;
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else fallback();
    function fallback() {
      var ta = el("textarea", { readonly: true, style: "position:fixed;opacity:0" });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove();
      done(ok);
    }
  }

  var yearEl = document.querySelector(".js-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------------
     Tarjetas de video
     --------------------------------------------------------------- */

  var toneCounter = 0;

  function buildCard(item, cat, n, tall) {
    var li = el("li", { class: "card" });
    var label = (item.title ? item.title : "Video " + n + " de " + cat);

    if (item.type === "youtube") {
      var img = el("img", {
        src: "https://i.ytimg.com/vi/" + item.id + "/hqdefault.jpg",
        alt: "Miniatura: " + label,
        width: 480, height: 360,
        loading: "lazy", decoding: "async"
      });
      img.addEventListener("error", function () { li.classList.add("is-broken"); });
      img.addEventListener("load", function () {
        // YouTube responde con una imagen gris de 120 px cuando no hay miniatura
        if (img.naturalWidth && img.naturalWidth <= 120) li.classList.add("is-broken");
      });

      var media = el("span", { class: "card-media" }, [
        img,
        el("span", { class: "card-fallback" }, [
          el("span", { text: "Ver en YouTube" }),
          el("small", { text: label })
        ]),
        el("span", { class: "card-play" }, [svgIcon(ICON_PLAY, 28)])
      ]);

      var a = el("a", {
        class: "card-link",
        href: item.watch,
        target: "_blank",
        rel: "noopener",
        "aria-label": "Reproducir " + label,
        "data-yt": item.id,
        "data-tall": item.short || tall ? "1" : null,
        "data-title": label
      }, [media, buildText(item, item.short ? "YouTube Shorts" : "YouTube")]);
      li.appendChild(a);
      return li;
    }

    // TikTok, Instagram u otro enlace: póster que abre el enlace
    var site = item.type === "tiktok" ? "TikTok" : item.type === "instagram" ? "Instagram" : "el sitio";
    var big = item.type === "tiktok" ? "TikTok" : item.type === "instagram" ? "Instagram" : "Video";
    var poster = el("span", { class: "card-media card-poster", "data-tone": String(toneCounter++ % 5) }, [
      el("span", { class: "poster-cat", text: cat }),
      el("span", { class: "poster-big", text: big }),
      el("span", { class: "poster-cta" }, [document.createTextNode("Ver en " + site), svgIcon(ICON_OUT, 18)])
    ]);
    li.appendChild(el("a", {
      class: "card-link",
      href: item.url,
      target: "_blank",
      rel: "noopener",
      "aria-label": "Ver " + label + " en " + site + " (se abre en otra pestaña)"
    }, [poster, buildText(item, item.title ? site : null)]));
    return li;
  }

  function buildText(item, meta) {
    if (!item.title && !meta) return null;
    return el("span", { class: "card-text" }, [
      item.title ? el("span", { class: "card-title", text: item.title }) : null,
      meta ? el("span", { class: "card-meta", text: meta }) : null
    ]);
  }

  /* ---------------------------------------------------------------
     Precios
     --------------------------------------------------------------- */

  var moneda = String(CFG.moneda || "€").trim();

  function money(v) {
    return String(v).trim() + "\u00a0" + moneda;
  }

  // Devuelve [{ precio, duracion }] para una categoría, o [] si no tiene precio.
  function pricesFor(table, name) {
    var raw = (table || {})[name];
    if (raw === undefined || raw === null || raw === "") return [];
    var list = Array.isArray(raw) ? raw : [raw];
    return list.map(function (p) {
      return (p && typeof p === "object") ? { precio: p.precio, duracion: String(p.duracion || "").trim() } : { precio: p, duracion: "" };
    }).filter(function (p) { return p.precio !== undefined && p.precio !== null && String(p.precio).trim() !== ""; });
  }

  function lowest(list) {
    var nums = list.map(function (p) { return parseFloat(String(p.precio).replace(",", ".")); });
    var min = 0;
    nums.forEach(function (n, i) { if (!isNaN(n) && (isNaN(nums[min]) || n < nums[min])) min = i; });
    return list[min].precio;
  }

  // Texto corto junto al nombre de la pestaña: "desde 20 €" o "15 €"
  function tabPrice(list, variable) {
    if (!list.length) return "";
    return (variable || list.length > 1 ? "desde " : "") + money(lowest(list));
  }

  var priceNote = document.querySelector(".js-price-note");
  if (priceNote && String(CFG.notaPreciosVideosLargos || "").trim()) {
    priceNote.textContent = String(CFG.notaPreciosVideosLargos).trim();
    priceNote.hidden = false;
  }

  /* ---------------------------------------------------------------
     Carruseles filtrables por categoría
     --------------------------------------------------------------- */

  function buildReel(section) {
    var key = section.getAttribute("data-reel");
    var tall = section.getAttribute("data-format") === "tall";
    var root = section.querySelector("[data-reel-root]");
    var data = CFG[key] || {};
    var sectionName = section.querySelector("h2").textContent;
    // Videos largos: precio base que puede variar. Shorts: precio fijo.
    var variable = !tall;
    var priceTable = tall ? CFG.preciosShorts : CFG.preciosVideosLargos;

    var cats = Object.keys(data).map(function (name) {
      var list = Array.isArray(data[name]) ? data[name] : [];
      var items = list.map(parseEntry).filter(Boolean);
      return { name: name, items: items, prices: pricesFor(priceTable, name) };
    }).filter(function (c) { return c.items.length; });

    root.textContent = "";
    if (!cats.length) {
      root.appendChild(el("p", { class: "reel-empty", text: "Muy pronto habrá ejemplos en esta sección." }));
      return;
    }

    var base = section.id;
    var tablist = el("div", { class: "reel-tabs", role: "tablist", "aria-label": "Estilos de " + lowerFirst(sectionName) });
    var prev = el("button", { class: "reel-arrow", type: "button", "aria-label": "Videos anteriores" }, [svgIcon(ICON_LEFT)]);
    var next = el("button", { class: "reel-arrow", type: "button", "aria-label": "Más videos" }, [svgIcon(ICON_RIGHT)]);
    var arrows = el("div", { class: "reel-arrows" }, [prev, next]);
    var panel = el("div", { role: "tabpanel", id: base + "-panel" });
    var track = el("ul", { class: "reel-track", role: "list", tabindex: "0" });
    var count = el("p", { class: "reel-count", "aria-live": "polite" });
    var quote = el("a", { class: "btn btn--light reel-quote" });
    var price = el("div", { class: "reel-price" + (tall ? " reel-price--tall" : "") });
    panel.appendChild(price);
    panel.appendChild(track);

    var tabs = cats.map(function (c, i) {
      var t = el("button", {
        class: "reel-tab",
        type: "button",
        role: "tab",
        id: base + "-tab-" + slug(c.name),
        "aria-controls": base + "-panel",
        "aria-selected": "false",
        tabindex: "-1"
      }, [document.createTextNode(c.name)]);
      var hint = tabPrice(c.prices, variable);
      if (hint) t.appendChild(el("span", { class: "reel-tab-price", text: hint }));
      t.addEventListener("click", function () { select(i, false); });
      tablist.appendChild(t);
      return t;
    });

    tablist.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var j = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j === null) return;
      e.preventDefault();
      select(j, true);
    });

    root.appendChild(el("div", { class: "reel-bar" }, [tablist, arrows]));
    root.appendChild(panel);
    root.appendChild(el("div", { class: "reel-foot" }, [quote, count]));

    var current = -1;

    function select(i, focus) {
      var c = cats[i];
      tabs.forEach(function (t, k) {
        t.setAttribute("aria-selected", k === i ? "true" : "false");
        t.tabIndex = k === i ? 0 : -1;
      });
      if (focus) tabs[i].focus();
      if (i === current) return;
      current = i;

      panel.setAttribute("aria-labelledby", tabs[i].id);
      track.setAttribute("aria-label", sectionName + ": " + c.name);
      track.textContent = "";
      toneCounter = i * 2;
      var frag = document.createDocumentFragment();
      c.items.forEach(function (item, k) {
        var card = buildCard(item, c.name, k + 1, tall);
        card.classList.add("is-entering");
        card.style.setProperty("--i", String(Math.min(k, 6)));
        card.addEventListener("animationend", function () { card.classList.remove("is-entering"); }, { once: true });
        frag.appendChild(card);
      });
      track.appendChild(frag);

      // Reinicia el desplazamiento horizontal al inicio, sin animación
      track.scrollTo({ left: 0, behavior: "instant" });
      requestAnimationFrame(function () { track.scrollTo({ left: 0, behavior: "instant" }); updateArrows(); });

      price.textContent = "";
      price.hidden = !c.prices.length;
      c.prices.forEach(function (p) {
        var item = el("p", { class: "price-item" }, [
          el("span", { class: "price-amount", text: (variable ? "Desde " : "") + money(p.precio) })
        ]);
        var detail = variable ? "(puede variar)" : p.duracion;
        if (detail) {
          item.appendChild(document.createTextNode(" "));
          item.appendChild(el("span", { class: "price-detail", text: detail }));
        }
        price.appendChild(item);
      });

      var n = c.items.length;
      count.textContent = n + (n === 1 ? " video" : " videos") + " de " + c.name;
      quote.textContent = tall ? "Cotizar clips de " + lowerFirst(c.name) : "Cotizar un video de " + c.name;
      setQuoteLink(quote, tall
        ? "Hola Amon, vi tu portafolio y quiero cotizar shorts o clips (" + c.name + ")."
        : "Hola Amon, vi tu portafolio y quiero cotizar un video largo (" + c.name + ").");
      updateArrows();
    }

    function step() {
      var card = track.querySelector(".card");
      if (!card) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var w = card.getBoundingClientRect().width + gap;
      return Math.max(w, Math.floor((track.clientWidth - 40) / w) * w);
    }

    function updateArrows() {
      var max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      arrows.hidden = max <= 2;
    }

    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: reduceMotion.matches ? "auto" : "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: reduceMotion.matches ? "auto" : "smooth" }); });

    var ticking = false;
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; updateArrows(); });
    }, { passive: true });
    window.addEventListener("resize", updateArrows);

    select(0, false);
  }

  document.querySelectorAll("[data-reel]").forEach(buildReel);

  /* ---------------------------------------------------------------
     Reproductor de YouTube (youtube-nocookie) dentro de la página
     --------------------------------------------------------------- */

  var player = document.querySelector(".player");
  var frameBox = player && player.querySelector(".player-frame");
  var lastTrigger = null;

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-yt]");
    if (!a || !player || typeof player.showModal !== "function") return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openPlayer(a);
  });

  function openPlayer(a) {
    lastTrigger = a;
    var id = a.getAttribute("data-yt");
    var title = a.getAttribute("data-title") || "Video";
    player.classList.toggle("is-tall", a.getAttribute("data-tall") === "1");
    player.querySelector(".player-title").textContent = title;
    player.querySelector(".player-open").href = a.href;
    var iframe = el("iframe", {
      src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1",
      title: "Reproductor de YouTube: " + title,
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
      allowfullscreen: true,
      referrerpolicy: "strict-origin-when-cross-origin"
    });
    frameBox.textContent = "";
    frameBox.appendChild(iframe);
    player.showModal();
    player.querySelector(".player-close").focus();
  }

  if (player) {
    player.querySelector(".player-close").addEventListener("click", function () { player.close(); });
    player.addEventListener("click", function (e) { if (e.target === player) player.close(); });
    player.addEventListener("close", function () {
      frameBox.textContent = "";   // detiene el video
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ---------------------------------------------------------------
     "Mostrar más" en Sobre mí
     --------------------------------------------------------------- */

  var bio = document.querySelector(".bio");
  var more = document.getElementById("bio-mas");
  var toggle = document.querySelector(".bio-toggle");
  if (bio && more && toggle) {
    bio.classList.add("is-collapsed");
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      var animate = !reduceMotion.matches;
      if (!open) {
        var from = more.getBoundingClientRect().height;
        bio.classList.remove("is-collapsed");
        if (animate) {
          var to = more.scrollHeight;
          more.style.maxHeight = from + "px";
          more.classList.add("is-animating");
          more.offsetHeight; // fuerza el cálculo antes de animar
          more.style.maxHeight = to + "px";
          more.addEventListener("transitionend", function () {
            more.classList.remove("is-animating");
            more.style.maxHeight = "";
          }, { once: true });
        }
        toggle.setAttribute("aria-expanded", "true");
        toggle.textContent = "Mostrar menos";
      } else {
        if (animate) {
          more.style.maxHeight = more.scrollHeight + "px";
          more.classList.add("is-animating");
          more.offsetHeight;
          bio.classList.add("is-collapsed");
          more.style.maxHeight = "";
          more.addEventListener("transitionend", function () { more.classList.remove("is-animating"); }, { once: true });
        } else {
          bio.classList.add("is-collapsed");
        }
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Mostrar más";
      }
    });
  }

  /* ---------------------------------------------------------------
     Movimiento: el nombre se asienta al bajar y las secciones
     entran al aparecer. Nada de esto ocurre con
     "reducir movimiento" activado.
     --------------------------------------------------------------- */

  if (!reduceMotion.matches) {
    var queued = false;
    var onScroll = function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        var p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.95)));
        doc.style.setProperty("--mark-scale", (1 - p * 0.06).toFixed(4));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    var reveals = document.querySelectorAll(".reveal");
    reveals.forEach(function (r) {
      Array.prototype.forEach.call(r.children, function (child, i) { child.style.setProperty("--i", String(i)); });
    });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
      reveals.forEach(function (r) { io.observe(r); });
    } else {
      reveals.forEach(function (r) { r.classList.add("is-in"); });
    }
  }

  reduceMotion.addEventListener && reduceMotion.addEventListener("change", function () { location.reload(); });
})();
