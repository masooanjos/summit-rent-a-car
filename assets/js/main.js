(function () {
  "use strict";

  var WHATSAPP_NUMBER = "16893278539";
  var WHATSAPP_BASE = "https://wa.me/" + WHATSAPP_NUMBER;
  var WHATSAPP_LINK = WHATSAPP_BASE;

  function waUrl(text) {
    return text ? WHATSAPP_BASE + "?text=" + encodeURIComponent(text) : WHATSAPP_BASE;
  }

  var WA_MESSAGES = {
    "nav-wa": {
      pt: "Olá! Estava no menu do site da Summit e gostaria de tirar algumas dúvidas sobre o aluguel de carros em Orlando.",
      en: "Hi! I was in the menu on Summit's website and have a few questions about renting a car in Orlando."
    },
    "header-wa": {
      pt: "Olá! Gostaria de fazer uma cotação para alugar um carro em Orlando com a Summit. Poderiam me ajudar?",
      en: "Hi! I'd like to get a quote to rent a car in Orlando with Summit. Could you help me?"
    },
    "hero-wa": {
      pt: "Olá! Vi as condições da Summit (sem caução, seguro e pedágio inclusos) e gostaria de consultar valores e disponibilidade para a minha viagem a Orlando.",
      en: "Hi! I saw Summit's terms (no deposit, insurance and toll tag included) and would like to check prices and availability for my trip to Orlando."
    },
    "steps-wa": {
      pt: "Olá! Gostaria de iniciar minha reserva de carro em Orlando pelo passo a passo sem burocracia da Summit.",
      en: "Hi! I'd like to start my car rental reservation in Orlando following Summit's simple booking steps."
    },
    "exp-wa": {
      pt: "Olá! Quero planejar minha viagem a Orlando com atendimento em português e sem filas. Como posso reservar meu carro com a Summit?",
      en: "Hi! I want to plan my trip to Orlando with friendly service and no lines. How can I reserve my car with Summit?"
    },
    "about-wa": {
      pt: "Olá! Conheci a história da Summit pelo site e gostaria de falar com a equipe sobre o aluguel de carro para a minha viagem.",
      en: "Hi! I read about Summit on your website and would like to talk to your team about renting a car for my trip."
    },
    "faq-wa": {
      pt: "Olá! Estava lendo as dúvidas frequentes no site e ainda tenho uma pergunta sobre a locação. Poderiam me orientar?",
      en: "Hi! I was reading the FAQ on your website and still have a question about renting. Could you help me out?"
    },
    "final-wa": {
      pt: "Olá! Estou pronto para pegar a estrada em Orlando e quero garantir meu carro com a Summit. Pode me passar os próximos passos?",
      en: "Hi! I'm ready to hit the road in Orlando and want to lock in my car with Summit. Could you guide me through the next steps?"
    },
    "float-wa": {
      pt: "Olá! Estou no site da Summit Rent a Car e gostaria de atendimento pelo WhatsApp.",
      en: "Hi! I'm on the Summit Rent a Car website and would like some assistance on WhatsApp."
    },
    "footer-wa": {
      pt: "Olá! Encontrei o contato da Summit no rodapé do site e gostaria de solicitar um atendimento.",
      en: "Hi! I found Summit's contact on your website footer and would like to get in touch."
    }
  };

  function updateWaCtaLinks() {
    var l = lang();
    document.querySelectorAll("[data-cta]").forEach(function (el) {
      var ctaKey = el.getAttribute("data-cta");
      if (WA_MESSAGES[ctaKey]) {
        var msg = WA_MESSAGES[ctaKey][l] || WA_MESSAGES[ctaKey].pt;
        el.setAttribute("href", waUrl(msg));
      }
    });
  }

  // O Google Tag Manager (GTM-W9N7584C) e o Consent Mode sao carregados no <head> de cada pagina.
  // Configure o GA4 dentro do GTM. Os IDs abaixo so sao usados se preenchidos (fora do GTM).
  var GA4_ID = "G-XXXXXXXXXX";
  var META_PIXEL_ID = "XXXXXXXXXXXXXXX";

  function isSet(id) {
    return id && id.indexOf("XXX") === -1;
  }

  function gtagConsent(state) {
    window.dataLayer = window.dataLayer || [];
    var g = window.gtag || function () { window.dataLayer.push(arguments); };
    g("consent", "update", {
      analytics_storage: state,
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state
    });
    window.dataLayer.push({ event: state === "granted" ? "consent_granted" : "consent_denied" });
  }

  function loadGA4(id) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }

  function loadMetaPixel(id) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", id);
    window.fbq("track", "PageView");
  }

  var CONSENT_KEY = "summit_consent";
  var CONSENT_AT_KEY = "summit_consent_at";
  var REJECT_RETRY_MS = 7 * 24 * 60 * 60 * 1000; // reexibe o banner 7 dias apos a recusa
  var analyticsStarted = false;

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function setConsent(v) {
    try {
      localStorage.setItem(CONSENT_KEY, v);
      localStorage.setItem(CONSENT_AT_KEY, String(Date.now()));
    } catch (e) { }
  }
  function rejectionExpired() {
    var at = 0;
    try { at = parseInt(localStorage.getItem(CONSENT_AT_KEY), 10) || 0; } catch (e) { }
    return !at || Date.now() - at >= REJECT_RETRY_MS;
  }
  function initAnalytics() {
    if (analyticsStarted) return;
    analyticsStarted = true;
    if (isSet(GA4_ID)) loadGA4(GA4_ID);
    if (isSet(META_PIXEL_ID)) loadMetaPixel(META_PIXEL_ID);
  }

  var consentBox = document.getElementById("consent");
  function openConsent() {
    if (!consentBox) return;
    consentBox.hidden = false;
    document.body.classList.add("consent-open");
  }
  function closeConsent() {
    if (consentBox) consentBox.hidden = true;
    document.body.classList.remove("consent-open");
  }
  // O estado padrao (negado, ou concedido se ja aceito antes) e definido no <head>.
  if (getConsent() === "accepted") {
    initAnalytics();
  } else if (getConsent() !== "rejected" || rejectionExpired()) {
    // Sem escolha ainda, ou recusou ha 7 dias ou mais: pergunta de novo (continua negado ate aceitar).
    openConsent();
  }
  var acceptBtn = document.getElementById("consentAccept");
  var rejectBtn = document.getElementById("consentReject");
  if (acceptBtn) acceptBtn.addEventListener("click", function () {
    var wasAccepted = getConsent() === "accepted";
    setConsent("accepted");
    if (!wasAccepted) gtagConsent("granted");
    initAnalytics();
    closeConsent();
  });
  if (rejectBtn) rejectBtn.addEventListener("click", function () {
    var wasAccepted = getConsent() === "accepted";
    setConsent("rejected");
    gtagConsent("denied");
    closeConsent();
    // Se o usuario revogou um aceite anterior, recarrega para descarregar os scripts ja ativos.
    if (wasAccepted) window.location.reload();
  });
  document.querySelectorAll("[data-consent-manage]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); openConsent(); });
  });

  function trackLead(label) {
    if (window.dataLayer) window.dataLayer.push({ event: "lead_whatsapp", cta: label });
    if (window.gtag) window.gtag("event", "generate_lead", { method: "whatsapp", cta: label });
    if (window.fbq) window.fbq("track", "Lead", { content_name: label });
  }

  function lang() { return (window.I18N && window.I18N.lang) || "pt"; }
  function tr(key) { return window.I18N ? window.I18N.t(key) : key; }
  function pick(o, base) { return lang() === "en" ? o[base + "En"] : o[base + "Pt"]; }

  var fleet = [
    {
      cat: "Econômico", catEn: "Economy", price: 55, tagPt: "Mais econômico", tagEn: "Best value", seats: 5, bags: 2, img: "economico.webp",
      descPt: "Econômico no combustível e perfeito para a cidade e passeios do dia a dia.", descEn: "Fuel-efficient and perfect for the city and day-to-day outings."
    },
    {
      cat: "SUV", catEn: "SUV", price: 75, hl: true, tagPt: "Mais procurado", tagEn: "Most popular", seats: 5, bags: 4, img: "suv.webp",
      descPt: "Espaço e conforto para a família com bastante porta-malas para as compras.", descEn: "Space and comfort for the family, with plenty of trunk room for the shopping."
    },
    {
      cat: "SUV Premium", catEn: "Premium SUV", price: 99, tagPt: "Conforto extra", tagEn: "Extra comfort", seats: 7, bags: 5, img: "suv_premium.webp",
      descPt: "SUV maior, com mais lugares e sofisticação para viagens em grupo.", descEn: "A larger SUV with more seats and sophistication for group trips."
    },
    {
      cat: "Premium", catEn: "Premium", price: 90, tagPt: "Experiência superior", tagEn: "Premium experience", seats: 5, bags: 3, img: "premium.webp",
      descPt: "Acabamento premium e aquele toque a mais de conforto na sua viagem.", descEn: "Premium finish and that extra touch of comfort on your trip."
    },
    {
      cat: "Minivan", catEn: "Minivan", price: 95, tagPt: "Para grupos", tagEn: "For groups", seats: 7, bags: 6, img: "mini_van.webp",
      descPt: "Ideal para famílias grandes e muita bagagem com espaço de sobra.", descEn: "Ideal for large families and plenty of luggage with room to spare."
    },
    {
      cat: "Conversível", catEn: "Convertible", price: 110, tagPt: "Estilo", tagEn: "Style", seats: 4, bags: 2, img: "conversivel.webp",
      descPt: "Para sentir o clima da Flórida com o vento no rosto e muito estilo.", descEn: "To feel the Florida vibe with the wind in your hair and a lot of style."
    }
  ];

  function ico(path) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + "</svg>";
  }
  var icoSeat = '<path d="M5 18v-5a2 2 0 012-2h6M7 11V6a2 2 0 012-2h4a2 2 0 012 2v9M5 18h14"/>';
  var icoBag = '<path d="M6 7V5a2 2 0 012-2h8a2 2 0 012 2v2M4 7h16v13a1 1 0 01-1 1H5a1 1 0 01-1-1V7z"/>';
  var icoGear = '<path d="M4 7h10M4 12h16M8 17h12M4 7l3-3M8 17l-3 3"/>';

  function waCarMessage(name, price) {
    var txt = lang() === "en"
      ? "Hi! I'm interested in renting the *" + name + "* (from $" + price + "/day) in Orlando. Could you send me availability and prices?"
      : "Olá! Tenho interesse no aluguel do carro *" + name + "* (a partir de $" + price + "/dia) em Orlando. Pode me passar disponibilidade e valores?";
    return waUrl(txt);
  }

  var fleetEl = document.getElementById("fleet");
  function renderFleet() {
    if (!fleetEl) return;
    fleetEl.innerHTML = "";
    fleet.forEach(function (c) {
      var name = lang() === "en" ? c.catEn : c.cat;
      var base = c.img.replace(/\.webp$/, "");
      var art = document.createElement("article");
      art.className = "car reveal in" + (c.hl ? " car--hl" : "");
      art.innerHTML =
        '<div class="car__media">' +
        '<span class="car__tag">' + pick(c, "tag") + "</span>" +
        '<img src="assets/img/' + base + '-800w.webp" ' +
        'srcset="assets/img/' + base + '-480w.webp 480w, assets/img/' + base + '-800w.webp 800w, assets/img/' + base + '-1200w.webp 1200w" ' +
        'sizes="(max-width: 680px) calc(100vw - 36px), (max-width: 960px) calc(50vw - 32px), 368px" ' +
        'alt="' + name + ' - Summit Rent a Car Orlando" width="800" height="530" loading="lazy" decoding="async">' +
        "</div>" +
        '<div class="car__body">' +
        "<h3>" + name + "</h3>" +
        '<div class="car__meta">' +
        "<span>" + ico(icoSeat) + c.seats + " " + tr("unit_seats") + "</span>" +
        "<span>" + ico(icoBag) + c.bags + " " + tr("unit_bags") + "</span>" +
        "<span>" + ico(icoGear) + tr("trans_auto") + "</span>" +
        "</div>" +
        '<p class="car__desc">' + pick(c, "desc") + "</p>" +
        '<p class="car__inc">' + ico('<path d="M20 6L9 17l-5-5"/>') + tr("car_inc") + "</p>" +
        '<div class="car__price"><span class="from">' + tr("car_from") + '</span><b>$' + c.price + "</b><small>" + tr("car_day") + "</small></div>" +
        '<a class="btn btn--primary btn--block" target="_blank" rel="noopener" data-cta="car-' +
        c.cat.toLowerCase().replace(/\s+/g, "-") + '" href="' + waCarMessage(name, c.price) + '">' + tr("car_book") + " " + name + "</a>" +
        "</div>";
      fleetEl.appendChild(art);
    });
  }

  var feats = [
    {
      tPt: "Atendimento 100% em português", tEn: "Friendly bilingual service", dPt: "Do primeiro contato ao último dia da viagem, você é atendido no seu idioma.", dEn: "From the first contact to your last day, you're helped in your own language.",
      p: '<path d="M3 5h12v9H8l-4 4v-4H3z" /><path d="M21 9v10l-4-4h-6"/>'
    },
    {
      tPt: "Não cobramos caução", tEn: "No deposit required", dPt: "Sem bloqueio de valor alto no cartão. Menos burocracia para você viajar tranquilo.", dEn: "No large hold on your card. Less hassle so you can travel with peace of mind.",
      p: '<path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/>'
    },
    {
      tPt: "Seguro de automóvel incluso", tEn: "Car insurance included", dPt: "Você roda protegido, com seguro já incluído na sua locação.", dEn: "You drive protected, with insurance already included in your rental.",
      p: '<path d="M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z"/>'
    },
    {
      tPt: "Tag E-Pass incluso", tEn: "E-Pass toll tag included", dPt: "Passe pelos pedágios sem parar e sem dor de cabeça. Já vai no carro.", dEn: "Breeze through tolls without stopping. It already comes in the car.",
      p: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>'
    },
    {
      tPt: "Sem filas", tEn: "No lines", dPt: "Processo ágil e organizado na retirada. Seu tempo de viagem não se perde em balcão.", dEn: "A quick, organized pick-up. Your trip time isn't wasted at a counter.",
      p: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
    },
    {
      tPt: "Suporte durante toda a viagem", tEn: "Support throughout your trip", dPt: "Qualquer dúvida, é só chamar no WhatsApp. A gente acompanha você o tempo todo.", dEn: "Any question, just message us on WhatsApp. We're with you the whole way.",
      p: '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>'
    }
  ];

  var featsEl = document.getElementById("feats");
  function renderFeats() {
    if (!featsEl) return;
    featsEl.innerHTML = "";
    feats.forEach(function (f) {
      var div = document.createElement("div");
      div.className = "feat reveal in";
      div.innerHTML =
        '<div class="feat__ico">' + ico(f.p) + "</div>" +
        "<h3>" + pick(f, "t") + "</h3><p>" + pick(f, "d") + "</p>";
      featsEl.appendChild(div);
    });
  }

  var extras = [
    {
      key: "cadeirinha", nPt: "Cadeirinha infantil", nEn: "Child car seat", dPt: "Segurança e conforto para os pequenos durante todos os passeios.", dEn: "Safety and comfort for the little ones on every outing.", price: "",
      p: '<path d="M8 3h8a2 2 0 012 2v8H6V5a2 2 0 012-2z"/><path d="M4 13h16v3a2 2 0 01-2 2H6a2 2 0 01-2-2z"/><path d="M8 18v3M16 18v3"/>'
    },
    {
      key: "carrinho-bebe", nPt: "Carrinho de bebê", nEn: "Single stroller", dPt: "Praticidade e conforto para os pequenos aproveitarem os parques sem cansaço.", dEn: "Comfort and ease for the little ones to enjoy the theme parks with no rush.", price: "",
      p: '<path d="M3 5h3l2.5 6"/><path d="M8.5 11a4.5 4.5 0 019 0"/><path d="M8.5 11h9.5l-1.5 5h-7z"/><circle cx="8" cy="20" r="2"/><circle cx="18" cy="20" r="2"/><path d="M9.5 16l-1.5 2M16.5 16l1.5 2"/>'
    },
    {
      key: "carrinho-duplo", nPt: "Carrinho de bebê duplo", nEn: "Double stroller", dPt: "A melhor escolha para famílias com duas crianças curtirem os dias de parque.", dEn: "The best choice for families with two kids enjoying full park days.", price: "",
      p: '<path d="M2 5h3l2 5"/><path d="M7 10a3.5 3.5 0 017 0"/><path d="M14 10a3.5 3.5 0 017 0"/><path d="M7 10h14l-1.5 6h-11z"/><circle cx="7" cy="20" r="2"/><circle cx="19" cy="20" r="2"/><path d="M8.5 16l-1.5 2M17.5 16l1.5 2"/>'
    },
    {
      key: "tanque-cheio", nPt: "Tanque cheio pré-pago", nEn: "Prepaid full tank", dPt: "Devolva o veículo sem a necessidade de abastecer antes do voo de volta.", dEn: "Return the vehicle without having to refuel before your flight back.", price: "",
      p: '<path d="M3 22h12M4 9h10M14 22V4a2 2 0 00-2-2H6a2 2 0 00-2 2v18M14 13h2a2 2 0 012 2v2a2 2 0 002 2h0a2 2 0 002-2V9.8a2 2 0 00-.6-1.4L19 6"/>'
    }
  ];

  function waExtraMessage(name) {
    var txt = lang() === "en"
      ? "Hi! I'd like to add the extra *" + name + "* to my rental in Orlando. Could you send me prices and availability?"
      : "Olá! Quero incluir o adicional *" + name + "* na minha locação em Orlando. Pode me passar valores e disponibilidade?";
    return waUrl(txt);
  }

  var extrasEl = document.getElementById("extras");
  function renderExtras() {
    if (!extrasEl) return;
    extrasEl.innerHTML = "";
    extras.forEach(function (x) {
      var name = pick(x, "n");
      var div = document.createElement("article");
      div.className = "extra reveal in";
      div.innerHTML =
        '<div class="feat__ico">' + ico(x.p) + "</div>" +
        "<h3>" + name + "</h3><p>" + pick(x, "d") + "</p>" +
        '<div class="extra__price">' + (x.price || tr("add_price")) + "</div>" +
        '<a class="btn btn--primary btn--block" target="_blank" rel="noopener" data-cta="extra-' + x.key + '" href="' + waExtraMessage(name) + '">' + tr("add_btn") + "</a>";
      extrasEl.appendChild(div);
    });
  }

  // Dados pessoais (nome, e-mail, telefone) não são mais guardados no navegador do
  // visitante. Remove o que versões anteriores do site possam ter salvo.
  try {
    localStorage.removeItem("summit_ebook_leads");
    localStorage.removeItem("summit_booking_leads");
  } catch (e) { }

  var ebooks = [
    {
      key: "guia-de-bolso-orlando",
      filePt: "guia-de-bolso-orlando.pdf",
      fileEn: "orlando-pocket-guide-en.pdf",
      tPt: "Guia de Bolso: O que fazer em Orlando?",
      tEn: "Pocket Guide: What to do in Orlando?",
      dPt: "Dicas práticas, parques, compras, melhores rotas e experiências inesquecíveis para aproveitar cada minuto.",
      dEn: "Practical tips, theme parks, shopping, best routes and unforgettable experiences to make the most of your trip."
    }
  ];

  var ebooksEl = document.getElementById("ebooksGrid");
  var ebookPicks = document.getElementById("ebookPicks");
  function renderEbooks() {
    if (!ebooksEl) return;
    ebooksEl.innerHTML = "";
    ebooks.forEach(function (b, i) {
      var title = pick(b, "t");
      var art = document.createElement("article");
      art.className = "ebook reveal in";
      art.innerHTML =
        '<div class="ebook__cover ebook__cover--' + (i % 5 + 1) + '" aria-hidden="true"><span class="ebook__star">✦</span><span class="ebook__brand">Summit Rent a Car</span><span class="ebook__title">' + title + "</span></div>" +
        "<h3>" + title + "</h3><p>" + pick(b, "d") + "</p>" +
        '<button type="button" class="btn btn--primary btn--block" data-ebook-open="' + b.key + '">' + tr("eb_btn") + "</button>";
      ebooksEl.appendChild(art);
    });
    if (ebookPicks) {
      var checked = {};
      ebookPicks.querySelectorAll("input:checked").forEach(function (c) { checked[c.value] = true; });
      var single = ebooks.length === 1;
      ebookPicks.innerHTML = ebooks.map(function (b) {
        var isChecked = single || checked[b.key];
        return '<label><input type="checkbox" name="ebooks" value="' + b.key + '"' + (isChecked ? " checked" : "") + "> " + pick(b, "t") + "</label>";
      }).join("");
      var fieldset = ebookPicks.closest ? ebookPicks.closest(".ebook-picks") : ebookPicks.parentElement;
      if (fieldset) fieldset.hidden = single;
    }
  }

  function getEbookFile(key, currentLang) {
    var l = currentLang || lang();
    var book = ebooks.filter(function (b) { return b.key === key; })[0];
    if (book) {
      return (l === "en" ? (book.fileEn || book.filePt) : book.filePt) || (book.key + ".pdf");
    }
    if (key === "guia-de-bolso-orlando") {
      return l === "en" ? "orlando-pocket-guide-en.pdf" : "guia-de-bolso-orlando.pdf";
    }
    return key + ".pdf";
  }

  function downloadEbook(key) {
    var fileName = getEbookFile(key, lang());
    var a = document.createElement("a");
    a.href = "assets/ebooks/" + fileName;
    a.download = fileName;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function downloadEbooks(keys) {
    keys.forEach(function (k, i) {
      setTimeout(function () { downloadEbook(k); }, i * 600);
    });
  }

  function trackEbookLead(keys) {
    var label = keys.join(",");
    if (window.dataLayer) window.dataLayer.push({ event: "ebook_lead", ebooks: label });
    if (window.gtag) window.gtag("event", "generate_lead", { method: "ebook", ebooks: label });
    if (window.fbq) window.fbq("track", "Lead", { content_name: "ebook-" + label });
  }

  var ebookModal = document.getElementById("ebookModal");
  var ebookForm = document.getElementById("ebookForm");
  var ebookOk = document.getElementById("ebookOk");
  var ebookPicksErr = document.getElementById("ebookPicksErr");
  if (ebookModal && ebookForm && ebookOk && ebookPicks) {
    var closeEbook = function () {
      if (ebookModal.close) ebookModal.close(); else ebookModal.removeAttribute("open");
    };
    document.addEventListener("click", function (e) {
      var opener = e.target.closest ? e.target.closest("[data-ebook-open]") : null;
      if (!opener) return;
      var key = opener.getAttribute("data-ebook-open");
      ebookPicks.querySelectorAll("input").forEach(function (c) { c.checked = c.value === key; });
      ebookPicksErr.hidden = true;
      document.getElementById("ebookSendErr").hidden = true;
      ebookForm.hidden = false;
      ebookOk.hidden = true;
      if (ebookModal.showModal) ebookModal.showModal(); else ebookModal.setAttribute("open", "");
      document.getElementById("e-nome").focus();
    });
    ebookPicks.addEventListener("change", function () { ebookPicksErr.hidden = true; });
    document.getElementById("ebookClose").addEventListener("click", closeEbook);
    document.getElementById("ebookDone").addEventListener("click", closeEbook);
    ebookModal.addEventListener("click", function (e) { if (e.target === ebookModal) closeEbook(); });
    ebookForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var keys = [];
      ebookPicks.querySelectorAll("input:checked").forEach(function (c) { keys.push(c.value); });
      if (!keys.length) { ebookPicksErr.hidden = false; return; }
      if (!ebookForm.checkValidity()) { ebookForm.reportValidity(); return; }
      var lead = {
        ebooks: keys,
        nome: document.getElementById("e-nome").value.trim(),
        email: document.getElementById("e-email").value.trim(),
        telefone: document.getElementById("e-tel").value.trim(),
        idioma: lang()
      };
      var btn = ebookForm.querySelector('button[type="submit"]');
      var sendErr = document.getElementById("ebookSendErr");
      if (btn.disabled) return;
      btn.disabled = true;
      btn.textContent = tr("ebm_sending");
      sendErr.hidden = true;
      if (window.SummitEbookMail) {
        var chosen = ebooks.filter(function (b) { return keys.indexOf(b.key) >= 0; }).map(function (b) {
          return {
            key: b.key,
            title: pick(b, "t"),
            file: getEbookFile(b.key, lead.idioma)
          };
        });
        try { window.SummitEbookMail.send(lead, chosen).catch(function () {}); } catch (e) {}
      }
      var sending = Promise.resolve().then(function () { downloadEbooks(keys); });
      sending.then(function () {
        trackEbookLead(keys);
        ebookForm.reset();
        ebookForm.hidden = true;
        ebookOk.hidden = false;
      }).catch(function () {
        sendErr.hidden = false;
      }).then(function () {
        btn.disabled = false;
        btn.textContent = tr("ebm_submit");
      });
    });
  }

  renderFleet();
  renderExtras();
  renderFeats();
  renderEbooks();
  updateWaCtaLinks();
  if (window.I18N) {
    window.I18N.onChange(function () {
      renderFleet();
      renderExtras();
      renderFeats();
      renderEbooks();
      updateWaCtaLinks();
    });
  }

  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function fmtDate(v) {
    if (!v) return "";
    var p = v.split("-");
    if (p.length !== 3) return v;
    return lang() === "en" ? p[1] + "/" + p[2] + "/" + p[0] : p[2] + "/" + p[1] + "/" + p[0];
  }

  function calcDays(d1, d2) {
    if (!d1 || !d2) return 0;
    var t1 = new Date(d1 + "T00:00:00").getTime();
    var t2 = new Date(d2 + "T00:00:00").getTime();
    if (isNaN(t1) || isNaN(t2) || t2 < t1) return 0;
    var days = Math.round((t2 - t1) / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 1;
  }

  var form = document.getElementById("leadForm");
  var pickUp = document.getElementById("f-retirada");
  var dropOff = document.getElementById("f-devolucao");
  function syncDateWrap(inp) {
    var wrap = inp && inp.parentElement;
    if (wrap && wrap.classList.contains("date-wrap")) {
      wrap.classList.toggle("has-value", Boolean(inp.value));
    }
  }
  if (pickUp && dropOff) {
    var now = new Date();
    var today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    pickUp.min = today;
    dropOff.min = today;
    [pickUp, dropOff].forEach(function (inp) {
      syncDateWrap(inp);
      inp.addEventListener("input", function () { syncDateWrap(inp); });
      inp.addEventListener("change", function () { syncDateWrap(inp); });
      inp.addEventListener("blur", function () { syncDateWrap(inp); });
    });
    window.addEventListener("pageshow", function () {
      syncDateWrap(pickUp);
      syncDateWrap(dropOff);
    });
    pickUp.addEventListener("change", function () {
      dropOff.min = pickUp.value || today;
      if (dropOff.value && dropOff.value < pickUp.value) {
        dropOff.value = "";
        syncDateWrap(dropOff);
      }
    });
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = document.getElementById("f-nome").value.trim();
      var retirada = document.getElementById("f-retirada").value;
      var devolucao = document.getElementById("f-devolucao").value;
      var categoria = document.getElementById("f-categoria").value;
      var consent = document.getElementById("f-consent");
      if (!nome || !retirada || !devolucao || !categoria || (consent && !consent.checked)) {
        form.reportValidity();
        return;
      }

      var isEn = lang() === "en";
      var days = calcDays(retirada, devolucao);
      var daysStr = days > 0
        ? (isEn ? " (" + days + " " + (days === 1 ? "day" : "days") + ")" : " (" + days + " " + (days === 1 ? "diária" : "diárias") + ")")
        : "";

      var catObj = fleet.filter(function (c) { return c.cat === categoria; })[0];
      var catDisplay = catObj
        ? (isEn ? catObj.catEn + " (from $" + catObj.price + "/day)" : catObj.cat + " (a partir de $" + catObj.price + "/dia)")
        : categoria;

      var msg = isEn
        ? "Hi! My name is *" + nome + "* and I'd like to book a car rental with Summit in Orlando.\n\n" +
          "📋 *Booking details:*\n" +
          "• Category: *" + catDisplay + "*\n" +
          "• Pick-up: *" + fmtDate(retirada) + "*\n" +
          "• Drop-off: *" + fmtDate(devolucao) + "*" + daysStr + "\n\n" +
          "Could you please confirm availability and send me the quote with payment options? Thank you!"
        : "Olá! Meu nome é *" + nome + "* e gostaria de agendar uma locação com a Summit em Orlando.\n\n" +
          "📋 *Dados do agendamento:*\n" +
          "• Categoria: *" + catDisplay + "*\n" +
          "• Retirada: *" + fmtDate(retirada) + "*\n" +
          "• Devolução: *" + fmtDate(devolucao) + "*" + daysStr + "\n\n" +
          "Poderiam me confirmar a disponibilidade e enviar a cotação com as opções de pagamento? Obrigado!";

      trackLead("lead-form");

      var targetUrl = waUrl(msg);
      var win = window.open(targetUrl, "_blank");
      if (win) {
        try { win.opener = null; } catch (err) { }
      } else {
        window.location.href = targetUrl;
      }
    });
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-cta]") : null;
    if (!el || el.tagName !== "A") return;
    var ctaKey = el.getAttribute("data-cta");
    if (ctaKey !== "lead-submit") {
      trackLead(ctaKey);
    }
    if (WA_MESSAGES[ctaKey]) {
      var l = lang();
      var msg = WA_MESSAGES[ctaKey][l] || WA_MESSAGES[ctaKey].pt;
      el.setAttribute("href", waUrl(msg));
    }
  });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    setTimeout(function () {
      document.querySelectorAll(".reveal").forEach(function (el) { obs.observe(el); });
    }, 50);
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var headerEl = document.querySelector(".header");
  var backToTopBtn = document.getElementById("backToTop");
  var headerProgress = document.getElementById("headerProgress");
  var maxScroll = 0;
  var wasScrolled = false;
  var wasBackVisible = false;
  var lastProgress = -1;

  function refreshMaxScroll() {
    maxScroll = Math.max(0, (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight);
  }

  function updateScrollState() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var scrolled = scrollY > 8;
    var showBack = scrollY > 350;
    var p = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

    if (headerEl && scrolled !== wasScrolled) {
      wasScrolled = scrolled;
      headerEl.classList.toggle("is-scrolled", scrolled);
    }
    if (backToTopBtn && showBack !== wasBackVisible) {
      wasBackVisible = showBack;
      backToTopBtn.classList.toggle("is-visible", showBack);
    }
    if (headerProgress && p !== lastProgress) {
      lastProgress = p;
      headerProgress.style.transform = "scaleX(" + p + ")";
    }
  }

  var scrollTicking = false;
  function onScroll() {
    if (!scrollTicking) {
      window.requestAnimationFrame(function () {
        scrollTicking = false;
        updateScrollState();
      });
      scrollTicking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  if ("ResizeObserver" in window && document.body) {
    new ResizeObserver(function () {
      refreshMaxScroll();
      updateScrollState();
    }).observe(document.body);
  } else {
    window.addEventListener("resize", function () {
      window.requestAnimationFrame(function () {
        refreshMaxScroll();
        updateScrollState();
      });
    }, { passive: true });
    window.requestAnimationFrame(function () {
      refreshMaxScroll();
      updateScrollState();
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  }

  var moments = document.getElementById("moments");
  var track = moments ? moments.querySelector(".moments__track") : null;
  if (track && !reduceMotion) {
    Array.prototype.slice.call(track.children).forEach(function (img) {
      var clone = img.cloneNode(true);
      clone.alt = "";
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
    moments.classList.add("is-loop");
  }

  function initSky(host) {
    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx) return;
    canvas.className = "sky";
    canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(canvas, host.firstChild);

    var shooting = host.getAttribute("data-sky") === "shooting" && !reduceMotion;
    var fireworks = host.getAttribute("data-sky") === "fireworks" && !reduceMotion;
    var w = 0, h = 0, stars = [], shot = null, nextShot = 0, visible = false, raf = 0;
    var sparks = [], nextBurst = 0, burstColors = ["255,215,94", "255,143,196", "255,255,255", "190,160,255"];

    function resize(entries) {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var box = entries && entries[0] && entries[0].borderBoxSize && entries[0].borderBoxSize[0];
      var nw = Math.round(box ? box.inlineSize : host.clientWidth);
      var nh = Math.round(box ? box.blockSize : host.clientHeight);
      if (!nw || !nh || (nw === w && nh === h)) return;
      w = nw; h = nh;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.min(170, Math.round((w * h) / 8500));
      stars = [];
      for (var i = 0; i < n; i++) {
        stars.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.3, p: Math.random() * 6.28, s: Math.random() * 1.3 + 0.4, gold: Math.random() < 0.35 });
      }
      if (!visible || reduceMotion) draw(0);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var a = reduceMotion ? 0.7 : 0.25 + 0.75 * Math.abs(Math.sin((t / 1000) * st.s + st.p));
        ctx.globalAlpha = a;
        ctx.fillStyle = ctx.strokeStyle = st.gold ? "#ffe08a" : "#ffffff";
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, 6.28);
        ctx.fill();
        if (st.r > 1.25) {
          var l = st.r * 3.4 * a;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(st.x - l, st.y); ctx.lineTo(st.x + l, st.y);
          ctx.moveTo(st.x, st.y - l); ctx.lineTo(st.x, st.y + l);
          ctx.stroke();
        }
      }
      if (shooting) {
        if (!shot && t > nextShot) {
          shot = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.35, life: 0 };
        }
        if (shot) {
          shot.x += 9; shot.y += 3.6; shot.life++;
          var fade = Math.max(0, 1 - shot.life / 55);
          var g = ctx.createLinearGradient(shot.x, shot.y, shot.x - 110, shot.y - 44);
          g.addColorStop(0, "rgba(255,240,190," + fade + ")");
          g.addColorStop(1, "rgba(255,240,190,0)");
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(shot.x, shot.y); ctx.lineTo(shot.x - 110, shot.y - 44);
          ctx.stroke();
          if (shot.life > 55) { shot = null; nextShot = t + 4500 + Math.random() * 6000; }
        }
      }
      if (fireworks) {
        if (t > nextBurst) {
          var bx = w * (0.12 + Math.random() * 0.76), by = h * (0.12 + Math.random() * 0.4);
          var color = burstColors[Math.floor(Math.random() * burstColors.length)];
          for (var k = 0; k < 28; k++) {
            var ang = (k / 28) * 6.28, sp = 1.4 + Math.random() * 1.6;
            sparks.push({ x: bx, y: by, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0, c: color });
          }
          nextBurst = t + 1700 + Math.random() * 2200;
        }
        for (var s = sparks.length - 1; s >= 0; s--) {
          var pt = sparks[s];
          pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.025; pt.vx *= 0.985; pt.vy *= 0.985; pt.life++;
          if (pt.life > 70) { sparks.splice(s, 1); continue; }
          ctx.globalAlpha = 1;
          ctx.fillStyle = "rgba(" + pt.c + "," + (1 - pt.life / 70) + ")";
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.6, 0, 6.28);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    var lastDraw = 0;
    function loop(t) {
      if (shot || sparks.length || t - lastDraw >= 32) {
        lastDraw = t;
        draw(t);
      }
      raf = visible ? window.requestAnimationFrame(loop) : 0;
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(host);
    } else {
      window.requestAnimationFrame(function () { resize(); });
      window.addEventListener("resize", function () { resize(); }, { passive: true });
    }

    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var animReady = false;
    function enableAnim() {
      if (animReady) return;
      animReady = true;
      if (visible && !raf) raf = window.requestAnimationFrame(loop);
    }
    if (document.readyState === "complete") window.setTimeout(enableAnim, 1200);
    else window.addEventListener("load", function () { window.setTimeout(enableAnim, 1200); }, { once: true });

    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && animReady && !raf) raf = window.requestAnimationFrame(loop);
    }).observe(host);
  }

  if (window.requestAnimationFrame) {
    var startSkies = function () {
      document.querySelectorAll("[data-sky]").forEach(initSky);
    };
    if ("requestIdleCallback" in window) window.requestIdleCallback(startSkies, { timeout: 600 });
    else window.setTimeout(startSkies, 120);
  }

})();
