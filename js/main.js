/* ============================================================
   main.js — interactions for 6.62607015.com
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- language switching ---------------- */
  const langButtons = document.querySelectorAll('.lang-btn');

  function applyLang(lang) {
    const dict = window.I18N[lang];
    if (!dict) return;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.innerHTML = dict[key];
    });

    langButtons.forEach(b => {
      const pressed = b.getAttribute('data-lang') === lang;
      b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    });
    localStorage.setItem('planck-lang', lang);
    const nowYear = new Date().getFullYear();
    const yearText = nowYear > 2026 ? `2026-${nowYear}` : '2026';
    document.querySelectorAll('.copyright-year').forEach(el => {
      el.textContent = yearText;
    });
  }

  langButtons.forEach(b => {
    b.addEventListener('click', () => applyLang(b.getAttribute('data-lang')));
  });

  const saved = localStorage.getItem('planck-lang');
  applyLang(saved === 'en' ? 'en' : 'zh');

  /* ---------------- typeset math once loaded ---------------- */
  function typesetMath() {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise().catch(() => {});
    } else {
      setTimeout(typesetMath, 120);
    }
  }
  window.addEventListener('load', typesetMath);

  /* ---------------- header scroll state ---------------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- mobile nav ---------------- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    })
  );

  /* ---------------- scroll reveal ---------------- */
  const sections = document.querySelectorAll('.section');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('reveal');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    sections.forEach(s => io.observe(s));
  } else {
    sections.forEach(s => s.classList.add('reveal'));
  }

  /* ---------------- active nav highlight ---------------- */
  const navMap = {};
  document.querySelectorAll('.nav-links a').forEach(a => {
    navMap[a.getAttribute('href').slice(1)] = a;
  });
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          Object.values(navMap).forEach(a => a.style.color = '');
          const link = navMap[e.target.id];
          if (link) link.style.color = 'var(--cyan)';
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(navMap).forEach(id => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------------- particle / wave background ---------------- */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles, raf;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = window.devicePixelRatio || 1;

  function resize() {
    W = canvas.width = window.innerWidth * DPR;
    H = canvas.height = window.innerHeight * DPR;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    initParticles();
  }

  function initParticles() {
    const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 18000));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25 * DPR,
        vy: (Math.random() - 0.5) * 0.25 * DPR,
        r: (Math.random() * 1.6 + 0.4) * DPR,
        a: Math.random() * 0.5 + 0.2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    const t = Date.now() * 0.0004;
    ctx.strokeStyle = 'rgba(57,224,255,0.05)';
    ctx.lineWidth = 1 * DPR;
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8 * DPR) {
        const y = H * 0.5 + Math.sin(x * 0.004 + t + k * 1.5) * (60 + k * 40) * DPR
                       + Math.sin(x * 0.013 + t * 1.7) * 18 * DPR;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120,190,255,' + p.a + ')';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d2 = dx * dx + dy * dy;
        const maxd = 120 * DPR;
        if (d2 < maxd * maxd) {
          const a = (1 - Math.sqrt(d2) / maxd) * 0.12;
          ctx.strokeStyle = 'rgba(90,160,255,' + a + ')';
          ctx.lineWidth = DPR * 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    raf = requestAnimationFrame(draw);
  }

  function startBg() {
    resize();
    if (!reduceMotion) {
      raf = requestAnimationFrame(draw);
    } else {
      draw();
      cancelAnimationFrame(raf);
    }
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(raf);
      startBg();
    }, 200);
  });

  startBg();
})();
