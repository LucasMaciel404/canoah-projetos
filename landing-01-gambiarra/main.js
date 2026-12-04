/* Canoah · Luz da calçada — landing 01 */
(() => {
  const C = window.CANOAH;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- conteúdo vindo dos dados ---------- */
  document.querySelectorAll('[data-wa]').forEach(a => (a.href = C.whatsapp.url));
  document.querySelectorAll('[data-ig]').forEach(a => (a.href = C.instagram.url));
  document.querySelectorAll('[data-wa-label]').forEach(el => (el.textContent = C.whatsapp.label));
  document.querySelector('[data-credits]').innerHTML = C.creditosHTML();

  const track = document.querySelector('[data-track]');
  ['chapa', 'drinqueHortela', 'camaroes', 'travessa', 'fachada', 'cubos', 'peixe', 'drinqueTaca', 'panelaBarro', 'panelaMesa']
    .forEach(k => {
      const f = C.fotos[k];
      track.insertAdjacentHTML('beforeend',
        `<figure class="shot"><div class="shot__frame"><img src="${f.src}" alt="${f.alt}" loading="lazy"></div><figcaption>${f.alt}</figcaption></figure>`);
    });

  const counts = {};
  C.vinhos.forEach(t => t.grupos.forEach(g => { if (g.pais) counts[g.pais] = (counts[g.pais] || 0) + g.itens.length; }));
  document.querySelector('[data-countries]').innerHTML = Object.entries(counts)
    .map(([p, n]) => `<li>${p}<span>${n} ${n > 1 ? 'rótulos' : 'rótulo'}</span></li>`).join('');

  /* ---------- mouse global ---------- */
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, vx: 0, vy: 0, active: false };
  addEventListener('pointermove', e => {
    mouse.vx = e.clientX - mouse.x; mouse.vy = e.clientY - mouse.y;
    mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
  }, { passive: true });
  document.addEventListener('pointerleave', () => (mouse.active = false));

  /* ---------- cursor ---------- */
  const cursor = document.querySelector('.cursor');
  const dot = cursor.querySelector('.cursor__dot');
  const halo = cursor.querySelector('.cursor__halo');
  const hp = { x: mouse.x, y: mouse.y };
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('pointerenter', () => cursor.classList.add('is-link'));
    el.addEventListener('pointerleave', () => cursor.classList.remove('is-link'));
  });

  /* ---------- hero: foco de luz que segue o mouse ---------- */
  const hero = document.querySelector('.hero');
  const spot = { x: innerWidth * 0.5, y: innerHeight * 0.45 };

  /* ---------- letreiro de lâmpadas (canvas) ---------- */
  function glowSprite(size, inner, outer) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d'); const r = size / 2;
    const grd = g.createRadialGradient(r, r, 0, r, r, r);
    grd.addColorStop(0, 'rgba(255,248,225,1)');
    grd.addColorStop(0.1, inner);
    grd.addColorStop(0.32, outer);
    grd.addColorStop(1, 'rgba(233,168,37,0)');
    g.fillStyle = grd; g.fillRect(0, 0, size, size);
    return c;
  }
  /* ---------- gambiarra: fio com lâmpadas (verlet) ---------- */
  const SMALL = glowSprite(64, 'rgba(255,220,150,.95)', 'rgba(233,168,37,.3)');
  class Rope {
    constructor(ax, ay, bx, by, n, slack, bulbEvery) {
      this.n = n; this.bulbEvery = bulbEvery;
      const span = Math.hypot(bx - ax, by - ay);
      this.rest = (span * slack) / (n - 1);
      this.pts = [];
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = ax + (bx - ax) * t;
        const y = ay + (by - ay) * t + Math.sin(Math.PI * t) * span * (slack - 1) * 1.6;
        this.pts.push({ x, y, px: x, py: y, pin: i === 0 || i === n - 1, seed: Math.random() * 10 });
      }
    }
    step(mx, my, mvx, mvy) {
      for (const p of this.pts) {
        if (p.pin) continue;
        const vx = (p.x - p.px) * 0.982, vy = (p.y - p.py) * 0.982;
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy + 0.22;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 90 && d > 0.01) {
          const f = (90 - d) / 90;
          p.x += (dx / d) * f * 3 + mvx * f * 0.25;
          p.y += (dy / d) * f * 3 + mvy * f * 0.25;
        }
      }
      for (let k = 0; k < 12; k++) {
        for (let i = 0; i < this.n - 1; i++) {
          const a = this.pts[i], b = this.pts[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001;
          const diff = (d - this.rest) / d / 2;
          if (!a.pin) { a.x += dx * diff; a.y += dy * diff; }
          if (!b.pin) { b.x -= dx * diff; b.y -= dy * diff; }
        }
      }
    }
    draw(ctx, t, mx, my) {
      ctx.strokeStyle = 'rgba(20,16,10,.95)'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      this.pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();
      for (let i = this.bulbEvery; i < this.n - 1; i += this.bulbEvery) {
        const p = this.pts[i];
        const bx = p.x, by = p.y + 9;
        ctx.strokeStyle = 'rgba(20,16,10,.95)';
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(bx, by - 3); ctx.stroke();
        ctx.fillStyle = '#2a2116';
        ctx.fillRect(bx - 2.5, by - 5, 5, 4);
        const near = Math.max(0, 1 - Math.hypot(bx - mx, by - my) / 160);
        const fl = reduce ? 1 : 0.8 + 0.2 * Math.sin(t * 2.2 + p.seed * 7);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(1, 0.75 * fl + near * 0.5);
        const s = 18 + near * 14;
        ctx.drawImage(SMALL, bx - s, by + 3 - s, s * 2, s * 2);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#ffe9b8';
        ctx.beginPath(); ctx.ellipse(bx, by + 3, 3.2, 4.2, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  const wires = [...document.querySelectorAll('[data-wire]')].map(cv => {
    const w = { cv, ropes: [], visible: true, dpr: 1 };
    w.build = () => {
      const W = cv.clientWidth, H = cv.clientHeight;
      w.dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * w.dpr; cv.height = H * w.dpr;
      const n = Math.max(24, Math.round(W / 34));
      const kind = cv.dataset.wire;
      if (kind === 'hero') {
        w.ropes = [new Rope(-10, 20, W + 10, 50, n, 1.006, 3), new Rope(-10, 70, W + 10, 14, n, 1.004, 4)];
      } else if (kind === 'divider') {
        w.ropes = [new Rope(-10, 26, W + 10, 26, n, 1.008, 3)];
      } else {
        w.ropes = [new Rope(-10, 20, W + 10, 50, n, 1.007, 3), new Rope(W * 0.15, -10, W + 10, 90, n, 1.005, 4)];
      }
    };
    return w;
  });

  /* visibilidade dos canvas */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    wires.forEach(w => { if (w.cv === e.target) w.visible = e.isIntersecting; });
  }));
  wires.forEach(w => io.observe(w.cv));

  function buildAll() { wires.forEach(w => w.build()); }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(buildAll);
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(buildAll, 150); });

  /* ---------- laço de animação ---------- */
  function frame(now) {
    const t = now / 1000;
    // cursor
    hp.x += (mouse.x - hp.x) * 0.16; hp.y += (mouse.y - hp.y) * 0.16;
    dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%,-50%)`;
    halo.style.transform = `translate(${hp.x}px, ${hp.y}px) translate(-50%,-50%)`;

    // foco de luz no hero: segue o mouse, ou passeia sozinho no toque
    const hr = hero.getBoundingClientRect();
    if (hr.bottom > 0) {
      let tx, ty;
      if (mouse.active && finePointer) { tx = mouse.x - hr.left; ty = mouse.y - hr.top; }
      else { tx = hr.width * (0.5 + 0.28 * Math.sin(t * 0.5)); ty = hr.height * (0.45 + 0.15 * Math.sin(t * 0.8)); }
      spot.x += (tx - spot.x) * 0.09; spot.y += (ty - spot.y) * 0.09;
      hero.style.setProperty('--mx', spot.x + 'px');
      hero.style.setProperty('--my', spot.y + 'px');
    }

    for (const w of wires) {
      if (!w.visible) continue;
      const ctx = w.cv.getContext('2d');
      const r = w.cv.getBoundingClientRect();
      const mx = mouse.active ? mouse.x - r.left : -999, my = mouse.active ? mouse.y - r.top : -999;
      ctx.setTransform(w.dpr, 0, 0, w.dpr, 0, 0);
      ctx.clearRect(0, 0, w.cv.width, w.cv.height);
      for (const rope of w.ropes) {
        if (!reduce) rope.step(mx, my, mouse.vx, mouse.vy);
        rope.draw(ctx, t, mx, my);
      }
    }
    mouse.vx *= 0.8; mouse.vy *= 0.8;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- brilho nos cartões e tilt nas fotos ---------- */
  document.addEventListener('pointermove', e => {
    document.querySelectorAll('[data-glow]').forEach(el => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--gx', e.clientX - r.left + 'px');
      el.style.setProperty('--gy', e.clientY - r.top + 'px');
    });
  }, { passive: true });

  function tilt(el, target, amount) {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      target.style.transform = `perspective(900px) rotateY(${(px - 0.5) * amount}deg) rotateX(${(0.5 - py) * amount}deg) scale(1.02)`;
      target.style.setProperty('--gx', px * 100 + '%');
      target.style.setProperty('--gy', py * 100 + '%');
    });
    el.addEventListener('pointerleave', () => (target.style.transform = ''));
  }
  if (finePointer && !reduce) {
    document.querySelectorAll('.shot').forEach(s => tilt(s, s.querySelector('.shot__frame'), 14));
    document.querySelectorAll('[data-tilt]').forEach(s => tilt(s, s, 8));
  }

  /* ---------- GSAP ---------- */
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(initMotion);
  function initMotion() {

  const topbar = document.querySelector('.topbar');
  ScrollTrigger.create({ start: 80, onUpdate: s => topbar.classList.toggle('is-solid', s.scroll() > 80) });

  if (reduce) return;

  // rolagem suave
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      e.preventDefault(); lenis.scrollTo(id, { offset: -60 });
    }));
  }

  // botões magnéticos
  if (finePointer) {
    document.querySelectorAll('.btn, .big-link').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' });
      });
      btn.addEventListener('pointerleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, .4)' }));
    });
  }

  // entrada do hero
  const lead = SplitText.create('.hero__lead', { type: 'words,chars' });
  const title = SplitText.create('[data-title]', { type: 'chars', charsClass: 'ch' });
  gsap.timeline({ delay: 0.2 })
    .from('.hero .eyebrow', { y: 20, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from(title.chars, { yPercent: 60, opacity: 0, stagger: 0.07, duration: 1.1, ease: 'power3.out' }, 0.3)
    .from(lead.chars, { opacity: 0, y: 12, stagger: 0.025, duration: 0.6, ease: 'power2.out' }, 0.9)
    .from('.hero__ctas > *', { y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    .from('.hero__hint', { opacity: 0, duration: 1 }, '-=0.2');

  // o hero afunda ao rolar
  gsap.to('.hero__content', { yPercent: 30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__bg', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // texto que acende palavra por palavra
  document.querySelectorAll('[data-light]').forEach(el => {
    const s = SplitText.create(el, { type: 'words', wordsClass: 'word' });
    gsap.to(s.words, {
      color: '#F7EDD6', stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true }
    });
  });
  gsap.from('.calcada__sign', { opacity: 0, y: 20, scrollTrigger: { trigger: '.calcada__sign', start: 'top 90%' } });

  // títulos com máscara de linha
  document.querySelectorAll('[data-split]:not(.hero__lead)').forEach(el => {
    const s = SplitText.create(el, { type: 'lines,words', mask: 'lines' });
    gsap.from(s.words, { yPercent: 110, duration: 1, stagger: 0.05, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  // galeria horizontal presa ao scroll
  const mm = gsap.matchMedia();
  mm.add('(min-width: 861px)', () => {
    const tr = document.querySelector('.mesa__track');
    const amount = () => tr.offsetLeft + tr.scrollWidth - innerWidth;
    const tween = gsap.to(tr, {
      x: () => -amount(), ease: 'none',
      scrollTrigger: { trigger: '.mesa', pin: '.mesa__pin', start: 'top top', end: () => '+=' + amount(), scrub: 1, invalidateOnRefresh: true }
    });
    gsap.to('.mesa__head', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.mesa', start: 'top top', end: () => '+=' + innerWidth * 0.5, scrub: true } });
    tr.querySelectorAll('.shot__frame img').forEach(img => {
      gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('.shot'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
  });

  // capítulos do cardápio
  gsap.from('.chapter', { y: 80, opacity: 0, stagger: 0.15, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.chapters', start: 'top 80%' } });

  // lâmpadas da lista acendem uma a uma
  document.querySelectorAll('.bulbs-list li').forEach((li, i) => {
    ScrollTrigger.create({ trigger: '.bulbs-list', start: `top ${85 - i * 6}%`, onEnter: () => li.classList.add('is-on'), onLeaveBack: () => li.classList.remove('is-on') });
  });

  // vinhos
  gsap.from('.vinhos__img', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: '.vinhos', start: 'top 70%' } });
  gsap.from('.countries li', { x: -40, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.countries', start: 'top 85%' } });

  gsap.fromTo('.calcada__photo img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.calcada', start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.refresh();
  addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
