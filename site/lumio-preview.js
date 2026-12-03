/* ==========================================================================
   LUMIO — Flagship Interactive & Motion Controller (100% English)
   Zero-dependency ES6 · 60fps Canvas · Dark/Light Sync · Interactive Studio
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==================== SAFE STORAGE HELPERS ==================== */
  function safeGet(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage restrictions under file://
    }
  }

  /* ==================== 6 MODULES DATA ==================== */
  const MODULES = {
    workflow: {
      shot: 'Workflow@2x.png',
      accent: 'violet',
      url: 'lumio.ai / studio / workflow',
      badge: 'WORKFLOW STUDIO',
      title: 'Frictionless visual automation',
      desc: 'Connect triggers, conditional branches, HTTP requests, and LLM nodes on a precision canvas. Debug every node live and publish as an API in one click.',
      tags: ['Drag & Drop Canvas', 'Conditional Branching', 'Webhooks & REST']
    },
    chatflow: {
      shot: 'Chatflow@2x.png',
      accent: 'indigo',
      url: 'lumio.ai / studio / chatflow',
      badge: 'CHATFLOW ENGINE',
      title: 'Conversations with memory & business logic',
      desc: 'Design multi-turn conversational flows with persistent memory, intent classification, and live queries against your internal systems.',
      tags: ['Contextual Memory', 'Dynamic Routing', 'SSE Streaming']
    },
    chatbot: {
      shot: 'Chatbot@2x.png',
      accent: 'cyan',
      url: 'lumio.ai / studio / chatbot',
      badge: 'OMNICHANNEL CHATBOT',
      title: '24/7 assistants ready to embed in seconds',
      desc: 'Deploy brand-aligned assistants grounded in your knowledge base across your website, client portal, or mobile app with a single embed script.',
      tags: ['Embeddable Widget', '24/7 Support', 'Grounded Answers']
    },
    agent: {
      shot: 'Agent@2x.png',
      accent: 'emerald',
      url: 'lumio.ai / studio / agent',
      badge: 'AUTONOMOUS AGENTS',
      title: 'Autonomous agents that reason and act',
      desc: 'Equip agents with Function Calling, ReAct reasoning, web search, and sandboxed tools to execute multi-step tasks end-to-end.',
      tags: ['ReAct & Function Calling', 'Go/Python Sandbox', 'Live Trace']
    },
    pipeline: {
      shot: 'Pipeline@2x.png',
      accent: 'amber',
      url: 'lumio.ai / studio / rag-pipeline',
      badge: 'HYBRID RAG PIPELINE',
      title: 'Enterprise knowledge, cited with precision',
      desc: 'Ingest PDFs, manuals, and document repositories with visual ETL, vector embeddings, hybrid search, and verifiable source citations.',
      tags: ['Document ETL', 'Hybrid Search + Rerank', 'Exact Citations']
    },
    textgen: {
      shot: 'TextGenerator@2x.png',
      accent: 'rose',
      url: 'lumio.ai / studio / text-generator',
      badge: 'STRUCTURED GENERATION',
      title: 'Structured generation at enterprise scale',
      desc: 'Build generators for proposals, executive briefings, summaries, and omnichannel content with typed templates and automatic JSON validation.',
      tags: ['Typed JSON Output', 'Batch Processing', 'Tone Guardrails']
    }
  };

  const MODULE_ORDER = ['workflow', 'chatflow', 'chatbot', 'agent', 'pipeline', 'textgen'];

  /* ==================== GLOBAL STATE ==================== */
  const state = {
    lang: 'en',
    theme: safeGet('lumio-theme', 'dark') === 'light' ? 'light' : 'dark',
    activeModule: 'workflow',
    autoplay: !prefersReducedMotion,
    autoplayPausedByHover: false,
    simRunning: false
  };

  /* ==================== 1. PRELOADER INTRO ==================== */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const counter = document.getElementById('preloader-counter');
    const barFill = document.getElementById('preloader-bar-fill');

    if (!preloader || prefersReducedMotion) {
      if (preloader) preloader.classList.add('is-done');
      document.body.classList.add('is-ready');
      return;
    }

    const duration = 640;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const pct = Math.round(eased * 100);

      if (counter) counter.textContent = pct + '%';
      if (barFill) barFill.style.width = pct + '%';

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(function () {
          preloader.classList.add('is-done');
          document.body.classList.add('is-ready');
        }, 90);
      }
    }

    requestAnimationFrame(step);
  }

  /* ==================== 2. THEME (DARK / LIGHT) SYNC ==================== */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    safeSet('lumio-theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#07090F' : '#F8FAFC');
    }

    document.querySelectorAll('.theme-logo').forEach(function (img) {
      const target = theme === 'dark' ? img.dataset.logoDark : img.dataset.logoLight;
      if (target && img.getAttribute('src') !== target) {
        img.setAttribute('src', target);
      }
    });

    const folder = theme === 'dark' ? './screenshots/dark/' : './screenshots/light/';
    document.querySelectorAll('.theme-shot').forEach(function (img) {
      const shot = img.dataset.shot;
      if (shot) {
        img.setAttribute('src', folder + shot);
      }
    });

    const lbImg = document.getElementById('lightbox-image');
    const activeMod = MODULES[state.activeModule];
    if (lbImg && activeMod) {
      lbImg.setAttribute('src', folder + activeMod.shot);
    }
  }

  function initThemeToggle() {
    applyTheme(state.theme);
    [document.getElementById('theme-toggle'), document.getElementById('studio-theme-toggle')].forEach(function (btn) {
      if (btn) {
        btn.addEventListener('click', function () {
          applyTheme(state.theme === 'dark' ? 'light' : 'dark');
        });
      }
    });
  }

  /* ==================== 3. SCROLL PROGRESS & STICKY NAVBAR & DRAWER ==================== */
  function initNavigation() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const navbar = document.getElementById('navbar');

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      if (progressBar) progressBar.style.width = pct + '%';
      if (navbar) navbar.classList.toggle('is-scrolled', scrollTop > 16);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const closeBtn = document.getElementById('mobile-menu-close');
    const backdrop = document.getElementById('mobile-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer || !menuBtn) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('is-locked', open);
    }

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        const isOpen = drawer && drawer.classList.contains('is-open');
        setDrawer(!isOpen);
      });
    }
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });

    document.querySelectorAll('.mobile-drawer__link, .mobile-drawer__cta').forEach(function (link) {
      link.addEventListener('click', function () { setDrawer(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  /* ==================== 4. 60FPS AMBIENT LUMINOUS CANVAS ==================== */
  function initAmbientCanvas() {
    if (prefersReducedMotion) return;
    const canvas = document.getElementById('lumio-ambient');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : width < 1024 ? 36 : 52;
      nodes = Array.from({ length: count }, function () {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.4 + Math.random() * 1.9,
          hue: Math.random() < 0.34 ? '124, 92, 255' : Math.random() < 0.67 ? '79, 141, 255' : '34, 211, 238'
        };
      });
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener(
      'pointermove',
      function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.active = true;
      },
      { passive: true }
    );
    window.addEventListener('pointerleave', function () {
      mouse.active = false;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = state.theme === 'light';
      const maxDist = width < 640 ? 115 : 155;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 190 && dist > 1) {
            n.x += (dx / dist) * 0.35;
            n.y += (dy / dist) * 0.35;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isLight ? 0.16 : 0.22);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = 'rgba(' + n.hue + ',' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + n.hue + ',' + (isLight ? 0.55 : 0.78) + ')';
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(draw);
      }
    });

    resize();
    rafId = requestAnimationFrame(draw);
  }

  /* ==================== 5. HERO TILT + PARALLAX CHIPS + COUNT-UP ==================== */
  function initHeroMotion() {
    if (prefersReducedMotion) return;
    const stage = document.querySelector('.hero__stage');
    const frame = document.getElementById('hero-tilt-frame');
    const chips = document.querySelectorAll('.telemetry-chip[data-parallax]');

    if (stage && frame && window.matchMedia('(pointer: fine)').matches) {
      stage.addEventListener('pointermove', function (e) {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        frame.style.transform =
          'rotateX(' + (-ny * 5.5).toFixed(2) + 'deg) rotateY(' + (nx * 6.5).toFixed(2) + 'deg)';

        chips.forEach(function (chip) {
          const factor = parseFloat(chip.getAttribute('data-parallax') || '12');
          chip.style.transform =
            'translate3d(' + (nx * factor).toFixed(1) + 'px,' + (ny * factor).toFixed(1) + 'px, 0)';
        });
      });

      stage.addEventListener('pointerleave', function () {
        frame.style.transform = 'rotateX(0deg) rotateY(0deg)';
        chips.forEach(function (chip) {
          chip.style.transform = '';
        });
      });
    }
  }

  function animateCountUps() {
    const counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;

    function runCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = parseInt(el.dataset.target || '0', 10);
      const suffix = el.dataset.suffix || '';
      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target + suffix;
        }
      }
      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach(function (c) { obs.observe(c); });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ==================== 6. INTERACTIVE 6-MODULE SHOWCASE + LIGHTBOX ==================== */
  let progressAnimFrame = null;
  let progressStart = 0;
  const AUTOPLAY_DURATION = 5200;

  function moveTabSlider(activeBtn) {
    const slider = document.getElementById('module-tabs-slider');
    if (!slider || !activeBtn) return;
    slider.style.width = activeBtn.offsetWidth + 'px';
    slider.style.transform = 'translateX(' + (activeBtn.offsetLeft - 5) + 'px)';
  }

  function updateAutoplayLabel() {
    const toggle = document.getElementById('autoplay-toggle');
    const label = document.getElementById('autoplay-label');
    if (toggle) {
      toggle.classList.toggle('is-playing', state.autoplay);
      toggle.setAttribute('aria-pressed', String(state.autoplay));
    }
    if (label) {
      label.textContent = state.autoplay ? 'Auto-advance: On' : 'Auto-advance: Paused';
    }
  }

  function renderModuleContent(moduleKey, animateImage) {
    const mod = MODULES[moduleKey];
    if (!mod) return;
    state.activeModule = moduleKey;

    const stage = document.getElementById('showcase-stage');
    const badge = document.getElementById('module-badge');
    const title = document.getElementById('module-title');
    const desc = document.getElementById('module-desc');
    const tags = document.getElementById('module-tags');
    const url = document.getElementById('module-url');
    const img = document.getElementById('showcase-image');

    if (stage) stage.setAttribute('data-accent', mod.accent);
    if (badge) badge.textContent = mod.badge;
    if (title) title.textContent = mod.title;
    if (desc) desc.textContent = mod.desc;
    if (url) url.textContent = mod.url;

    if (tags) {
      tags.innerHTML = mod.tags
        .map(function (t) {
          return '<span class="proof-tag">' + t + '</span>';
        })
        .join('');
    }

    const tabs = document.querySelectorAll('.module-tab');
    tabs.forEach(function (tab) {
      const isMatch = tab.dataset.module === moduleKey;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
      if (isMatch) {
        moveTabSlider(tab);
      }
    });

    if (img) {
      const folder = state.theme === 'dark' ? './screenshots/dark/' : './screenshots/light/';
      const nextSrc = folder + mod.shot;
      img.dataset.shot = mod.shot;
      img.alt = 'Lumio ' + mod.badge;

      if (animateImage && !prefersReducedMotion && img.getAttribute('src') !== nextSrc) {
        img.classList.add('is-swapping');
        setTimeout(function () {
          img.setAttribute('src', nextSrc);
          img.classList.remove('is-swapping');
        }, 160);
      } else {
        img.setAttribute('src', nextSrc);
      }
    }
  }

  function startAutoplayLoop() {
    if (progressAnimFrame) cancelAnimationFrame(progressAnimFrame);
    const fill = document.getElementById('showcase-progress-fill');
    progressStart = performance.now();

    function tick(now) {
      if (!state.autoplay || state.autoplayPausedByHover) {
        progressStart = now;
        if (fill && !state.autoplay) fill.style.width = '0%';
        progressAnimFrame = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - progressStart;
      const pct = Math.min((elapsed / AUTOPLAY_DURATION) * 100, 100);
      if (fill) fill.style.width = pct + '%';

      if (elapsed >= AUTOPLAY_DURATION) {
        const idx = MODULE_ORDER.indexOf(state.activeModule);
        const nextKey = MODULE_ORDER[(idx + 1) % MODULE_ORDER.length];
        renderModuleContent(nextKey, true);
        progressStart = now;
      }

      progressAnimFrame = requestAnimationFrame(tick);
    }

    progressAnimFrame = requestAnimationFrame(tick);
  }

  function initShowcase() {
    const tabs = document.querySelectorAll('.module-tab');
    const stage = document.getElementById('showcase-stage');
    const autoplayBtn = document.getElementById('autoplay-toggle');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderModuleContent(tab.dataset.module, true);
        progressStart = performance.now();
      });
    });

    if (autoplayBtn) {
      autoplayBtn.addEventListener('click', function () {
        state.autoplay = !state.autoplay;
        progressStart = performance.now();
        updateAutoplayLabel();
      });
    }

    if (stage) {
      stage.addEventListener('pointerenter', function () {
        state.autoplayPausedByHover = true;
      });
      stage.addEventListener('pointerleave', function () {
        state.autoplayPausedByHover = false;
        progressStart = performance.now();
      });
    }

    window.addEventListener('resize', function () {
      const activeTab = document.querySelector('.module-tab.is-active');
      if (activeTab) moveTabSlider(activeTab);
    });

    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-image');
    const lbTitle = document.getElementById('lightbox-title');
    const lbClose = document.getElementById('lightbox-close');
    const lbBackdrop = document.getElementById('lightbox-backdrop');
    const openBtn = document.getElementById('open-lightbox-btn');
    const imgTrigger = document.getElementById('showcase-img-trigger');

    function openLightbox() {
      const mod = MODULES[state.activeModule];
      if (!lightbox || !mod) return;
      const folder = state.theme === 'dark' ? './screenshots/dark/' : './screenshots/light/';
      if (lbImg) {
        lbImg.setAttribute('src', folder + mod.shot);
        lbImg.alt = mod.title;
      }
      if (lbTitle) lbTitle.textContent = 'LUMIO · ' + mod.badge + ' — ' + mod.title;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      state.autoplayPausedByHover = true;
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      state.autoplayPausedByHover = false;
      progressStart = performance.now();
    }

    if (openBtn) openBtn.addEventListener('click', openLightbox);
    if (imgTrigger) imgTrigger.addEventListener('click', openLightbox);
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });

    renderModuleContent('workflow', false);
    updateAutoplayLabel();
    if (!prefersReducedMotion) {
      startAutoplayLoop();
    }
  }

  /* ==================== 7. LIVE ANIMATED PIPELINE SIMULATOR ==================== */
  function initPipelineSimulator() {
    const runBtn = document.getElementById('run-sim-btn');
    const runLabel = document.getElementById('run-sim-label');
    const statusLed = document.getElementById('sim-status-led');
    const statusText = document.getElementById('sim-status-text');
    const logsContainer = document.getElementById('sim-logs');
    const totalEl = document.getElementById('sim-total-time');

    if (!runBtn || !logsContainer) return;

    const STEPS = [
      {
        latency: 14,
        msg: '[Trigger] Webhook POST /v1/workflows/run received & validated (schema OK)'
      },
      {
        latency: 68,
        msg: '[RAG Knowledge] 4 chunks retrieved via hybrid search (score 0.94 · 2 citations)'
      },
      {
        latency: 214,
        msg: '[AI Agent] Multi-step reasoning + Python sandbox executed (Claude/GPT failover ready)'
      },
      {
        latency: 34,
        msg: '[CRM / API] Structured JSON pushed to CRM · HTTP 200 OK · Trace logged to LLMOps'
      }
    ];

    function appendLog(ts, msg, lat) {
      const line = document.createElement('div');
      line.className = 'log-line';
      line.innerHTML =
        '<span class="log-line__ts">[' +
        ts +
        ']</span>' +
        '<span class="log-line__msg">' +
        msg +
        '</span>' +
        '<span class="log-line__badge">+' +
        lat +
        'ms</span>';
      logsContainer.appendChild(line);
    }

    function runSimulation() {
      if (state.simRunning) return;
      state.simRunning = true;

      const nodes = [0, 1, 2, 3].map(function (i) {
        return document.getElementById('pipe-node-' + i);
      });

      nodes.forEach(function (n) {
        if (n) n.classList.remove('is-active', 'is-done');
      });

      logsContainer.innerHTML = '';
      if (statusLed) {
        statusLed.classList.remove('is-done');
        statusLed.classList.add('is-running');
      }
      if (statusText) statusText.textContent = 'Executing workflow in real time...';
      if (runLabel) runLabel.textContent = 'Running...';
      runBtn.disabled = true;

      let cumulative = 0;

      STEPS.forEach(function (step, idx) {
        const delay = prefersReducedMotion ? idx * 80 : idx * 620;
        setTimeout(function () {
          if (idx > 0 && nodes[idx - 1]) {
            nodes[idx - 1].classList.remove('is-active');
            nodes[idx - 1].classList.add('is-done');
          }
          if (nodes[idx]) {
            nodes[idx].classList.add('is-active');
          }

          cumulative += step.latency;
          const ts = '00:00.' + String(cumulative).padStart(3, '0');
          appendLog(ts, step.msg, step.latency);
          if (totalEl) totalEl.textContent = 'TOTAL: ' + cumulative + 'ms';

          if (idx === STEPS.length - 1) {
            setTimeout(function () {
              if (nodes[idx]) {
                nodes[idx].classList.remove('is-active');
                nodes[idx].classList.add('is-done');
              }
              if (statusLed) {
                statusLed.classList.remove('is-running');
                statusLed.classList.add('is-done');
              }
              if (statusText) statusText.textContent = 'Execution completed successfully · 0 errors';
              if (runLabel) runLabel.textContent = 'Run Simulation';
              runBtn.disabled = false;
              state.simRunning = false;
            }, prefersReducedMotion ? 100 : 480);
          }
        }, delay);
      });
    }

    runBtn.addEventListener('click', runSimulation);
  }

  /* ==================== 8. SCROLL REVEALS & SPOTLIGHT CARDS ==================== */
  function initRevealsAndSpotlight() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    }

    document.querySelectorAll('.spotlight-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', e.clientX - rect.left + 'px');
        card.style.setProperty('--mouse-y', e.clientY - rect.top + 'px');
      });
    });
  }

  /* ==================== 9. INTERACTIVE LUMIO STUDIO DASHBOARD ==================== */
  function initStudioDashboard() {
    const studioEl = document.getElementById('lumio-studio');
    if (!studioEl) return;

    const TAB_TITLES = {
      overview: 'Apps & Overview',
      workflow: 'Workflow Canvas',
      chatflow: 'Chatflow Sandbox',
      knowledge: 'Knowledge RAG',
      logs: 'LLMOps Logs'
    };

    const studioState = {
      isOpen: false,
      activeTab: 'overview',
      activeFilter: 'all',
      searchQuery: '',
      runs24h: 14820,
      selectedNode: 'trigger',
      wfRunning: false,
      activeAppName: 'Support Triage Workflow',
      apps: [
        {
          id: 'app-1',
          name: 'Support Triage Workflow',
          type: 'Workflow',
          model: 'GPT-4o',
          runs: '4,920',
          targetView: 'workflow',
          desc: 'Classifies inbound tickets, queries SLA docs via RAG, and routes priority directly into your CRM.'
        },
        {
          id: 'app-2',
          name: 'Lead Qualification Chatflow',
          type: 'Chatflow',
          model: 'Claude 3.7 Sonnet',
          runs: '3,640',
          targetView: 'chatflow',
          desc: 'Qualifies leads 24/7 with contextual memory, books appointments, and syncs pipeline opportunities.'
        },
        {
          id: 'app-3',
          name: 'Autonomous Ops Agent',
          type: 'Agent',
          model: 'Claude 3.7 Sonnet',
          runs: '2,180',
          targetView: 'chatflow',
          desc: 'Autonomous agent equipped with Go/Python sandbox tools for audits and executive reporting.'
        },
        {
          id: 'app-4',
          name: 'Enterprise RAG Copilot',
          type: 'RAG',
          model: 'Llama 3.3 70B',
          runs: '1,910',
          targetView: 'knowledge',
          desc: 'Internal copilot grounded in manuals, contracts, and policies with exact page-level citations.'
        },
        {
          id: 'app-5',
          name: 'Invoice & Contract Extractor',
          type: 'Workflow',
          model: 'GPT-4o',
          runs: '1,340',
          targetView: 'workflow',
          desc: 'Extracts typed JSON fields from commercial PDFs and validates totals before pushing to ERP.'
        },
        {
          id: 'app-6',
          name: 'Omnichannel FAQ Bot',
          type: 'Chatflow',
          model: 'Gemini 2.5 Pro',
          runs: '830',
          targetView: 'chatflow',
          desc: 'Embeddable web/WhatsApp assistant with grounded answers and seamless human handoff.'
        }
      ],
      nodes: {
        trigger: {
          title: 'Webhook / Inbound Event',
          model: 'GPT-4o',
          temp: '0.2',
          prompt: 'POST /v1/triage\nValidate JSON payload: { customer_id, channel, message, priority_hint }'
        },
        rag: {
          title: 'RAG Knowledge Retriever',
          model: 'GPT-4o',
          temp: '0.1',
          prompt: 'Index: [Support_SLA_Policy, Sales_Playbook]\nMode: Hybrid (Vector + BM25)\nTop-K: 4 · Rerank: enabled'
        },
        llm: {
          title: 'LLM Reasoning Engine',
          model: 'GPT-4o',
          temp: '0.2',
          prompt: 'You are the Lumio orchestration engine. Classify the request, cite exact RAG sources, and return valid JSON with { intent, urgency, reply, citations }.'
        },
        action: {
          title: 'CRM / Webhook Output',
          model: 'GPT-4o',
          temp: '0.0',
          prompt: 'POST https://api.crm.company/v2/tickets\nHeaders: Authorization: Bearer {{env.CRM_KEY}}\nRetry: 3x exponential backoff'
        }
      },
      logs: [
        {
          time: '18:42:18',
          app: 'Support Triage Workflow',
          summary: 'Auto-classified urgent billing ticket, drafted reply, routed to Tier-2 queue.',
          model: 'GPT-4o',
          latency: '342ms',
          tokens: '518',
          status: '200 OK'
        },
        {
          time: '18:39:54',
          app: 'Lead Qualification Chatflow',
          summary: 'Scored inbound B2B lead (92/100), enriched company profile, synced to CRM.',
          model: 'Claude 3.7 Sonnet',
          latency: '410ms',
          tokens: '642',
          status: '200 OK'
        },
        {
          time: '18:37:11',
          app: 'Enterprise RAG Copilot',
          summary: 'Answered policy question with 3 verified citations from internal SOP PDFs.',
          model: 'Llama 3.3 70B',
          latency: '295ms',
          tokens: '488',
          status: '200 OK'
        },
        {
          time: '18:34:40',
          app: 'Invoice & Contract Extractor',
          summary: 'Parsed multi-page supplier PDF into validated JSON line items for ERP sync.',
          model: 'GPT-4o',
          latency: '520ms',
          tokens: '912',
          status: '200 OK'
        },
        {
          time: '18:31:05',
          app: 'Clinic Appointment Booking Agent',
          summary: 'Checked doctor availability, booked follow-up slot, sent SMS confirmation.',
          model: 'Gemini 2.5 Pro',
          latency: '368ms',
          tokens: '574',
          status: '200 OK'
        },
        {
          time: '18:28:19',
          app: 'E-Commerce Order & Returns Bot',
          summary: 'Verified order status via Shopify API and issued instant return shipping label.',
          model: 'GPT-4o-mini',
          latency: '215ms',
          tokens: '340',
          status: '200 OK'
        },
        {
          time: '18:25:47',
          app: 'Sales Proposal Generator',
          summary: 'Generated custom 4-section client proposal from CRM discovery notes.',
          model: 'Claude 3.7 Sonnet',
          latency: '615ms',
          tokens: '1,240',
          status: '200 OK'
        },
        {
          time: '18:22:33',
          app: 'HR Resume Screening Pipeline',
          summary: 'Matched 12 candidate profiles against role rubric and ranked top 3 interviews.',
          model: 'Llama 3.3 70B',
          latency: '440ms',
          tokens: '785',
          status: '200 OK'
        },
        {
          time: '18:19:08',
          app: 'Multilingual Customer Escalation',
          summary: 'Translated Spanish/Portuguese support thread and summarized root cause for engineers.',
          model: 'GPT-4o',
          latency: '310ms',
          tokens: '460',
          status: '200 OK'
        },
        {
          time: '18:15:52',
          app: 'Inventory & Supplier Alert Agent',
          summary: 'Detected low-stock SKU threshold and drafted automated purchase order webhook.',
          model: 'Gemini 2.5 Pro',
          latency: '390ms',
          tokens: '610',
          status: '200 OK'
        }
      ]
    };

    const topbarTitle = document.getElementById('studio-topbar-title');
    const activeAppPill = document.getElementById('studio-active-app-pill');
    const wfAppTitle = document.getElementById('wf-current-app-title');
    const appsGrid = document.getElementById('studio-apps-grid');
    const logsTbody = document.getElementById('studio-logs-tbody');
    const logsCount = document.getElementById('studio-logs-count');
    const kpiApps = document.getElementById('kpi-active-apps');
    const kpiRuns = document.getElementById('kpi-runs-24h');

    function nowTimestamp() {
      const d = new Date();
      return [d.getHours(), d.getMinutes(), d.getSeconds()]
        .map(function (n) { return String(n).padStart(2, '0'); })
        .join(':');
    }

    function openStudio(defaultTab) {
      studioState.isOpen = true;
      studioEl.classList.add('is-open');
      studioEl.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-studio-open');
      if (defaultTab) switchStudioTab(defaultTab);
      if (window.location.hash !== '#studio') {
        try {
          window.history.replaceState(null, '', '#studio');
        } catch (_) {
          // Ignore under restricted origins
        }
      }
    }

    function closeStudio() {
      studioState.isOpen = false;
      studioEl.classList.remove('is-open', 'is-sidebar-open');
      studioEl.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-studio-open');
      if (window.location.hash === '#studio') {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (_) {
          // Ignore
        }
      }
    }

    function switchStudioTab(tabKey) {
      studioState.activeTab = tabKey;
      studioEl.classList.remove('is-sidebar-open');

      document.querySelectorAll('.studio-nav__item').forEach(function (btn) {
        const match = btn.dataset.studioTab === tabKey;
        btn.classList.toggle('is-active', match);
        btn.setAttribute('aria-selected', String(match));
      });

      document.querySelectorAll('.studio-view').forEach(function (view) {
        view.classList.toggle('is-active', view.dataset.studioView === tabKey);
      });

      if (topbarTitle && TAB_TITLES[tabKey]) {
        topbarTitle.textContent = TAB_TITLES[tabKey];
      }
    }

    function renderApps() {
      if (!appsGrid) return;
      const q = studioState.searchQuery.trim().toLowerCase();
      const filtered = studioState.apps.filter(function (app) {
        const matchesType = studioState.activeFilter === 'all' || app.type === studioState.activeFilter;
        const matchesQuery =
          !q ||
          app.name.toLowerCase().includes(q) ||
          app.desc.toLowerCase().includes(q) ||
          app.type.toLowerCase().includes(q);
        return matchesType && matchesQuery;
      });

      appsGrid.innerHTML = filtered
        .map(function (app) {
          return (
            '<button type="button" class="app-card" data-open-app="' + app.id + '">' +
            '<div class="app-card__top">' +
            '<span class="app-type-badge app-type-badge--' + app.type + '">' + app.type + '</span>' +
            '<span class="app-card__model">' + app.model + '</span>' +
            '</div>' +
            '<h3>' + app.name + '</h3>' +
            '<p>' + app.desc + '</p>' +
            '<div class="app-card__foot"><span>' + app.runs + ' runs</span><span class="app-card__cta">Open →</span></div>' +
            '</button>'
          );
        })
        .join('');

      if (kpiApps) kpiApps.textContent = String(studioState.apps.length);
      if (kpiRuns) kpiRuns.textContent = studioState.runs24h.toLocaleString('en-US');

      appsGrid.querySelectorAll('[data-open-app]').forEach(function (card) {
        card.addEventListener('click', function () {
          const app = studioState.apps.find(function (a) { return a.id === card.dataset.openApp; });
          if (!app) return;
          studioState.activeAppName = app.name;
          if (activeAppPill) activeAppPill.textContent = app.name;
          if (wfAppTitle) wfAppTitle.textContent = app.name;
          switchStudioTab(app.targetView || 'workflow');
        });
      });
    }

    function renderLogs(highlightFirst) {
      if (!logsTbody) return;
      logsTbody.innerHTML = studioState.logs
        .map(function (row, idx) {
          return (
            '<tr class="' + (highlightFirst && idx === 0 ? 'is-new' : '') + '">' +
            '<td>' + row.time + '</td>' +
            '<td><strong>' + row.app + '</strong></td>' +
            '<td class="log-summary-cell">' + row.summary + '</td>' +
            '<td>' + row.model + '</td>' +
            '<td>' + row.latency + '</td>' +
            '<td>' + row.tokens + '</td>' +
            '<td><span class="status-ok-pill">' + row.status + '</span></td>' +
            '</tr>'
          );
        })
        .join('');
      if (logsCount) logsCount.textContent = String(studioState.logs.length);
    }

    function addLogEntry(appName, summary, model, latency, tokens) {
      studioState.runs24h += 1;
      if (kpiRuns) kpiRuns.textContent = studioState.runs24h.toLocaleString('en-US');
      studioState.logs.unshift({
        time: nowTimestamp(),
        app: appName,
        summary: summary,
        model: model,
        latency: latency,
        tokens: String(tokens),
        status: '200 OK'
      });
      if (studioState.logs.length > 25) studioState.logs.pop();
      renderLogs(true);
    }

    document.querySelectorAll('[data-open-studio]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openStudio('overview');
      });
    });

    document.querySelectorAll('[data-close-studio]').forEach(function (btn) {
      btn.addEventListener('click', closeStudio);
    });

    const brandHome = document.getElementById('studio-brand-home');
    if (brandHome) brandHome.addEventListener('click', closeStudio);

    const sbOpen = document.getElementById('studio-sidebar-open');
    const sbClose = document.getElementById('studio-sidebar-close');
    const sbBackdrop = document.getElementById('studio-sidebar-backdrop');
    if (sbOpen) sbOpen.addEventListener('click', function () { studioEl.classList.add('is-sidebar-open'); });
    if (sbClose) sbClose.addEventListener('click', function () { studioEl.classList.remove('is-sidebar-open'); });
    if (sbBackdrop) sbBackdrop.addEventListener('click', function () { studioEl.classList.remove('is-sidebar-open'); });

    document.querySelectorAll('.studio-nav__item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchStudioTab(btn.dataset.studioTab);
      });
    });

    const searchInput = document.getElementById('studio-app-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        studioState.searchQuery = searchInput.value;
        renderApps();
      });
    }

    document.querySelectorAll('#studio-app-filters .filter-pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        studioState.activeFilter = pill.dataset.filter || 'all';
        document.querySelectorAll('#studio-app-filters .filter-pill').forEach(function (p) {
          p.classList.toggle('is-active', p === pill);
        });
        renderApps();
      });
    });

    // New App Modal
    const newAppModal = document.getElementById('new-app-modal');
    const openNewAppBtn = document.getElementById('open-new-app-btn');
    const closeNewAppBtn = document.getElementById('new-app-close');
    const newAppBackdrop = document.getElementById('new-app-backdrop');
    const newAppForm = document.getElementById('new-app-form');

    function setNewAppModal(open) {
      if (!newAppModal) return;
      newAppModal.classList.toggle('is-open', open);
      newAppModal.setAttribute('aria-hidden', String(!open));
    }

    if (openNewAppBtn) openNewAppBtn.addEventListener('click', function () { setNewAppModal(true); });
    if (closeNewAppBtn) closeNewAppBtn.addEventListener('click', function () { setNewAppModal(false); });
    if (newAppBackdrop) newAppBackdrop.addEventListener('click', function () { setNewAppModal(false); });

    if (newAppForm) {
      newAppForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameEl = document.getElementById('new-app-name');
        const typeEl = document.getElementById('new-app-type');
        const descEl = document.getElementById('new-app-desc');
        const name = (nameEl && nameEl.value.trim()) || 'Custom AI App';
        const type = (typeEl && typeEl.value) || 'Workflow';
        const desc = (descEl && descEl.value.trim()) || 'Custom Lumio orchestration pipeline.';
        const targetView = type === 'Chatflow' || type === 'Agent' ? 'chatflow' : type === 'RAG' ? 'knowledge' : 'workflow';

        studioState.apps.unshift({
          id: 'app-' + Date.now(),
          name: name,
          type: type,
          model: 'GPT-4o',
          runs: '0',
          targetView: targetView,
          desc: desc
        });
        studioState.activeAppName = name;
        if (activeAppPill) activeAppPill.textContent = name;
        if (wfAppTitle) wfAppTitle.textContent = name;
        renderApps();
        newAppForm.reset();
        setNewAppModal(false);
        switchStudioTab(targetView);
      });
    }

    // Workflow Canvas Inspector & Execution
    const inspTitle = document.getElementById('inspector-node-title');
    const inspModel = document.getElementById('inspector-model');
    const inspTemp = document.getElementById('inspector-temp');
    const inspTempVal = document.getElementById('inspector-temp-val');
    const inspPrompt = document.getElementById('inspector-prompt');
    const wfLlmSummary = document.getElementById('wf-llm-summary');

    function selectWorkflowNode(nodeKey) {
      const cfg = studioState.nodes[nodeKey];
      if (!cfg) return;
      studioState.selectedNode = nodeKey;

      document.querySelectorAll('.wf-node').forEach(function (n) {
        n.classList.toggle('is-selected', n.dataset.wfNode === nodeKey);
      });
      if (inspTitle) inspTitle.textContent = cfg.title;
      if (inspModel) inspModel.value = cfg.model;
      if (inspTemp) inspTemp.value = cfg.temp;
      if (inspTempVal) inspTempVal.textContent = cfg.temp;
      if (inspPrompt) inspPrompt.value = cfg.prompt;
    }

    document.querySelectorAll('.wf-node').forEach(function (nodeBtn) {
      nodeBtn.addEventListener('click', function () {
        selectWorkflowNode(nodeBtn.dataset.wfNode);
      });
    });

    function syncInspectorToNode() {
      const cfg = studioState.nodes[studioState.selectedNode];
      if (!cfg) return;
      if (inspModel) cfg.model = inspModel.value;
      if (inspTemp) {
        cfg.temp = inspTemp.value;
        if (inspTempVal) inspTempVal.textContent = cfg.temp;
      }
      if (inspPrompt) cfg.prompt = inspPrompt.value;
      if (wfLlmSummary) {
        wfLlmSummary.textContent = studioState.nodes.llm.model + ' · Temp ' + studioState.nodes.llm.temp;
      }
    }

    if (inspModel) inspModel.addEventListener('change', syncInspectorToNode);
    if (inspTemp) inspTemp.addEventListener('input', syncInspectorToNode);
    if (inspPrompt) inspPrompt.addEventListener('input', syncInspectorToNode);
    selectWorkflowNode('llm');

    const wfRunBtn = document.getElementById('wf-run-btn');
    const wfRunLabel = document.getElementById('wf-run-label');
    const wfOutJson = document.getElementById('wf-output-json');
    const wfOutMeta = document.getElementById('wf-output-meta');

    if (wfRunBtn) {
      wfRunBtn.addEventListener('click', function () {
        if (studioState.wfRunning) return;
        studioState.wfRunning = true;
        wfRunBtn.disabled = true;
        if (wfRunLabel) wfRunLabel.textContent = 'Running...';
        if (wfOutMeta) wfOutMeta.textContent = 'RUNNING...';

        const order = ['trigger', 'rag', 'llm', 'action'];
        const latencies = [18, 72, 248, 38];
        order.forEach(function (k) {
          const el = document.querySelector('.wf-node[data-wf-node="' + k + '"]');
          const st = document.querySelector('[data-wf-status="' + k + '"]');
          if (el) el.classList.remove('is-running', 'is-done');
          if (st) st.textContent = 'QUEUED';
        });

        order.forEach(function (k, idx) {
          setTimeout(function () {
            if (idx > 0) {
              const prev = document.querySelector('.wf-node[data-wf-node="' + order[idx - 1] + '"]');
              const prevSt = document.querySelector('[data-wf-status="' + order[idx - 1] + '"]');
              if (prev) {
                prev.classList.remove('is-running');
                prev.classList.add('is-done');
              }
              if (prevSt) prevSt.textContent = latencies[idx - 1] + 'ms';
            }
            const cur = document.querySelector('.wf-node[data-wf-node="' + k + '"]');
            const curSt = document.querySelector('[data-wf-status="' + k + '"]');
            if (cur) cur.classList.add('is-running');
            if (curSt) curSt.textContent = 'RUNNING';

            if (idx === order.length - 1) {
              setTimeout(function () {
                if (cur) {
                  cur.classList.remove('is-running');
                  cur.classList.add('is-done');
                }
                if (curSt) curSt.textContent = latencies[idx] + 'ms';
                const totalMs = latencies.reduce(function (a, b) { return a + b; }, 0);
                const activeModel = studioState.nodes.llm.model;
                const payload = {
                  status: 'success',
                  app: studioState.activeAppName,
                  model: activeModel,
                  temperature: Number(studioState.nodes.llm.temp),
                  latency_ms: totalMs,
                  tokens_used: 486,
                  citations: ['Support_SLA_Policy.docx · p.3', 'Sales_Playbook.pdf · p.14'],
                  crm_dispatch: 'HTTP 200 OK'
                };
                if (wfOutJson) wfOutJson.textContent = JSON.stringify(payload, null, 2);
                if (wfOutMeta) wfOutMeta.textContent = '200 OK · ' + totalMs + 'ms';
                addLogEntry(
                  studioState.activeAppName,
                  'Executed 4-node workflow graph with RAG retrieval and verified CRM webhook push.',
                  activeModel,
                  totalMs + 'ms',
                  486
                );

                if (wfRunLabel) wfRunLabel.textContent = 'Run Flow';
                wfRunBtn.disabled = false;
                studioState.wfRunning = false;
              }, prefersReducedMotion ? 60 : 320);
            }
          }, prefersReducedMotion ? idx * 60 : idx * 360);
        });
      });
    }

    // Chatflow & Agent Sandbox
    const chatMessages = document.getElementById('chat-messages');
    const chatComposer = document.getElementById('chat-composer');
    const chatInput = document.getElementById('chat-input');

    function appendChatMessage(role, text, citations, meta) {
      if (!chatMessages) return;
      const div = document.createElement('div');
      div.className = 'chat-msg chat-msg--' + role;
      let html = '<div>' + text + '</div>';
      if (citations && citations.length) {
        html +=
          '<div class="chat-citations">' +
          citations
            .map(function (c) {
              return '<span class="citation-chip">' + c + '</span>';
            })
            .join('') +
          '</div>';
      }
      if (meta) {
        html += '<div class="chat-meta">' + meta + '</div>';
      }
      div.innerHTML = html;
      chatMessages.appendChild(div);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function seedWelcomeChat() {
      if (!chatMessages || chatMessages.children.length > 0) return;
      appendChatMessage(
        'bot',
        'Hello! I am your Lumio RAG + Agent sandbox. Ask a question or click any quick prompt above to inspect live citations and latency telemetry.',
        ['Product_Docs.pdf · p.1'],
        'Lumio Agent · Ready'
      );
    }

    function handleChatSubmit(promptText) {
      const clean = promptText.trim();
      if (!clean) return;
      appendChatMessage('user', clean);

      const lower = clean.toLowerCase();
      let reply = '';
      let citations = ['Sales_Playbook.pdf · p.14', 'Support_SLA_Policy.docx · p.3'];
      let latency = 380;
      let tokens = 412;
      let logSummary = 'Answered live Sandbox query with hybrid RAG citations and CRM context.';

      if (lower.includes('sla') || lower.includes('enterprise')) {
        reply =
          'Enterprise plans guarantee 99.9% uptime SLA with < 15 min critical incident response, dedicated RBAC audit logs, and automatic multi-LLM failover.';
        citations = ['Support_SLA_Policy.docx · p.3', 'Sales_Playbook.pdf · p.14'];
        latency = 348;
        tokens = 394;
        logSummary = 'Answered Enterprise SLA inquiry with 2 verified policy citations.';
      } else if (lower.includes('docker') || lower.includes('local') || lower.includes('ollama')) {
        reply =
          'Run `docker compose up -d` inside `lumio/docker` and connect Ollama or vLLM in Model Providers for 100% private self-hosted inference.';
        citations = ['Product_Docs.pdf · p.8', 'Docker_SelfHost.md · p.2'];
        latency = 365;
        tokens = 428;
        logSummary = 'Provided self-hosted Docker + local LLM setup steps from Product Docs.';
      } else {
        reply =
          'Lumio scores inbound leads against your ICP criteria, retrieves pricing & objection rules from your RAG Knowledge Base, and dispatches structured JSON straight to your CRM.';
        citations = ['Sales_Playbook.pdf · p.14', 'CRM_Playbook.pdf · p.6'];
        latency = 392;
        tokens = 445;
        logSummary = 'Summarized CRM lead qualification flow with Sales Playbook citations.';
      }

      setTimeout(function () {
        appendChatMessage(
          'bot',
          reply,
          citations,
          studioState.nodes.llm.model + ' · ' + latency + 'ms · ' + tokens + ' tokens'
        );
        addLogEntry('Chatflow Sandbox', logSummary, studioState.nodes.llm.model, latency + 'ms', tokens);
      }, prefersReducedMotion ? 50 : 280);
    }

    if (chatComposer) {
      chatComposer.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!chatInput) return;
        handleChatSubmit(chatInput.value);
        chatInput.value = '';
      });
    }

    document.querySelectorAll('.quick-prompt-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        handleChatSubmit(chip.textContent || '');
      });
    });

    // Knowledge RAG Retrieval Tester
    const ragForm = document.getElementById('rag-test-form');
    const ragInput = document.getElementById('rag-test-input');
    const ragResults = document.getElementById('rag-test-results');

    function renderRagHits(query) {
      if (!ragResults) return;
      const q = (query || 'SLA').trim();
      const hits = [
        {
          src: 'Support_SLA_Policy.docx · p.3',
          score: '0.96',
          text:
            'Enterprise SLA guarantees 99.9% runtime availability with sub-second streaming and automated failover for query: "' +
            q +
            '".'
        },
        {
          src: 'Sales_Playbook.pdf · p.14',
          score: '0.91',
          text: 'Dedicated onboarding, RBAC permissions, and custom CRM connectors included across Business & Enterprise tiers.'
        },
        {
          src: 'Product_Docs.pdf · p.8',
          score: '0.87',
          text: 'Hybrid retrieval combines dense vector embeddings with BM25 lexical scoring and cross-encoder reranking.'
        }
      ];

      ragResults.innerHTML = hits
        .map(function (h) {
          return (
            '<div class="rag-hit">' +
            '<div class="rag-hit__head"><strong>' + h.src + '</strong><span class="rag-hit__score">score ' + h.score + '</span></div>' +
            '<p>' + h.text + '</p>' +
            '</div>'
          );
        })
        .join('');
    }

    if (ragForm) {
      ragForm.addEventListener('submit', function (e) {
        e.preventDefault();
        renderRagHits(ragInput ? ragInput.value : '');
      });
    }

    window.addEventListener('hashchange', function () {
      if (window.location.hash === '#studio' && !studioState.isOpen) {
        openStudio('overview');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        const solModal = document.getElementById('solana-modal');
        if (solModal && solModal.classList.contains('is-open')) {
          return;
        }
        if (newAppModal && newAppModal.classList.contains('is-open')) {
          setNewAppModal(false);
        } else if (studioState.isOpen) {
          closeStudio();
        }
      }
    });

    renderApps();
    renderLogs(false);
    seedWelcomeChat();
    renderRagHits(ragInput ? ragInput.value : '');

    if (window.location.hash === '#studio') {
      openStudio('overview');
    }
  }

  /* ==================== 10. SOLANA SPONSORSHIP & VERIFICATION MODAL ==================== */
  function initSolanaModal() {
    const modal = document.getElementById('solana-modal');
    if (!modal) return;

    const WALLET_ADDRESS = '3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm';
    const closeBtn = document.getElementById('solana-modal-close');
    const backdrop = document.getElementById('solana-modal-backdrop');
    const copyBtn = document.getElementById('solana-copy-btn');
    const copyLabel = document.getElementById('solana-copy-label');
    const proofForm = document.getElementById('solana-proof-form');
    const ghInput = document.getElementById('solana-github-handle');
    const txInput = document.getElementById('solana-tx-input');
    const statusEl = document.getElementById('solana-proof-status');

    function openModal() {
      // Close mobile drawers if open
      const mobileDrawer = document.getElementById('mobile-drawer');
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
      const studioEl = document.getElementById('lumio-studio');
      if (studioEl) studioEl.classList.remove('is-sidebar-open');

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      const studioEl = document.getElementById('lumio-studio');
      if (!studioEl || !studioEl.classList.contains('is-open')) {
        document.body.classList.remove('is-locked');
      }
    }

    document.querySelectorAll('[data-open-solana]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    // Copy Address with clipboard fallback
    let copyTimer = null;
    function showCopied() {
      if (copyBtn) copyBtn.classList.add('is-copied');
      if (copyLabel) copyLabel.textContent = 'COPIED ✓';
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        if (copyBtn) copyBtn.classList.remove('is-copied');
        if (copyLabel) copyLabel.textContent = 'COPY ADDRESS';
      }, 2200);
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(WALLET_ADDRESS)
            .then(showCopied)
            .catch(function () {
              fallbackCopy(WALLET_ADDRESS);
              showCopied();
            });
        } else {
          fallbackCopy(WALLET_ADDRESS);
          showCopied();
        }
      });
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (_) {
        // Ignore clipboard restrictions
      }
      document.body.removeChild(ta);
    }

    // 3-Step Contribution Proof -> Pre-filled GitHub Issue
    if (proofForm) {
      proofForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const rawTx = txInput ? txInput.value.trim() : '';
        if (!rawTx) return;

        const rawHandle = ghInput ? ghInput.value.trim() : '';
        const cleanHandle = rawHandle ? (rawHandle.startsWith('@') ? rawHandle : '@' + rawHandle) : 'Not provided';

        // Extract clean Solana Tx signature if user pasted a full Solscan URL
        let signature = rawTx;
        const txMatch = rawTx.match(/solscan\.io\/tx\/([A-Za-z0-9]+)/i);
        if (txMatch && txMatch[1]) {
          signature = txMatch[1];
        } else {
          signature = rawTx.replace(/^https?:\/\/[^/]+\//i, '').split(/[?#]/)[0].trim() || rawTx;
        }

        const solscanTxUrl = 'https://solscan.io/tx/' + encodeURIComponent(signature);
        const issueTitle = 'Solana Sponsorship Verification — ' + (rawHandle ? cleanHandle : signature.slice(0, 10) + '...');
        const issueBody = [
          '### Lumio Solana Contribution Proof',
          '',
          '- **GitHub Username:** ' + cleanHandle,
          '- **Official Lumio Wallet:** `' + WALLET_ADDRESS + '`',
          '- **Transaction Signature:** `' + signature + '`',
          '- **On-Chain Solscan Verification:** ' + solscanTxUrl,
          '',
          '_Submitted via Lumio Studio Solana Sponsorship Modal._'
        ].join('\n');

        const issueUrl =
          'https://github.com/annoris/lumio/issues/new?title=' +
          encodeURIComponent(issueTitle) +
          '&body=' +
          encodeURIComponent(issueBody);

        proofForm.dataset.lastIssueUrl = issueUrl;
        if (statusEl) {
          statusEl.innerHTML =
            'Verification ticket prepared — <a href="' +
            issueUrl +
            '" target="_blank" rel="noopener noreferrer">Open GitHub Issue ↗</a>';
        }

        try {
          window.open(issueUrl, '_blank', 'noopener,noreferrer');
        } catch (_) {
          // Popup blocked; direct link is rendered above
        }
      });
    }
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener('DOMContentLoaded', function () {
    initPreloader();
    initThemeToggle();
    initNavigation();
    initAmbientCanvas();
    initHeroMotion();
    animateCountUps();
    initShowcase();
    initPipelineSimulator();
    initRevealsAndSpotlight();
    initStudioDashboard();
    initSolanaModal();
  });
})();
