/* =====================================================================
   NORA STUDIOS – ORTAK SCRIPT
   Üst menü, alt bilgi, tema geçişi, proje kartları ve sayfa içerikleri.
   Proje eklemek için bu dosyaya değil js/data.js dosyasına bak.
   ===================================================================== */
(function () {
  "use strict";

  const SITE = window.SITE || {};
  const PROJECTS = (window.PROJECTS || [])
    .slice()
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const params = new URLSearchParams(location.search);
  const page = document.body.dataset.page;

  const TYPES = { oyun: "Oyun", uygulama: "Uygulama" };
  const STATUS = {
    yakinda: { label: "Yakında Play Store'da", cls: "soon" },
    yayinda: { label: "Play Store'da", cls: "live" },
    gelistiriliyor: { label: "Geliştiriliyor", cls: "dev" },
  };
  const statusOf = (p) => STATUS[p.status] || STATUS.yakinda;

  const fmtDate = (d) => {
    if (!d) return "";
    const x = new Date(d + "T00:00:00");
    return isNaN(x) ? d : x.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  };
  const paragraphs = (t) =>
    String(t || "")
      .split(/\n\s*\n/)
      .filter((x) => x.trim())
      .map((x) => `<p>${esc(x.trim())}</p>`)
      .join("");

  /* ---------- İkonlar ---------- */
  const P = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    play: '<path d="M7 4.5v15l13-7.5z"/>',
    game: '<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M7 12h4M9 10v4M15 11h.01M18 13h.01"/>',
    app: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  };
  const icon = (n, cls = "") =>
    `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;

  /* ---------- Tema ---------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("nora-theme", t); } catch (e) {}
    const b = $("#theme-btn");
    if (b) {
      const label = t === "dark" ? "Aydınlık moda geç" : "Karanlık moda geç";
      b.title = label;
      b.setAttribute("aria-label", label);
    }
  }

  /* ---------- Üst menü & alt bilgi ---------- */
  const NAV = [
    ["home", "index.html", "Ana Sayfa"],
    ["oyun", "projeler.html?tur=oyun", "Oyunlar"],
    ["uygulama", "projeler.html?tur=uygulama", "Uygulamalar"],
    ["projeler", "projeler.html", "Tüm Projeler"],
    ["destek", "destek.html", "Destek"],
  ];
  const findProject = () => PROJECTS.find((p) => p.id === params.get("id"));
  function activeKey() {
    if (page === "projeler") return TYPES[params.get("tur")] ? params.get("tur") : "projeler";
    if (page === "proje") { const p = findProject(); return p ? p.type : "projeler"; }
    return page;
  }
  const logoHTML = `<a class="logo" href="index.html" aria-label="NORA STUDIOS ana sayfa">
      <img src="assets/n-logo.svg" alt="" width="38" height="38">
      <span class="logo-text"><b>NORA</b> <span>STUDIOS</span></span></a>`;

  function renderHeader() {
    const el = $("#site-header");
    if (!el) return;
    const active = activeKey();
    el.className = "site-header";
    el.innerHTML = `<div class="container bar">
      ${logoHTML}
      <nav class="nav" id="nav" aria-label="Ana menü">
        ${NAV.map(([k, href, label]) => `<a href="${href}"${k === active ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
      <div class="bar-actions">
        <button class="icon-btn theme-btn" id="theme-btn" type="button">${icon("sun", "i-sun")}${icon("moon", "i-moon")}</button>
        <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="nav">${icon("menu")}</button>
      </div></div>`;

    $("#theme-btn").addEventListener("click", () =>
      applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light")
    );
    applyTheme(document.documentElement.dataset.theme || "dark");

    const nav = $("#nav"), mb = $("#menu-btn");
    mb.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      mb.setAttribute("aria-expanded", open);
      mb.innerHTML = icon(open ? "close" : "menu");
    });
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !mb.contains(e.target)) mb.click();
    });
  }

  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    const names = { instagram: "Instagram", youtube: "YouTube", x: "X (Twitter)", tiktok: "TikTok", playStore: "Google Play" };
    const socials = Object.entries(SITE.social || {}).filter(([, v]) => v);
    el.className = "site-footer";
    el.innerHTML = `<div class="container footer-grid">
        <div>${logoHTML}<p class="muted">${esc(SITE.slogan)}</p></div>
        <div><h4>Keşfet</h4><nav>
          <a href="projeler.html?tur=oyun">Oyunlar</a>
          <a href="projeler.html?tur=uygulama">Uygulamalar</a>
          <a href="projeler.html">Tüm Projeler</a></nav></div>
        <div><h4>Destek</h4><nav>
          <a href="destek.html">Destek & Şikayet</a>
          <a href="destek.html#sss">Sık Sorulan Sorular</a>
          <a href="gizlilik.html">Gizlilik Politikası</a></nav></div>
        <div><h4>Takip Et</h4><nav>
          ${socials.length
            ? socials.map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${names[k] || esc(k)}</a>`).join("")
            : '<span class="muted">Sosyal medya hesapları yakında.</span>'}
          </nav></div>
      </div>
      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} NORA STUDIOS. Tüm hakları saklıdır.</span>
        <span>Tutkuyla geliştirildi.</span>
      </div>`;
  }

  /* ---------- Proje kartı ---------- */
  function coverHTML(p) {
    if (p.cover)
      return `<img src="${esc(p.cover)}" alt="${esc(p.title)} kapak görseli" loading="lazy"${p.coverPosition ? ` style="object-position:${esc(p.coverPosition)}"` : ""}>`;
    const [a, b] = p.colors || [];
    return `<div class="ph" style="--c1:${esc(a || "#3f74e8")};--c2:${esc(b || "#8f6cff")}"><span>${esc((p.title || "?").charAt(0))}</span></div>`;
  }
  function cardHTML(p) {
    const st = statusOf(p);
    return `<a class="card reveal" href="proje.html?id=${encodeURIComponent(p.id)}">
      <div class="card-cover">${coverHTML(p)}<span class="badge ${st.cls}">${st.label}</span></div>
      <div class="card-body">
        <div class="meta"><span class="tag">${TYPES[p.type] || "Proje"}</span><span>${esc(p.genre)}</span>${p.date ? `<span>· ${fmtDate(p.date)}</span>` : ""}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.tagline)}</p>
      </div></a>`;
  }

  /* ---------- Sayfa: Ana sayfa ---------- */
  function initHome() {
    $("#slogan").textContent = SITE.slogan || "";
    const count = (t) => PROJECTS.filter((p) => p.type === t).length;
    $("#stat-total").textContent = PROJECTS.length;
    $("#stat-games").textContent = count("oyun");
    $("#stat-apps").textContent = count("uygulama");
    $("#count-oyun").textContent = count("oyun");
    $("#count-uygulama").textContent = count("uygulama");
    $("#latest").innerHTML = PROJECTS.length
      ? PROJECTS.slice(0, 6).map(cardHTML).join("")
      : '<div class="empty">Henüz proje eklenmedi.</div>';
  }

  /* ---------- Sayfa: Projeler ---------- */
  function initProjects() {
    let type = TYPES[params.get("tur")] ? params.get("tur") : "hepsi";
    const grid = $("#projects"), input = $("#q"), info = $("#result-info");
    const head = { hepsi: ["Tüm Projeler", "Oyunlarım ve uygulamalarım, en yeniden eskiye."], oyun: ["Oyunlar", "Geliştirdiğim ve geliştirmekte olduğum oyunlar."], uygulama: ["Uygulamalar", "Hayatı kolaylaştıran mobil uygulamalar."] };

    function draw() {
      const q = input.value.trim().toLocaleLowerCase("tr");
      const list = PROJECTS.filter(
        (p) =>
          (type === "hepsi" || p.type === type) &&
          (!q || [p.title, p.tagline, p.genre].join(" ").toLocaleLowerCase("tr").includes(q))
      );
      $("#page-title").textContent = head[type][0];
      $("#page-sub").textContent = head[type][1];
      document.title = `${head[type][0]} – NORA STUDIOS`;
      $$(".chip").forEach((c) => c.classList.toggle("active", c.dataset.type === type));
      info.textContent = `${list.length} proje`;
      grid.innerHTML = list.length
        ? list.map(cardHTML).join("")
        : '<div class="empty" style="grid-column:1/-1"><h2>Sonuç bulunamadı</h2><p>Farklı bir kelime ya da kategori dene.</p></div>';
      observe();
    }
    $$(".chip").forEach((c) =>
      c.addEventListener("click", () => {
        type = c.dataset.type;
        const url = new URL(location.href);
        type === "hepsi" ? url.searchParams.delete("tur") : url.searchParams.set("tur", type);
        history.replaceState(null, "", url);
        draw();
      })
    );
    input.addEventListener("input", draw);
    draw();
  }

  /* ---------- Sayfa: Proje detayı ---------- */
  function initDetail() {
    const root = $("#project");
    const p = findProject();
    if (!p) {
      root.innerHTML = `<section class="container empty"><h1>Proje bulunamadı</h1>
        <p>Aradığın proje kaldırılmış ya da adres hatalı olabilir.</p>
        <a class="btn btn-primary" href="projeler.html">Tüm projelere dön</a></section>`;
      return;
    }
    document.title = `${p.title} – NORA STUDIOS`;
    const md = $('meta[name="description"]');
    if (md) md.content = `${p.title}: ${p.tagline} ${TYPES[p.type] || ""} · NORA STUDIOS`.trim();
    const st = statusOf(p);
    const typeName = TYPES[p.type] || "Proje";
    const listHref = `projeler.html?tur=${encodeURIComponent(p.type)}`;
    const panel = (title, body) => `<section class="panel reveal"><h2>${title}</h2>${body}</section>`;

    const store = p.playStore
      ? `<a class="btn btn-primary" href="${esc(p.playStore)}" target="_blank" rel="noopener">${icon("play")} Google Play'den İndir</a>`
      : `<span class="btn btn-disabled">${icon("play")} Yakında Google Play'de</span>`;

    let media = "";
    const shots = p.screenshots || [];
    if (shots.length) {
      media += panel("Ekran Görüntüleri", `<div class="gallery">${shots
        .map((s, i) => `<button class="shot" type="button" data-src="${esc(s)}" aria-label="Görseli büyüt ${i + 1}"><img src="${esc(s)}" alt="${esc(p.title)} ekran görüntüsü ${i + 1}" loading="lazy"></button>`)
        .join("")}</div>`);
    }
    if (p.video && (p.video.youtube || p.video.file)) {
      const v = p.video.youtube
        ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(p.video.youtube)}" title="${esc(p.title)} videosu" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy"></iframe>`
        : `<video src="${esc(p.video.file)}" controls preload="metadata"></video>`;
      media += panel("Tanıtım Videosu", `<div class="video">${v}</div>`);
    }
    if (!media) media = panel("Görseller & Video", '<div class="muted-box">Ekran görüntüleri ve tanıtım videosu çok yakında burada olacak.</div>');

    const updates = (p.updates || []).length
      ? panel("Güncellemeler", `<ul class="timeline">${p.updates
          .map((u) => `<li><div class="when">${fmtDate(u.date)}</div><div class="ver">${esc(u.version)}</div><div class="muted">${esc(u.notes)}</div></li>`)
          .join("")}</ul>`)
      : "";

    root.innerHTML = `
      <div class="container page-head" style="padding-bottom:26px">
        <div class="crumbs"><a href="index.html">Ana Sayfa</a><span>/</span><a href="${listHref}">${typeName === "Oyun" ? "Oyunlar" : "Uygulamalar"}</a><span>/</span><span>${esc(p.title)}</span></div>
      </div>
      <section class="container detail-top">
        <div class="detail-cover">${coverHTML(p)}</div>
        <div class="detail-info">
          <span class="status-pill ${st.cls}">${st.label}</span>
          <h1>${esc(p.title)}</h1>
          <p class="tagline">${esc(p.tagline)}</p>
          <div class="detail-actions">${store}<a class="btn btn-ghost" href="destek.html?proje=${encodeURIComponent(p.id)}">${icon("chat")} Destek</a></div>
          <dl class="info-list">
            <div><dt>Kategori</dt><dd>${typeName}</dd></div>
            <div><dt>Tür</dt><dd>${esc(p.genre || "-")}</dd></div>
            <div><dt>Platform</dt><dd>${esc(p.platform || "Android")}</dd></div>
            <div><dt>Eklenme</dt><dd>${fmtDate(p.date) || "-"}</dd></div>
          </dl>
        </div>
      </section>
      <section class="container detail-body">
        <div>
          ${p.description ? panel("Hakkında", paragraphs(p.description)) : ""}
          ${p.story ? panel(p.type === "oyun" ? "Konu & Hikaye" : "Konu", paragraphs(p.story)) : ""}
          ${(p.features || []).length ? panel("Özellikler", `<ul class="features">${p.features.map((f) => `<li>${/^\p{Extended_Pictographic}/u.test(f) ? "" : icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul>`) : ""}
          ${media}
          ${updates}
        </div>
        <aside class="detail-aside">
          <div class="panel reveal">
            <h2>Bir sorun mu var?</h2>
            <p class="muted">Hata bildirimi, öneri ya da şikayetlerini bize ilet. Her mesajı okuyorum.</p>
            <a class="btn btn-primary btn-block" style="margin-top:18px" href="destek.html?proje=${encodeURIComponent(p.id)}">${icon("mail")} Destek Talebi Gönder</a>
          </div>
        </aside>
      </section>
      <div class="lightbox" id="lightbox" hidden><button class="icon-btn" type="button" aria-label="Kapat">${icon("close")}</button><img alt=""></div>`;

    // Yatay (oyun içi) ve dikey (telefon) ekran görüntülerine otomatik uyum
    $$(".shot img", root).forEach((img) => {
      const fit = () => {
        // Kutu, görselin kendi oranını alır; hiçbir şey kırpılmaz
        img.parentElement.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
        if (img.naturalWidth > img.naturalHeight) {
          img.parentElement.classList.add("wide");
          img.closest(".gallery").classList.add("landscape");
        }
      };
      img.complete && img.naturalWidth ? fit() : img.addEventListener("load", fit);
    });

    const lb = $("#lightbox");
    $$(".shot", root).forEach((b) =>
      b.addEventListener("click", () => { $("img", lb).src = b.dataset.src; lb.hidden = false; })
    );
    lb.addEventListener("click", () => (lb.hidden = true));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });
  }

  /* ---------- Sayfa: Destek ---------- */
  function initSupport() {
    const sel = $("#proje");
    sel.innerHTML =
      '<option value="">Genel / Proje dışı</option>' +
      PROJECTS.map((p) => `<option value="${esc(p.id)}">${esc(p.title)}</option>`).join("");
    if (params.get("proje")) sel.value = params.get("proje");

    const form = $("#support-form"), note = $("#form-note");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      const proj = PROJECTS.find((p) => p.id === d.get("proje"));
      const projName = proj ? proj.title : "Genel";
      const subject = `[${d.get("tur")}] ${projName} – ${d.get("ad")}`;
      const body = `Ad Soyad: ${d.get("ad")}\nE-posta: ${d.get("eposta")}\nKonu: ${d.get("tur")}\nProje: ${projName}\n\n${d.get("mesaj")}`;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      note.textContent = "E-posta uygulaman açılıyor. Mesajın hazır, sadece Gönder'e basman yeterli.";
      note.classList.add("ok");
    });

    const cb = $("#copy-email");
    if (cb) cb.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(SITE.email); cb.textContent = "Kopyalandı!"; }
      catch (e) { cb.textContent = SITE.email; }
      setTimeout(() => (cb.textContent = "Kopyala"), 1800);
    });
  }

  /* ---------- Görünme animasyonu ---------- */
  let io;
  function observe() {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    io = io || new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Başlat ---------- */
  renderHeader();
  renderFooter();
  $$(".js-email").forEach((e) => {
    e.textContent = SITE.email;
    if (e.tagName === "A") e.href = `mailto:${SITE.email}`;
  });
  ({ home: initHome, projeler: initProjects, proje: initDetail, destek: initSupport }[page] || (() => {}))();
  observe();
})();
