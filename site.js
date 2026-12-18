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
