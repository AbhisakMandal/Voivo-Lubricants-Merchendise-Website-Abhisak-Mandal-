/* ============================================================================
   VOIVO LUBRICANT — INTERACTIVE WEBSITE CONTROLLER
   Zero dependencies · Pure relative paths · GitHub Pages safe
   ============================================================================ */
(function () {
  "use strict";
  const D = window.VOIVO_DATA;
  if (!D) return;

  // ---------- SHARED HEADER & FOOTER ----------
  function renderHeader(activeKey) {
    const host = document.getElementById("voivo-header");
    if (!host) return;
    const isProd = ["tshirt","polo","hoodie","sweatshirt","water-bottle"].includes(activeKey);
    host.innerHTML = `
      <div class="top-stripe"></div>
      <header class="navbar" role="banner">
        <div class="nav-inner">
          <a class="nav-brand" href="index.html" aria-label="VOIVO Lubricant Home">
            <img src="assets/logos/voivo_logo_horiz_light.svg" alt="VOIVO Lubricant">
          </a>
          <nav aria-label="Primary navigation">
            <ul class="nav-links">
              <li><a href="index.html" class="${activeKey==='home'?'active':''}">Home</a></li>
              <li><a href="collections.html" class="${activeKey==='collections'?'active':''}">All Collections</a></li>
              <li class="nav-dropdown" id="prodDropdown">
                <button class="nav-dropdown-btn ${isProd?'active':''}" type="button" aria-expanded="false" aria-haspopup="true">
                  Products ▾
                </button>
                <div class="nav-dropdown-menu" role="menu">
                  ${D.categories.map(c => `<a href="${c.page}" role="menuitem">${c.name}<span>${c.colourways.length} CLR</span></a>`).join("")}
                </div>
              </li>
              <li><a href="brand.html" class="${activeKey==='brand'?'active':''}">Brand Identity</a></li>
            </ul>
          </nav>
          <button class="nav-toggle" id="navToggle" type="button" aria-label="Toggle menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <a href="index.html">Home<span>00</span></a>
        <a href="collections.html">All Collections<span>13 CLR</span></a>
        ${D.categories.map((c,i) => `<a href="${c.page}">${c.name}<span>0${i+1}</span></a>`).join("")}
        <a href="brand.html">Brand Identity<span>ID</span></a>
      </div>`;

    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("mobileDrawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        drawer.setAttribute("aria-hidden", String(!open));
        document.body.style.overflow = open ? "hidden" : "";
      });
      drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
        drawer.classList.remove("open");
        toggle.classList.remove("open");
        document.body.style.overflow = "";
      }));
    }
    const dd = document.getElementById("prodDropdown");
    if (dd) {
      const btn = dd.querySelector(".nav-dropdown-btn");
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const o = dd.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(o));
      });
      document.addEventListener("click", () => dd.classList.remove("open"));
    }
  }

  function renderFooter() {
    const host = document.getElementById("voivo-footer");
    if (!host) return;
    host.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <img class="footer-logo" src="assets/logos/voivo_logo_horiz_light.svg" alt="VOIVO Lubricant">
              <p>${D.brand.tagline} Complete automotive lubricant brand identity and merchandise collection spanning five tailored product categories and thirteen genuine source colourways.</p>
            </div>
            <div>
              <h4>Collections</h4>
              <ul>
                ${D.categories.map(c => `<li><a href="${c.page}">${c.name}</a></li>`).join("")}
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><a href="index.html">Homepage</a></li>
                <li><a href="collections.html">Complete Catalogue</a></li>
                <li><a href="brand.html">Brand Identity Manual</a></li>
              </ul>
            </div>
            <div>
              <h4>Official Palette</h4>
              <div class="ftr-swatches">
                ${D.brand.palette.slice(0, 6).map(p => `<span class="ftr-sw"><i style="background:${p.hex}"></i>${p.hex}</span>`).join("")}
              </div>
              <p style="margin-top:14px;font-size:0.78rem;">Engine Oil · Brake Fluid · Gear Oil · Transmission Oil · Hydraulic Oil · Coolants</p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 VOIVO LUBRICANT · MERCHANDISE MASTER COLLECTION</span>
            <span>VL / 26 · ${D.brand.tagline}</span>
          </div>
        </div>
      </footer>`;
  }

  // ---------- LIGHTBOX & TOAST ----------
  let lbItems = [];
  let lbIndex = 0;

  function ensureLightbox() {
    if (document.getElementById("voivoLightbox")) return;
    const div = document.createElement("div");
    div.className = "lightbox";
    div.id = "voivoLightbox";
    div.setAttribute("role", "dialog");
    div.setAttribute("aria-modal", "true");
    div.innerHTML = `
      <button class="lightbox-close" id="lbClose" type="button" aria-label="Close">×</button>
      <button class="lightbox-nav lightbox-prev" id="lbPrev" type="button" aria-label="Previous">‹</button>
      <img id="lbImg" src="" alt="Preview">
      <button class="lightbox-nav lightbox-next" id="lbNext" type="button" aria-label="Next">›</button>
      <div class="lightbox-cap" id="lbCap"></div>`;
    document.body.appendChild(div);

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.id = "voivoToast";
    document.body.appendChild(toast);

    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
    div.addEventListener("click", e => { if (e.target === div) closeLightbox(); });
    document.addEventListener("keydown", e => {
      if (!div.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  function openLightbox(items, startIdx) {
    ensureLightbox();
    lbItems = items;
    lbIndex = startIdx || 0;
    const lb = document.getElementById("voivoLightbox");
    updateLightbox();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    const it = lbItems[lbIndex];
    if (!it) return;
    document.getElementById("lbImg").src = it.src;
    document.getElementById("lbImg").alt = it.caption || "";
    document.getElementById("lbCap").textContent = it.caption || "";
    const multi = lbItems.length > 1;
    document.getElementById("lbPrev").style.display = multi ? "block" : "none";
    document.getElementById("lbNext").style.display = multi ? "block" : "none";
  }

  function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    updateLightbox();
  }

  function closeLightbox() {
    const lb = document.getElementById("voivoLightbox");
    if (lb) lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  function showToast(msg) {
    ensureLightbox();
    const t = document.getElementById("voivoToast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  function wireStaticZooms() {
    document.querySelectorAll("[data-zoom-src]").forEach(el => {
      el.addEventListener("click", () => {
        openLightbox([{ src: el.dataset.zoomSrc, caption: el.dataset.zoomCap || "" }], 0);
      });
    });
  }

  // ---------- HOME PAGE ----------
  function initHome() {
    const stageWrap = document.getElementById("heroStageWrap");
    const stageImg  = document.getElementById("heroStageImg");
    const stageMeta = document.getElementById("heroStageMeta");
    const tabsHost  = document.getElementById("heroTabs");

    if (stageWrap && tabsHost) {
      let currentIdx = 0;
      const showHero = (idx) => {
        currentIdx = idx;
        const cat = D.categories[idx];
        const cw = cat.colourways[0];
        const useSrc = cat.hasBack ? cw.backDetail : cw.frontDetail;
        stageImg.style.opacity = "0";
        setTimeout(() => {
          stageImg.src = useSrc;
          stageImg.alt = `${cat.name} — ${cw.name}`;
          stageWrap.classList.toggle("light-stage", cw.stage === "stage-light");
          stageMeta.innerHTML = `<span><b>${cat.code}</b> · ${cat.series}</span><span>${cat.name.toUpperCase()} — ${cw.name.toUpperCase()}</span>`;
          stageImg.style.opacity = "1";
        }, 120);
        tabsHost.querySelectorAll(".hero-tab").forEach((b, i) => b.classList.toggle("active", i === idx));
      };
      tabsHost.innerHTML = D.categories.map((c, i) =>
        `<button class="hero-tab ${i===0?'active':''}" type="button" data-i="${i}">${c.tabLabel}</button>`
      ).join("");
      tabsHost.querySelectorAll(".hero-tab").forEach(btn =>
        btn.addEventListener("click", () => showHero(Number(btn.dataset.i)))
      );
      stageWrap.addEventListener("click", () => {
        const cat = D.categories[currentIdx];
        const cw = cat.colourways[0];
        const items = [{ src: cw.frontDetail, caption: `${cat.name} · ${cw.name} · Front View` }];
        if (cw.backDetail) items.push({ src: cw.backDetail, caption: `${cat.name} · ${cw.name} · Back View` });
        openLightbox(items, cat.hasBack ? 1 : 0);
      });
      showHero(0);
    }

    // Category Showcase Grid with live inline colourway swatch switching!
    const catHost = document.getElementById("homeCatGrid");
    if (catHost) {
      catHost.innerHTML = D.categories.map(cat => {
        const cw0 = cat.colourways[0];
        return `
          <article class="cat-card" data-cat="${cat.id}">
            <a href="${cat.page}" class="cat-img-box ${cw0.stage}">
              <span class="cat-code">${cat.code}</span>
              <img src="${cw0.frontThumb}" alt="${cat.name} ${cw0.name}">
            </a>
            <div class="cat-body">
              <div class="cat-series">${cat.series} · ${cat.colourways.length} ${cat.colourways.length===1?'COLOURWAY':'COLOURWAYS'}</div>
              <h3>${cat.name}</h3>
              <p>${cat.shortDesc}</p>
              <div class="cat-meta">
                <div class="swatch-row">
                  ${cat.colourways.map((cw, idx) => `
                    <button type="button" class="swatch-dot ${idx===0?'active':''}"
                      title="${cw.name}" aria-label="Show ${cat.name} in ${cw.name}"
                      style="background:${cw.hex}"
                      data-src="${cw.frontThumb}" data-stage="${cw.stage}" data-name="${cw.name}"></button>`).join("")}
                </div>
                <a class="btn btn-outline-dark btn-sm" href="${cat.page}">Explore</a>
              </div>
            </div>
          </article>`;
      }).join("");

      catHost.querySelectorAll(".cat-card").forEach(card => {
        const imgBox = card.querySelector(".cat-img-box");
        const img = imgBox.querySelector("img");
        card.querySelectorAll(".swatch-dot").forEach(dot => {
          dot.addEventListener("click", () => {
            card.querySelectorAll(".swatch-dot").forEach(d => d.classList.remove("active"));
            dot.classList.add("active");
            img.src = dot.dataset.src;
            imgBox.className = `cat-img-box ${dot.dataset.stage}`;
          });
        });
      });
    }

    // All 13 Genuine Colourways strip
    const cwStrip = document.getElementById("homeColourwayStrip");
    if (cwStrip) {
      const items = [];
      D.categories.forEach(cat => cat.colourways.forEach(cw => {
        items.push(`
          <a class="cw-mini" href="${cat.page}?colour=${cw.id}">
            <div class="cw-mini-img ${cw.stage}"><img src="${cw.frontThumb}" alt="${cat.name} ${cw.name}" loading="lazy"></div>
            <div class="cw-mini-info"><i style="background:${cw.hex}"></i><div><strong>${cw.name}</strong><span>${cat.name}</span></div></div>
          </a>`);
      }));
      cwStrip.innerHTML = items.join("");
    }
  }

  // ---------- COLLECTIONS OVERVIEW PAGE ----------
  function initCollections() {
    const filterBar = document.getElementById("filterBar");
    const host = document.getElementById("collectionsHost");
    if (!filterBar || !host) return;

    const allLbItems = [];
    D.categories.forEach(cat => cat.colourways.forEach(cw => {
      allLbItems.push({ src: cw.frontDetail, caption: `${cat.name} · ${cw.name} · Front View` });
      if (cw.backDetail) allLbItems.push({ src: cw.backDetail, caption: `${cat.name} · ${cw.name} · Back View` });
    }));

    const renderList = (filterId) => {
      const list = filterId === "all" ? D.categories : D.categories.filter(c => c.id === filterId);
      host.innerHTML = list.map(cat => `
        <section class="collection-block">
          <div class="collection-block-hdr">
            <div>
              <div class="eyebrow">${cat.code} · ${cat.series}</div>
              <h2>${cat.name}</h2>
            </div>
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
              <span class="meta">${cat.colourways.length} ${cat.colourways.length===1?'COLOURWAY':'COLOURWAYS'} · ${cat.hasBack ? cat.colourways.length*2 : 1} ${cat.hasBack?'VIEWS':'VIEW'}</span>
              <a class="btn btn-outline-dark btn-sm" href="${cat.page}">Open Interactive Page</a>
            </div>
          </div>
          <div class="cw-grid">
            ${cat.colourways.map(cw => `
              <article class="cw-card">
                <div class="cw-card-head">
                  <div class="cw-card-title"><i style="background:${cw.hex}"></i>${cw.name}</div>
                  <span class="cw-card-ink">${cw.ink}</span>
                </div>
                <div class="cw-card-pair ${cat.hasBack && !cw.usePair ? '' : 'single'}">
                  <div class="cw-img-slot ${cw.stage}" data-lb="${cw.frontDetail}" data-cap="${cat.name} · ${cw.name} · ${cw.usePair ? 'Original 3/4 Pair (Front & Back)' : 'Front View'}">
                    <img src="${cw.frontThumb}" alt="${cat.name} ${cw.name} ${cw.usePair ? '3/4 Pair' : 'Front'}" loading="lazy">
                    <span>${cw.usePair ? 'ORIGINAL 3/4 PAIR (FRONT + BACK)' : 'FRONT'}</span>
                  </div>
                  ${cat.hasBack && !cw.usePair ? `
                  <div class="cw-img-slot ${cw.stage}" data-lb="${cw.backDetail}" data-cap="${cat.name} · ${cw.name} · Back View">
                    <img src="${cw.backThumb}" alt="${cat.name} ${cw.name} Back" loading="lazy">
                    <span>BACK</span>
                  </div>` : ""}
                </div>
              </article>`).join("")}
          </div>
        </section>`).join("");

      host.querySelectorAll("[data-lb]").forEach(slot => {
        slot.addEventListener("click", () => {
          const idx = Math.max(0, allLbItems.findIndex(x => x.src === slot.dataset.lb));
          openLightbox(allLbItems, idx);
        });
      });
    };

    filterBar.innerHTML = `<button class="filter-btn active" type="button" data-f="all">All Categories (05)</button>` +
      D.categories.map(c => `<button class="filter-btn" type="button" data-f="${c.id}">${c.tabLabel} (${c.colourways.length})</button>`).join("");

    filterBar.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderList(btn.dataset.f);
      });
    });

    renderList("all");
  }

  // ---------- INDIVIDUAL PRODUCT PAGE ----------
  function initProduct(catId) {
    const cat = D.categories.find(c => c.id === catId);
    const root = document.getElementById("pdpRoot");
    if (!cat || !root) return;

    const params = new URLSearchParams(window.location.search);
    let activeCwIdx = Math.max(0, cat.colourways.findIndex(cw => cw.id === params.get("colour")));
    let viewMode = "front"; // "front" | "back" | "split"

    function render() {
      const cw = cat.colourways[activeCwIdx];
      const stageClass = `${cw.stage} ${viewMode==='split' && cat.hasBack && !cw.usePair ? 'split-mode' : ''}`;
      let imgHtml = "";
      if (cw.usePair) {
        imgHtml = `<img src="${cw.pairDetail}" alt="${cat.name} ${cw.name} Original 3/4 Pair">`;
      } else if (viewMode === "split" && cat.hasBack) {
        imgHtml = `
          <img src="${cw.frontDetail}" alt="${cat.name} ${cw.name} Front">
          <img src="${cw.backDetail}" alt="${cat.name} ${cw.name} Back">`;
      } else if (viewMode === "back" && cat.hasBack) {
        imgHtml = `<img src="${cw.backDetail}" alt="${cat.name} ${cw.name} Back">`;
      } else {
        imgHtml = `<img src="${cw.frontDetail}" alt="${cat.name} ${cw.name} Front">`;
      }

      const modeLabel = cw.usePair ? "ORIGINAL 3/4 PAIR (FRONT + BACK)" : (viewMode === "split" && cat.hasBack ? "FRONT & BACK SPLIT" : (viewMode === "back" ? "BACK VIEW" : "FRONT VIEW"));

      root.innerHTML = `
        <div class="pdp-grid">
          <div class="pdp-viewer">
            <div class="pdp-toolbar">
              <div class="eyebrow">${cat.code} · ${cat.series}</div>
              ${cat.hasBack && !cw.usePair ? `
              <div class="view-toggle" role="tablist" aria-label="View angle">
                <button type="button" class="${viewMode==='front'?'active':''}" data-v="front">Front</button>
                <button type="button" class="${viewMode==='back'?'active':''}" data-v="back">Back</button>
                <button type="button" class="${viewMode==='split'?'active':''}" data-v="split">Split</button>
              </div>` : `<span class="cw-card-ink">${cw.usePair ? '3/4 PAIR SOURCE VIEW' : 'CYLINDRICAL FRONT VIEW'}</span>`}
            </div>
            <div class="pdp-stage ${stageClass}" id="pdpStage">
              ${imgHtml}
              <span class="pdp-stage-badge">${cw.name.toUpperCase()} · ${modeLabel}</span>
              <span class="pdp-stage-zoom">CLICK TO ZOOM</span>
            </div>
          </div>

          <div class="pdp-info">
            <div class="eyebrow">${cat.series}</div>
            <h2>${cat.name}</h2>
            <p class="pdp-desc">${cat.shortDesc}</p>

            <div class="pdp-label"><span>Genuine Source Colourway</span><b>${cw.name}</b></div>
            <div class="pdp-swatches">
              ${cat.colourways.map((c, idx) => `
                <button type="button" class="pdp-sw-btn ${idx===activeCwIdx?'active':''}" data-ci="${idx}">
                  <i style="background:${c.hex}"></i>${c.name}
                </button>`).join("")}
            </div>

            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;">
              <button class="btn btn-primary btn-sm" id="btnViewBoard" type="button">View Collection Board</button>
              <a class="btn btn-outline-dark btn-sm" href="collections.html">All Categories</a>
            </div>

            <div class="pdp-specs">
              <div class="pdp-spec-row"><span>Series Code</span><b>${cat.code}</b></div>
              <div class="pdp-spec-row"><span>Ink Treatment</span><b>${cw.ink}</b></div>
              <div class="pdp-spec-row"><span>Available Colourways</span><b>${cat.colourways.length} Genuine</b></div>
              <div class="pdp-spec-row"><span>Design Treatment</span><b>${cat.treatment}</b></div>
              <div class="pdp-spec-row"><span>Target Audience</span><b>${cat.audience}</b></div>
              <div class="pdp-spec-row"><span>Source Integrity</span><b>Original Mockup Preserved</b></div>
            </div>
          </div>
        </div>

        <div style="margin-top:48px;">
          <div class="eyebrow" style="margin-bottom:14px;">Collection Presentation Board</div>
          <div class="board-preview" id="pdpBoardPreview">
            <img src="${cat.board}" alt="${cat.name} Presentation Board" loading="lazy">
            <span class="zoom-hint">CLICK TO INSPECT FULL BOARD</span>
          </div>
        </div>

        <div class="pdp-nav-strip">
          ${D.categories.map((c, i) => `
            <a class="pdp-nav-pill ${c.id===cat.id?'active':''}" href="${c.page}">
              <span>0${i+1} · ${c.series}</span>${c.name}
            </a>`).join("")}
        </div>`;

      root.querySelectorAll("[data-v]").forEach(btn => btn.addEventListener("click", () => {
        viewMode = btn.dataset.v;
        render();
      }));
      root.querySelectorAll("[data-ci]").forEach(btn => btn.addEventListener("click", () => {
        activeCwIdx = Number(btn.dataset.ci);
        render();
      }));
      const stage = document.getElementById("pdpStage");
      stage.addEventListener("click", () => {
        const items = [{ src: cw.frontDetail, caption: `${cat.name} · ${cw.name} · Front View` }];
        if (cat.hasBack) items.push({ src: cw.backDetail, caption: `${cat.name} · ${cw.name} · Back View` });
        if (cw.pairDetail) items.push({ src: cw.pairDetail, caption: `${cat.name} · ${cw.name} · Original 3/4 Pair` });
        openLightbox(items, viewMode === "back" && cat.hasBack ? 1 : 0);
      });
      const openBoard = () => openLightbox([{ src: cat.board, caption: `${cat.name} — Official Presentation Board (${cat.code})` }], 0);
      document.getElementById("btnViewBoard").addEventListener("click", openBoard);
      document.getElementById("pdpBoardPreview").addEventListener("click", openBoard);
    }

    render();
  }

  // ---------- BRAND IDENTITY PAGE ----------
  function initBrand() {
    const palHost = document.getElementById("brandPaletteGrid");
    if (palHost) {
      palHost.innerHTML = D.brand.palette.map(p => `
        <button class="pal-card" type="button" data-hex="${p.hex}" title="Click to copy ${p.hex}">
          <div class="pal-chip" style="background:${p.hex};${p.hex==='#FFFFFF'||p.hex==='#F2F4F7'?'border-bottom:1px solid #D6DBE2;':''}"></div>
          <div class="pal-meta">
            <strong>${p.name}</strong>
            <div class="role">${p.role}</div>
            <code>HEX: ${p.hex}<br>RGB: ${p.rgb}<br>CMYK: ${p.cmyk}</code>
          </div>
        </button>`).join("");
      palHost.querySelectorAll(".pal-card").forEach(btn => {
        btn.addEventListener("click", () => {
          const hex = btn.dataset.hex;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(hex).then(() => showToast(`Copied ${hex} to clipboard`)).catch(() => showToast(`HEX Code: ${hex}`));
          } else {
            showToast(`HEX Code: ${hex}`);
          }
        });
      });
    }
  }

  // ---------- BOOT ----------
  document.addEventListener("DOMContentLoaded", () => {
    const page = document.body.dataset.page || "home";
    renderHeader(page);
    renderFooter();
    ensureLightbox();
    wireStaticZooms();
    if (page === "home") initHome();
    if (page === "collections") initCollections();
    if (page === "brand") initBrand();
    if (["tshirt","polo","hoodie","sweatshirt","water-bottle"].includes(page)) initProduct(page);
  });
})();
