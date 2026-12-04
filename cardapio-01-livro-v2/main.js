/* Canoah · Cardápio em livro, v2
 * O conteúdo é paginado de novo a cada tamanho de tela, então o texto nunca fica minúsculo nem cortado.
 * Celular (ou tela estreita): uma página por vez, virada com o dedo.
 * Tela larga: livro aberto, duas páginas.
 */
(() => {
  const C = window.CANOAH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!window.gsap;

  $$('[data-wa]').forEach(a => (a.href = C.whatsapp.url));
  $('[data-fine]').textContent = `${C.precos} ${C.taxa} ${C.alergenicos}`;

  /* luz da luminária */
  if (fine) addEventListener('pointermove', e => {
    document.body.style.setProperty('--lx', e.clientX + 'px');
    document.body.style.setProperty('--ly', e.clientY + 'px');
  }, { passive: true });

  /* =========================================================
     1. Conteúdo em fluxo: blocos que a paginação distribui
     ========================================================= */
  const sec = id => C.cardapio.find(s => s.id === id);
  const tagsH = it => (it.tags || []).filter(t => t !== 'para2').map(t => `<span class="tag">${C.tagLabel[t]}</span>`).join('');
  const itemH = it => `<div class="it"><b>${it.nome}</b>${tagsH(it)}${it.desc ? `<small>${it.desc}</small>` : ''}</div>`;

  const F = [];
  const fixed = (key, html, cls, sid = '') => F.push({ fixed: true, key, html, cls, sid });
  // bloco: brk = começa página nova; cont = repete o título da seção se quebrar
  const blk = (key, html, o = {}) => F.push({ key, html, ...o });

  const photo = (key, f, cap) => fixed(key, `<figure><img src="${f.src}" alt="${f.alt}" loading="lazy" draggable="false"><figcaption>${cap}</figcaption></figure>`, 'page--photo', 'foto');

  const TOC = [
    ['comeco', 'Para começo de conversa…'], ['individuais', 'Pratos individuais'], ['serio', 'Vamos falar sério…'],
    ['kids', 'Kids e porções'], ['doce', 'Terminando em doçura'], ['drinks', 'Drinks'], ['doses', 'Doses e digestivos'],
    ['sucos', 'Sucos e cafés'], ['cervejas', 'Cervejas e sem álcool'], ['vinhos', 'Carta de vinhos']
  ];
  const SHORT = Object.fromEntries(C.cardapio.map(s => [s.id, s.curto]));
  SHORT.vinhos = 'Vinhos'; SHORT.foto = 'Foto da casa'; SHORT.abertura = 'Boas-vindas'; SHORT.sumario = 'Sumário';

  // capa
  fixed('capa', `<div class="cover"><p class="cover__sub">Restaurante &amp; bar</p><h1 class="cover__name">CANOAH</h1>
    <span class="cover__line"></span><p class="cover__fr">Cardápio</p><p class="cover__sub">Paracuru · Ceará</p></div>`, 'page--cover', 'capa');

  // abertura
  const abertura = { title: 'Boas-vindas', run: 'Boas-vindas', sid: 'abertura' };
  blk('abertura', `<p class="intro-q">${C.frase}</p><p class="intro-s">${C.assinatura}</p>`, { brk: true, sec: abertura });
  blk('avisos', `<ul class="intro-list"><li>${C.precos}</li><li>${C.taxa}</li><li>${C.alergenicos}</li><li>${C.saude} ${C.duvida}</li></ul>`, { sec: abertura, cont: true });

  // sumário (os números entram depois da paginação)
  const sumario = { title: 'Sumário', run: 'Sumário', sid: 'sumario' };
  blk('sumario', `<p class="kicker">Sumário</p><h2 class="ptitle">Por onde começar?</h2><span class="orn"></span>`, { brk: true, sec: sumario });
  TOC.forEach(([id, t], i) => blk('toc-' + i, `<button class="toc__row" data-go="${id}"><span>${t}</span><i></i><em>{{pn:${id}}}</em></button>`, { sec: sumario, cont: true }));

  photo('foto-balcao', C.fotos.balcao, 'O balcão, à noite.');

  const SECS = [
    { id: 'comeco', kick: 'Para dividir', brk: true },
    { id: 'individuais', kick: 'Para um', brk: true },
    { id: 'serio', kick: 'Para dois', brk: true },
    { id: 'kids', kick: 'Para os pequenos', brk: true },
    { id: 'porcoes', kick: 'Para completar' },
    { id: 'doce', kick: 'Sobremesas', brk: true, extra: '<p class="pnote">Maria Bonita e Lampião: o sabor nordestino na sobremesa.</p>' },
    { photo: 'drinqueHortela', cap: 'Do bar.' },
    { id: 'drinks', kick: 'Do bar', brk: true },
    { id: 'doses', kick: 'Do bar', brk: true },
    { id: 'sucos', kick: 'Sem álcool', brk: true },
    { id: 'quentes', kick: 'Para fechar' },
    { id: 'cervejas', kick: 'Geladas', brk: true },
    { id: 'semalcool', kick: 'Sem álcool' }
  ];
  SECS.forEach(cfg => {
    if (cfg.photo) { photo('foto-' + cfg.photo, C.fotos[cfg.photo], cfg.cap); return; }
    const s = sec(cfg.id);
    const meta = { title: s.titulo, run: s.curto, sid: cfg.id };
    const head = `<p class="kicker">${cfg.kick}</p><h2 class="ptitle">${s.titulo}</h2>${s.nota ? `<p class="pnote">${s.nota}</p>` : ''}<span class="orn"></span>`;
    // o título nunca fica sozinho no pé da página: vai junto com o primeiro item
    blk('sec-' + cfg.id, head + itemH(s.itens[0]), { brk: cfg.brk, sec: meta });
    s.itens.slice(1).forEach((it, i) => blk(`${cfg.id}-${i + 1}`, itemH(it), { sec: meta, cont: true }));
    if (cfg.extra) blk(cfg.id + '-extra', cfg.extra, { sec: meta, cont: true });
    if (s.alcool) blk(cfg.id + '-age', `<p class="warn">${C.avisoAlcool}</p>`, { sec: meta, cont: true });
  });

  photo('foto-luminaria', C.fotos.luminaria, 'Luminária de palha e letreiro de lâmpadas.');

  // vinhos
  const vmeta = { title: 'Carta de vinhos', run: 'Vinhos', sid: 'vinhos' };
  C.vinhos.forEach((t, ti) => {
    const group = g => `${g.pais ? `<p class="country">${g.pais}</p>` : ''}${g.itens.map(i => `<p class="wine">${i}</p>`).join('')}`;
    const head = ti === 0
      ? `<p class="kicker">Argentina, Chile, França e Portugal</p><h2 class="ptitle">Carta de vinhos</h2><span class="orn"></span><h3 class="sub" style="margin-top:.2em">${t.tipo}</h3>`
      : `<h3 class="sub">${t.tipo}</h3>`;
    t.grupos.forEach((g, gi) => blk(gi === 0 ? (ti === 0 ? 'sec-vinhos' : `vinho-${ti}`) : `vinho-${ti}-${gi}`,
      (gi === 0 ? head : '') + group(g), { brk: ti === 0, sec: vmeta, cont: !(ti === 0 && gi === 0) }));
  });
  blk('vinhos-age', `<p class="warn">${C.avisoAlcool}</p>`, { sec: vmeta, cont: true });

  // contracapa
  fixed('contra', `<div class="cover"><p class="cover__sub">Ficou na dúvida?</p><p class="cover__fr">Estaremos à disposição<br>para melhor atendê-los.</p>
    <span class="cover__line"></span><p class="cover__sub">WhatsApp <a href="${C.whatsapp.url}" target="_blank" rel="noopener">${C.whatsapp.label}</a></p>
    <p class="cover__sub">Instagram <a href="${C.instagram.url}" target="_blank" rel="noopener">${C.instagram.handle}</a></p>
    <p class="cover__fine">${C.precos}<br>${C.avisoAlcool}</p></div>`, 'page--cover', 'contra');

  /* =========================================================
     2. Paginação: mede cada bloco numa página invisível do tamanho real
     ========================================================= */
  function paginate(W, H, fs, spread) {
    const m = document.createElement('div');
    m.className = 'page page--measure';
    m.style.cssText = `position:absolute;left:-9999px;top:0;visibility:hidden;width:${W}px;height:${H}px;--fs:${fs}px`;
    m.innerHTML = '<div class="page__in"></div>';
    document.body.appendChild(m);
    const inner = m.firstChild;
    const fits = () => inner.scrollHeight <= inner.clientHeight + 1;
    const add = html => { inner.insertAdjacentHTML('beforeend', `<div class="blk">${html}</div>`); return inner.lastElementChild; };

    const out = [];
    let cur = null;
    const flush = () => { if (cur && cur.n) { cur.html = inner.innerHTML; out.push(cur); } cur = null; inner.innerHTML = ''; };

    for (const e of F) {
      if (e.fixed) { flush(); out.push({ fixed: true, html: e.html, cls: e.cls, keys: [e.key], sid: e.sid, run: '' }); continue; }
      if (e.brk) flush();
      if (!cur) cur = { n: 0, keys: [], sid: e.sec.sid, run: e.sec.run, cls: '' };
      const el = add(e.html);
      if (!fits() && cur.n > 0) {
        el.remove(); flush();
        cur = { n: 0, keys: [], sid: e.sec.sid, run: e.sec.run, cls: '' };
        if (e.cont) add(`<p class="cont">${e.sec.title} <i>· continuação</i></p>`);
        add(e.html);
      }
      cur.n++; cur.keys.push(e.key);
    }
    flush();
    m.remove();

    // livro aberto: a contracapa precisa cair no verso da última folha
    if (spread && out.length % 2) {
      out.splice(out.length - 1, 0, { fixed: true, cls: 'page--blank', keys: ['fim'], sid: 'vinhos', run: '',
        html: `<span class="orn" style="margin:0 auto 1em"></span><p class="intro-s">${C.assinatura}</p>` });
    }

    // números das páginas no sumário
    const pageOf = id => out.findIndex(p => p.keys.includes('sec-' + id));
    out.forEach(p => { p.html = p.html.replace(/\{\{pn:(\w+)\}\}/g, (_, id) => pageOf(id) + 1); });
    return out;
  }

  function pageHTML(p, i) {
    if (!p) return `<div class="page page--blank"><div class="page__in"></div></div>`;
    const deco = p.fixed ? '' : `<span class="page__run"><span>Canoah</span><span>${p.run}</span></span><span class="page__num">${i + 1}</span>`;
    return `<div class="page ${p.cls || ''}">${p.cls === 'page--cover' ? p.html : `<div class="page__in">${p.html}</div>`}${deco}</div>`;
  }

  /* =========================================================
     3. Livro: folhas com frente e verso
     ========================================================= */
  const book = $('[data-book]');
  const stage = $('[data-stage]');
  let pages = [], leaves = [], spread = false, W = 0, H = 0, cur = 0, busy = false;

  function measure() {
    const top = $('.top').offsetHeight, bar = $('.bar').offsetHeight;
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const ah = vh - top - bar - (vw < 600 ? 10 : 36), aw = vw - (vw < 600 ? 16 : 64);
    // tentativa: livro aberto
    let h2 = Math.min(ah, 920), w2 = h2 * 0.7;
    if (2 * w2 > aw) { w2 = aw / 2; h2 = w2 / 0.7; }
    if (vw >= 860 && h2 >= 470 && w2 >= 330) return { spread: true, W: Math.floor(w2), H: Math.floor(h2) };
    // uma página: ocupa a tela, sem ficar larga demais
    let w = Math.min(aw, 620), h = Math.min(ah, w * 1.85);
    w = Math.min(w, h * 1.1);
    return { spread: false, W: Math.floor(w), H: Math.floor(h) };
  }

  function build(anchorKey) {
    const m = measure();
    spread = m.spread; W = m.W; H = m.H;
    const fs = Math.max(13.5, Math.min(17.5, W / 25));
    pages = paginate(W, H, fs, spread);

    book.classList.toggle('is-single', !spread);
    book.style.setProperty('--pw', W + 'px');
    book.style.setProperty('--bw', (spread ? W * 2 : W) + 'px');
    book.style.setProperty('--bh', H + 'px');
    book.style.setProperty('--fs', fs + 'px');
    book.style.setProperty('--leaf-x', spread ? W + 'px' : '0px');
    book.style.setProperty('--persp', spread ? '2600px' : '1700px');

    book.innerHTML = '<div class="base base--l"></div><div class="base base--r"></div>';
    leaves = [];
    const per = spread ? 2 : 1;
    for (let i = 0; i < pages.length; i += per) {
      const leaf = document.createElement('div');
      leaf.className = 'leaf';
      leaf.innerHTML = `<div class="face face--front">${pageHTML(pages[i], i)}<i class="shade"></i></div>` +
        `<div class="face face--back">${spread ? pageHTML(pages[i + 1], i + 1) : pageHTML(null)}<i class="shade"></i></div>`;
      leaf._front = $('.face--front .shade', leaf); leaf._back = $('.face--back .shade', leaf);
      book.appendChild(leaf); leaves.push(leaf);
    }
    book.insertAdjacentHTML('beforeend', '<div class="cast"></div>');

    // volta para o mesmo trecho depois de girar o celular
    let pi = 0;
    if (anchorKey) pi = Math.max(0, pages.findIndex(p => p.keys.includes(anchorKey)));
    cur = toCur(pi);
    render();
    buildToc();
  }

  const toCur = pi => Math.max(0, Math.min(maxCur(), spread ? Math.floor((pi + 1) / 2) : pi));
  const maxCur = () => (spread ? leaves.length : leaves.length - 1);
  const visiblePages = () => spread ? [2 * cur - 1, 2 * cur].filter(i => i >= 0 && i < pages.length) : [cur];

  function setAngle(leaf, p) {
    leaf.style.transform = `rotateY(${(-180 * p).toFixed(2)}deg)`;
    leaf._front.style.opacity = p < 0.5 ? (p * 1.3).toFixed(3) : 0;
    leaf._back.style.opacity = p > 0.5 ? ((1 - p) * 1.3).toFixed(3) : 0;
    book.style.setProperty('--cast', (Math.sin(Math.PI * p) * 0.9).toFixed(3));
  }

  function shiftFor(c) {
    if (!spread) return 0;
    if (c === 0) return -W / 2;            // capa fechada: centraliza
    if (c === leaves.length) return W / 2; // contracapa
    return 0;
  }

  function render() {
    leaves.forEach((lf, i) => {
      const flipped = i < cur;
      setAngle(lf, flipped ? 1 : 0);
      lf.style.zIndex = flipped ? i + 1 : leaves.length * 2 - i;
      const vis = spread ? (i >= cur - 2 && i <= cur + 1) : (i === cur || i === cur + 1);
      lf.style.visibility = vis ? 'visible' : 'hidden';
    });
    book.style.setProperty('--cast', 0);
    book.style.transform = `translateX(${shiftFor(cur)}px)`;
    $('.base--r', book).classList.toggle('is-off', spread && cur >= leaves.length);
    $('.base--l', book).classList.toggle('is-off', !spread || cur === 0);
    updateUI();
  }

  /* ---------- interface ---------- */
  const where = $('[data-where]'), count = $('[data-count]'), prog = $('[data-progress]').parentElement;
  const prevBtn = $('[data-prev]'), nextBtn = $('[data-next]');
  function updateUI() {
    const vis = visiblePages();
    const main = vis.map(i => pages[i]).filter(p => p && p.sid !== 'foto').pop() || pages[vis[0]];
    const sid = main ? main.sid : 'capa';
    where.textContent = sid === 'capa' ? 'Capa' : sid === 'contra' ? 'Contracapa' : (SHORT[sid] || '');
    count.textContent = `${vis.map(i => i + 1).join('–')} / ${pages.length}`;
    prog.style.setProperty('--prog', maxCur() ? cur / maxCur() : 0);
    prevBtn.disabled = cur <= 0; nextBtn.disabled = cur >= maxCur();
    $$('[data-toc-list] button').forEach(b => b.setAttribute('aria-current', b.dataset.go === sid));
    const label = vis.map(i => pages[i] && pages[i].run).filter(Boolean).join(' e ');
    book.setAttribute('aria-label', `Cardápio do Canoah, página ${vis.map(i => i + 1).join(' e ')} de ${pages.length}${label ? ': ' + label : ''}`);
    if (['capa', 'contra', 'abertura', 'sumario'].includes(sid)) history.replaceState(null, '', location.pathname);
    else history.replaceState(null, '', '#' + sid);
  }

  /* ---------- virar ---------- */
  function lift(leaf) { leaf.style.visibility = 'visible'; leaf.style.zIndex = 800; }

  function animate(leaf, from, to, dur, done) {
    if (!hasGsap || reduce) { setAngle(leaf, to); done(); return; }
    const o = { p: from };
    gsap.to(o, { p: to, duration: dur, ease: 'power2.inOut', onUpdate: () => setAngle(leaf, o.p), onComplete: done });
  }

  function flip(dir, fromP) {
    if (busy) return;
    if (dir > 0 && cur >= maxCur()) return nudge(1);
    if (dir < 0 && cur <= 0) return nudge(-1);
    busy = true; hideHint();
    const i = dir > 0 ? cur : cur - 1, leaf = leaves[i];
    lift(leaf);
    if (!spread && dir < 0) leaf.style.visibility = 'visible';
    if (spread) book.style.transform = `translateX(${shiftFor(cur + dir)}px)`;
    const from = fromP ?? (dir > 0 ? 0 : 1), to = dir > 0 ? 1 : 0;
    animate(leaf, from, to, 0.25 + 0.6 * Math.abs(to - from), () => { cur += dir; busy = false; render(); });
  }

  // no fim do livro: a folha só levanta um pouco e volta
  function nudge(dir) {
    if (!hasGsap || reduce || busy) return;
    busy = true;
    const book0 = { x: 0 };
    gsap.to(book0, { x: dir * -10, duration: 0.12, yoyo: true, repeat: 1, onUpdate: () => (book.style.translate = `${book0.x}px 0`), onComplete: () => { book.style.translate = ''; busy = false; } });
  }

  function goTo(pi) {
    const target = toCur(pi);
    if (target === cur || busy) return;
    const dir = Math.sign(target - cur);
    if (Math.abs(target - cur) === 1) return flip(dir);
    busy = true; hideHint();
    const idx = [];
    if (dir > 0) for (let i = cur; i < target; i++) idx.push(i); else for (let i = cur - 1; i >= target; i--) idx.push(i);
    // folheia as últimas folhas; as outras passam direto
    const anim = idx.slice(-5), skip = idx.slice(0, -5);
    skip.forEach(i => setAngle(leaves[i], dir > 0 ? 1 : 0));
    if (spread) book.style.transform = `translateX(${shiftFor(target)}px)`;
    if (!hasGsap || reduce) { cur = target; busy = false; render(); return; }
    anim.forEach((i, k) => {
      const lf = leaves[i]; lf.style.visibility = 'visible'; lf.style.zIndex = 800 + k;
      const o = { p: dir > 0 ? 0 : 1 };
      gsap.to(o, { p: dir > 0 ? 1 : 0, duration: 0.55, delay: k * 0.09, ease: 'power2.inOut', onUpdate: () => setAngle(lf, o.p),
        onComplete: () => { if (k === anim.length - 1) { cur = target; busy = false; render(); } } });
    });
  }

  prevBtn.addEventListener('click', () => flip(-1));
  nextBtn.addEventListener('click', () => flip(1));
  addEventListener('keydown', e => {
    if (sheet.classList.contains('is-open')) { if (e.key === 'Escape') setSheet(false); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown') flip(1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') flip(-1);
    if (e.key === 'Home') goTo(0);
    if (e.key === 'End') goTo(pages.length - 1);
  });

  /* ---------- arrastar com o dedo (ou o mouse) ---------- */
  let drag = null, dragged = 0;
  book.addEventListener('pointerdown', e => {
    if (busy || e.button > 0) return;
    drag = { x0: e.clientX, y0: e.clientY, t0: performance.now(), dir: 0, p: 0, leaf: null, id: e.pointerId };
  });
  book.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.dir) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      const dir = dx < 0 ? 1 : -1;
      if ((dir > 0 && cur >= maxCur()) || (dir < 0 && cur <= 0)) { drag.dead = true; drag.dir = dir; dragged = performance.now(); return; }
      drag.dir = dir; dragged = performance.now();
      drag.leaf = leaves[dir > 0 ? cur : cur - 1];
      lift(drag.leaf);
      book.classList.add('is-dragging');
      try { book.setPointerCapture(e.pointerId); } catch (_) { /* sem captura */ }
      hideHint();
    }
    if (drag.dead) return;
    const span = spread ? W * 1.6 : W * 0.95;
    const k = Math.min(1, Math.abs(dx) / span);
    drag.p = drag.dir > 0 ? (dx < 0 ? k : 0) : (dx > 0 ? 1 - k : 1);
    setAngle(drag.leaf, drag.p);
  });
  const endDrag = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    book.classList.remove('is-dragging');
    const dx = e.clientX - d.x0, dt = performance.now() - d.t0;
    if (!d.dir) { // toque: lado direito avança, esquerdo volta
      if (e.type === 'pointercancel' || Math.abs(dx) > 8 || e.target.closest('a, button')) return;
      const r = book.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
      if (spread ? x > 0.5 : x > 0.6) flip(1); else if (spread ? x <= 0.5 : x < 0.4) flip(-1);
      return;
    }
    if (d.dead) return;
    const progress = d.dir > 0 ? d.p : 1 - d.p;
    const fast = Math.abs(dx) / dt > 0.45 && progress > 0.04;
    if (progress > 0.33 || fast) flip(d.dir, d.p);
    else { busy = true; animate(d.leaf, d.p, d.dir > 0 ? 0 : 1, 0.35, () => { busy = false; render(); }); }
  };
  book.addEventListener('pointerup', endDrag);
  book.addEventListener('pointercancel', endDrag);
  book.addEventListener('click', e => {
    if (performance.now() - dragged < 400) { e.preventDefault(); e.stopPropagation(); return; } // foi arrasto, não toque
    const b = e.target.closest('[data-go]'); if (b) goToSection(b.dataset.go);
  }, true);

  // trackpad: gesto horizontal vira a página
  let wheelLock = 0;
  addEventListener('wheel', e => {
    if (sheet.classList.contains('is-open')) return;
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(d) < 25 || performance.now() < wheelLock) return;
    wheelLock = performance.now() + 650;
    flip(d > 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- sumário em gaveta ---------- */
  const sheet = $('[data-sheet]'), tocBtn = $('[data-toc-open]');
  const pageOfSection = id => pages.findIndex(p => p.keys.includes('sec-' + id));
  function goToSection(id) { const pi = pageOfSection(id); if (pi >= 0) goTo(pi); }
  function buildToc() {
    $('[data-toc-list]').innerHTML = [['capa', 'Capa', 0], ...TOC.map(([id, t]) => [id, t, pageOfSection(id)])]
      .map(([id, t, pi]) => `<li><button data-go="${id}" data-pi="${pi}"><span>${t}</span><i></i><em>p. ${pi + 1}</em></button></li>`).join('');
  }
  function setSheet(open) {
    sheet.classList.toggle('is-open', open);
    tocBtn.setAttribute('aria-expanded', open);
    if (open) setTimeout(() => { const b = $('[data-toc-list] [aria-current="true"]') || $('[data-toc-list] button'); b && b.focus({ preventScroll: true }); }, 50);
  }
  tocBtn.addEventListener('click', () => setSheet(true));
  $$('[data-toc-close]').forEach(b => b.addEventListener('click', () => setSheet(false)));
  $('[data-toc-list]').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    setSheet(false);
    setTimeout(() => goTo(+b.dataset.pi), 250);
  });
  (() => { // puxar a gaveta para baixo fecha
    const panel = $('.sheet__panel'); let y0 = null;
    panel.addEventListener('touchstart', e => { if (panel.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    panel.addEventListener('touchmove', e => {
      if (y0 === null) return;
      panel.style.transition = 'none'; panel.style.transform = `translateY(${Math.max(0, e.touches[0].clientY - y0)}px)`;
    }, { passive: true });
    panel.addEventListener('touchend', e => {
      if (y0 === null) return;
      const dy = e.changedTouches[0].clientY - y0; y0 = null;
      panel.style.transition = ''; panel.style.transform = '';
      if (dy > 90) setSheet(false);
    });
  })();

  /* ---------- dica de gesto ---------- */
  const hint = $('[data-hint]');
  $('[data-hint-text]').textContent = fine ? 'arraste a página, use as setas ou o sumário' : 'deslize para virar a página';
  let hinted = false;
  function hideHint() { hint.classList.remove('is-on'); hinted = true; }

  /* ---------- início ---------- */
  function start() {
    const hash = location.hash.slice(1);
    build();
    if (hash && pageOfSection(hash) > 0) { cur = toCur(pageOfSection(hash)); render(); }
    if (cur === 0 && !reduce && hasGsap) {
      // a capa levanta um pouco para mostrar que vira
      setTimeout(() => {
        if (hinted || busy || cur !== 0) return;
        hint.classList.add('is-on');
        const lf = leaves[0], o = { p: 0 }; lift(lf); busy = true;
        gsap.timeline({ onComplete: () => { busy = false; render(); } })
          .to(o, { p: spread ? 0.1 : 0.16, duration: 0.7, ease: 'power2.out', onUpdate: () => setAngle(lf, o.p) })
          .to(o, { p: 0, duration: 0.6, ease: 'power2.in', onUpdate: () => setAngle(lf, o.p) });
        setTimeout(hideHint, 5000);
      }, 900);
    }
  }

  let rz, lastSize = innerWidth + 'x' + innerHeight;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      const size = innerWidth + 'x' + innerHeight;
      if (size === lastSize) return;
      lastSize = size;
      const p = pages[visiblePages()[0]];
      if (hasGsap) gsap.globalTimeline.clear();
      busy = false;
      build(p && p.keys[0]);
    }, 180);
  });

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
})();
