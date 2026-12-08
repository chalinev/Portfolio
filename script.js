{
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let k = 0;
  for (const ln of document.querySelectorAll('.hero h1 .ln')) ln.innerHTML = [...ln.textContent].map(c => `<span class="ch" style="--i:${k++}">${c}</span>`).join('');
  const groups = ['.sheet:not(.hero) > *', '.tree li', '.proj', '.story', '.dot', '.cert', '.job', '.trip', '.links a', '.real'];
  const els = [];
  for (const sel of groups) {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (els.includes(el)) return;
      el.classList.add('rv');
      el.style.setProperty('--i', el.matches('.sheet > *') ? 0 : i % 8);
      els.push(el);
    });
  }
  if (!calm && 'IntersectionObserver' in window) {
    root.classList.add('js');
    const io = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => io.observe(el));
    setTimeout(() => els.forEach(el => el.classList.add('in')), 6000);
  } else els.forEach(el => el.classList.add('in'));
  for (const img of document.querySelectorAll('.ph img')) {
    const hide = () => img.remove();
    if (img.complete && img.naturalWidth === 0) hide();
    else img.addEventListener('error', hide);
  }
}

/* Page conception : met l'aperçu ordinateur à l'échelle de son cadre */
{
  const screen = document.querySelector('.laptop .screen');
  if (screen) {
    const fit = () => screen.style.setProperty('--k', screen.clientWidth / 1280);
    const roScreen = new ResizeObserver(fit);
    roScreen.observe(screen);
  }
}
