/* AEDPresentación · navegación horizontal, galerías y collage */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Íconos tipo plano técnico para las fotos pendientes */
  const ICONS = {
    robot: '<circle class="c" cx="40" cy="34" r="30"/><rect x="20" y="22" width="40" height="30" rx="6"/><circle cx="32" cy="36" r="4"/><circle cx="48" cy="36" r="4"/><path d="M40 22v-8M34 46h12M14 32v10M66 32v10M28 52v8M52 52v8"/><circle cx="40" cy="12" r="2.5"/>',
    world: '<circle class="c" cx="40" cy="34" r="30"/><circle cx="40" cy="34" r="20"/><ellipse cx="40" cy="34" rx="8" ry="20"/><path d="M20 34h40M23 24h34M23 44h34"/><path d="M58 14l6-6M62 18l8-2"/>',
    tent: '<path class="c" d="M4 60h72"/><path d="M12 60L40 16l28 44z"/><path d="M40 16v44M32 60l8-16 8 16"/><path d="M56 22l10-6v16l-10-4z"/><path d="M56 22v38"/>',
    board: '<path class="c" d="M4 60h72"/><rect x="12" y="10" width="56" height="34" rx="3"/><path d="M20 22h20M20 30h28M52 20l8 8-8 8"/><path d="M40 44v8M30 60l10-8 10 8"/>',
    code: '<rect x="10" y="12" width="60" height="42" rx="4"/><path d="M10 22h60M28 32l-8 6 8 6M52 32l8 6-8 6M44 30l-8 16"/>',
    book: '<path d="M8 18q16-6 32 2 16-8 32-2v38q-16-6-32 2-16-8-32-2z"/><path d="M40 20v38M16 28h16M16 36h16M48 28h16M48 36h12"/>',
    school: '<path class="c" d="M4 62h72"/><path d="M14 62V32h52v30M10 34l30-20 30 20"/><path d="M34 62V48h12v14M20 40h8v8h-8zM52 40h8v8h-8z"/><path d="M40 14V4l10 3-10 3"/>'
  };
  const svg = k => `<svg viewBox="0 0 80 66" aria-hidden="true">${ICONS[k] || ICONS.board}</svg>`;
  const empty = (label, file) => `<span class="ph__empty">${svg(label.icon)}<b>${label.text}</b><small>${file}</small></span>`;

  /* ---------- Galerías (6 fotos cada una) ---------- */
  $$('.gallery').forEach(g => {
    const folder = g.dataset.folder, label = g.dataset.label, icon = g.dataset.icon;
    g.innerHTML = Array.from({ length: 6 }, (_, i) => {
      const file = `assets/presentacion/${folder}/${i + 1}.jpg`;
      return `<figure class="ph" style="--i:${i}" tabindex="0">
        <img src="${file}" alt="${label} · foto ${i + 1}" loading="lazy">
        ${empty({ icon, text: `${label} · foto ${i + 1}` }, file.replace('assets/presentacion/', ''))}
        <figcaption>${label} · ${i + 1}</figcaption>
      </figure>`;
    }).join('');
  });

  /* ---------- Collage ---------- */
  const TILES = [
    ['a', 'Robótica', 'robot', '--yellow', -2],
    ['b', 'Programación', 'code', '--mint', 3],
    ['c', 'Escuelas que me inspiran', 'school', '--pink', 1.5],
    ['d', 'REDA', 'book', '--sky', -3],
    ['e', 'Programación', 'code', '--mint', -1.5],
    ['f', 'Robótica', 'robot', '--yellow', 2.5],
    ['g', 'REDA', 'book', '--sky', 2],
    ['h', 'Escuelas que me inspiran', 'school', '--pink', -2.5],
    ['i', 'Robótica', 'robot', '--yellow', 1],
    ['j', 'Programación', 'code', '--mint', -2],
    ['k', 'Escuelas que me inspiran', 'school', '--pink', 3],
    ['l', 'REDA', 'book', '--sky', -1]
  ];
  $('#collage').innerHTML = TILES.map(([area, text, icon, c, r], i) => {
    const file = `assets/presentacion/collage/${i + 1}.jpg`;
    return `<figure class="tile" style="grid-area:${area};--r:${r}deg;--i:${i};--c:var(${c})" tabindex="0">
      <span class="tile__tag">${text}</span>
      <img src="${file}" alt="${text}" loading="lazy">
      ${empty({ icon, text }, file.replace('assets/presentacion/', ''))}
    </figure>`;
  }).join('');

  /* Marca las fotos que aún no existen */
  $$('.ph img, .tile img').forEach(img => {
    const mark = () => img.closest('figure').classList.add('is-empty');
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener('error', mark);
    img.addEventListener('load', () => img.closest('figure').classList.remove('is-empty'));
  });

  /* ---------- Navegación ---------- */
  const deck = $('#deck');
  const slides = $$('.slide', deck);
  const dots = $('#dots');
  let current = 0;

  dots.innerHTML = slides.map((s, i) => `<li><button type="button" aria-label="Ir a la diapositiva ${i + 1}"></button></li>`).join('');
  const dotBtns = $$('button', dots);
  dotBtns.forEach((b, i) => b.addEventListener('click', () => go(i)));

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    deck.scrollTo({ left: i * deck.clientWidth });
  }
  function setActive(i) {
    if (i === current && slides[i].classList.contains('is-active')) return;
    current = i;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    dotBtns.forEach((b, k) => b.setAttribute('aria-current', k === i));
    $('#counter').textContent = `${i + 1} / ${slides.length}`;
    $('#progress').style.width = `${(i + 1) / slides.length * 100}%`;
    $('#prev').disabled = i === 0;
    $('#next').disabled = i === slides.length - 1;
    if (location.hash !== `#${slides[i].id}`) history.replaceState(null, '', `#${slides[i].id}`);
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(slides.indexOf(e.target)); });
  }, { root: deck, threshold: 0.6 });
  slides.forEach(s => io.observe(s));

  $('#prev').addEventListener('click', () => go(current - 1));
  $('#next').addEventListener('click', () => go(current + 1));

  document.addEventListener('keydown', e => {
    if (!$('#lightbox').hidden) {
      if (e.key === 'Escape') closeLb();
      else if (['ArrowRight', 'ArrowDown', ' '].includes(e.key)) { e.preventDefault(); stepLb(1); }
      else if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); stepLb(-1); }
      return;
    }
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(current + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(current - 1); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
  });

  /* Rueda vertical → cambio de diapositiva */
  let lock = false;
  deck.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    if (lock || Math.abs(e.deltaY) < 12) return;
    lock = true; go(current + (e.deltaY > 0 ? 1 : -1));
    setTimeout(() => (lock = false), 750);
  }, { passive: false });

  window.addEventListener('resize', () => deck.scrollTo({ left: current * deck.clientWidth, behavior: 'instant' }));

  /* Diapositiva inicial según el enlace */
  const start = slides.findIndex(s => `#${s.id}` === location.hash);
  if (start > 0) deck.scrollTo({ left: start * deck.clientWidth, behavior: 'instant' });
  setActive(Math.max(0, start));

  /* ---------- Claqueta ---------- */
  const clapper = $('#clapper');
  clapper.addEventListener('click', () => {
    clapper.classList.remove('is-clapping'); void clapper.offsetWidth; clapper.classList.add('is-clapping');
    setTimeout(() => go(1), 900);
  });

  /* ---------- Visor (flechas entre fotos de la misma diapositiva) ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCount = $('#lbCount');
  let lbSet = [], lbIdx = 0;
  function showLb() {
    const img = $('img', lbSet[lbIdx]);
    lbImg.src = img.src; lbImg.alt = img.alt;
    lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
    lbCount.textContent = `${lbIdx + 1} / ${lbSet.length}`;
    const multi = lbSet.length > 1;
    $('#lbPrev').hidden = $('#lbNext').hidden = !multi;
  }
  function openLb(fig) {
    if (fig.classList.contains('is-empty')) return;
    lbSet = $$('.ph, .tile', fig.closest('.slide')).filter(f => !f.classList.contains('is-empty'));
    lbIdx = lbSet.indexOf(fig);
    showLb(); lb.hidden = false; $('#lbClose').focus();
  }
  function stepLb(d) { if (!lbSet.length) return; lbIdx = (lbIdx + d + lbSet.length) % lbSet.length; showLb(); }
  function closeLb() { const f = lbSet[lbIdx]; lb.hidden = true; lbImg.src = ''; if (f) f.focus({ preventScroll: true }); }
  $$('.ph, .tile').forEach(f => {
    f.addEventListener('click', () => openLb(f));
    f.addEventListener('keydown', e => {
      if (e.key === 'Enter') openLb(f);
      /* Con una foto enfocada, las flechas recorren las fotos de esa diapositiva */
      const set = $$('.ph, .tile', f.closest('.slide'));
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k) { e.preventDefault(); e.stopPropagation(); set[(set.indexOf(f) + k + set.length) % set.length].focus(); }
    });
  });
  $('#lbPrev').addEventListener('click', () => stepLb(-1));
  $('#lbNext').addEventListener('click', () => stepLb(1));
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
})();
