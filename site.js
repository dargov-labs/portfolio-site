// Opens and closes the video pop-ups, and fades sections in as you scroll.
{
  for (const b of document.querySelectorAll('[data-video]')) {
    b.addEventListener('click', () => document.getElementById(b.dataset.video).showModal());
  }
  for (const d of document.querySelectorAll('dialog')) {
    d.querySelector('.close').addEventListener('click', () => d.close());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  for (const el of document.querySelectorAll('.band > *')) { el.classList.add('reveal'); io.observe(el); }
}
