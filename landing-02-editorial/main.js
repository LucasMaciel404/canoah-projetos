/* Canoah · Caderno de calçada — landing 02 */
(() => {
  const C = window.CANOAH;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mobile = matchMedia('(max-width: 800px)');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- conteúdo ---------- */
  $$('[data-wa]').forEach(a => (a.href = C.whatsapp.url));
  $$('[data-ig]').forEach(a => (a.href = C.instagram.url));
  $$('[data-wa-label]').forEach(el => (el.textContent = C.whatsapp.label));
  $('[data-credits]').innerHTML = C.creditosHTML();

  const atmos = [
    { word: 'Luz âmbar', note: 'Gambiarras e lâmpadas acesas sobre a calçada.', img: C.externas.filamento },
    { word: 'Palha', note: 'A luminária de palha trançada sobre o balcão.', img: C.fotos.luminaria },
    { word: 'Barro', note: 'Panelas de barro e de ferro chegando à mesa.', img: C.fotos.panelaBarro },
    { word: 'Neon', note: 'O letreiro verde da fachada.', img: C.fotos.fachada },
    { word: 'Folhagem', note: 'Costela-de-adão e palmeiras por toda parte.', img: C.externas.costela }
  ];
  $('[data-atmos]').innerHTML = atmos.map((a, i) =>
    `<li class="atmos__item" data-i="${i}"><span class="atmos__word">${a.word}</span><span class="atmos__note">${a.note}</span></li>`).join('');

  const stageEl = $('[data-atmos-stage]');
  stageEl.innerHTML = atmos.map((a, i) => `<img src="${a.img.src}" alt="" loading="lazy" class="${i ? '' : 'on'}">`).join('');
  // no celular: a palavra que cruza o meio da tela acende e troca a foto (sem mudar a altura da página)
  {
    const items = $$('.atmos__item'), imgs = $$('img', stageEl);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting || !mobile.matches) return;
      const k = +e.target.dataset.i;
      items.forEach((li, i) => li.classList.toggle('is-on', i === k));
      imgs.forEach((im, i) => im.classList.toggle('on', i === k));
    }), { rootMargin: '-48% 0px -48% 0px' });
    items.forEach(li => io.observe(li));
  }

  const phrase = '<span>Para começo de conversa…</span><b>✦</b><span>Vamos falar sério…</span><b>✦</b><span>Terminando em doçura</span><b>✦</b>';
  $('[data-marquee]').innerHTML = phrase.repeat(6);

  const byId = id => C.cardapio.find(s => s.id === id);
  const chapters = [
    { s: byId('comeco'), img: C.fotos.luminaria, note: 'Para dividir. Burrata servida com mix de pães.' },
    { s: byId('serio'), img: C.externas.velas, note: 'Refeições para 2 pessoas.' },
    { s: byId('doce'), img: C.externas.gaiola, note: 'Maria Bonita e Lampião: o sabor nordestino na sobremesa.' }
  ];
  $('[data-stack]').innerHTML = chapters.map((c, i) => {
    const [first, ...rest] = c.s.titulo.split(' ');
    return `<article class="card">
      <div>
        <span class="card__n">Capítulo ${i + 1} de 3</span>
        <h3>${first} <em>${rest.join(' ')}</em></h3>
        <ul>${c.s.itens.map(it => `<li><b>${it.nome}</b>${it.desc ? `<small>${it.desc}</small>` : ''}</li>`).join('')}</ul>
        <p class="card__note">${c.note}</p>
      </div>
      <figure class="card__img"><img src="${c.img.src}" alt="${c.img.alt}" loading="lazy"></figure>
    </article>`;
  }).join('');

  $('[data-gallery]').innerHTML = ['chapa', 'drinqueHortela', 'camaroes', 'travessa', 'drinqueTaca', 'peixe']
    .map(k => `<figure class="g" data-cursor="olhar"><div class="g__in"><img src="${C.fotos[k].src}" alt="${C.fotos[k].alt}" loading="lazy"></div><figcaption>${C.fotos[k].alt}</figcaption></figure>`).join('');

  $('[data-wines]').innerHTML = C.vinhos.map((t, k) => {
    const n = t.grupos.reduce((a, g) => a + g.itens.length, 0);
    return `<details class="wcol" open><summary><h3>${t.tipo}</h3><i>${n} ${k === 0 ? 'opções' : n > 1 ? 'rótulos' : 'rótulo'}</i></summary><div class="wcol__body">${
      t.grupos.map(g => `${g.pais ? `<h4>${g.pais}</h4>` : ''}${g.itens.map(i => `<p>${i}</p>`).join('')}`).join('')}</div></details>`;
  }).join('');
  // no celular a carta vira sanfona (só a taça aberta); na tela grande, tudo aberto
  const wcols = $$('.wcol');
  const syncWines = () => wcols.forEach((d, k) => (d.open = mobile.matches ? k === 0 : true));
  syncWines(); mobile.addEventListener('change', syncWines);
  wcols.forEach(d => d.querySelector('summary').addEventListener('click', e => { if (!mobile.matches) e.preventDefault(); }));

  /* ---------- capítulos: pontos do carrossel ---------- */
  const stack = $('[data-stack]'), dots = $('[data-dots]');
  dots.innerHTML = $$('.card').map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  stack.addEventListener('scroll', () => {
    const cards = $$('.card'), x = stack.scrollLeft + stack.clientWidth * 0.4;
    let k = 0; cards.forEach((c, i) => { if (c.offsetLeft - stack.offsetLeft <= x) k = i; });
    $$('i', dots).forEach((d, i) => d.classList.toggle('on', i === k));
  }, { passive: true });

  /* ---------- cabeçalho some ao descer e volta ao subir (celular) ---------- */
  {
    const mast = $('.mast'); let lastY = scrollY, tick = false;
    addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        const y = scrollY, d = y - lastY;
        if (Math.abs(d) > 6) { mast.classList.toggle('is-hidden', mobile.matches && d > 0 && y > 120); lastY = y; }
        tick = false;
      });
    }, { passive: true });
  }

  /* ---------- barra de atalhos (celular) ---------- */
  const dock = $('[data-dock]');
  let pastHero = false, atEnd = false;
  const syncDock = () => dock.classList.toggle('is-on', pastHero && !atEnd);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; syncDock(); }).observe($('.hero'));
  new IntersectionObserver(([e]) => { atEnd = e.isIntersecting; syncDock(); }, { threshold: 0.15 }).observe($('.closing'));

  /* ---------- cursor + imagem flutuante ---------- */
  const cursor = $('.cursor'), label = $('.cursor__label');
  const flt = $('.float'), fltImg = $('img', flt);
  const m = { x: innerWidth / 2, y: innerHeight / 2 }, c = { ...m }, f = { ...m, r: 0 };
  let lastX = m.x;
  addEventListener('pointermove', e => { m.x = e.clientX; m.y = e.clientY; }, { passive: true });

  $$('a').forEach(a => {
    a.addEventListener('pointerenter', () => !a.dataset.cursor && cursor.classList.add('is-link'));
    a.addEventListener('pointerleave', () => cursor.classList.remove('is-link'));
  });
  $$('[data-cursor]').forEach(el => {
    el.addEventListener('pointerenter', () => { label.textContent = el.dataset.cursor; cursor.classList.add('is-big'); });
    el.addEventListener('pointerleave', () => cursor.classList.remove('is-big'));
  });

  let fltOn = false;
  $$('.atmos__item').forEach(li => {
    li.addEventListener('pointerenter', () => {
      const a = atmos[li.dataset.i];
      fltImg.src = a.img.src; fltImg.alt = a.img.alt;
      fltOn = true;
      if (window.gsap) gsap.to(flt, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' });
      else flt.style.opacity = 1;
    });
  });
  $('[data-atmos]').addEventListener('pointerleave', () => {
    fltOn = false;
    if (window.gsap) gsap.to(flt, { opacity: 0, scale: 0.85, duration: 0.3 }); else flt.style.opacity = 0;
  });

  (function loop() {
    c.x += (m.x - c.x) * 0.22; c.y += (m.y - c.y) * 0.22;
    cursor.style.transform = `translate(${c.x}px, ${c.y}px)`;
    const vx = m.x - lastX; lastX = m.x;
    f.x += (m.x - f.x) * 0.1; f.y += (m.y - f.y) * 0.1;
    f.r += (Math.max(-18, Math.min(18, vx * 0.8)) - f.r) * 0.1;
    flt.style.left = f.x - 150 + 'px'; flt.style.top = f.y - 190 + 'px';
    flt.style.rotate = f.r + 'deg';
    requestAnimationFrame(loop);
  })();

  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(init);

  function fitTitle() {
    const t = $('[data-repel]');
    if (!mobile.matches) { t.style.removeProperty('--fit'); return; }
    t.style.setProperty('--fit', '100px');
    const rg = document.createRange(); rg.selectNodeContents(t);
    const w = rg.getBoundingClientRect().width;
    const avail = t.parentElement.clientWidth - parseFloat(getComputedStyle(t.parentElement).paddingLeft) * 2;
    t.style.setProperty('--fit', Math.floor((100 * avail) / w * 0.985) + 'px');
  }
  fitTitle();
  addEventListener('resize', () => { fitTitle(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });

  function init() {
    fitTitle();
    /* letras do título fogem do cursor (e do dedo, no celular) */
    const title = $('[data-repel]');
    const split = SplitText.create(title, { type: 'chars', charsClass: 'ch' });
    if (!reduce) {
      gsap.from(split.chars, { yPercent: 110, opacity: 0, rotate: 8, stagger: 0.06, duration: 1.3, ease: 'expo.out', delay: 0.15 });
      if (mobile.matches) gsap.from('.hero__photo', { clipPath: 'inset(100% 0 0 0 round 999px 999px 4px 4px)', duration: 1.4, ease: 'power4.inOut' });
      gsap.from('.hero__row > *', { y: 30, opacity: 0, stagger: 0.1, duration: 1, delay: 0.7, ease: 'power3.out' });
    }
    if (!reduce) {
      const qs = split.chars.map(ch => ({
        el: ch,
        x: gsap.quickTo(ch, 'x', { duration: 0.8, ease: 'power3.out' }),
        y: gsap.quickTo(ch, 'y', { duration: 0.8, ease: 'power3.out' }),
        r: gsap.quickTo(ch, 'rotation', { duration: 0.8, ease: 'power3.out' })
      }));
      const repel = (px, py, R = 320, f = 1) => qs.forEach(q => {
        const r = q.el.getBoundingClientRect();
        const cx = r.left + r.width / 2 - (gsap.getProperty(q.el, 'x') || 0);
        const cy = r.top + r.height / 2 - (gsap.getProperty(q.el, 'y') || 0);
        const dx = cx - px, dy = cy - py, d = Math.hypot(dx, dy);
        const k = Math.max(0, 1 - d / R) * f;
        q.x((dx / (d || 1)) * k * 60); q.y((dy / (d || 1)) * k * 50); q.r((dx / (d || 1)) * k * -14);
      });
      if (fine) addEventListener('pointermove', e => repel(e.clientX, e.clientY), { passive: true });
      else {
        // no toque: as letras fogem do dedo enquanto ele passa por cima do nome
        const hero = $('.hero');
        hero.addEventListener('touchstart', e => repel(e.touches[0].clientX, e.touches[0].clientY, 180, 0.7), { passive: true });
        hero.addEventListener('touchmove', e => repel(e.touches[0].clientX, e.touches[0].clientY, 180, 0.7), { passive: true });
        hero.addEventListener('touchend', () => qs.forEach(q => { q.x(0); q.y(0); q.r(0); }));
      }
    }

    if (reduce) return;

    /* rolagem suave */
    let lenis;
    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.085 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    /* foto que se abre */
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.reveal', start: 'top top', end: 'bottom bottom', scrub: 1 } });
    const clip0 = mobile.matches ? 'inset(24% 20% 24% 20% round 999px)' : 'inset(30% 38% 30% 38% round 200px)';
    tl.fromTo('.reveal__frame', { clipPath: clip0 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 })
      .fromTo('.reveal__frame img', { scale: 1.35 }, { scale: 1, ease: 'none', duration: 1 }, 0)
      .to('.reveal__caption', { opacity: 1, y: 0, duration: 0.3 }, 0.75);

    /* linhas do texto de abertura */
    const lines = SplitText.create('[data-lines]', { type: 'lines', mask: 'lines' });
    gsap.from(lines.lines, { yPercent: 105, stagger: 0.08, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: '.intro', start: 'top 75%' } });

    /* títulos das seções */
    $$('.sec-head').forEach(h => gsap.from(h, { '--line': 0, opacity: 0, y: 24, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
    gsap.from('.atmos__word', { yPercent: 100, opacity: 0, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.atmos__list', start: 'top 80%' } });

    /* letreiro: acelera e muda de sentido com a rolagem */
    const inner = $('[data-marquee]');
    let x = 0, dir = -1;
    const half = () => inner.scrollWidth / 2;
    gsap.ticker.add(() => {
      const v = lenis ? lenis.velocity : 0;
      if (v > 0.5) dir = -1; else if (v < -0.5) dir = 1;
      x += dir * (0.6 + Math.min(Math.abs(v) * 0.6, 14));
      const h = half();
      if (x <= -h) x += h; if (x > 0) x -= h;
      inner.style.transform = `translate3d(${x}px,0,0) skewX(${Math.max(-10, Math.min(10, -v * 0.6))}deg)`;
    });

    /* capítulos: o anterior recua quando o próximo chega */
    const cards = $$('.card');
    if (matchMedia('(min-width: 801px)').matches) {
      cards.forEach((card, i) => {
        const next = cards[i + 1]; if (!next) return;
        gsap.to(card, { scale: 0.9, filter: 'brightness(.75)', ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 9%', scrub: true } });
      });
    }
    if (!mobile.matches) cards.forEach(card => gsap.from($('.card__img img', card), { scale: 1.3, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true } }));

    /* galeria: cortina que sobe */
    $$('.g').forEach(g => {
      gsap.fromTo($('.g__in', g), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: g, start: 'top 85%' } });
      gsap.fromTo($('img', g), { scale: 1.25, yPercent: -6 }, { scale: 1.05, yPercent: 6, ease: 'none', scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    gsap.from('.wcol', { y: 50, opacity: 0, stagger: 0.1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.wines__grid', start: 'top 80%' } });

    const big = SplitText.create('.closing__big', { type: 'words' });
    gsap.from(big.words, { yPercent: 60, opacity: 0, rotate: 4, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: '.closing', start: 'top 70%' } });

    ScrollTrigger.refresh();
    addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
