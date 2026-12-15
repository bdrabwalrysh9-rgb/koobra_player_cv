/* Builds the whole site from data.js — no need to edit this file */
(() => {
  const P = window.PLAYER;
  if (!P) return;

  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, txt) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  };
  const set = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
  const hide = (id) => {
    const s = document.getElementById(id);
    if (s) s.remove();
    document.querySelectorAll(`.nav__links a[href="#${id}"]`).forEach((a) => a.remove());
  };

  /* ---------- Page and hero ---------- */
  document.title = P.meta.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', P.meta.description);

  ['loaderNum', 'navLogo', 'heroNumber'].forEach((id) => set(id, P.number));
  set('tagText', [P.position, P.club].filter(Boolean).join(' · '));
  set('nameFirst', P.firstName);
  set('nameLast', P.lastName);
  set('heroSub', P.tagline);

  const img = $('#playerImg');
  if (P.photo) img.src = P.photo; else $('.hero__photo').classList.add('no-photo');

  const cvBtn = $('#cvBtn');
  if (P.cv) cvBtn.href = P.cv; else cvBtn.remove();

  if (P.heroVideo) {
    const v = el('video', 'hero__video');
    v.src = P.heroVideo; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    if (P.heroPoster) v.poster = P.heroPoster;
    $('.hero__bg').prepend(v);
  }

  const factsBox = $('#factsBox');
  (P.facts || []).forEach((f) => {
    const d = el('div', 'fact');
    const v = el('span', 'fact__val', f.value);
    if (f.unit) v.appendChild(el('small', null, f.unit));
    d.append(v, el('span', 'fact__label', f.label));
    factsBox.appendChild(d);
  });
  factsBox.style.setProperty('--cols', (P.facts || []).length || 1);

  /* ---------- About + stats ---------- */
  const about = P.about || {};
  if ((about.paragraphs || []).length || (about.stats || []).length) {
    const box = $('#aboutBox');
    const txt = el('div', 'about__text rv');
    (about.paragraphs || []).forEach((p) => txt.appendChild(el('p', null, p)));
    box.appendChild(txt);

    if ((about.stats || []).length) {
      const st = el('div', 'stats rv');
      if (about.statsSeason) st.appendChild(el('div', 'stats__season', about.statsSeason));
      const grid = el('div', 'stats__grid');
      about.stats.forEach((s) => {
        const c = el('div', 'stat');
        const n = el('span', 'stat__num', '0');
        n.dataset.count = s.value;
        c.append(n, el('span', 'stat__label', s.label));
        grid.appendChild(c);
      });
      st.appendChild(grid);
      box.appendChild(st);
    }
  } else hide('about');

  /* ---------- Career ---------- */
  if ((P.career || []).length) {
    const tl = $('#careerBox');
    P.career.forEach((c, i) => {
      const item = el('article', 'tl-item rv');
      item.style.transitionDelay = `${i * 0.08}s`;
      item.appendChild(el('span', 'tl-dot'));

      const card = el('div', 'tl-card');
      const head = el('div', 'tl-head');

      const logo = el('div', 'tl-logo');
      if (c.logo) {
        const im = el('img'); im.src = c.logo; im.alt = c.club;
        im.addEventListener('error', () => { im.remove(); logo.textContent = c.club.trim().charAt(0); });
        logo.appendChild(im);
      } else logo.textContent = c.club.trim().charAt(0);

      const info = el('div');
      info.append(el('div', 'tl-years', c.years), el('h3', 'tl-club', c.club), el('div', 'tl-role', c.role || ''));
      head.append(logo, info);
      card.appendChild(head);

      const nums = [['Apps', c.apps], ['Goals', c.goals], ['Assists', c.assists]].filter((n) => n[1] != null);
      if (nums.length) {
        const row = el('div', 'tl-nums');
        nums.forEach(([l, v]) => {
          const b = el('div');
          b.append(el('strong', null, v), el('span', null, l));
          row.appendChild(b);
        });
        card.appendChild(row);
      }
      item.appendChild(card);
      tl.appendChild(item);
    });
  } else hide('career');

  /* ---------- Videos ---------- */
  if ((P.videos || []).length) {
    const grid = $('#videosBox');
    P.videos.forEach((v, i) => {
      const card = el('div', 'video rv');
      card.style.transitionDelay = `${i * 0.08}s`;
      const frame = el('div', 'video__frame');

      const hasMedia = v.youtubeId || v.src;
      if (hasMedia) {
        frame.classList.add('is-ready');
        if (v.youtubeId) frame.style.backgroundImage = `url(https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg)`;
        if (v.poster) frame.style.backgroundImage = `url(${v.poster})`;
        const play = el('button', 'video__play');
        play.setAttribute('aria-label', 'Play ' + v.title);
        play.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
        play.addEventListener('click', () => {
          frame.innerHTML = '';
          if (v.youtubeId) {
            const f = el('iframe');
            f.src = `https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`;
            f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            f.allowFullscreen = true; f.title = v.title;
            frame.appendChild(f);
          } else {
            const vid = el('video'); vid.src = v.src; vid.controls = true; vid.autoplay = true; vid.playsInline = true;
            frame.appendChild(vid);
          }
        });
        frame.appendChild(play);
      } else {
        frame.appendChild(el('span', 'video__empty', 'Add video here'));
      }
      if (v.tag) frame.appendChild(el('span', 'video__tag', v.tag));
      card.append(frame, el('h3', 'video__title', v.title));
      grid.appendChild(card);
    });
  } else hide('videos');

  /* ---------- Gallery ---------- */
  if ((P.gallery || []).length) {
    const grid = $('#galleryBox');
    const lb = el('div', 'lightbox');
    const lbImg = el('img');
    const lbCap = el('div', 'lightbox__cap');
    const lbClose = el('button', 'lightbox__close', '✕');
    lbClose.setAttribute('aria-label', 'Close');
    lb.append(lbImg, lbCap, lbClose);
    document.body.appendChild(lb);
    const closeLb = () => lb.classList.remove('open');
    lb.addEventListener('click', closeLb);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });

    P.gallery.forEach((g, i) => {
      const b = el('button', 'shot rv');
      b.style.transitionDelay = `${(i % 3) * 0.08}s`;
      b.appendChild(el('span', 'shot__ph', g.caption || 'Photo'));
      const im = el('img'); im.loading = 'lazy'; im.alt = g.caption || '';
      im.addEventListener('load', () => b.classList.add('has-img'));
      im.src = g.src;
      b.appendChild(im);
      if (g.caption) b.appendChild(el('span', 'shot__cap', g.caption));
      b.addEventListener('click', () => {
        if (!b.classList.contains('has-img')) return;
        lbImg.src = g.src; lbCap.textContent = g.caption || '';
        lb.classList.add('open');
      });
      grid.appendChild(b);
    });
  } else hide('gallery');

  /* ---------- Contact ---------- */
  const c = P.contact || {};
  const links = [];
  if (c.whatsapp) links.push(['WhatsApp', `https://wa.me/${c.whatsapp}`]);
  if (c.email) links.push(['Email', `mailto:${c.email}`]);
  if (c.instagram) links.push(['Instagram', c.instagram]);
  if (c.facebook) links.push(['Facebook', c.facebook]);
  if (c.phone) links.push(['Call', `tel:${c.phone}`]);

  if (links.length) {
    set('contactHeading', c.heading || 'Get in touch');
    set('contactText', c.text || '');
    set('contactAgent', c.agent || '');
    const box = $('#contactLinks');
    links.forEach(([label, href], i) => {
      const a = el('a', 'btn' + (i ? ' btn--ghost' : ''), label);
      a.href = href;
      if (!href.startsWith('mailto:') && !href.startsWith('tel:')) { a.target = '_blank'; a.rel = 'noopener'; }
      box.appendChild(a);
    });
  } else hide('contact');

  set('footerName', `${P.nameEn || P.firstName + ' ' + P.lastName} · #${P.number}`);

  /* ---------- Reveal on scroll + number count-up ---------- */
  const countUp = (node) => {
    const target = parseFloat(node.dataset.count);
    const t0 = performance.now(), dur = 1400;
    const step = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      en.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.rv').forEach((n) => io.observe(n));
})();