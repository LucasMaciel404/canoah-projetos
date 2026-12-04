/* Canoah · Cardápio comanda */
(() => {
  const C = window.CANOAH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  $$('[data-wa]').forEach(a => (a.href = C.whatsapp.url));

  /* ---------- monta a comanda ---------- */
  const L = [];
  const line = (text, cls = '') => L.push(`<div class="ln ${cls}"><span data-s>${esc(text)}</span></div>`);
  const rule = ch => L.push(`<div class="ln rule" aria-hidden="true">${ch.repeat(80)}</div>`);
  const item = (id, nome, desc, tags = []) => L.push(
    `<div class="ln item" role="checkbox" aria-checked="false" tabindex="0" data-id="${id}" data-label="${esc(nome)}">
      <span class="box">[ ]</span><span><span class="nm" data-s>${esc(nome)}</span>${tags.map(t => `<span class="tg">${C.tagLabel[t]}</span>`).join('')}</span>
      ${desc ? `<span class="desc">${esc(desc)}</span>` : ''}</div>`);

  line('CANOAH', 'c big');
  line('RESTAURANTE & BAR', 'c');
  line('PARACURU - CEARÁ', 'c');
  rule('=');
  line(C.frase, 'c');
  rule('=');
  line('-- CARDÁPIO --', 'c b');
  line('(toque num item para anotar)', 'c');

  C.cardapio.forEach(s => {
    L.push(`<div class="ln sec" id="sec-${s.id}"><span data-s>${esc(s.titulo)}</span>${s.nota ? `<small>${esc(s.nota)}</small>` : ''}</div>`);
    s.itens.forEach((it, i) => item(`${s.id}-${i}`, it.nome, it.desc, (it.tags || []).filter(t => t !== 'para2')));
    if (s.alcool) line('+18 · aprecie com moderação', 'warn');
    rule('-');
  });

  L.push(`<div class="ln sec" id="sec-vinhos"><span data-s>Carta de vinhos</span><small>Argentina, Chile, França e Portugal</small></div>`);
  C.vinhos.forEach((t, ti) => {
    line('> ' + t.tipo.toUpperCase(), 'b');
    let k = 0;
    t.grupos.forEach(g => g.itens.forEach(n => item(`vinho-${ti}-${k++}`, t.tipo === 'Taça de vinho' ? `Taça · ${n}` : n, g.pais)));
  });
  line('+18 · aprecie com moderação', 'warn');
  rule('=');
  [C.precos, C.taxa, C.alergenicos, C.saude, C.avisoAlcool].forEach(t => line(t, 'warn'));
  rule('=');
  line('FEITO POR PESSOAS QUE AMAM SERVIR.', 'c b');
  line('WhatsApp ' + C.whatsapp.label, 'c');
  line('Instagram ' + C.instagram.handle, 'c');
  line('~  ~  ~  ~  ~  ~  ~', 'c');

  const paper = $('[data-paper]');
  paper.innerHTML = L.join('');
  const lines = $$('.ln', paper);

  /* ---------- bloquinho ---------- */
  const KEY = 'canoah-bloquinho';
  let picked = [];
  try { picked = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { picked = []; }
  const list = $('[data-list]');
  function renderNotes() {
    list.innerHTML = picked.map(p => `<li data-id="${p.id}" title="toque para riscar">${esc(p.label)}</li>`).join('');
    $('[data-list-empty]').hidden = picked.length > 0;
    $('[data-clear]').hidden = picked.length === 0;
    $('[data-count]').textContent = picked.length;
    $$('.item', paper).forEach(el => {
      const on = picked.some(p => p.id === el.dataset.id);
      el.classList.toggle('is-on', on); el.setAttribute('aria-checked', on);
      $('.box', el).textContent = on ? '[x]' : '[ ]';
    });
    try { localStorage.setItem(KEY, JSON.stringify(picked)); } catch (e) { /* sem armazenamento */ }
  }
  const toggleBtn = $('[data-notes-toggle]');
  function toggle(el) {
    const id = el.dataset.id;
    const adding = !picked.some(p => p.id === id);
    picked = adding ? [...picked, { id, label: el.dataset.label }] : picked.filter(p => p.id !== id);
    renderNotes();
    if (navigator.vibrate) navigator.vibrate(adding ? 12 : [6, 40, 6]);
    if (window.gsap && !reduce) gsap.fromTo(toggleBtn, { scale: adding ? 1.18 : 0.9 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
    if (window.gsap && !reduce) gsap.fromTo($('.box', el), { scale: 1.8, rotate: -15 }, { scale: 1, rotate: 0, duration: 0.4, ease: 'back.out(3)' });
  }
  paper.addEventListener('click', e => { const el = e.target.closest('.item'); if (el) toggle(el); });
  paper.addEventListener('keydown', e => { const el = e.target.closest('.item'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(el); } });
  list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) { picked = picked.filter(p => p.id !== li.dataset.id); renderNotes(); } });
  $('[data-clear]').addEventListener('click', () => { picked = []; renderNotes(); });
  const notes = $('[data-notes]');
  let lenis;
  function setNotes(open) {
    notes.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', open);
    // no celular a gaveta cobre a tela: segura a rolagem por trás
    if (matchMedia('(max-width: 900px)').matches) {
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (lenis) open ? lenis.stop() : lenis.start();
    }
  }
  toggleBtn.addEventListener('click', () => setNotes(!notes.classList.contains('is-open')));
  $$('[data-notes-close]').forEach(b => b.addEventListener('click', () => setNotes(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setNotes(false); });
  // arrastar a gaveta para baixo fecha
  (() => {
    const body = $('.notes__body'); let y0 = null;
    body.addEventListener('touchstart', e => { if (body.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    body.addEventListener('touchmove', e => {
      if (y0 === null) return;
      const dy = Math.max(0, e.touches[0].clientY - y0);
      body.style.transition = 'none'; body.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    body.addEventListener('touchend', e => {
      if (y0 === null) return;
      const dy = e.changedTouches[0].clientY - y0; y0 = null;
      body.style.transition = ''; body.style.transform = '';
      if (dy > 90) setNotes(false);
    });
  })();

  /* ---------- barra de seções (celular) ---------- */
  const jump = $('[data-jump]');
  const secs = [...C.cardapio.map(s => [s.id, s.curto]), ['vinhos', 'Vinhos']];
  jump.innerHTML = secs.map(([id, t]) => `<a href="#sec-${id}" data-to="${id}">${esc(t)}</a>`).join('');
  const chips = $$('a', jump), heads = secs.map(([id]) => document.getElementById('sec-' + id));
  jump.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    const el = document.getElementById('sec-' + a.dataset.to);
    if (lenis) lenis.scrollTo(el, { offset: -120, duration: 1.2 }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
  let activeChip = -1, ticking = false;
  function onScroll() {
    ticking = false;
    jump.classList.toggle('is-on', paper.getBoundingClientRect().top < innerHeight * 0.4);
    let k = -1;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * 0.35) k = i; });
    if (k !== activeChip) {
      activeChip = k;
      chips.forEach((c, i) => c.classList.toggle('is-active', i === k));
      if (k >= 0) jump.scrollTo({ left: chips[k].offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  renderNotes();

  /* ---------- o papel balança com o mouse ---------- */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) addEventListener('pointermove', e => {
    paper.style.setProperty('--tilt', ((e.clientX / innerWidth - 0.5) * 1.6).toFixed(2) + 'deg');
  }, { passive: true });

  if (!window.gsap || reduce) { lines.forEach(l => l.classList.add('on')); return; }
  gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------- impressão: cada linha é impressa ao sair da impressora ---------- */
  const printer = $('[data-printer]');
  let buzzTimer;
  const slotOffset = () => printer.offsetHeight - 6;
  function print(el, animate) {
    if (el.classList.contains('on')) return;
    el.classList.add('on');
    if (!animate) return;
    $$('[data-s]', el).forEach(s => {
      const text = s.textContent;
      gsap.fromTo(s, { scrambleText: { text: '' } }, { duration: Math.min(0.9, 0.15 + text.length * 0.018), scrambleText: { text, chars: '█▓▒░#*+=-', speed: 1 }, ease: 'none' });
    });
    gsap.from(el, { opacity: 0.2, duration: 0.3 });
    printer.classList.add('is-printing');
    clearTimeout(buzzTimer); buzzTimer = setTimeout(() => printer.classList.remove('is-printing'), 260);
  }
  lines.forEach(el => ScrollTrigger.create({
    trigger: el, start: () => `top bottom-=${slotOffset()}`, once: true,
    onEnter: self => print(el, Math.abs(self.getVelocity()) < 4000)
  }));
  // linhas que já passaram da impressora (ex.: ao recarregar no meio) aparecem sem animação
  ScrollTrigger.addEventListener('refresh', () => {
    const limit = innerHeight - slotOffset();
    lines.forEach(el => { if (el.getBoundingClientRect().top < limit) print(el, false); });
  });

  // a impressora desce quando a comanda termina
  ScrollTrigger.create({
    trigger: paper, start: () => `bottom bottom-=${slotOffset() + 40}`,
    onEnter: () => { printer.classList.add('is-done'); document.body.classList.add('printer-done'); },
    onLeaveBack: () => { printer.classList.remove('is-done'); document.body.classList.remove('printer-done'); }
  });

  gsap.from('.intro h1, .intro p', { y: 30, opacity: 0, stagger: 0.12, duration: 1, ease: 'power3.out', delay: 0.2 });
  ScrollTrigger.refresh();
})();
