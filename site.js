// Menu button on phones, video pop-ups, and fading text in as you scroll.
{
  const nav = document.querySelector('.nav');
  const menu = nav.querySelector('.menu');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menu.setAttribute('aria-expanded', open);
  });
  for (const a of nav.querySelectorAll('nav a')) {
    a.addEventListener('click', () => { nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', false); });
  }

  for (const b of document.querySelectorAll('[data-video]')) {
    b.addEventListener('click', () => document.getElementById(b.dataset.video).showModal());
  }
  for (const d of document.querySelectorAll('dialog')) {
    d.querySelector('.close').addEventListener('click', () => d.close());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  }

  // Text fades in; pictures are left alone so their float keeps running.
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  for (const el of document.querySelectorAll('.band h1, .band h2, .band p, .copy, .socials')) {
    if (el.closest('.copy') && el.closest('.copy') !== el) continue;
    el.classList.add('reveal'); io.observe(el);
  }
}

// Phones: tapping a picture squishes it like clay, then it springs back.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  for (const art of document.querySelectorAll('.art')) {
    art.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'touch' || calm.matches || !art.animate) return;
      art.animate(
        [{ scale: '1 1' }, { scale: '1.12 .86' }, { scale: '.94 1.07' }, { scale: '1.03 .97' }, { scale: '1 1' }],
        { duration: 650, easing: 'ease-out' }
      );
    });
  }
}

// Fun: clicking empty space drops a few clay blobs that melt away.
{
  const colors = ['#e8604c', '#2fa7a0', '#f2c14e', '#5aa9e6', '#8cc152', '#f08bb4', '#f39a3d'];
  const skip = 'a, button, img, input, textarea, select, label, dialog, nav, .menu, iframe';
  document.addEventListener('click', e => {
    if (e.button !== 0 || e.target.closest(skip)) return;
    if (window.getSelection && String(window.getSelection())) return;
    const pick = () => colors[Math.floor(Math.random() * colors.length)];
    const n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const b = document.createElement('span');
      b.className = 'clay' + (i ? ' small' : '');
      const size = i ? 12 + Math.random() * 12 : 34 + Math.random() * 22;
      const ang = Math.random() * Math.PI * 2, dist = i ? 30 + Math.random() * 20 : 0;
      b.style.left = (e.pageX + Math.cos(ang) * dist) + 'px';
      b.style.top = (e.pageY + Math.sin(ang) * dist) + 'px';
      b.style.setProperty('--s', size + 'px');
      b.style.setProperty('--c', pick());
      b.style.setProperty('--r', Math.round(Math.random() * 360) + 'deg');
      b.style.animationDelay = (i * 0.05) + 's, ' + (2.2 + i * 0.05) + 's';
      document.body.appendChild(b);
      b.addEventListener('animationend', ev => { if (ev.animationName === 'melt') b.remove(); });
    }
  });
}
