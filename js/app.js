/* ============================================================
   THE USEFUL EDIT — Pure Vanilla JavaScript App Engine
   Works over file:// double-click, VS Code Live Server, & GitHub Pages
   ============================================================ */

(function () {
  const DATA = window.TUE_DATA;
  const I = window.TUE_ICONS;
  const catMap = Object.fromEntries(DATA.categories.map((c) => [c.id, c]));
  const toolMap = Object.fromEntries(DATA.tools.map((t) => [t.id, t]));
  const articleMap = Object.fromEntries(DATA.articles.map((a) => [a.slug, a]));

  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const formatDate = (iso) => {
    const d = new Date(`${iso}T00:00:00`);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getParam = (name) => new URLSearchParams(window.location.search).get(name) || '';

  const articleHref = (slug) => `article.html?slug=${encodeURIComponent(slug)}`;

  const COVER_TONE = {
    blue: ['blue', 'sparkles'],
    pink: ['pink', 'layers'],
    orange: ['orange', 'palette'],
    amber: ['amber', 'compass'],
    green: ['green', 'film'],
    purple: ['purple', 'search'],
    ink: ['orange', 'star'],
  };

  function captureUTM() {
    try {
      const p = new URLSearchParams(window.location.search);
      const utm = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((k) => {
        const v = p.get(k);
        if (v) utm[k] = v;
      });
      if (Object.keys(utm).length) sessionStorage.setItem('tue_utm_params', JSON.stringify(utm));
    } catch (_) {}
  }

  function brandHTML() {
    return `<a href="index.html" class="brand-mark" aria-label="${esc(DATA.site.fullName)} home">
      <span><span class="brand-primary">${esc(DATA.site.brandPrimary)}</span><span class="brand-secondary">${esc(DATA.site.brandSecondary)}</span></span>
      <span class="brand-dot" aria-hidden="true"></span>
    </a>`;
  }

  function renderHeader(activePage) {
    const el = document.getElementById('site-header');
    if (!el) return;
    const links = DATA.site.navItems
      .map(
        (item) =>
          `<a href="${item.href}" class="${activePage === item.page ? 'active' : ''}">${esc(item.label)}</a>`
      )
      .join('');
    el.className = 'site-header';
    el.innerHTML = `
      <div class="container nav-inner">
        ${brandHTML()}
        <nav class="nav-links" aria-label="Primary navigation">${links}</nav>
        <div class="nav-actions">
          <a href="search.html" class="nav-search-link" aria-label="Search The Useful Edit">${I.search}<span>Search</span></a>
          <a href="tools.html" class="btn-dark pill-dark-3d">Explore tools</a>
        </div>
        <div class="nav-mobile-btns">
          <a href="search.html" class="icon-circle-btn" aria-label="Search">${I.search}</a>
          <button type="button" class="icon-circle-btn" id="mobile-menu-btn" aria-expanded="false" aria-label="Toggle navigation menu">${I.menu}</button>
        </div>
      </div>
      <div class="mobile-drawer" id="mobile-drawer">
        <nav aria-label="Mobile navigation">
          ${links}
          <div class="mobile-cta-wrap">
            <a href="tools.html" class="btn-dark pill-dark-3d">Explore tools</a>
          </div>
        </nav>
      </div>`;

    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (btn && drawer) {
      btn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
        btn.innerHTML = isOpen ? I.x : I.menu;
      });
    }
  }

  function renderFooter() {
    const el = document.getElementById('site-footer');
    if (!el) return;
    const catLinks = DATA.categories
      .map((c) => `<li><a href="tools.html?category=${encodeURIComponent(c.id)}">${esc(c.label)}</a></li>`)
      .join('');
    el.className = 'site-footer';
    el.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-grid">
          <div>
            ${brandHTML()}
            <p class="footer-desc">${esc(DATA.site.description)}</p>
            <div class="footer-socials">
              <a href="${DATA.site.socials.instagram}" target="_blank" rel="noopener noreferrer">Instagram ${I.arrowUpRight}</a>
              <a href="${DATA.site.socials.youtube}" target="_blank" rel="noopener noreferrer">YouTube ${I.arrowUpRight}</a>
            </div>
          </div>
          <div class="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><a href="discover.html">Discover</a></li>
              <li><a href="tools.html">Tools &amp; Resources</a></li>
              <li><a href="guides.html">Guides</a></li>
              <li><a href="editorial.html">Editorial</a></li>
              <li><a href="search.html">Search</a></li>
              <li><a href="about.html">About</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h3>Categories</h3>
            <ul>${catLinks}</ul>
          </div>
          <div class="footer-col">
            <h3>Start Here</h3>
            <p style="font-size:13.5px;color:#666970;line-height:1.55;margin-bottom:14px;">Coming from a Reel or video? Jump straight into the directory.</p>
            <a href="tools.html" class="btn-light" style="padding:8px 16px;font-size:12.5px;">View all tools</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} The Useful Edit. Independent digital discovery platform.</p>
          <p>Social &amp; newsletter links are ready for your live handles.</p>
        </div>
      </div>`;
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal-base');
    if (!els.length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('reveal-visible'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => obs.observe(el));
  }

  function toolCardHTML(tool) {
    const cat = catMap[tool.category];
    const badgeCls = tool.pricing === 'Free' ? 'badge-green' : tool.pricing === 'Paid' ? 'badge-orange' : 'badge-grey';
    const guideBtn = tool.guideSlug
      ? `<a href="${articleHref(tool.guideSlug)}" class="btn-white" style="padding:8px 15px;font-size:12.5px;">Read guide ${I.arrowRight}</a>`
      : `<a href="search.html?q=${encodeURIComponent(tool.name)}" class="btn-white" style="padding:8px 15px;font-size:12.5px;">Related picks ${I.arrowRight}</a>`;
    return `
      <article class="tool-card">
        <div class="tool-card-head">
          <div class="tool-id-row">
            <div class="tool-mono" style="background:${tool.brandBg};color:${tool.brandFg}">${esc(tool.monogram)}</div>
            <div style="min-width:0">
              <h3>${esc(tool.name)}</h3>
              <div class="tool-cat-sub">${esc(cat ? cat.label : tool.category)}</div>
            </div>
          </div>
          <span class="badge-pill ${badgeCls}" style="padding:5px 10px;font-size:11px;">${esc(tool.pricing)}</span>
        </div>
        <p class="tool-desc">${esc(tool.shortDescription)}</p>
        <div class="tool-purpose">
          <small>Main purpose</small>
          <span>${esc(tool.purpose)}</span>
        </div>
        <p class="tool-price-note">${esc(tool.pricingNote)}</p>
        <div class="tool-actions">
          <a href="${esc(tool.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn-dark pill-dark-3d" style="padding:8px 15px;font-size:12.5px;">Visit site ${I.arrowUpRight}</a>
          ${guideBtn}
        </div>
      </article>`;
  }

  function coverHTML(variant, eyebrow, compact) {
    const [tone, icon] = COVER_TONE[variant] || ['blue', 'sparkles'];
    return `
      <div class="cover-box ${variant} ${compact ? 'compact' : ''}">
        <div class="cover-grid-bg"></div>
        <div class="cover-ui-card">
          ${window.tueTile(tone, icon, compact ? 'md' : 'lg')}
          <div class="cover-bars">
            <div class="cover-bar-1"></div>
            <div class="cover-bar-2"></div>
          </div>
        </div>
        <span class="cover-eyebrow">${esc(eyebrow)}</span>
      </div>`;
  }

  function articleCardHTML(a, compact) {
    const cat = catMap[a.category];
    return `
      <a href="${articleHref(a.slug)}" class="article-card">
        ${coverHTML(a.coverVariant, a.coverEyebrow, compact)}
        <div class="article-card-body">
          <div class="article-meta">${esc(cat ? cat.label : '')} &bull; ${esc(a.readTime)} &bull; ${esc(formatDate(a.publishedDate))}</div>
          <h3>${esc(a.title)}</h3>
          <p>${esc(a.description)}</p>
          <span class="article-read-more">Read more ${I.arrowRight}</span>
        </div>
      </a>`;
  }

  /* ================= HOMEPAGE ================= */
  function initHome() {
    // Fill dynamic hero stats
    const statTools = document.getElementById('stat-tools');
    const statCats = document.getElementById('stat-cats');
    const bentoCount = document.getElementById('bento-tool-count');
    const unlockCount = document.getElementById('unlock-cat-count');
    if (statTools) statTools.textContent = `${DATA.tools.length}+`;
    if (statCats) statCats.textContent = String(DATA.categories.length);
    if (bentoCount) bentoCount.textContent = `${DATA.tools.length}+`;
    if (unlockCount) unlockCount.textContent = `${DATA.categories.length}+`;

    // 1-2-3 tool pyramid (6 discs)
    const pyramid = document.getElementById('tool-pyramid');
    if (pyramid) {
      const ids = ['figma', 'perplexity', 'claude', 'notion', 'davinci-resolve', 'excalidraw'];
      const disc = (id) => {
        const t = toolMap[id];
        if (!t) return '';
        const firstWord = t.name.split(' ')[0];
        return `<a href="tools.html?q=${encodeURIComponent(t.name)}" class="pyramid-disc" title="${esc(t.name)} — ${esc(t.purpose)}">
          <span class="mono" style="color:${t.brandBg === '#FFFFFF' ? '#111' : t.brandBg}">${esc(t.monogram)}</span>
          <span class="lbl">${esc(firstWord)}</span>
        </a>`;
      };
      pyramid.innerHTML =
        '<div class="spacer"></div><div class="spacer"></div>' +
        disc(ids[0]) +
        '<div class="spacer"></div>' +
        ids.slice(1).map(disc).join('');
    }

    // Guides mockup inside bento card
    const guides = DATA.articles.filter((a) => a.type === 'guide');
    const gCount = document.getElementById('guides-mockup-count');
    const gRows = document.getElementById('guides-mockup-rows');
    if (gCount) gCount.textContent = String(guides.length).padStart(2, '0');
    if (gRows) {
      gRows.innerHTML = guides
        .slice(0, 3)
        .map((g, i) => {
          const isOrange = i === 1;
          return `<a href="${articleHref(g.slug)}" class="guide-row">
            <span class="guide-row-left">
              <span class="guide-dot" style="background:${isOrange ? '#FF471A' : '#38CC4C'}"></span>
              <span class="guide-row-title">${esc(g.title)}</span>
            </span>
            <span class="badge-pill ${isOrange ? 'badge-orange' : 'badge-green'}">${esc(g.readTime.replace(' read', ''))}</span>
          </a>`;
        })
        .join('');
    }

    // 6-Category Showcase
    const catGrid = document.getElementById('home-category-grid');
    if (catGrid) {
      catGrid.innerHTML = DATA.categories
        .slice(0, 6)
        .map(
          (cat, i) => `
          <div class="reveal-base" style="transition-delay:${i * 55}ms">
            <a href="tools.html?category=${encodeURIComponent(cat.id)}" class="cat-item">
              ${window.tueTile(cat.tileTone, cat.iconName, 'md')}
              <h3>${esc(cat.label)}</h3>
              <p>${esc(cat.description)}</p>
            </a>
          </div>`
        )
        .join('');
    }

    // Watch modal
    const modal = document.getElementById('watch-modal');
    const openBtns = document.querySelectorAll('[data-open-watch]');
    const closeBtn = document.getElementById('watch-modal-close');
    const openModal = () => modal && modal.classList.add('open');
    const closeModal = () => modal && modal.classList.remove('open');
    openBtns.forEach((b) => b.addEventListener('click', openModal));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
    }

    // Newsletter form
    const form = document.getElementById('subscribe-form');
    const input = document.getElementById('home-email');
    const msgErr = document.getElementById('sub-err');
    const msgOk = document.getElementById('sub-ok');
    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value.trim();
        msgErr.classList.remove('show');
        msgOk.classList.remove('show');
        if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          msgErr.classList.add('show');
          return;
        }
        try {
          const list = JSON.parse(localStorage.getItem('tue_waitlist') || '[]');
          if (!list.includes(val)) { list.push(val); localStorage.setItem('tue_waitlist', JSON.stringify(list)); }
        } catch (_) {}
        input.value = '';
        msgOk.classList.add('show');
      });
    }

    // Role Switcher + Accordions
    let activeRoleId = DATA.roles[0].id;
    let openAccIdx = 0;
    const roleTabsEl = document.getElementById('role-tabs');
    const roleTitleEl = document.getElementById('role-panel-title');
    const roleRowsEl = document.getElementById('role-tool-rows');
    const roleAccEl = document.getElementById('role-accordions');

    function renderRole() {
      const role = DATA.roles.find((r) => r.id === activeRoleId) || DATA.roles[0];
      if (roleTabsEl) {
        roleTabsEl.innerHTML = DATA.roles
          .map(
            (r) => `<button type="button" class="role-tab ${r.id === role.id ? 'active' : ''}" data-role="${r.id}">
              ${I[r.iconName] || I.sparkles}<span>${esc(r.label)}</span>
            </button>`
          )
          .join('');
        roleTabsEl.querySelectorAll('[data-role]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeRoleId = btn.getAttribute('data-role');
            openAccIdx = 0;
            renderRole();
          });
        });
      }
      if (roleTitleEl) roleTitleEl.textContent = role.panelTitle;
      if (roleRowsEl) {
        roleRowsEl.innerHTML = role.toolIds
          .map((id, idx) => {
            const t = toolMap[id];
            if (!t) return '';
            const badgeCls = t.pricing === 'Paid' ? 'badge-orange' : 'badge-green';
            return `<a href="${esc(t.officialUrl)}" target="_blank" rel="noopener noreferrer" class="role-tool-row ${idx === 1 ? 'elevated' : ''}">
              <div class="role-tool-left">
                <span class="role-tool-mono" style="background:${t.brandBg};color:${t.brandFg}">${esc(t.monogram)}</span>
                <div style="min-width:0">
                  <div class="role-tool-name">${esc(t.name)}</div>
                  <div class="role-tool-purpose">${esc(t.purpose)}</div>
                </div>
              </div>
              <span class="badge-pill ${badgeCls}" style="padding:4px 9px;font-size:10.5px;">${t.pricing === 'Freemium' ? 'Free tier' : esc(t.pricing)}</span>
            </a>`;
          })
          .join('');
      }
      if (roleAccEl) {
        roleAccEl.innerHTML = role.accordions
          .map(
            (item, idx) => `<div class="accordion-item ${openAccIdx === idx ? 'open' : ''}">
              <button type="button" class="accordion-trigger" aria-expanded="${openAccIdx === idx}" data-acc="${idx}">
                <span>${esc(item.title)}</span>
                <span class="accordion-chevron">${I.chevronDown}</span>
              </button>
              <div class="accordion-body">${esc(item.body)}</div>
            </div>`
          )
          .join('');
        roleAccEl.querySelectorAll('[data-acc]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const i = Number(btn.getAttribute('data-acc'));
            openAccIdx = openAccIdx === i ? -1 : i;
            renderRole();
          });
        });
      }
    }
    renderRole();

    // Spotlight Carousel
    let activeSpot = 2;
    const trackEl = document.getElementById('carousel-track');
    const dotsEl = document.getElementById('carousel-dots');

    function renderCarousel() {
      if (trackEl) {
        trackEl.innerHTML = DATA.spotlights
          .map((c, idx) => {
            const off = idx - activeSpot;
            const cls =
              off === -2 ? 'off-far-l' : off === -1 ? 'off-l' : off === 0 ? 'center' : off === 1 ? 'off-r' : 'off-far-r';
            return `<div class="spotlight-card ${cls}" role="button" tabindex="0" data-spot="${idx}" aria-label="Spotlight: ${esc(c.sourceLabel)}">
              <div>
                <div class="spotlight-top">
                  <span class="spotlight-badge">${I.sparkles} ${esc(c.badge)}</span>
                  <span class="spotlight-cat">${esc(c.categoryTag)}</span>
                </div>
                <p class="spotlight-quote">${esc(c.quote)}</p>
              </div>
              <div class="spotlight-foot">
                <div class="spotlight-src">
                  ${window.tueTile(c.accentTone, 'compass', 'sm', true)}
                  <div style="min-width:0">
                    <div class="spotlight-src-name">${esc(c.sourceLabel)}</div>
                    <div class="spotlight-src-meta">${esc(c.sourceMeta)}</div>
                  </div>
                </div>
                ${off === 0 ? `<a href="${c.href}" class="spotlight-go" title="${esc(c.linkLabel)}" aria-label="${esc(c.linkLabel)}">${I.arrowRight}</a>` : ''}
              </div>
            </div>`;
          })
          .join('');
        trackEl.querySelectorAll('[data-spot]').forEach((card) => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            activeSpot = Number(card.getAttribute('data-spot'));
            renderCarousel();
          });
        });
      }
      if (dotsEl) {
        dotsEl.innerHTML = DATA.spotlights
          .map(
            (c, idx) => `<button type="button" class="carousel-dot ${idx === activeSpot ? 'active' : ''}" aria-label="Show ${esc(c.sourceLabel)}" data-dot="${idx}"></button>`
          )
          .join('');
        dotsEl.querySelectorAll('[data-dot]').forEach((dot) => {
          dot.addEventListener('click', () => {
            activeSpot = Number(dot.getAttribute('data-dot'));
            renderCarousel();
          });
        });
      }
    }
    renderCarousel();
  }

  /* ================= TOOLS PAGE ================= */
  function initTools() {
    let query = getParam('q');
    let selectedCat = catMap[getParam('category')] ? getParam('category') : 'all';
    let selectedPricing = 'All';

    const input = document.getElementById('tools-search');
    const pricingEl = document.getElementById('pricing-filter');
    const catEl = document.getElementById('category-filter');
    const countEl = document.getElementById('tools-count');
    const resetWrap = document.getElementById('tools-reset-wrap');
    const gridEl = document.getElementById('tools-grid');
    if (input) input.value = query;

    function resetAll() {
      query = ''; selectedCat = 'all'; selectedPricing = 'All';
      if (input) input.value = '';
      render();
    }

    function render() {
      if (pricingEl) {
        pricingEl.innerHTML = ['All', 'Free', 'Freemium', 'Paid']
          .map((t) => `<button type="button" class="seg-btn ${selectedPricing === t ? 'active' : ''}" data-price="${t}">${t}</button>`)
          .join('');
        pricingEl.querySelectorAll('[data-price]').forEach((b) =>
          b.addEventListener('click', () => { selectedPricing = b.getAttribute('data-price'); render(); })
        );
      }
      if (catEl) {
        catEl.innerHTML =
          `<button type="button" class="filter-chip ${selectedCat === 'all' ? 'active' : ''}" data-cat="all">All categories</button>` +
          DATA.categories
            .map((c) => `<button type="button" class="filter-chip ${selectedCat === c.id ? 'active' : ''}" data-cat="${c.id}">${esc(c.label)}</button>`)
            .join('');
        catEl.querySelectorAll('[data-cat]').forEach((b) =>
          b.addEventListener('click', () => { selectedCat = b.getAttribute('data-cat'); render(); })
        );
      }

      const q = query.trim().toLowerCase();
      const filtered = DATA.tools.filter((t) => {
        const cm = selectedCat === 'all' || t.category === selectedCat;
        const pm = selectedPricing === 'All' || t.pricing === selectedPricing;
        const qm = !q || t.name.toLowerCase().includes(q) || t.shortDescription.toLowerCase().includes(q) || t.purpose.toLowerCase().includes(q) || t.tags.some((x) => x.toLowerCase().includes(q));
        return cm && pm && qm;
      });

      if (countEl) countEl.innerHTML = `Showing <strong style="color:#111">${filtered.length}</strong> of ${DATA.tools.length} resources`;
      const hasFilter = Boolean(query || selectedCat !== 'all' || selectedPricing !== 'All');
      if (resetWrap) {
        resetWrap.innerHTML = hasFilter ? `<button type="button" class="reset-btn" id="tools-reset-btn">${I.reset} Reset filters</button>` : '';
        const rb = document.getElementById('tools-reset-btn');
        if (rb) rb.addEventListener('click', resetAll);
      }

      if (gridEl) {
        if (filtered.length) {
          gridEl.className = 'grid-3';
          gridEl.innerHTML = filtered.map(toolCardHTML).join('');
        } else {
          gridEl.className = '';
          gridEl.innerHTML = `<div class="empty-state">
            <h3>No matching resources found</h3>
            <p>Try clearing one of your filters or searching a broader keyword like “free” or “design”.</p>
            <button type="button" class="btn-dark pill-dark-3d" id="empty-reset" style="margin-top:20px;">${I.reset} Reset filters</button>
          </div>`;
          const er = document.getElementById('empty-reset');
          if (er) er.addEventListener('click', resetAll);
        }
      }
    }

    if (input) input.addEventListener('input', () => { query = input.value; render(); });
    render();
  }

  /* ================= DISCOVER PAGE ================= */
  function initDiscover() {
    const items = DATA.articles.filter((a) => a.type === 'discovery');
    const leadEl = document.getElementById('discover-lead');
    const chipEl = document.getElementById('discover-chips');
    const gridEl = document.getElementById('discover-grid');
    if (leadEl && items[0]) {
      const lead = items[0];
      leadEl.innerHTML = `<a href="${articleHref(lead.slug)}" class="lead-card">
        ${coverHTML(lead.coverVariant, lead.coverEyebrow, false)}
        <div style="padding:8px 14px">
          <div class="article-meta">${esc(catMap[lead.category].label)} &bull; ${esc(lead.readTime)} &bull; ${esc(formatDate(lead.publishedDate))}</div>
          <h2>${esc(lead.title)}</h2>
          <p>${esc(lead.description)}</p>
          <span class="btn-dark pill-dark-3d" style="margin-top:22px;">Open discovery ${I.arrowRight}</span>
        </div>
      </a>`;
    }
    let catFilter = 'all';
    const cats = Array.from(new Set(items.map((i) => i.category)));
    function render() {
      if (chipEl) {
        chipEl.innerHTML =
          `<button type="button" class="filter-chip ${catFilter === 'all' ? 'active' : ''}" data-c="all">All discoveries</button>` +
          cats.map((id) => `<button type="button" class="filter-chip ${catFilter === id ? 'active' : ''}" data-c="${id}">${esc(catMap[id].label)}</button>`).join('');
        chipEl.querySelectorAll('[data-c]').forEach((b) =>
          b.addEventListener('click', () => { catFilter = b.getAttribute('data-c'); render(); })
        );
      }
      const vis = catFilter === 'all' ? items : items.filter((i) => i.category === catFilter);
      if (gridEl) gridEl.innerHTML = vis.map((a) => articleCardHTML(a, true)).join('');
    }
    render();
  }

  /* ================= GUIDES PAGE ================= */
  function initGuides() {
    const items = DATA.articles.filter((a) => a.type === 'guide');
    const chipEl = document.getElementById('guides-chips');
    const gridEl = document.getElementById('guides-grid');
    let catFilter = 'all';
    const cats = Array.from(new Set(items.map((i) => i.category)));
    function render() {
      if (chipEl) {
        chipEl.innerHTML =
          `<button type="button" class="filter-chip ${catFilter === 'all' ? 'active' : ''}" data-c="all">All guides</button>` +
          cats.map((id) => `<button type="button" class="filter-chip ${catFilter === id ? 'active' : ''}" data-c="${id}">${esc(catMap[id].label)}</button>`).join('');
        chipEl.querySelectorAll('[data-c]').forEach((b) =>
          b.addEventListener('click', () => { catFilter = b.getAttribute('data-c'); render(); })
        );
      }
      const vis = catFilter === 'all' ? items : items.filter((i) => i.category === catFilter);
      if (gridEl) gridEl.innerHTML = vis.map((a) => articleCardHTML(a, false)).join('');
    }
    render();
  }

  /* ================= EDITORIAL PAGE ================= */
  function initEditorial() {
    const items = DATA.articles.filter((a) => a.type === 'editorial');
    const mainEl = document.getElementById('editorial-main');
    const sideEl = document.getElementById('editorial-sidebar-list');
    if (mainEl && items.length) {
      const lead = items[0];
      const rest = items.slice(1);
      mainEl.innerHTML = `
        <a href="${articleHref(lead.slug)}" class="article-card" style="padding:18px;border-radius:30px;">
          ${coverHTML(lead.coverVariant, lead.coverEyebrow, false)}
          <div class="article-card-body">
            <div class="article-meta">${esc(catMap[lead.category].label)} &bull; ${esc(lead.readTime)} &bull; ${esc(formatDate(lead.publishedDate))}</div>
            <h3 style="font-size:clamp(24px,3vw,32px);">${esc(lead.title)}</h3>
            <p style="font-size:15px;">${esc(lead.description)}</p>
            <span class="article-read-more">Read editorial ${I.arrowRight}</span>
          </div>
        </a>
        ${rest.length ? `<div class="grid-2">${rest.map((a) => articleCardHTML(a, true)).join('')}</div>` : ''}`;
    }
    if (sideEl) {
      const picks = [
        ...DATA.articles.filter((a) => a.type === 'guide').slice(0, 2),
        ...DATA.articles.filter((a) => a.type === 'discovery').slice(0, 2),
      ];
      sideEl.innerHTML = picks
        .map(
          (a) => `<a href="${articleHref(a.slug)}">
            <small>${esc(catMap[a.category].label)} &bull; ${esc(a.readTime)}</small>
            <strong>${esc(a.title)}</strong>
          </a>`
        )
        .join('');
    }
  }

  /* ================= ARTICLE DETAIL PAGE ================= */
  function initArticle() {
    const slug = getParam('slug');
    const article = articleMap[slug];
    const root = document.getElementById('article-root');
    if (!root) return;

    if (!article) {
      document.title = 'Article Not Found — The Useful Edit';
      root.innerHTML = `<div class="empty-state" style="max-width:680px;margin:80px auto;">
        <h3 style="font-size:32px;">Article not found</h3>
        <p>This page may have been moved or the URL slug might be typed differently.</p>
        <a href="guides.html" class="btn-dark pill-dark-3d" style="margin-top:24px;">${I.arrowLeft} Back to Guides</a>
      </div>`;
      return;
    }

    document.title = `${article.title} — The Useful Edit`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', article.description);

    const cat = catMap[article.category];
    const parent =
      article.type === 'guide'
        ? { label: 'Guides', href: 'guides.html' }
        : article.type === 'discovery'
          ? { label: 'Discover', href: 'discover.html' }
          : { label: 'Editorial', href: 'editorial.html' };

    const bodyHTML = article.sections
      .map((s) => {
        if (s.type === 'heading') return s.level === 2 ? `<h2>${esc(s.text)}</h2>` : `<h3>${esc(s.text)}</h3>`;
        if (s.type === 'paragraph') return `<p>${esc(s.text)}</p>`;
        if (s.type === 'list') return `<ul>${s.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>`;
        if (s.type === 'callout')
          return `<div class="article-callout"><div class="article-callout-head">${window.tueTile('amber', 'zap', 'xs')}<span>${esc(s.title)}</span></div><p>${esc(s.text)}</p></div>`;
        if (s.type === 'tool-cards')
          return `<div class="grid-2" style="margin-top:8px;">${s.toolIds.map((id) => (toolMap[id] ? toolCardHTML(toolMap[id]) : '')).join('')}</div>`;
        return '';
      })
      .join('');

    const tagsHTML = article.tags
      .map((t) => `<a href="search.html?q=${encodeURIComponent(t)}" class="tag-chip">#${esc(t)}</a>`)
      .join('');

    const related = article.relatedSlugs.map((s) => articleMap[s]).filter(Boolean);
    const sidebarItems = DATA.articles.filter((a) => a.slug !== article.slug && !article.relatedSlugs.includes(a.slug)).slice(0, 3);

    root.innerHTML = `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="index.html">Home</a><span>/</span>
        <a href="${parent.href}">${parent.label}</a><span>/</span>
        <span style="color:#111;font-weight:500;">${esc(cat.label)}</span>
      </nav>
      <div class="two-col-sidebar" style="margin-top:26px;">
        <div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;font-size:12.5px;font-weight:500;color:#666970;">
            <span class="eyebrow-pill" style="color:#111;background:#f6f6f7;">${esc(cat.label)}</span>
            <span style="display:inline-flex;align-items:center;gap:5px;">${I.calendar} ${esc(formatDate(article.publishedDate))}</span>
            <span style="display:inline-flex;align-items:center;gap:5px;">${I.clock} ${esc(article.readTime)}</span>
          </div>
          <h1 class="article-h1">${esc(article.title)}</h1>
          <p class="article-intro">${esc(article.description)}</p>
          <div style="margin-top:28px;">${coverHTML(article.coverVariant, article.coverEyebrow, false)}</div>
          <div class="article-body">${bodyHTML}</div>
          <div class="tag-row">${tagsHTML}</div>
          <div class="dark-banner-cta">
            <div>
              <h3>Explore the complete tool list</h3>
              <p>Filter free &amp; freemium picks across all categories.</p>
            </div>
            <a href="tools.html">Browse Tools ${I.arrowRight}</a>
          </div>
        </div>
        <aside class="sidebar-stack">
          <div class="sidebar-panel">
            <div class="sidebar-panel-head">
              <span class="mockup-icon-circle" style="background:#fff;">${I.bookmark}</span>
              <h2>Keep exploring</h2>
            </div>
            <div class="sidebar-list">
              ${sidebarItems.map((a) => `<a href="${articleHref(a.slug)}"><small>${esc(catMap[a.category].label)}</small><strong>${esc(a.title)}</strong></a>`).join('')}
            </div>
          </div>
          <a href="${parent.href}" class="btn-white" style="align-self:flex-start;">${I.arrowLeft} Back to ${parent.label}</a>
        </aside>
      </div>
      ${
        related.length
          ? `<section style="margin-top:64px;padding-top:46px;border-top:1px solid #efeff1;">
              <h2 style="font-size:26px;font-weight:500;letter-spacing:-0.03em;">Related reading</h2>
              <div class="grid-2">${related.map((a) => articleCardHTML(a, true)).join('')}</div>
            </section>`
          : ''
      }`;
  }

  /* ================= SEARCH PAGE ================= */
  function initSearch() {
    let query = getParam('q');
    let scope = 'all';
    const input = document.getElementById('global-search-input');
    const clearBtn = document.getElementById('search-clear-btn');
    const quickEl = document.getElementById('quick-terms');
    const tabsEl = document.getElementById('search-tabs');
    const countEl = document.getElementById('search-count');
    const resultsEl = document.getElementById('search-results');

    if (input) input.value = query;
    const terms = ['free', 'AI', 'Figma', 'Notion', 'SEO', 'video', 'research'];
    if (quickEl) {
      quickEl.innerHTML =
        '<span style="color:#8b8f97;margin-right:4px;">Try:</span>' +
        terms.map((t) => `<button type="button" class="filter-chip" style="padding:5px 12px;" data-term="${t}">${t}</button>`).join('');
      quickEl.querySelectorAll('[data-term]').forEach((b) =>
        b.addEventListener('click', () => { query = b.getAttribute('data-term'); if (input) input.value = query; render(); })
      );
    }

    function render() {
      if (clearBtn) clearBtn.style.display = query ? 'flex' : 'none';
      if (tabsEl) {
        const tabs = [
          { id: 'all', label: 'All' },
          { id: 'tools', label: 'Tools' },
          { id: 'guides', label: 'Guides' },
          { id: 'discover', label: 'Discover' },
          { id: 'editorial', label: 'Editorial' },
        ];
        tabsEl.innerHTML = tabs
          .map((t) => `<button type="button" class="filter-chip ${scope === t.id ? 'active' : ''}" data-scope="${t.id}">${t.label}</button>`)
          .join('');
        tabsEl.querySelectorAll('[data-scope]').forEach((b) =>
          b.addEventListener('click', () => { scope = b.getAttribute('data-scope'); render(); })
        );
      }

      const q = query.trim().toLowerCase();
      const mTools =
        scope === 'all' || scope === 'tools'
          ? q
            ? DATA.tools.filter((t) => t.name.toLowerCase().includes(q) || t.shortDescription.toLowerCase().includes(q) || t.purpose.toLowerCase().includes(q) || t.pricing.toLowerCase().includes(q) || t.tags.some((x) => x.toLowerCase().includes(q)))
            : DATA.tools.slice(0, 6)
          : [];
      const baseArticles =
        scope === 'tools'
          ? []
          : scope === 'all'
            ? DATA.articles
            : DATA.articles.filter((a) => (scope === 'guides' ? a.type === 'guide' : scope === 'discover' ? a.type === 'discovery' : a.type === 'editorial'));
      const mArticles = q
        ? baseArticles.filter((a) => a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q) || a.tags.some((x) => x.toLowerCase().includes(q)))
        : baseArticles.slice(0, 4);

      const total = mTools.length + mArticles.length;
      if (countEl) countEl.innerHTML = q ? `<strong style="color:#111">${total}</strong> results for “${esc(query)}”` : 'Popular picks';

      if (!resultsEl) return;
      if (total === 0) {
        resultsEl.innerHTML = `<div class="empty-state"><h3>No results for “${esc(query)}”</h3><p>Try a shorter keyword or browse all categories in the directory.</p><button type="button" class="btn-dark pill-dark-3d" id="s-reset" style="margin-top:20px;">Clear search</button></div>`;
        const sr = document.getElementById('s-reset');
        if (sr) sr.addEventListener('click', () => { query = ''; if (input) input.value = ''; render(); });
        return;
      }
      resultsEl.innerHTML = `
        ${mTools.length ? `<section style="margin-top:32px;"><h2 style="font-size:22px;font-weight:600;">Tools &amp; Resources (${mTools.length})</h2><div class="grid-3">${mTools.map(toolCardHTML).join('')}</div></section>` : ''}
        ${mArticles.length ? `<section style="margin-top:44px;"><h2 style="font-size:22px;font-weight:600;">Guides, Discoveries &amp; Editorial (${mArticles.length})</h2><div class="grid-3">${mArticles.map((a) => articleCardHTML(a, true)).join('')}</div></section>` : ''}`;
    }

    if (input) input.addEventListener('input', () => { query = input.value; render(); });
    if (clearBtn) clearBtn.addEventListener('click', () => { query = ''; if (input) input.value = ''; render(); });
    render();
  }

  /* ================= BOOT ================= */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page') || 'home';
    captureUTM();
    renderHeader(page);
    renderFooter();
    if (page === 'home') initHome();
    else if (page === 'tools') initTools();
    else if (page === 'discover') initDiscover();
    else if (page === 'guides') initGuides();
    else if (page === 'editorial') initEditorial();
    else if (page === 'article') initArticle();
    else if (page === 'search') initSearch();
    initReveal();
  });
})();
