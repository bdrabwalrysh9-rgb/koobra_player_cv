/* Motion effects — no need to edit this file */
(() => {
  const P = window.PLAYER || {};
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---- Scroll progress bar ---- */
  const bar = document.getElementById('progress');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Marquee strip (built from data.js) ---- */
  const track = document.getElementById('marqueeTrack');
  const words = [
    `${P.firstName || ''} ${P.lastName || ''}`.trim(),
    P.position, `#${P.number}`, P.club
  ].filter(Boolean);
  const mk = () => {
    const frag = document.createDocumentFragment();
    for (let r = 0; r < 3; r++) words.forEach((w) => {
      const it = document.createElement('span');
      it.className = 'marquee__item';
      it.append(document.createTextNode(w), document.createElement('i'));
      frag.appendChild(it);
    });
    return frag;
  };
  track.append(mk(), mk()); // two copies so the loop is seamless

  /* ---- Active link in the navigation ---- */
  const links = [...document.querySelectorAll('.nav__links a')];
  const secs = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => spy.observe(s));

  if (reduce) return;

  /* ---- Hero particles ---- */
  const cv = document.getElementById('particles');
  const ctx = cv.getContext('2d');
  let W, H, dots = [];
  const resize = () => {
    const r = cv.getBoundingClientRect();
    W = cv.width = r.width; H = cv.height = r.height;
    const n = Math.min(70, Math.round(W / 22));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 2 + .6, v: Math.random() * .5 + .15, a: Math.random() * .6 + .2
    }));
  };
  resize(); addEventListener('resize', resize);
  let visible = true;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(cv);
  (function loop() {
    if (visible) {
      ctx.clearRect(0, 0, W, H);
      dots.forEach((d) => {
        d.y -= d.v; d.x += Math.sin(d.y * .01) * .3;
        if (d.y < -4) { d.y = H + 4; d.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283);
        ctx.fillStyle = `rgba(25,230,107,${d.a})`;
        ctx.shadowColor = '#19e66b'; ctx.shadowBlur = 8; ctx.fill();
      });
    }
    requestAnimationFrame(loop);
  })();

  if (!fine) return;

  /* ---- Glow that follows the cursor ---- */
  const glow = document.getElementById('cursorGlow');
  addEventListener('mousemove', (e) => {
    glow.classList.add('on');
    glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
  });
  document.addEventListener('mouseleave', () => glow.classList.remove('on'));

  /* ---- Magnetic buttons ---- */
  const bindMagnet = (b) => {
    b.addEventListener('mousemove', (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .25;
      const y = (e.clientY - r.top - r.height / 2) * .35;
      b.style.transform = `skewX(-8deg) translate(${x}px,${y}px)`;
    });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  };
  document.querySelectorAll('.magnetic, .contact__links .btn').forEach(bindMagnet);

  /* ---- 3D tilt + spotlight on cards ---- */
  document.querySelectorAll('.tl-card, .video, .stat, .shot').forEach((c) => {
    c.classList.add('spot');
    const tilt = c.classList.contains('stat') || c.classList.contains('video');
    c.addEventListener('mousemove', (e) => {
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', px * 100 + '%');
      c.style.setProperty('--my', py * 100 + '%');
      if (tilt) c.style.transform = `perspective(700px) rotateX(${(.5 - py) * 8}deg) rotateY(${(px - .5) * 8}deg) translateY(-4px)`;
    });
    c.addEventListener('mouseleave', () => { if (tilt) c.style.transform = ''; });
  });
})();