(() => {
  const body = document.body;
  const loader = document.getElementById('loader');
  const loaderNum = document.getElementById('loaderNum');
  const loaderBar = document.getElementById('loaderBar');
  const photoBox = document.querySelector('.hero__photo');
  const img = document.getElementById('playerImg');

  /* ---- If there is no player photo, show a placeholder ---- */
  const markNoPhoto = () => photoBox.classList.add('no-photo');
  img.addEventListener('error', markNoPhoto);
  if (img.complete && img.naturalWidth === 0) markNoPhoto();

  /* ---- Loader: the number fills up ---- */
  body.classList.add('is-loading');
  const DURATION = 1700;
  const start = performance.now();

  function tick(now) {
    const p = Math.min((now - start) / DURATION, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    loaderNum.style.setProperty('--fill', (eased * 100).toFixed(1) + '%');
    loaderBar.style.width = (eased * 100).toFixed(1) + '%';
    if (p < 1) requestAnimationFrame(tick);
    else finish();
  }

  function finish() {
    loader.classList.add('is-done');
    setTimeout(() => {
      body.classList.remove('is-loading');
      body.classList.add('ready');
    }, 350);
    setTimeout(() => loader.remove(), 1200);
  }

  window.addEventListener('load', () => requestAnimationFrame(tick));

  /* ---- Mouse parallax (desktop only) ---- */
  const layers = document.querySelectorAll('[data-depth]');
  const canHover = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  if (canHover && !reduce) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      layers.forEach((el) => {
        const d = parseFloat(el.dataset.depth);
        el.style.transform = `translate3d(${x * d}px, ${y * d * 0.6}px, 0)`;
      });
    });
  }

  /* ---- Navigation background changes on scroll ---- */
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 60
      ? 'rgba(5,8,6,.92)'
      : 'linear-gradient(to bottom,rgba(5,8,6,.85),transparent)';
  }, { passive: true });
})();