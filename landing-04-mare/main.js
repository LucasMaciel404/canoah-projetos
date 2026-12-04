/* Canoah · Maré — landing 04 */
(() => {
  const C = window.CANOAH;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 760px)');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- conteúdo ---------- */
  $$('[data-wa]').forEach(a => (a.href = C.whatsapp.url));
  $$('[data-ig]').forEach(a => (a.href = C.instagram.url));
  $$('[data-wa-label]').forEach(el => (el.textContent = C.whatsapp.label));
  $('[data-credits]').innerHTML = C.creditosHTML();

  $('[data-stars]').innerHTML = Array.from({ length: 70 }, () =>
    `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s;opacity:${0.4 + Math.random() * 0.6}"></i>`).join('');

  /* ---------- cardápio em abas ---------- */
  const tagsH = it => (it.tags || []).filter(t => t !== 'para2').map(t => `<span class="tag">${C.tagLabel[t]}</span>`).join('');
  const sections = C.cardapio.map(s => ({ id: s.id, label: s.curto, s }));
  const tabsEl = $('[data-tabs]'), body = $('[data-panel-body]'), panel = $('[data-panel]'), wipe = $('[data-wipe]');
  tabsEl.innerHTML = sections.map((x, i) => `<button class="tab" role="tab" id="tab-${x.id}" aria-selected="${i === 0}" aria-controls="painel" data-i="${i}">${x.label}</button>`).join('');
  panel.id = 'painel';
  const tabs = $$('.tab', tabsEl);
  let curTab = 0, switching = false;

  function panelHTML(i) {
    const { s } = sections[i];
    const prev = sections[i - 1], next = sections[i + 1];
    return `<h3 class="panel__title">${s.titulo}</h3>${s.nota ? `<p class="panel__note">${s.nota}</p>` : '<p class="panel__note">&nbsp;</p>'}
      <ul class="panel__list">${s.itens.map(it => `<li><b>${it.nome}</b>${tagsH(it)}${it.desc ? `<small>${it.desc}</small>` : ''}</li>`).join('')}</ul>
      ${s.alcool ? `<p class="panel__age">${C.avisoAlcool}</p>` : ''}
      <div class="panel__nav"><button data-step="-1" ${prev ? '' : 'disabled'}>← ${prev ? prev.label : ''}</button><button data-step="1" ${next ? '' : 'disabled'}>${next ? next.label : ''} →</button></div>`;
  }
  function setTab(i, scrollIntoView) {
    if (i < 0 || i >= sections.length || i === curTab || switching) return;
    const dir = i > curTab ? 1 : -1;
    curTab = i;
    tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i));
    panel.setAttribute('aria-labelledby', 'tab-' + sections[i].id);
    tabsEl.scrollTo({ left: tabs[i].offsetLeft - tabsEl.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
    if (!window.gsap || reduce) { body.innerHTML = panelHTML(i); return; }
    // uma onda cobre o painel, troca o conteúdo e segue subindo
    switching = true;
    gsap.timeline({ onComplete: () => { switching = false; gsap.set(wipe, { yPercent: 102 }); } })
      .fromTo(wipe, { yPercent: 102 }, { yPercent: 0, duration: 0.5, ease: 'power2.in' })
      .add(() => {
        body.innerHTML = panelHTML(i);
        if (scrollIntoView) {
          const r = panel.getBoundingClientRect();
          if (r.top < 0) (lenis ? lenis.scrollTo(panel, { offset: -90, immediate: true }) : scrollTo(0, scrollY + r.top - 90));
        }
      })
      .to(wipe, { yPercent: -100, duration: 0.6, ease: 'power2.out' })
      .from($$('.panel__list li', body), { y: 18 * dir, opacity: 0, stagger: 0.035, duration: 0.5, ease: 'power2.out' }, '-=0.45');
  }
  body.innerHTML = panelHTML(0);
  tabsEl.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) setTab(+t.dataset.i); });
  tabsEl.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = Math.max(0, Math.min(sections.length - 1, curTab + (e.key === 'ArrowRight' ? 1 : -1)));
    setTab(n); tabs[n].focus();
  });
  panel.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) setTab(curTab + +b.dataset.step, true); });
  // deslizar o painel para os lados troca de seção
  (() => {
    let x0 = null, y0 = 0;
    panel.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    panel.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) setTab(curTab + (dx < 0 ? 1 : -1));
    });
  })();

  /* ---------- fotos à deriva ---------- */
  const drift = ['balcao', 'chapa', 'drinqueHortela', 'camaroes', 'fachada', 'travessa', 'drinqueTaca', 'peixe', 'panelaBarro', 'cubos'];
  $('[data-track]').innerHTML = drift.map((k, i) => `<figure class="drift"><div class="drift__bob" style="--d:${(3.4 + (i % 4) * 0.5).toFixed(1)}s;--dl:${(-i * 0.7).toFixed(1)}s">
    <div class="drift__img"><img src="${C.fotos[k].src}" alt="${C.fotos[k].alt}" loading="lazy" draggable="false"></div></div><figcaption>${C.fotos[k].alt}</figcaption></figure>`).join('');

  /* ---------- vinhos por país ---------- */
  const ports = {}, extra = [];
  let glass = [];
  C.vinhos.forEach(t => t.grupos.forEach(g => {
    if (t.tipo === 'Taça de vinho') { glass = g.itens; return; }
    if (!g.pais) { extra.push(...g.itens.map(i => [t.tipo, i])); return; }
    (ports[g.pais] = ports[g.pais] || []).push(...g.itens.map(i => [t.tipo, i]));
  }));
  $('[data-glass]').innerHTML = `Também em taça: <em>${glass.join(', ').toLowerCase().replace(/, ([^,]*)$/, ' ou $1')}</em>.`;
  const renderPort = (name, list, open) => {
    let last = '', html = '';
    list.forEach(([tipo, i]) => { if (tipo !== last) { html += `<h4>${tipo}</h4>`; last = tipo; } html += `<p>${i}</p>`; });
    return `<details class="port"${open ? ' open' : ''}><summary><h3>${name}</h3><span>${list.length} ${list.length > 1 ? 'rótulos' : 'rótulo'}</span></summary><div class="port__body">${html}</div></details>`;
  };
  $('[data-ports]').innerHTML = Object.entries(ports).map(([p, l], i) => renderPort(p, l, i === 0)).join('') + renderPort('E também', extra, false);

  /* ---------- ondas em canvas (do hero original) ---------- */
  const mouse = { x: -9999, y: -9999 };
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  // no toque, o dedo também empurra a água
  addEventListener('touchmove', e => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', () => setTimeout(() => { mouse.x = mouse.y = -9999; }, 400));
  class Waves {
    constructor(cv, foot) {
      this.cv = cv; this.foot = foot; this.ripples = []; this.sm = { x: -9999, y: -9999 }; this.visible = true;
      this.resize();
      new IntersectionObserver(([e]) => (this.visible = e.isIntersecting)).observe(cv);
      cv.parentElement.addEventListener('pointerdown', e => {
        if (e.target.closest('a, button')) return;
        const r = cv.getBoundingClientRect();
        this.ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
      });
    }
    resize() {
      const d = Math.min(devicePixelRatio || 1, 2);
      this.w = this.cv.clientWidth; this.h = this.cv.clientHeight;
      this.cv.width = this.w * d; this.cv.height = this.h * d;
      this.ctx = this.cv.getContext('2d'); this.ctx.setTransform(d, 0, 0, d, 0, 0);
      this.n = this.foot ? (this.w < 760 ? 10 : 14) : (this.w < 760 ? 24 : 34);
      this.step = this.w < 760 ? 7 : 9;
    }
    draw(now) {
      if (!this.visible) return;
      const { ctx, w, h } = this, t = now / 1000;
      const r = this.cv.getBoundingClientRect();
      const tx = mouse.x - r.left, ty = mouse.y - r.top;
      this.sm.x += (tx - this.sm.x) * 0.12; this.sm.y += (ty - this.sm.y) * 0.12;
      ctx.clearRect(0, 0, w, h);
      const n = this.n;
      const y0 = this.foot ? 0.2 : 0.62, y1 = this.foot ? 1.02 : 1.04;
      this.ripples = this.ripples.filter(rp => now - rp.t0 < 2600);
      for (let i = 0; i < n; i++) {
        const k = i / (n - 1);
        const base = h * (y0 + (y1 - y0) * Math.pow(k, 1.25));
        const A = 3 + 16 * k;
        ctx.beginPath();
        for (let x = -10; x <= w + 10; x += this.step) {
          let y = base + Math.sin(x * 0.006 + t * 0.7 + i * 0.5) * A + Math.sin(x * 0.014 - t * 0.5 + i) * A * 0.35;
          const dx = x - this.sm.x, dy = base - this.sm.y;
          const g = Math.exp(-(dx * dx) / (2 * 150 * 150)) * Math.exp(-(dy * dy) / (2 * 110 * 110));
          y += (dy >= 0 ? 1 : -1) * g * 55;
          for (const rp of this.ripples) {
            const age = (now - rp.t0) / 1000, rad = age * 420;
            const dd = Math.hypot(x - rp.x, base - rp.y);
            y += Math.sin((dd - rad) * 0.045) * 22 * Math.exp(-Math.pow((dd - rad) / 90, 2)) * (1 - age / 2.6);
          }
          x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(247,237,214,${0.12 + 0.55 * k})`;
        ctx.lineWidth = 0.8 + 1.2 * k;
        ctx.stroke();
      }
    }
  }
  const waves = $$('[data-waves]').map(cv => new Waves(cv, cv.dataset.waves === 'foot'));
  addEventListener('resize', () => waves.forEach(w => w.resize()));
  (function loop(now) { waves.forEach(w => w.draw(now)); requestAnimationFrame(loop); })(performance.now());

  /* ---------- topo e botão flutuante ---------- */
  const top = $('[data-top]'), buoy = $('[data-buoy]'), root0 = document.documentElement;
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY, heroH = innerHeight * 0.85;
    top.classList.toggle('is-solid', y > heroH);
    if (Math.abs(y - lastY) > 6) { top.classList.toggle('is-hidden', narrow.matches && y > lastY && y > 200); lastY = y; }
    const nearEnd = y + innerHeight > document.documentElement.scrollHeight - 700;
    buoy.classList.toggle('is-on', y > heroH && !nearEnd);
    // as abas grudam logo abaixo do topo quando ele está visível
    root0.style.setProperty('--tabs-top', top.classList.contains('is-hidden') || !top.classList.contains('is-solid') ? '0px' : top.offsetHeight + 'px');
  }
  addEventListener('scroll', onScroll, { passive: true });

  // linha de água sob as fotos
  const line = $('[data-line]');
  (function drawLine(now) {
    if (line.isConnected) {
      let d = 'M0,20';
      for (let x = 0; x <= 1200; x += 20) d += `L${x},${(20 + Math.sin(x * 0.012 + now / 900) * 7 + Math.sin(x * 0.03 - now / 1400) * 3).toFixed(1)}`;
      line.setAttribute('d', d);
    }
    if (!reduce) requestAnimationFrame(drawLine);
  })(0);

  let lenis;
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(init);

  function init() {
    const root = document.documentElement;
    if (reduce) {
      gsap.set(root, { '--top': '#0a1a33', '--bottom': '#0E3326', '--stars': 1 });
      gsap.set('.sky__moon', { y: '14vh' });
      return;
    }

    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.085 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href'), { offset: -20 }); }));
    }

    // título: letras sobem como boias e ficam balançando (do hero original)
    const title = SplitText.create('[data-title]', { type: 'chars', charsClass: 'ch' });
    gsap.from(title.chars, { yPercent: 80, opacity: 0, stagger: 0.07, duration: 1.4, ease: 'elastic.out(1, .6)', delay: 0.2 });
    title.chars.forEach((ch, i) => gsap.to(ch, { y: -10, duration: 1.8 + i * 0.13, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.5 + i * 0.12 }));
    gsap.from('.hero__pre, .hero__lead, .hero__cue', { opacity: 0, y: 16, stagger: 0.15, duration: 1, delay: 0.8 });
    gsap.to('.hero__text', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // céu: do entardecer à noite ao longo da página inteira
    gsap.timeline({ scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: 1 } })
      .to(root, { '--top': '#132e57', '--bottom': '#6B3420', ease: 'none', duration: 0.25 })
      .to(root, { '--top': '#0a1a33', '--bottom': '#0b2038', '--stars': 1, ease: 'none', duration: 0.35 })
      .to(root, { '--top': '#071226', '--bottom': '#0E3326', ease: 'none', duration: 0.4 })
      .fromTo('.sky__moon', { y: '105vh' }, { y: '12vh', ease: 'power1.out', duration: 0.5 }, 0);

    // horizonte: a frase sobe da linha d'água
    const rise = SplitText.create('[data-rise]', { type: 'lines', mask: 'lines', linesClass: 'ln' });
    gsap.from(rise.lines, { yPercent: 105, stagger: 0.12, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: '.horizon', start: 'top 70%' } });
    gsap.from('.horizon__text--reflex', { opacity: 0, duration: 1.6, delay: 0.5, scrollTrigger: { trigger: '.horizon', start: 'top 70%' } });
    gsap.from('.horizon__sub', { y: 30, opacity: 0, duration: 1, scrollTrigger: { trigger: '.horizon__sub', start: 'top 88%' } });

    // títulos
    $$('[data-reveal]').forEach(el => {
      const s = SplitText.create(el, { type: 'words', mask: 'words' });
      gsap.from(s.words, { yPercent: 110, stagger: 0.07, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    });
    gsap.from('.tab', { y: 20, opacity: 0, stagger: 0.03, duration: 0.6, scrollTrigger: { trigger: '.tabs', start: 'top 92%' } });
    gsap.from('.panel', { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.panel', start: 'top 90%' } });

    // fotos à deriva: no desktop a seção prende e as fotos atravessam a tela
    ScrollTrigger.matchMedia({
      '(min-width: 761px)': () => {
        const rail = $('[data-rail]');
        const dist = () => Math.max(0, rail.scrollWidth - innerWidth);
        gsap.to(rail, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: '.deriva', start: 'top top', end: () => '+=' + dist(), pin: '.deriva__pin', scrub: 1, invalidateOnRefresh: true } });
      }
    });

    gsap.from('.port', { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.ports', start: 'top 85%' } });

    ScrollTrigger.refresh();
    addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
