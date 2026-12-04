/* Canoah · Cardápio em livro */
(() => {
  const C = window.CANOAH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $$('[data-wa]').forEach(a => (a.href = C.whatsapp.url));

  /* luz da luminária */
  addEventListener('pointermove', e => {
    document.body.style.setProperty('--lx', e.clientX + 'px');
    document.body.style.setProperty('--ly', e.clientY + 'px');
  }, { passive: true });

  const sec = id => C.cardapio.find(s => s.id === id);
  const tags = it => (it.tags || []).filter(t => t !== 'para2').map(t => `<span class="tag">${C.tagLabel[t]}</span>`).join('');
  const list = items => `<ul class="items">${items.map(it => `<li><b>${it.nome}</b>${tags(it)}${it.desc ? `<small>${it.desc}</small>` : ''}</li>`).join('')}</ul>`;
  const block = (s, kicker, small) => `
    ${small ? `<h3 class="sub">${s.titulo}</h3>` : `<p class="kicker">${kicker}</p><h2 class="ptitle">${s.titulo}</h2>`}
    ${s.nota ? `<p class="pnote">${s.nota}</p>` : ''}${small ? '' : '<span class="orn"></span>'}
    ${list(s.itens)}`;
  const wineBlock = (t, first) => `
    ${first ? `<p class="kicker">Carta de vinhos</p><h2 class="ptitle">${t.tipo}</h2><span class="orn"></span>` : `<h3 class="sub">${t.tipo}</h3>`}
    ${t.grupos.map(g => `${g.pais ? `<p class="country">${g.pais}</p>` : ''}${g.itens.map(i => `<p class="wine">${i}</p>`).join('')}`).join('')}`;
  const age = `<p class="warn">${C.avisoAlcool}</p>`;
  const v = C.vinhos;

  /* páginas: [id, html, classe extra] */
  const pages = [
    ['capa', `<p class="cover__sub">Restaurante &amp; bar</p><h1 class="cover__name">CANOAH</h1><div class="cover__line"></div><p class="cover__fr">Cardápio</p><p class="cover__sub" style="margin-top:2rem">Paracuru · Ceará</p><span class="cover__hint">vire a página →</span>`, 'page--cover', 'hard'],
    ['abertura', `<p class="intro-q">Na calçada mais charmosa de Paracuru.</p><p class="intro-s">Feito por pessoas que amam servir.</p><p class="warn">${C.saude} ${C.duvida}<br>${C.taxa} ${C.alergenicos}</p>`],
    ['sumario', `<p class="kicker">Sumário</p><h2 class="ptitle">Por onde começar?</h2><span class="orn"></span><ul class="toc" data-toc></ul>`],
    ['foto1', `<figure style="margin:0;height:100%"><img src="${C.fotos.balcao.src}" alt="${C.fotos.balcao.alt}"><figcaption>O balcão, à noite.</figcaption></figure>`, 'page--photo'],
    ['comeco', block(sec('comeco'), 'Para dividir')],
    ['individuais', block(sec('individuais'), 'Para um')],
    ['serio', block(sec('serio'), 'Para dois')],
    ['kids', block(sec('kids'), 'Para os pequenos') + block(sec('porcoes'), '', true)],
    ['doce', block(sec('doce'), 'Sobremesas') + `<p class="pnote" style="margin-top:1rem">Maria Bonita e Lampião: o sabor nordestino na sobremesa.</p>`],
    ['foto2', `<figure style="margin:0;height:100%"><img src="${C.fotos.drinqueHortela.src}" alt="${C.fotos.drinqueHortela.alt}"><figcaption>Do bar.</figcaption></figure>`, 'page--photo'],
    ['drinks', block(sec('drinks'), 'Do bar') + age],
    ['doses', block(sec('doses'), 'Do bar') + age],
    ['sucos', block(sec('sucos'), 'Sem álcool') + block(sec('quentes'), '', true)],
    ['cervejas', block(sec('cervejas'), 'Geladas') + block(sec('semalcool'), '', true) + age],
    ['vinhos', wineBlock(v[0], true) + wineBlock(v[1]) + age],
    ['vinhos2', wineBlock(v[2], true) + wineBlock(v[3])],
    ['vinhos3', wineBlock(v[4], true) + age],
    ['contra', `<p class="cover__sub">Ficou na dúvida?</p><p class="cover__fr">Estaremos à disposição para melhor atendê-los.</p><div class="cover__line"></div>
      <p class="cover__sub" style="margin:.4rem 0">WhatsApp ${C.whatsapp.label}</p><p class="cover__sub" style="margin:.4rem 0">Instagram ${C.instagram.handle}</p>
      <p class="cover__sub" style="margin-top:2rem;font-size:.55rem;letter-spacing:.15em;line-height:1.6">${C.precos}<br>${C.avisoAlcool}</p>`, 'page--cover', 'hard']
  ];
  const tocEntries = [['Para começo de conversa…', 'comeco'], ['Pratos individuais', 'individuais'], ['Vamos falar sério…', 'serio'], ['Kids e porções', 'kids'], ['Terminando em doçura', 'doce'], ['Drinks', 'drinks'], ['Doses e digestivos', 'doses'], ['Sucos e cafés', 'sucos'], ['Cervejas e sem álcool', 'cervejas'], ['Carta de vinhos', 'vinhos']];
  const indexOf = id => pages.findIndex(p => p[0] === id);

  const book = $('#book');
  book.innerHTML = pages.map(([id, html, cls = '', density], i) => {
    const side = i === 0 ? '' : i % 2 ? 'page--left' : 'page--right';
    const num = i > 0 && i < pages.length - 1 && !cls.includes('photo') ? `<span class="page__num">${i}</span>` : '';
    return `<div class="page ${cls} ${side}" data-id="${id}"${density ? ` data-density="${density}"` : ''}><div class="page__in">${html}</div>${num}</div>`;
  }).join('');
  $('[data-toc]').innerHTML = tocEntries.map(([t, id]) => `<li><button data-go="${id}">${t}</button><span>${indexOf(id)}</span></li>`).join('');

  const jump = $('[data-jump]');
  jump.innerHTML = '<option value="0">Capa</option>' + tocEntries.map(([t, id]) => `<option value="${indexOf(id)}">${t}</option>`).join('');

  if (!window.St) { book.classList.add('no-flip'); return; }

  const pf = new St.PageFlip(book, {
    width: 460, height: 640, size: 'stretch', minWidth: 260, maxWidth: 620, minHeight: 360, maxHeight: 860,
    maxShadowOpacity: 0.55, showCover: true, mobileScrollSupport: false, flippingTime: reduce ? 300 : 900, usePortrait: true
  });
  pf.loadFromHTML($$('.page', book));

  const count = $('[data-count]');
  const total = pf.getPageCount();
  function update(i) {
    count.textContent = `${i + 1} / ${total}`;
    const opts = [...jump.options].map(o => +o.value);
    let best = 0; opts.forEach(v => { if (v <= i + 1) best = v; });
    jump.value = String(best);
    animatePages(i);
  }

  /* títulos que surgem a cada virada */
  let splits = new Map();
  function animatePages(i) {
    if (!window.gsap || reduce) return;
    [i, i + 1].forEach(k => {
      const page = $$('.page', book)[k]; if (!page) return;
      const t = $('.ptitle', page); if (!t) return;
      if (!splits.has(t)) splits.set(t, SplitText.create(t, { type: 'words,chars', charsClass: 'ch' }));
      gsap.fromTo(splits.get(t).chars, { opacity: 0, y: 8, rotate: 6 }, { opacity: 1, y: 0, rotate: 0, stagger: 0.025, duration: 0.6, ease: 'power3.out', delay: 0.35 });
      gsap.fromTo($$('.items li, .wine, .toc li', page), { opacity: 0, x: -10 }, { opacity: 1, x: 0, stagger: 0.035, duration: 0.5, delay: 0.5, ease: 'power2.out' });
    });
  }

  pf.on('flip', e => update(e.data));
  $('[data-prev]').addEventListener('click', () => pf.flipPrev());
  $('[data-next]').addEventListener('click', () => pf.flipNext());
  jump.addEventListener('change', () => pf.flip(+jump.value));
  book.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.stopPropagation(); pf.flip(indexOf(b.dataset.go)); } }, true);
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') pf.flipNext(); if (e.key === 'ArrowLeft') pf.flipPrev(); });

  const hash = location.hash.slice(1);
  if (hash && indexOf(hash) > 0) pf.turnToPage(indexOf(hash));
  update(pf.getCurrentPageIndex());
})();
