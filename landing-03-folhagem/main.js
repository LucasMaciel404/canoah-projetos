/* Canoah · Folhagem — landing 03 */
(() => {
  const C = window.CANOAH;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- conteúdo ---------- */
  $$('[data-wa]').forEach(a => (a.href = C.whatsapp.url));
  $$('[data-ig]').forEach(a => (a.href = C.instagram.url));
  $$('[data-wa-label]').forEach(el => (el.textContent = C.whatsapp.label));
  $('[data-credits]').innerHTML = C.creditosHTML();

  const drinks = C.cardapio.find(s => s.id === 'drinks').itens;
  $('[data-drinks]').innerHTML = drinks.map(d => {
    const t = d.tags || [];
    const tag = t.includes('semAlcool') ? '<i>sem álcool</i>' : t.includes('casa') ? '<i>da casa</i>' : '';
    return `<li><b>${d.nome}</b>${tag}<small>${d.desc}</small></li>`;
  }).join('');

  $('[data-strips]').innerHTML = ['chapa', 'camaroes', 'travessa', 'cubos', 'peixe', 'panelaMesa'].map(k => {
    const f = C.fotos[k], N = 6;
    const strips = Array.from({ length: N }, (_, i) =>
      `<div class="s" style="left:${(i * 100) / N}%;width:${100 / N + 0.3}%;"><div style="position:absolute;top:0;bottom:0;left:${-i * 100}%;width:${N * 100}%;background:url('${f.src}') center/cover;"></div></div>`).join('');
    return `<figure class="strip-card"><div class="strip-img" role="img" aria-label="${f.alt}">${strips}</div><figcaption>${f.alt}</figcaption></figure>`;
  }).join('');

  $('[data-wines]').innerHTML = C.vinhos.map((t, i) => {
    const n = t.grupos.reduce((a, g) => a + g.itens.length, 0);
    return `<details class="wtype"${i === 0 ? ' open' : ''}><summary>${t.tipo}<span>${n} ${i === 0 ? 'opções' : 'rótulos'}</span></summary><div class="wbody">${
      t.grupos.map(g => g.itens.map(it => `<p>${g.pais ? `<b>${g.pais}</b>` : ''}${it}</p>`).join('')).join('')}</div></details>`;
  }).join('');

  /* =========================================================
     Plantas em SVG, geradas a cada carregamento
     Cada função devolve o desenho com a base em (0,0) e a ponta para cima.
     ========================================================= */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[(Math.random() * arr.length) | 0];
  const f = v => v.toFixed(1);
  // arqueia a folha: desloca x conforme a altura
  const bender = (L, bend) => (x, t) => `${f(x + bend * t * t * L)},${f(-L * t)}`;

  function monstera(L, col, rib) {
    const P = bender(L, rnd(-0.22, 0.22));
    const W = t => L * 0.46 * Math.pow(Math.max(0, Math.sin(Math.PI * (0.08 + 0.92 * t))), 0.8) * (1 - 0.18 * t);
    const inner = t => W(t) * 0.2 + L * 0.012;
    let svg = `<path d="M${P(0, 0)}L${P(rnd(-.15, .15) * L, -0.75)}" fill="none" stroke="${col}" stroke-width="${f(L * 0.028)}" stroke-linecap="round"/>`;
    let d = `M${P(-inner(0), 0)}`;
    for (let k = 1; k <= 12; k++) { const t = (k / 12) * 0.97; d += `L${P(-inner(t), t)}`; }
    d += `L${P(0, 1)}`;
    for (let k = 12; k >= 0; k--) { const t = (k / 12) * 0.97; d += `L${P(inner(t), t)}`; }
    svg += `<path d="${d}Z"/>`;
    // lóbulos separados por recortes inclinados até a borda
    const n = 5 + ((Math.random() * 3) | 0), slant = 0.08;
    for (const s of [-1, 1]) {
      const cuts = [0];
      for (let k = 1; k < n; k++) cuts.push((k / n) * 0.92 + rnd(-0.025, 0.025));
      cuts.push(0.985);
      for (let k = 0; k < n; k++) {
        const a = cuts[k], b = cuts[k + 1];
        const ea = k === 0 ? 0 : Math.min(1, a + slant + 0.016), eb = Math.min(1, b + slant - 0.016);
        let p = `M${P(s * inner(a) * 0.8, a)}`;
        for (let j = 0; j <= 7; j++) { const t = ea + ((eb - ea) * j) / 7; p += `L${P(s * W(t) * (1 + 0.05 * Math.sin((Math.PI * j) / 7)), t)}`; }
        p += `L${P(s * inner(b) * 0.8, b)}Z`;
        svg += `<path d="${p}"/>`;
        // um furo perto da nervura, às vezes
        if (rib !== 'none' && k > 0 && k < n - 1 && Math.random() < 0.55) {
          const tm = (a + b) / 2 + 0.03, xm = s * (inner(tm) + W(tm)) * 0.42;
          svg += `<ellipse cx="0" cy="0" rx="${f(L * 0.018)}" ry="${f(L * 0.036)}" transform="translate(${P(xm, tm).replace(',', ' ')}) rotate(${f(s * 35)})" style="fill:var(--hole)"/>`;
        }
      }
    }
    if (rib !== 'none') {
      let r = `M${P(0, 0)}`; for (let k = 1; k <= 10; k++) r += `L${P(0, (k / 10) * 0.96)}`;
      svg += `<path d="${r}" fill="none" stroke="${rib}" stroke-width="${f(L * 0.008)}"/>`;
    }
    return svg;
  }

  function banana(L, col, rib) {
    const P = bender(L, rnd(0.12, 0.42) * pick([-1, 1]));
    const W = t => L * 0.15 * Math.pow(Math.max(0, Math.sin(Math.PI * t)), 0.55);
    let svg = `<path d="M${P(0, 0)}L${P(0, -0.5)}" fill="none" stroke="${col}" stroke-width="${f(L * 0.03)}" stroke-linecap="round"/>`;
    for (const s of [-1, 1]) {
      let t = 0.02;
      while (t < 0.95) {
        const b = Math.min(0.975, t + rnd(0.05, 0.2));
        const ea = t + 0.014, eb = Math.min(1, b + 0.014);
        let p = `M${P(0, t)}`;
        for (let j = 0; j <= 6; j++) { const u = ea + ((eb - ea) * j) / 6; p += `L${P(s * W(u), u)}`; }
        p += `L${P(0, b)}Z`;
        svg += `<path d="${p}"/>`;
        t = b + rnd(0.004, 0.012);
      }
    }
    if (rib !== 'none') {
      let r = `M${P(0, 0)}`; for (let k = 1; k <= 10; k++) r += `L${P(0, k / 10)}`;
      svg += `<path d="${r}" fill="none" stroke="${rib}" stroke-width="${f(L * 0.011)}"/>`;
    }
    return svg;
  }

  // palmeira e samambaia: folíolos dos dois lados de uma haste curva
  function frond(len, col, { n = 20, leaf = 0.28, spread = 0.6, droop = 0.35, bend = rnd(-0.2, 0.2) } = {}) {
    const bx = bend * len;
    const P1 = [bx, -len * 0.55], P2 = [bx * 2.2, -len];
    const B = t => [2 * (1 - t) * t * P1[0] + t * t * P2[0], 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
    const D = t => [2 * (1 - t) * P1[0] + 2 * t * (P2[0] - P1[0]), 2 * (1 - t) * P1[1] + 2 * t * (P2[1] - P1[1])];
    let d = '';
    for (let i = 0; i < n; i++) {
      const t = 0.1 + (0.88 * i) / n;
      const p = B(t); let tg = D(t); const tl = Math.hypot(...tg); tg = [tg[0] / tl, tg[1] / tl];
      const nr = [-tg[1], tg[0]];
      const Lf = leaf * len * (0.3 + 0.7 * Math.sin(Math.PI * Math.min(1, t * 1.05)));
      for (const s of [-1, 1]) {
        const a = spread + rnd(-0.08, 0.08);
        let dir = [nr[0] * s * Math.cos(a) + tg[0] * Math.sin(a), nr[1] * s * Math.cos(a) + tg[1] * Math.sin(a) + droop];
        const dl = Math.hypot(...dir); dir = [dir[0] / dl, dir[1] / dl];
        const tip = [p[0] + dir[0] * Lf, p[1] + dir[1] * Lf + Lf * 0.15];
        const mid = [p[0] + dir[0] * Lf * 0.5, p[1] + dir[1] * Lf * 0.5];
        const pd = [-dir[1], dir[0]], w = Lf * 0.09;
        d += `M${f(p[0])},${f(p[1])}Q${f(mid[0] + pd[0] * w)},${f(mid[1] + pd[1] * w)} ${f(tip[0])},${f(tip[1])}Q${f(mid[0] - pd[0] * w)},${f(mid[1] - pd[1] * w)} ${f(p[0])},${f(p[1])}Z`;
      }
    }
    return `<path d="${d}"/><path d="M0,0Q${f(P1[0])},${f(P1[1])} ${f(P2[0])},${f(P2[1])}" fill="none" stroke="${col}" stroke-width="${f(len * 0.008 + 1)}"/>`;
  }

  // jiboia pendurada: caule que desce com folhas em coração
  function hangingVine(len, col, sway) {
    const pts = [];
    for (let k = 0; k <= 24; k++) { const t = k / 24; pts.push([sway * Math.sin(t * Math.PI * 1.3) * t, len * t]); }
    let svg = `<path d="M${pts.map(p => p.map(f).join(',')).join('L')}" fill="none" stroke="${col}" stroke-width="1.6"/>`;
    for (let k = 2; k <= 24; k += 2) {
      const [x, y] = pts[k], s = (14 + Math.random() * 12) * (1 - (k / 24) * 0.35) * (len / 260 > 1 ? 1.15 : 1);
      const rot = (k % 4 ? 1 : -1) * rnd(25, 65);
      svg += `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" d="M0,0C${f(-s * 0.95)},${f(-s * 0.3)} ${f(-s * 0.7)},${f(s * 0.75)} 0,${f(s * 1.15)}C${f(s * 0.7)},${f(s * 0.75)} ${f(s * 0.95)},${f(-s * 0.3)} 0,0Z"/>`;
    }
    return svg;
  }

  const plant = (type, L, col, rib) =>
    type === 'monstera' ? monstera(L, col, rib)
      : type === 'banana' ? banana(L, col, rib)
        : type === 'fern' ? frond(L, col, { n: 30, leaf: 0.17, spread: 0.85, droop: 0.15 })
          : frond(L, col, { n: 20, leaf: 0.3, spread: 0.55, droop: 0.4 });

  /* ---------- composição do hero, em pixels reais ---------- */
  const LAYERS = [
    { front: false, depth: 0.12, color: '#c9cdad', rib: 'none', scale: 0.62, kinds: ['palm', 'banana', 'monstera', 'fern', 'palm'], hang: 0 },
    { front: false, depth: 0.26, color: '#a9b48e', rib: 'none', scale: 0.74, kinds: ['monstera', 'palm', 'banana', 'fern'], hang: 2, canopy: 1 },
    { front: false, depth: 0.45, color: '#7d9465', rib: 'rgba(241,232,210,.28)', scale: 0.86, kinds: ['banana', 'monstera', 'fern', 'palm', 'monstera'], hang: 2, ground: 3 },
    { front: true, depth: 0.72, color: '#3d6a46', rib: 'rgba(241,232,210,.22)', scale: 0.96, kinds: ['monstera', 'palm', 'fern', 'banana'], hang: 1, canopy: 1, ground: 2 },
    { front: true, depth: 1, color: '#123a29', rib: 'rgba(241,232,210,.14)', scale: 1.08, kinds: ['monstera', 'banana', 'palm'], hang: 0, blur: true }
  ];
  const hero = $('.hero');

  function sideSVG(L, W, H, side, narrow) {
    const U = Math.min(H, W * (narrow ? 1.35 : 1.1));
    let g = '';
    L.kinds.forEach((kind, i) => {
      const len = U * rnd(0.44, 0.62) * L.scale * (kind === 'fern' ? 0.8 : 1);
      // folhas de frente ficam mais nas bordas e menos inclinadas, para não tampar o nome
      const xMax = narrow ? (L.front ? 0.04 : 0.16) : (L.front ? 0.12 : 0.24);
      const x = W * rnd(narrow ? -0.14 : -0.06, xMax);
      const y = H * rnd(0.92, 1.08);
      const lean = L.front ? rnd(4, narrow ? 22 : 34) : rnd(8, narrow ? 34 : 52);
      g += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(lean + i * 2)})">${plant(kind, len, L.color, L.rib)}</g>`;
    });
    if (L.canopy) { // palmeira entrando pelo canto de cima
      const len = U * rnd(0.5, 0.62) * L.scale;
      g += `<g transform="translate(${f(W * rnd(-0.06, 0.04))} ${f(H * rnd(-0.06, 0.06))}) rotate(${f(rnd(118, 150))})">${plant('palm', len, L.color, L.rib)}</g>`;
    }
    // no celular: folhas entrando pelas laterais, acima e abaixo do texto
    if (narrow) [0.26, 0.74].forEach(yy => {
      if (Math.random() < 0.25 && !L.front) return;
      const len = U * rnd(0.34, 0.46) * L.scale;
      g += `<g transform="translate(${f(W * rnd(-0.12, -0.04))} ${f(H * (yy + rnd(-0.05, 0.05)))}) rotate(${f(rnd(55, 80))})">${plant(pick(['palm', 'monstera', 'banana']), len, L.color, L.rib)}</g>`;
    });
    // vegetação baixa no chão, perto do centro (abaixo do texto)
    for (let i = 0; i < (L.ground || 0); i++) {
      const len = U * rnd(0.16, 0.26) * L.scale;
      g += `<g transform="translate(${f(W * rnd(0.22, 0.48))} ${f(H * rnd(0.97, 1.03))}) rotate(${f(rnd(-35, 35))})">${plant(pick(['fern', 'palm', 'monstera']), len, L.color, L.rib)}</g>`;
    }
    const body = side < 0 ? g : `<g transform="translate(${W} 0) scale(-1 1)">${g}</g>`;
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="--hole:${'#ece3c8'}"><g fill="${L.color}">${body}</g></svg>`;
  }
  function hangSVG(L, W, H, narrow) {
    let g = '';
    for (let i = 0; i < L.hang * 2; i++) {
      const left = i % 2 === 0;
      const x = W * (left ? rnd(narrow ? 0.02 : 0.06, narrow ? 0.3 : 0.36) : rnd(narrow ? 0.7 : 0.64, narrow ? 0.98 : 0.94));
      const len = H * rnd(narrow ? 0.12 : 0.16, narrow ? 0.26 : 0.36);
      g += `<g transform="translate(${f(x)} -4)">${hangingVine(len, L.color, rnd(-30, 30))}</g>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><g fill="${L.color}">${g}</g></svg>`;
  }

  let built = '';
  function buildJungle() {
    const W = hero.clientWidth, H = hero.clientHeight, narrow = W < 760;
    const key = `${Math.round(W / 80)}x${Math.round(H / 80)}`;
    if (key === built) return;
    built = key;
    $$('[data-jungle]').forEach(el => (el.innerHTML = ''));
    LAYERS.forEach(L => {
      const el = document.createElement('div');
      el.className = 'layer';
      // as camadas ficam um pouco maiores que a tela (inset negativo no CSS)
      const lw = W * 1.08, lh = H * 1.12;
      el.innerHTML = `<div class="side side--l" style="width:100%">${sideSVG(L, lw, lh, -1, narrow)}</div>` +
        `<div class="side side--r" style="width:100%">${sideSVG(L, lw, lh, 1, narrow)}</div>` +
        (L.hang ? `<div class="hang" style="height:100%">${hangSVG(L, lw, lh, narrow)}</div>` : '');
      if (L.blur) el.style.filter = 'blur(1.2px)';
      $(`[data-jungle="${L.front ? 'front' : 'back'}"]`).appendChild(el);
      L.el = el;
    });
  }
  buildJungle();

  /* ---------- folhas nos cantos (bar e contato) ---------- */
  function cornerSVG(col, rib) {
    const g = `<g transform="translate(40 400) rotate(35)">${monstera(300, col, rib)}</g>` +
      `<g transform="translate(-10 330) rotate(70)">${plant('palm', 320, col, rib)}</g>` +
      `<g transform="translate(120 430) rotate(15)">${plant('fern', 230, col, rib)}</g>`;
    return `<svg viewBox="0 0 400 400" style="--hole:#0E3326"><g fill="${col}">${g}</g></svg>`;
  }
  $$('[data-corner]').forEach(el => (el.innerHTML = cornerSVG('#1d4a35', 'rgba(247,237,214,.08)')));
  $('[data-sprout]').innerHTML = ['l', 'r'].map(s =>
    `<svg viewBox="0 0 400 400" style="--hole:#0E3326;${s === 'l' ? 'left:-3%' : 'right:-3%;transform:scaleX(-1)'};bottom:-2%" data-side="${s}"><g fill="#1d4a35">` +
    `<g transform="translate(60 420) rotate(18)">${monstera(320, '#1d4a35', 'rgba(247,237,214,.08)')}</g>` +
    `<g transform="translate(10 420) rotate(40)">${banana(360, '#1d4a35', 'rgba(247,237,214,.08)')}</g>` +
    `<g transform="translate(150 430) rotate(4)">${plant('fern', 260, '#245a40', 'none')}</g></g></svg>`).join('');

  /* ---------- fotos que inclinam com o mouse ---------- */
  if (fine && !reduce) {
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(800px) rotateY(${(px - 0.5) * 12}deg) rotateX(${(0.5 - py) * 12}deg)`;
        el.style.setProperty('--hx', px * 100 + '%'); el.style.setProperty('--hy', py * 100 + '%');
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
  }

  /* ---------- cabeçalho ---------- */
  const nav = $('[data-nav]');
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('is-solid', y > 60);
    if (Math.abs(y - lastY) > 6) { nav.classList.toggle('is-hidden', innerWidth < 760 && y > lastY && y > 200); lastY = y; }
  }, { passive: true });

  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(init);

  function init() {
    const title = SplitText.create('[data-title]', { type: 'chars', charsClass: 'ch' });
    if (reduce) return;

    let lenis;
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.085 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(a.getAttribute('href'), { offset: -60 }); }));
    }

    /* entrada: as plantas sobem em camadas e o nome brota letra por letra */
    const intro = gsap.timeline({ delay: 0.1 });
    LAYERS.forEach((L, i) => intro.from(L.el, { yPercent: 14 + (1 - L.depth) * 10, opacity: 0, duration: 1.8, ease: 'power3.out' }, i * 0.12));
    intro.from(title.chars, { yPercent: 90, scaleY: 0.4, opacity: 0, stagger: 0.07, duration: 1.2, ease: 'back.out(1.6)' }, 0.5)
      .from('.hero__eyebrow, .hero__lead', { y: 16, opacity: 0, stagger: 0.12, duration: 1 }, 1.1)
      .from('.hero__scroll', { opacity: 0, duration: 1 }, 1.6);

    /* brisa: cada lado balança devagar, sem parar */
    let breeze = [];
    function startBreeze() {
      breeze.forEach(t => t.kill()); breeze = [];
      LAYERS.forEach(L => {
        const amp = 0.6 + L.depth * 1.4;
        $$('.side--l', L.el).forEach(s => breeze.push(gsap.fromTo(s, { rotation: -amp * 0.4 }, { rotation: amp, duration: rnd(3.2, 5), repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '0% 100%' })));
        $$('.side--r', L.el).forEach(s => breeze.push(gsap.fromTo(s, { rotation: amp * 0.4 }, { rotation: -amp, duration: rnd(3.2, 5), repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '100% 100%' })));
        $$('.hang', L.el).forEach(s => breeze.push(gsap.fromTo(s, { rotation: -0.8 }, { rotation: 0.8, duration: rnd(4, 6), repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 0%' })));
      });
    }
    startBreeze();

    /* parallax 3D pelo mouse */
    const mouse = { nx: 0, ny: 0 };
    function bindParallax() {
      LAYERS.forEach(L => {
        L.q = [gsap.quickTo(L.el, 'x', { duration: 1.2, ease: 'power3.out' }), gsap.quickTo(L.el, 'y', { duration: 1.2, ease: 'power3.out' })];
      });
    }
    bindParallax();
    if (fine) addEventListener('pointermove', e => {
      mouse.nx = e.clientX / innerWidth - 0.5; mouse.ny = e.clientY / innerHeight - 0.5;
      LAYERS.forEach(L => { L.q[0](-mouse.nx * 70 * L.depth); L.q[1](-mouse.ny * 40 * L.depth); });
    }, { passive: true });

    /* ao rolar, a folhagem se abre como cortina */
    let curtain;
    function buildCurtain() {
      if (curtain) { curtain.scrollTrigger.kill(); curtain.kill(); }
      curtain = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: hero, start: 'top top', end: '+=110%', scrub: 1, pin: true } });
      LAYERS.forEach(L => {
        curtain.to($('.side--l', L.el), { xPercent: -22 - L.depth * 40, duration: 1 }, 0)
          .to($('.side--r', L.el), { xPercent: 22 + L.depth * 40, duration: 1 }, 0)
          .to(L.el, { scale: 1 + L.depth * 0.5, duration: 1 }, 0);
        const hg = $('.hang', L.el); if (hg) curtain.to(hg, { yPercent: -45 - L.depth * 30, duration: 1 }, 0);
      });
      // atrás das folhas, o balcão
      curtain.to('.hero__reveal', { clipPath: 'circle(75% at 50% 50%)', duration: 0.75 }, 0.2)
        .fromTo('.hero__reveal img', { scale: 1.15 }, { scale: 1, duration: 1 }, 0)
        .to('.hero__title', { color: '#F7EDD6', duration: 0.3 }, 0.38)
        .to('.hero__eyebrow', { color: '#E9A825', duration: 0.3 }, 0.38)
        .to('.hero__lead', { color: '#F7EDD6', duration: 0.3 }, 0.38)
        .fromTo('.hero__center', { scale: 0.94 }, { scale: 1.04, duration: 1 }, 0)
        .to('.hero__scroll', { opacity: 0, duration: 0.15 }, 0);
    }
    buildCurtain();

    // girou o celular ou mudou muito o tamanho: redesenha as plantas
    let rz;
    addEventListener('resize', () => {
      clearTimeout(rz);
      rz = setTimeout(() => {
        const before = built; buildJungle();
        if (built !== before) { startBreeze(); bindParallax(); buildCurtain(); ScrollTrigger.refresh(); }
      }, 250);
    });

    /* texto que se enche de verde */
    const lines = SplitText.create('[data-fill]', { type: 'lines', linesClass: 'ln' });
    lines.lines.forEach(l => gsap.to(l, { backgroundPositionX: '0%', ease: 'none', scrollTrigger: { trigger: l, start: 'top 82%', end: 'top 38%', scrub: true } }));
    gsap.from('.abre__cols p', { y: 40, opacity: 0, stagger: 0.15, duration: 1, scrollTrigger: { trigger: '.abre__cols', start: 'top 85%' } });

    /* cabeçalhos */
    $$('.head').forEach(h => {
      const s = SplitText.create($('h2', h), { type: 'chars' });
      gsap.from(s.chars, { opacity: 0, yPercent: 60, rotate: 6, stagger: 0.035, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } });
    });

    gsap.from('.drinks li', { x: 30, opacity: 0, stagger: 0.06, duration: 0.7, scrollTrigger: { trigger: '.drinks', start: 'top 82%' } });
    gsap.from('.casa__item', { y: 50, opacity: 0, stagger: 0.12, duration: 0.9, scrollTrigger: { trigger: '.casa', start: 'top 88%' } });
    // folhas dos cantos entram girando com a rolagem
    $$('[data-corner]').forEach((el, i) => gsap.fromTo(el.firstElementChild, { rotate: i ? 25 : -25, scale: 0.6, transformOrigin: '0% 100%' },
      { rotate: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.bar', start: 'top bottom', end: 'top 20%', scrub: 1 } }));

    /* fotos que se montam em tiras */
    $$('.strip-card').forEach(card => {
      gsap.fromTo($$('.s', card), { yPercent: i => (i % 2 ? 105 : -105) }, { yPercent: 0, duration: 1.2, stagger: 0.06, ease: 'power4.out', scrollTrigger: { trigger: card, start: 'top 88%' } });
    });
    gsap.from('.cozinha__notes p', { opacity: 0, y: 20, stagger: 0.1, scrollTrigger: { trigger: '.cozinha__notes', start: 'top 88%' } });

    /* anel de países gira com a rolagem */
    gsap.to('.ring svg', { rotate: 360, ease: 'none', scrollTrigger: { trigger: '.vinhos', start: 'top bottom', end: 'bottom top', scrub: 1 } });

    /* contato: plantas crescem dos cantos */
    $$('[data-sprout] svg').forEach(svg => gsap.fromTo($('g', svg), { scale: 0.25, transformOrigin: '20% 100%' },
      { scale: 1, ease: 'none', scrollTrigger: { trigger: '.contato', start: 'top bottom', end: 'top 15%', scrub: 1 } }));
    const big = SplitText.create('.contato__big', { type: 'words' });
    gsap.from(big.words, { yPercent: 60, opacity: 0, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.contato', start: 'top 70%' } });

    /* cipó que cresce pela página e solta folhas */
    const vine = $('[data-vine]'), stem = $('.vine__stem', vine), leavesG = $('.vine__leaves', vine);
    const main = $('main');
    let vineST, leaves = [];
    function buildVine() {
      const W = main.clientWidth, H = main.scrollHeight, narrow = W < 760;
      vine.setAttribute('width', W); vine.setAttribute('height', H); vine.style.height = H + 'px';
      vine.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const secs = $$('main > section:not(.hero)');
      const heroBox = hero.parentElement.classList.contains('pin-spacer') ? hero.parentElement : hero;
      // o caule desce rente à borda e só troca de lado no respiro entre as seções
      const edge = narrow ? 9 : 26;
      let x = W / 2, y = heroBox.offsetTop + heroBox.offsetHeight - 10;
      let d = `M${x},${y}`;
      secs.forEach((s, i) => {
        const top = s.offsetTop, last = i === secs.length - 1;
        const nx = narrow ? edge : (i % 2 ? W - edge : edge);
        if (nx !== x) {
          const y1 = top + (narrow ? 50 : 70);
          d += ` C${f(x)},${f(y + (y1 - y) * 0.65)} ${f(nx)},${f(y + (y1 - y) * 0.35)} ${f(nx)},${f(y1)}`;
          x = nx; y = y1;
        }
        const endY = last ? top + 70 : top + s.offsetHeight - 30;
        const n = Math.max(1, Math.round((endY - y) / 240)), amp = narrow ? 4 : 10;
        for (let k = 1; k <= n; k++) {
          const yk = y + ((endY - y) * k) / n, ym = y + ((endY - y) * (k - 0.5)) / n;
          d += ` Q${f(x + amp * (k % 2 ? 1 : -1) * (x < W / 2 ? 1 : -1))},${f(ym)} ${f(x)},${f(yk)}`;
        }
        y = endY;
      });
      stem.setAttribute('d', d);
      const len = stem.getTotalLength();
      stem.style.strokeDasharray = len; stem.style.strokeDashoffset = len;
      // folhas ao longo do caule, alternando os lados
      const step = narrow ? 46 : 58, size = narrow ? 12 : 20;
      let html = ''; leaves = [];
      for (let at = 60, k = 0; at < len - 20; at += step * rnd(0.7, 1.3), k++) {
        const p = stem.getPointAtLength(at), q = stem.getPointAtLength(Math.min(len, at + 2));
        const base = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
        // no celular as folhas apontam para fora da tela, longe do texto
        const out = p.x < W / 2 ? 1 : -1;
        const ang = narrow ? base + out * (k % 2 ? 50 : 95) : base + (k % 2 ? 60 : -60);
        const s = size * rnd(0.75, 1.25);
        html += `<path d="M0,0Q${f(s * 0.5)},${f(-s * 0.42)} ${f(s)},0Q${f(s * 0.5)},${f(s * 0.42)} 0,0Z" data-at="${f(at)}" data-t="translate(${f(p.x)} ${f(p.y)}) rotate(${f(ang)})" transform="translate(${f(p.x)} ${f(p.y)}) rotate(${f(ang)}) scale(0)"/>`;
      }
      leavesG.innerHTML = html;
      leaves = $$('path', leavesG).map(el => ({ el, at: +el.dataset.at, t: el.dataset.t, s: -1 }));
      if (vineST) vineST.kill();
      vineST = ScrollTrigger.create({
        trigger: '.abre', start: 'top 80%', endTrigger: '.contato', end: 'top 35%', scrub: true,
        onUpdate: st => {
          const drawn = len * st.progress;
          stem.style.strokeDashoffset = len - drawn;
          leaves.forEach(l => {
            const s = Math.max(0, Math.min(1, (drawn - l.at) / 80));
            if (Math.abs(s - l.s) > 0.01) { l.s = s; l.el.setAttribute('transform', `${l.t} scale(${(s * (2 - s)).toFixed(3)})`); }
          });
        }
      });
    }
    ScrollTrigger.addEventListener('refresh', () => requestAnimationFrame(buildVine));
    ScrollTrigger.refresh();
    addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
