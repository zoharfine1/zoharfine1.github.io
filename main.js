/* loading screen (runs first; the badge drop waits for window.__loader) */
window.__loader = new Promise((done) => {
  const html = document.documentElement, box = document.querySelector('.loader');
  if (!box || !html.classList.contains('loading')) { done(); return; }
  try { sessionStorage.setItem('zf-loaded', '1'); } catch (e) {}
  const svg = box.querySelector('.loader-svg');
  const loaded = new Promise((r) => { if (document.readyState === 'complete') r(); else addEventListener('load', r, { once: true }); setTimeout(r, 4000); });
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  svg.classList.add('ld-intro');
  wait(1250).then(() => { svg.classList.replace('ld-intro', 'lg-go'); return wait(1000); })
    .then(() => { svg.classList.replace('lg-go', 'lg-at'); return Promise.all([loaded, wait(350)]); })
    .then(() => {
      scrollTo(0, 0);
      box.classList.add('out');
      html.classList.remove('loading');
      done();
      setTimeout(() => box.remove(), 1000);
    });
});
// Zohar Fine portfolio v3
// 1. ID badge physics (ported from the Lovable IdBadge component)
// 2. Floors 1+2 scroll scene (ported from ScrollPortfolio): hero leaves, badge travels, About rises
// 3. Mobile menu
{
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, [a, b]) => clamp((p - a) / (b - a));

  /* ---------- 1. badge ---------- */
  const swing = $('swing'), turn = $('turn'), shadow = $('badge-shadow'), shadowCard = $('shadow-card');
  const hit = $('badge-hit'), tag = $('flip-tag'), back = $('face-back'), front = $('face-front'), cv = $('cv-button');
  const sheens = document.querySelectorAll('.sheen');

  // pendulum (same constants as the original)
  const STIFFNESS = 14, DAMPING = 1.6, PUSH = 0.035, IDLE_AMP = innerWidth < 768 ? 3 : 1.2;
  let angle = 0, vel = 0, lastX = null;
  const spring = (k, d) => ({ v: 0, x: 0, t: 0, k, d });
  const tiltX = spring(120, 14), tiltY = spring(120, 14), flip = spring(70, 11);
  let lightX = 30, flipped = false;
  const step = (s, dt) => { s.v += (-s.k * (s.x - s.t) - s.d * s.v) * dt; s.x += s.v * dt; };

  addEventListener('pointermove', (e) => {
    if (reduced || e.pointerType !== 'mouse') return;
    if (lastX !== null) vel += (e.clientX - lastX) * PUSH;
    lastX = e.clientX;
    const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
    tiltY.t = nx * 18; tiltX.t = -ny * 8; lightX = 30 + nx * 80;
  });
  document.addEventListener('pointerleave', () => { lastX = null; tiltX.t = 0; tiltY.t = 0; });

  const setFlip = (f) => {
    flipped = f; flip.t = f ? 180 : 0;
    back.setAttribute('aria-hidden', String(!f)); front.setAttribute('aria-hidden', String(f));
    cv.tabIndex = f ? 0 : -1;
    hit.setAttribute('aria-label', f ? 'Show front of badge' : 'Show back of badge');
  };
  const onCv = (x, y) => { if (!flipped) return false; const b = cv.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; };
  hit.addEventListener('click', (e) => {
    if (dragged) { dragged = false; return; } // a swing, not a tap
    if (onCv(e.clientX, e.clientY)) { openCv(); return; }
    setFlip(!flipped);
  });
  hit.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') tag.classList.add('on'); });
  hit.addEventListener('pointerleave', () => tag.classList.remove('on'));
  hit.addEventListener('pointermove', (e) => { tag.style.translate = `${e.clientX + 14}px ${e.clientY + 14}px`; });

  // touch: drag the badge sideways with a finger to swing it (vertical swipes still scroll the page)
  let drag = null, dragged = false;
  hit.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || reduced) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX }; dragged = false;
  });
  hit.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.lx; drag.lx = e.clientX;
    if (Math.abs(e.clientX - drag.x) > 6) dragged = true;
    vel += dx * 0.5;
    tiltY.t = Math.max(-18, Math.min(18, (e.clientX - drag.x) * 0.25));
  });
  const endDrag = (e) => { if (drag && e.pointerId === drag.id) { drag = null; tiltY.t = 0; } };
  hit.addEventListener('pointerup', endDrag);
  hit.addEventListener('pointercancel', endDrag);

  // when the dropped badge lands, give the pendulum a push
  // start the drop only once the badge images are ready (on a slow phone connection it used to finish before the badge was even visible)
  let dropped = false;
  const startDrop = () => {
    if (dropped) return; dropped = true;
    document.documentElement.classList.add('badge-ready');
    if (!reduced) setTimeout(() => { vel += 55; }, 1350);
  };
  window.__loader.then(() => {
    Promise.all([...document.querySelectorAll('#badge img')].map((im) => im.complete ? 0 : new Promise((r) => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); }))).then(startDrop);
    setTimeout(startDrop, 2500);
  });

  /* ---------- 2. scroll scene ---------- */
  // Phases on the scene's 0..1 progress. Everything is done by about[1]; the rest is a calm pause to read.
  const DESK = { cue: [0, 0.05], role: [0.03, 0.15], title: [0.05, 0.18], text: [0.07, 0.21], actions: [0.09, 0.24], badge: [0.12, 0.46], about: [0.44, 0.7] };
  const MOB = { ...DESK, role: [0.02, 0.12], title: [0.03, 0.14], text: [0.04, 0.16], actions: [0.05, 0.18], badge: [0.12, 0.34], about: [0.12, 0.46] };
  const scene = $('scene'), anchor = $('badge-anchor'), about = $('about');
  const aboutTitle = about.querySelector('h2'), aboutText = about.querySelector('.about-card p');
  const howTitle = about.querySelector('.how-title'), steps = about.querySelectorAll('.step');
  const cue = document.querySelector('.scroll-cue');
  const logo = document.querySelector('.logo-link');
  const exits = [['role', '.hero-role'], ['title', '.hero-title'], ['text', '.hero-text'], ['actions', '.hero-actions']]
    .map(([k, s]) => [k, document.querySelector(s)]);
  const aboutLinks = document.querySelectorAll('a[href="#about"]');
  const homeLinks = document.querySelectorAll('.mobile-menu a[href="#home"]');
  const work = $('work');
  const workLinks = document.querySelectorAll('.main-nav a[href="#work"], .mobile-menu a[href="#work"]');

  const sceneProgress = () => {
    if (window.__P !== undefined) return window.__P; // test hook for screenshots
    const r = scene.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, scene.offsetHeight - innerHeight));
  };
  // soft spring so stepped mouse-wheel input becomes fluid motion (stiffness 140, damping 28, mass .4)
  const prog = { x: sceneProgress(), v: 0 };
  let lastRaw = prog.x, inertia = { x: 0, v: 0 }, inertiaTarget = 0;

  const applyScene = (raw, p) => {
    const w = innerWidth, h = innerHeight, mobile = w < 768, T = mobile ? MOB : DESK;
    // hero lines lift away one after another
    for (const [k, el] of exits) {
      const e = seg(p, T[k]);
      el.style.transform = e ? `translateY(${(mobile ? -0.12 * h : -180) * e}px)` : '';
      el.style.opacity = e ? 1 - Math.min(1, e * (mobile ? 1.6 : 1)) : '';
      el.style.visibility = e >= 1 ? 'hidden' : '';
    }
    // phones and tablets: the logo glides away so the falling lanyard has the top of the screen
    const lg = w < 1024 ? seg(p, [0.01, 0.12]) : 0;
    logo.style.transform = lg ? `translateY(${-140 * lg}px)` : '';
    logo.style.opacity = lg ? 1 - lg : '';
    logo.style.visibility = lg >= 1 ? 'hidden' : '';
    const c = seg(p, T.cue);
    cue.style.opacity = c ? 1 - c : '';
    cue.style.pointerEvents = c > 0.5 ? 'none' : '';

    // badge travel
    const b = seg(p, T.badge), a = seg(p, T.about);
    let left, top, scale;
    if (!mobile) {
      const bw = anchor.offsetWidth;
      const startTop = h / 2 - bw * 3.0887;
      left = lerp(w >= 1024 ? w * 0.708 : w * 0.66, w >= 1024 ? w * 0.2 : w * 0.06, b);
      top = lerp(startTop, w >= 1024 ? -w * 0.19 : -170, b);
      scale = 1 + 0.3 * b;
      anchor.style.visibility = '';
    } else {
      // phones: the badge drops in large and centred, then shrinks above About
      const bw = Math.min(120, w * 0.3, h * 0.17);
      const cardOffset = bw * 844 / 372, cardH = bw * 610 / 372;
      const start = -h - bw * 1454 / 372;
      // short phones: the badge ends smaller and higher so About + "How I work" fit below it
      // E: the badge ends a bit smaller and its bottom edge rests over the top of the About card
      const short = h < 760, endScale = short ? 0.7 : 0.8;
      const end = about.offsetTop + 16 - endScale * (cardH + cardOffset);
      const centre = h * 0.47 - 1.4 * (cardOffset + cardH / 2);
      // variant A2: the badge is the hero image from the start, big and centred like a poster
      const eio = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
      const s0 = 1.2, heroTop = h * 0.3 - s0 * (cardOffset + cardH / 2);
      left = (w - bw) / 2;
      // A3: one continuous move, straight from the hero pose to its place above About (no detour through the centre)
      const m = eio(seg(p, [0.03, 0.5]));
      top = lerp(heroTop, end, m);
      scale = lerp(s0, endScale, m);
      anchor.style.visibility = '';
    }
    const baseRot = b < 0.5 ? -3 * (b / 0.5) : -3 * (1 - (b - 0.5) / 0.5);
    anchor.style.left = left + 'px';
    anchor.style.top = top + 'px';
    anchor.style.transform = `scale(${scale}) rotate(${baseRot + inertia.x}deg)`;

    // About card rises, then its title and text follow
    about.style.visibility = a > 0 ? 'visible' : 'hidden';
    about.style.opacity = mobile ? Math.min(1, a * 4) : a; // phones: full brand blue fast, then it only rises
    about.style.transform = `translateY(${(1 - a) * 180}px) scale(${0.96 + 0.04 * a})`;
    const t1 = seg(a, [0.25, 0.6]), t2 = seg(a, [0.4, 0.8]);
    aboutTitle.style.opacity = t1; aboutTitle.style.transform = `translateY(${(1 - t1) * 24}px)`;
    aboutText.style.opacity = t2; aboutText.style.transform = `translateY(${(1 - t2) * 24}px)`;
    // then the four process steps pop in one by one
    const ht = seg(a, [0.6, 0.85]);
    howTitle.style.opacity = ht;
    steps.forEach((el, i) => {
      const s = seg(a, [0.6 + i * 0.06, 0.8 + i * 0.06]);
      el.style.opacity = s;
      el.style.translate = `0 ${(1 - s) * 20}px`;
      el.style.scale = String(0.9 + 0.1 * s);
    });

    // menu state
    const onWork = work.getBoundingClientRect().top <= innerHeight * 0.5;
    const onAbout = raw >= T.badge[1] && !onWork;
    workLinks.forEach((l) => l.toggleAttribute('aria-current', onWork));
    aboutLinks.forEach((l) => l.toggleAttribute('aria-current', onAbout));
    homeLinks.forEach((l) => l.toggleAttribute('aria-current', !onAbout));
  };

  // glide to a scroll position (native smooth scroll gives up on long jumps)
  let glide = 0, gliding = false;
  const stopGlide = () => { if (gliding) { cancelAnimationFrame(glide); gliding = false; } };
  addEventListener('wheel', stopGlide, { passive: true });
  addEventListener('touchstart', stopGlide, { passive: true });
  const scrollToY = (target, maxDur = 1400) => {
    if (reduced) { scrollTo({ top: target, behavior: 'instant' }); return; }
    gliding = true;
    const from = scrollY, dist = target - from, dur = Math.min(maxDur, 450 + Math.sqrt(Math.abs(dist)) * 12), t0 = performance.now();
    cancelAnimationFrame(glide);
    const go = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      scrollTo({ top: from + dist * e, behavior: 'instant' });
      if (t < 1) glide = requestAnimationFrame(go); else gliding = false;
    };
    glide = requestAnimationFrame(go);
  };
  const sceneTop = () => scene.getBoundingClientRect().top + scrollY;
  document.querySelectorAll('a[href="#about"], a[href="#home"]').forEach((l) => l.addEventListener('click', (e) => {
    e.preventDefault();
    closeMenu();
    if (l.getAttribute('href') === '#home') return scrollToY(0);
    if (reduced) return about.scrollIntoView();
    const T = innerWidth < 768 ? MOB : DESK;
    // land in the middle of the calm pause after About has arrived
    scrollToY(sceneTop() + (scene.offsetHeight - innerHeight) * ((T.about[1] + 1) / 2));
  }));

  /* ---------- 3. mobile menu ---------- */
  const trigger = $('menu-trigger'), menu = $('mobile-menu'), overlay = $('menu-overlay');
  function openMenu() {
    document.body.classList.add('menu-open');
    trigger.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false');
    $('menu-close').focus();
  }
  function closeMenu() {
    if (!document.body.classList.contains('menu-open')) return;
    document.body.classList.remove('menu-open');
    trigger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true');
    trigger.focus({ preventScroll: true });
  }
  trigger.addEventListener('click', openMenu);
  $('menu-close').addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  menu.querySelectorAll('a').forEach((l) => l.addEventListener('click', closeMenu));

  /* ---------- 4. resume window ---------- */
  const cvModal = $('cv-modal');
  let cvReturn = null;
  function openCv() {
    cvReturn = document.activeElement;
    closeMenu();
    cvModal.classList.add('open'); document.body.classList.add('cv-open');
    cvModal.querySelector('.cv-close').focus({ preventScroll: true });
  }
  function closeCv() {
    if (!cvModal.classList.contains('open')) return;
    cvModal.classList.remove('open'); document.body.classList.remove('cv-open');
    if (cvReturn && cvReturn.focus) cvReturn.focus({ preventScroll: true });
  }
  document.querySelectorAll('[data-cv]').forEach((l) => l.addEventListener('click', (e) => { e.preventDefault(); openCv(); }));
  cv.addEventListener('click', (e) => { e.preventDefault(); openCv(); }); // keyboard: the round button on the badge back
  cvModal.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeCv));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCv(); });


  /* ---------- 5. My Work (variants G1-G3): a flowing film, then four images settle into a 2 x 2 grid ---------- */
  const MODE = 'gl'; // ring | wave | orbit
  const W = { ribbon: [0, 0.55], build: [0.5, 0.9], end: 0.97 };
  const FS = innerWidth < 768 ? 0.75 : 0.85; // film frame size relative to the base card
  const GAP = 0.34;
  const ribbon = [...work.querySelectorAll('.work-card')];
  const workTitle = $('work-title'), workPath = work.querySelector('.work-path'), ribbonBox = work.querySelector('.work-ribbon');
  const cells = [...work.querySelectorAll('.g-cell')], cols = [...work.querySelectorAll('.g-col')], caps = [...work.querySelectorAll('.g-cap')];
  const hero = ribbon.map((c) => (c.dataset.hero === undefined ? -1 : +c.dataset.hero));
  const ease = (v) => 1 - Math.pow(1 - v, 3);
  const easeIO = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
  const easeBack = (v) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2); };
  const TAU = Math.PI * 2;
  const workProgress = () => {
    if (window.__W !== undefined) return window.__W; // test hook for screenshots
    const r = work.getBoundingClientRect();
    const lead = innerWidth < 768 ? 0.6 * innerHeight : 0; // I: on phones the film starts rolling while the floor is still scrolling in
    const total = Math.max(1, work.offsetHeight - innerHeight + lead);
    // the film rolls in while the title appears, so the screen is never empty under it; it starts early and slow,
    // then meets the regular pace. All in window heights scrolled past the top of the floor: [from, film position there, pace], [meet]
    const y = -r.top / innerHeight, [y0, f0, m0, y1] = innerWidth < 768 ? [-0.9, -0.6, 0.9, 1.2] : [-0.7, 0.3, 0.64, 1.6];
    if (y < y1) {
      const d = y1 - y0, t = clamp((y - y0) / d), t2 = t * t, t3 = t2 * t;
      const f = (2 * t3 - 3 * t2 + 1) * f0 + (t3 - 2 * t2 + t) * d * m0 + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * d;
      return clamp((lead + f * innerHeight) / total);
    }
    return clamp((lead - r.top) / total);
  };
  const wprog = { x: workProgress(), v: 0 };
  const goToGrid = () => {
    if (reduced) return work.scrollIntoView();
    const top = work.getBoundingClientRect().top + scrollY;
    scrollToY(top + (work.offsetHeight - innerHeight) * W.end);
  };
  document.querySelectorAll('a[href="#work"]').forEach((l) => l.addEventListener('click', (e) => { e.preventDefault(); closeMenu(); goToGrid(); }));

  // finished project pages open; the others are not written yet, so say so instead of doing nothing
  const pages = { 0: 'case-study/project.html?p=smartmove', 1: 'case-study/project.html?p=arkia', 2: 'case-study/project.html?p=hatzrif' };
  const toast = $('soon-toast'); let toastTimer = 0;
  const names = ['Smartmove', 'Arkia', 'Hatzrif', 'Pulp Fiction'];
  const soon = (k) => {
    if (pages[k]) { location.href = pages[k]; return; }
    toast.textContent = (k >= 0 ? names[k] + ': f' : 'F') + 'ull case study coming soon ✦';
    toast.classList.add('on'); clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 2200);
  };
  document.querySelectorAll('[data-soon]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); soon(b.dataset.p !== undefined ? +b.dataset.p : -1); }));
  let built = false;
  ribbon.forEach((c) => c.addEventListener('click', () => (built ? soon(+c.dataset.goto) : goToGrid())));
  const hot = (k) => {
    ribbon.forEach((c) => c.classList.toggle('dim', built && k >= 0 && +c.dataset.goto !== k));
    cols.forEach((c, i) => c.classList.toggle('hot', built && i === k));
  };
  [...ribbon, ...caps].forEach((el) => {
    const k = +(el.dataset.goto ?? el.dataset.p);
    el.addEventListener('mouseenter', () => hot(k));
    el.addEventListener('mouseleave', () => hot(-1));
    el.addEventListener('focus', () => hot(k));
    el.addEventListener('blur', () => hot(-1));
  });

  // the film: where an image sits for a path position c (0 = front and centre), as [x, y, z, rotY, rotX, rotZ, scale]
  const pose = (c, w, h, mobile) => {
    if (MODE === 'ring') {
      // a round carousel seen slightly from above, turning like a zoetrope
      const th = c * Math.PI / 1.6, R = mobile ? 0.62 * w : 0.4 * w;
      return [Math.sin(th) * R, (mobile ? 0.06 : 0.12) * h * (1 - Math.cos(th)) - 0.03 * h, (Math.cos(th) - 1) * R * 0.9 + 60, th * 180 / Math.PI, -8, 0, mobile ? 0.95 : 1];
    }
    if (MODE === 'wave') {
      // a soft S wave flowing from right to left; each image leans along the curve
      const A = (mobile ? 0.1 : 0.15) * h, f = 0.95 * Math.PI, X = mobile ? 0.62 * w : 0.5 * w;
      const y = Math.sin(c * f) * A, slope = (Math.cos(c * f) * f * A) / -X;
      return [-c * X, y, 40 - Math.abs(c) * 220, c * 18, 0, Math.atan(slope) * 180 / Math.PI, mobile ? 0.9 : 0.82];
    }
    // orbit: a tilted ellipse, images keep facing you like planets on a path
    const th = c * Math.PI / 1.6 + Math.PI * 0.08, R = mobile ? 0.5 * w : 0.4 * w;
    return [Math.sin(th) * R, Math.cos(th) * (mobile ? 0.14 : 0.16) * h - 0.03 * h, (Math.cos(th) - 1) * 380 + 80, 0, 0, -Math.sin(th) * 9, mobile ? 0.85 : 0.72];
  };


  // one continuous film strip: images sit edge to edge along a curve that bends more as you scroll
  const filmAt = (s, w, h, mobile, bend) => {
    const S = (mobile ? 0.9 : 0.55) * w, PHI = bend * (mobile ? 0.9 : 0.95);
    const head = (v) => -PHI * Math.sin(Math.max(-1, Math.min(1, v / S)) * Math.PI / 2);
    // walk along the curve from its middle to s (top view: x left/right, z toward you)
    let x = 0, z = 0; const n = Math.max(1, Math.ceil(Math.abs(s) / 8)), ds = s / n;
    for (let k = 0; k < n; k++) { const ph = head((k + 0.5) * ds); x -= Math.cos(ph) * ds; z += Math.sin(ph) * ds; }
    const u = Math.max(-1.4, Math.min(1.4, s / S));
    return [x, -Math.sin(u * Math.PI / 2) * 0.07 * h * bend * (mobile ? 0.5 : 1), z];
  };
  // each frame hangs between two points of the curve, so neighbours always share an edge
  const filmPose = (s, cw, w, h, mobile, bend) => {
    const r = filmAt(s - cw / 2, w, h, mobile, bend), l = filmAt(s + cw / 2, w, h, mobile, bend);
    const ry = Math.atan2(-(r[2] - l[2]), r[0] - l[0]) * 180 / Math.PI;
    const rz = Math.atan2(r[1] - l[1], Math.hypot(r[0] - l[0], r[2] - l[2])) * 180 / Math.PI;
    return [(r[0] + l[0]) / 2, (r[1] + l[1]) / 2, (r[2] + l[2]) / 2 + (mobile ? 60 : 260), ry, -5 * bend, rz, 1];
  };

  // the strip is cut into thin vertical slices so every image can bend with the curve
  const curveNS = innerWidth < 768 ? 14 : 24;
  const curveSlices = MODE !== 'curve' ? [] : ribbon.map((card) => {
    const img = card.querySelector('img');
    card.style.setProperty('--src', `url("${img.currentSrc || img.getAttribute('src')}")`);
    card.classList.add('curved');
    return Array.from({ length: curveNS }, (_, jx) => {
      const sp = document.createElement('span');
      sp.className = 'film-slice';
      sp.style.backgroundPosition = `${(jx / (curveNS - 1)) * 100}% 0`;
      sp.style.backgroundSize = `${curveNS * 100}% 100%`;
      card.appendChild(sp);
      return sp;
    });
  });

  // ---- WebGL film: one smooth strip, each image a finely divided mesh that bends with the curve ----
  const GLSEG = 64;
  const heroSrc = ribbon.map((c) => c.querySelector('img').currentSrc || c.querySelector('img').getAttribute('src'));
  // the four project tiles use the full, uncropped photos. `film` = the part shown while the frame rides the film,
  // `focus` = the part that must stay whole in the tile (phone, laptop screen, posters; a keyboard may be cut),
  // `at` = where its middle sits across a wide tile, so the name label does not cover it; areas are left, top, right, bottom shares
  const wide = [
    { src: 'img/work/smartmove_wide.webp', ar: 2.697, at: 0.62, film: [0.4163, 0.0634, 0.8349, 0.9123], focus: [0.4625, 0.0455, 0.7004, 0.9414] },
    { src: 'img/work/arkia_wide.webp', ar: 2.3398, at: 0.56, film: [0.3265, 0.0192, 0.8775, 0.9882], focus: [0.39, 0.0544, 0.5954, 0.6602] },
    { src: 'img/work/hatzrif_wide.webp', ar: 1.3333, at: 0.5, film: [0.03, 0.0289, 0.97, 0.9711], focus: [0.145, 0.2567, 0.86, 0.71] },
    { src: 'img/work/pulp_fiction_wide2.webp', ar: 2.5616, at: 0.68, film: [0.4614, 0.0806, 0.8166, 0.7621], focus: [0.5615, 0.0904, 0.7701, 0.6849] },
  ];
  // the tightest crop with the tile's proportions that still holds the whole focus area
  const tileCrop = (im, A) => {
    const [x0, y0, x1, y1] = im.focus, r = A / im.ar; // r: crop width / crop height, in shares of the photo
    let ch = Math.max(y1 - y0, (x1 - x0) / r), cw = ch * r;
    if (cw > 1) { cw = 1; ch = cw / r; }
    if (ch > 1) { ch = 1; cw = ch * r; }
    const at = A > 1.5 ? im.at : 0.5;
    const l = clamp((x0 + x1) / 2 - at * cw, 0, 1 - cw), t = clamp((y0 + y1 - ch) / 2, 0, 1 - ch);
    return [l, t, l + cw, t + ch];
  };
  const fitTiles = () => cells.forEach((cell, g) => {
    const im = wide[g], w = cell.clientWidth, h = cell.clientHeight;
    if (!im || !w || !h) return;
    const [l, t, r, b] = tileCrop(im, w / h), pos = (a, z) => (z - a > 0.999 ? 0 : a / (1 - (z - a)) * 100);
    cell.style.backgroundImage = `url("${im.src}")`;
    cell.style.backgroundSize = `${100 / (r - l)}% ${100 / (b - t)}%`;
    cell.style.backgroundPosition = `${pos(l, r)}% ${pos(t, b)}%`;
  });
  const gl = (() => {
    if (MODE !== 'gl' || reduced || !window.THREE) return null;
    try {
      const T3 = window.THREE;
      const renderer = new T3.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      const cv = renderer.domElement; cv.className = 'film-gl';
      work.querySelector('.work-stage').appendChild(cv);
      const scene = new T3.Scene();
      const D = 1500, camera = new T3.PerspectiveCamera(40, 1, 1, 6000); camera.position.z = D;
      const vert = 'attribute float alpha; attribute vec2 quad; varying vec2 vUv; varying vec2 vQ; varying float vA; void main(){ vUv = uv; vQ = quad; vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
      const frag = 'uniform sampler2D map; uniform vec2 uSize; uniform float uRad; uniform float uFlip; varying vec2 vUv; varying vec2 vQ; varying float vA; void main(){ vec2 t = vUv; if (uFlip > 0.0) t.x = uFlip - t.x; vec4 c = texture2D(map, t); float m = 1.0; if (uRad > 0.01) { vec2 p = vQ * uSize; vec2 q = abs(p - uSize * 0.5) - (uSize * 0.5 - uRad); float d = length(max(q, 0.0)) - uRad; m = 1.0 - smoothstep(-0.7, 0.7, d); } float a = c.a * vA * m; if (a < 0.003) discard; gl_FragColor = vec4(c.rgb * a, a); }';
      const meshes = heroSrc.map((src, i) => {
        const geo = new T3.PlaneGeometry(1, 1, GLSEG, 1);
        geo.setAttribute('alpha', new T3.BufferAttribute(new Float32Array((GLSEG + 1) * 2).fill(1), 1));
        const qd = new Float32Array((GLSEG + 1) * 4);
        for (let c = 0; c <= GLSEG; c++) { qd[c * 2] = c / GLSEG; qd[c * 2 + 1] = 1; qd[(GLSEG + 1 + c) * 2] = c / GLSEG; qd[(GLSEG + 1 + c) * 2 + 1] = 0; }
        geo.setAttribute('quad', new T3.BufferAttribute(qd, 2));
        const tex = new T3.Texture(); const im = new Image();
        im.onload = () => { tex.image = im; tex.needsUpdate = true; };
        im.src = hero[i] >= 0 ? wide[hero[i]].src : src;
        tex.minFilter = T3.LinearMipmapLinearFilter; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        const mat = new T3.ShaderMaterial({ uniforms: { map: { value: tex }, uSize: { value: new T3.Vector2(1, 1) }, uRad: { value: 0 }, uFlip: { value: -1 } }, vertexShader: vert, fragmentShader: frag, transparent: true, premultipliedAlpha: true, side: T3.FrontSide });
        const m = new T3.Mesh(geo, mat); m.frustumCulled = false; scene.add(m); return m;
      });
      const ray = new T3.Raycaster();
      meshes.forEach((m) => { m.geometry.boundingSphere = new T3.Sphere(new T3.Vector3(), Infinity); }); // the frames bend and move all the time
      let W0 = 0, H0 = 0;
      return {
        meshes,
        size(w, h) {
          if (w === W0 && h === H0) return;
          W0 = w; H0 = h; renderer.setSize(w, h, false);
          camera.aspect = w / h; camera.fov = 2 * Math.atan(h / 2 / D) * 180 / Math.PI; camera.updateProjectionMatrix();
        },
        render() { renderer.render(scene, camera); },
        box() { return cv.getBoundingClientRect(); },
        // which film frame is under this point of the window (-1 = none)
        pick(x, y) {
          const b = cv.getBoundingClientRect();
          ray.setFromCamera(new T3.Vector2((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2), camera);
          const hit = ray.intersectObjects(meshes.filter((m) => m.visible)).find((o) => o.object.geometry.attributes.alpha.array[o.face.a] > 0.5);
          return hit ? meshes.indexOf(hit.object) : -1;
        },
      };
    } catch (e) { return null; }
  })();
  if (!gl) { cells.forEach((c) => c.style.setProperty('--show', 1)); fitTiles(); addEventListener('resize', fitTiles); }
  // coming back from a project page ("My work", "About"): land on the finished grid or the open card, not at the start of the scroll scene
  const landing = { '#work': () => reduced ? null : work.getBoundingClientRect().top + scrollY + (work.offsetHeight - innerHeight) * W.end,
    '#about': () => reduced ? null : sceneTop() + (scene.offsetHeight - innerHeight) * ((T.about[1] + 1) / 2) }[location.hash];
  if (landing && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    // the browser's own smooth jump to the anchor may still be running, so hold the spot for a moment, unless the visitor scrolls
    let free = false; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => addEventListener(ev, () => { free = true; }, { once: true, passive: true }));
    const land = () => { const until = performance.now() + 900;
      const hold = () => { const y = free ? null : landing(); if (y === null) return; if (Math.abs(scrollY - y) > 1) scrollTo({ top: y, behavior: 'instant' }); if (performance.now() < until) requestAnimationFrame(hold); };
      hold(); };
    if (document.readyState === 'complete') setTimeout(land); else addEventListener('load', () => setTimeout(land));
  }
  cols.forEach((col, k) => {
    col.addEventListener('mouseenter', () => hot(k));
    col.addEventListener('mouseleave', () => hot(-1));
    col.querySelector('.g-cell').addEventListener('click', () => soon(k));
  });
  // the film itself: frames of a finished project open its page while they roll by
  if (gl) {
    const stage = work.querySelector('.work-stage');
    const frameLink = (e) => { if (built || e.target.closest('a, button, .g-cell')) return null; const i = gl.pick(e.clientX, e.clientY); return i < 0 ? null : pages[ribbon[i].dataset.goto] || null; };
    stage.addEventListener('click', (e) => { const to = frameLink(e); if (to) location.href = to; });
    stage.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') stage.style.cursor = frameLink(e) ? 'pointer' : ''; });
  }
  const applyWork = (p) => {
    const w = innerWidth, h = innerHeight, mobile = w < 768;
    const r = work.getBoundingClientRect();
    const pre = clamp(1 - r.top / h);
    workTitle.style.opacity = pre;
    workTitle.style.transform = `translateY(${(1 - pre) * 60}px)`;

    const B = seg(p, W.build), n = ribbon.length;
    // the film keeps turning (and slows down) while the images peel off it
    const t = seg(p, W.ribbon) * 0.85 + ease(B) * 0.25;
    const pr = workPath.getBoundingClientRect();
    const pcx = pr.left + pr.width / 2, pcy = pr.top + pr.height / 2;
    ribbonBox.style.setProperty('--ga', ease(seg(B, [0, 0.5])));
    const span = 1.6 + GAP * (n - 1);
    if (MODE === 'gl') {
      if (!gl) { caps.forEach((cap) => { cap.style.opacity = 1; cap.style.transform = 'none'; cap.style.pointerEvents = 'auto'; }); built = true; return; }
      if (r.bottom < -50 || r.top > h + 50) return; // off screen: skip the drawing
      const cw = (mobile ? 0.6 : 0.31) * w, ch = cw * 0.75; // I: bigger frames on phones
      // the strip winds up on a tilted spiral; past the end of the curve it turns its back to you and is not drawn,
      // so the images simply slip away behind the bend, with no fading
      const R = (mobile ? 0.62 : 0.5) * w, P = (mobile ? 0.17 : 0.2) * h, Lr = Math.hypot(R, P), tilt = mobile ? 0.22 : 0.3;
      const ca = Math.cos(tilt), sa = Math.sin(tilt), zOff = mobile ? 0 : 200, yOff = (mobile ? 0.02 : 0.08) * h;
      // measure against the canvas's own box (on Windows the scrollbar makes it narrower than the window)
      const sr = gl.box(), SW = sr.width, SH = sr.height;
      const offX = pcx - sr.left - SW / 2, offY = pcy - sr.top - SH / 2;
      gl.size(SW, SH);
      const at = (s) => {
        const th = s / Lr, sn = Math.sin(th), cs = Math.cos(th);
        const LB = 0.3 * Math.PI, over = Math.max(0, th - 0.62 * Math.PI);
        const Y = -P * (th - over + LB * (1 - Math.exp(-over / LB))), dY = Math.exp(-over / LB);
        const X = R * sn, Z = R * cs - R * 0.92;
        const tx = R * cs / Lr, ty = -P * dY / Lr, tz = -R * sn / Lr;
        return { th, p: [X + offX, Y * ca - Z * sa + yOff + offY, Y * sa + Z * ca + zOff], t: [tx, ty * ca - tz * sa, ty * sa + tz * ca] };
      };
      const down = (t) => { // the image's "down" direction: the spiral's axis, made square to the strip
        const d = ca * t[1] + sa * t[2];
        const u = [-d * t[0], ca - d * t[1], sa - d * t[2]], l = Math.hypot(...u) || 1;
        return u.map((v) => v / l);
      };
      const thIn = -Math.PI * (mobile ? 1.35 : 1.0), thEnd = Math.PI * 0.62; // I: on phones the strip starts further round, below the screen, so it rolls in instead of appearing at the bottom edge
      const sEdgeOut = 0.5 * Math.PI * Lr;
      const A1r = seg(p, [0, 0.5]), A1 = A1r + 0.12 * Math.sin(2 * Math.PI * A1r);
      const s0 = lerp(thIn * Lr, thEnd * Lr + 8 * cw, A1);
      const vis = (th) => (th > thIn && th < thEnd ? 1 : 0);
      // the four project frames don't leave the strip: they keep riding it round to the back of the bend
      // (seen from inside, so they look concave and smaller), slow down there, then come forward into the grid
      const sS = thIn * Lr, sE = thEnd * Lr + 8 * cw;
      const rideS = (pp) => { const r1 = pp / 0.5; const A = r1 <= 1 ? r1 + 0.12 * Math.sin(2 * Math.PI * r1) : 1 + 1.754 * (r1 - 1); return sS + (sE - sS) * A; };
      const thMax = 1.38 * Math.PI, dl = 0.42 * Math.PI, thGo = 0.98 * Math.PI;
      const soft = (th) => { const x = th - (thMax - dl); return x > 0 ? thMax - dl + dl * (1 - Math.exp(-x / dl)) : th; };
      if (!gl.arrive || gl.arrive.key !== SW + 'x' + SH) { // when each project frame reaches the back of the bend
        const arr = {};
        hero.forEach((g, i) => { if (g < 0) return; let q = 0.3; while (q < 1 && (rideS(q) - (i + 0.5) * cw) / Lr < thGo) q += 0.002; arr[i] = q; });
        gl.arrive = { key: SW + 'x' + SH, arr };
      }
      const DUR = 0.2;
      let landed = 0;
      ribbon.forEach((el, i) => {
        const g0 = hero[i], mesh = gl.meshes[i];
        let k = 0, raw = 0, cr = null, sLeft = s0 - (i + 1) * cw;
        if (mobile && g0 < 0) mesh.material.side = 2; // I: on phones the lower loop shows the strip's back, so draw both sides there too (no gap)
        if (g0 >= 0) {
          mesh.material.side = 2; // both sides: its back shows as it goes round
          const thc = soft((rideS(p) - (i + 0.5) * cw) / Lr);
          sLeft = thc * Lr - cw / 2;
          const pa = gl.arrive.arr[i];
          raw = seg(p, [pa, pa + DUR]);
          k = easeIO(raw);
          if (raw > 0) cr = cells[g0].getBoundingClientRect();
        }
        // the film shows the close-up; on the way to its tile the frame opens up to the whole phone, laptop or posters
        let u0 = 0, u1 = 1, v0 = 0, v1 = 1;
        if (g0 >= 0) {
          const im = wide[g0], f = im.film, t = cr ? tileCrop(im, cr.width / cr.height) : f;
          u0 = lerp(f[0], t[0], k); u1 = lerp(f[2], t[2], k);
          v1 = 1 - lerp(f[1], t[1], k); v0 = 1 - lerp(f[3], t[3], k);
        }
        const pos = mesh.geometry.attributes.position.array, uv = mesh.geometry.attributes.uv.array, al = mesh.geometry.attributes.alpha.array;
        let vmax = 0;
        const lift = Math.sin(k * Math.PI);
        for (let c = 0; c <= GLSEG; c++) {
          const u = c / GLSEG, f = at(sLeft + u * cw), U = down(f.t);
          let tx = f.p[0] - U[0] * ch / 2, ty = f.p[1] - U[1] * ch / 2, tz = f.p[2] - U[2] * ch / 2;
          let bx = f.p[0] + U[0] * ch / 2, by = f.p[1] + U[1] * ch / 2, bz = f.p[2] + U[2] * ch / 2;
          let a = g0 >= 0 ? (f.th > thIn ? 1 : 0) : vis(f.th);
          if (cr) {
            // from its curved spot behind the bend straight into the cell, unbending on the way
            // at the back the strip runs right to left and we see the frame's reverse side (the shader un-mirrors it),
            // so its first edge lands on the cell's right: the frame never has to flip over
            const gx = cr.left - sr.left + (1 - u) * cr.width - SW / 2;
            const gt = cr.top - sr.top - SH / 2, gb = cr.bottom - sr.top - SH / 2;
            const dz = lift * 120;
            tx = lerp(tx, gx, k); ty = lerp(ty, gt, k); tz = lerp(tz, 0, k) + dz;
            bx = lerp(bx, gx, k); by = lerp(by, gb, k); bz = lerp(bz, 0, k) + dz;
            a = 1;
          }
          const iT = c, iB = GLSEG + 1 + c;
          pos[iT * 3] = tx; pos[iT * 3 + 1] = -ty; pos[iT * 3 + 2] = tz;
          pos[iB * 3] = bx; pos[iB * 3 + 1] = -by; pos[iB * 3 + 2] = bz;
          uv[iT * 2] = u0 + u * (u1 - u0); uv[iT * 2 + 1] = v1;
          uv[iB * 2] = u0 + u * (u1 - u0); uv[iB * 2 + 1] = v0;
          al[iT] = a; al[iB] = a; vmax = Math.max(vmax, a);
        }
        // seen from behind (its first edge is now on the right), un-mirror the picture
        const mirrored = (g0 >= 0 || mobile) && (pos[GLSEG * 3] + pos[(2 * GLSEG + 1) * 3]) < (pos[0] + pos[(GLSEG + 1) * 3]);
        mesh.material.uniforms.uFlip.value = mirrored ? u0 + u1 : -1;
        mesh.geometry.attributes.position.needsUpdate = true; mesh.geometry.attributes.uv.needsUpdate = true; mesh.geometry.attributes.alpha.needsUpdate = true;
        // corners round off and the shadow grows in the last part of the landing, all on the same image: no swap
        const land = ease(seg(k, [0.7, 1]));
        mesh.material.uniforms.uRad.value = land * 16;
        if (cr) mesh.material.uniforms.uSize.value.set(lerp(cw, cr.width, k), lerp(ch, cr.height, k));
        mesh.visible = vmax > 0.001;
        if (g0 >= 0) cols[g0].style.setProperty('--land', ease(seg(k, [0.93, 1])));
        if (raw >= 0.999) landed++;
      });
      gl.render();
      built = landed === 4;
      caps.forEach((cap, k) => {
        const pa = gl.arrive.arr[hero.indexOf(k)] + DUR;
        const v = ease(seg(p, [pa - 0.04, pa + 0.04]));
        cap.style.opacity = v;
        cap.style.transform = `translateY(${(1 - v) * 12}px)`;
        cap.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
        cols[k].style.pointerEvents = cap.style.pointerEvents; // an empty tile must not catch clicks meant for the film
      });
      if (!built) hot(-1);
      return;
    }
    if (MODE === 'curve') {
      // act 1: one bendable strip winds up through the frame on a spiral (bottom left, close past you, out the top)
      // act 2: the four project frames come back from where it left and unroll flat into the grid
      const NS = curveNS;
      const cw = (mobile ? 0.6 : 0.31) * w, ch = cw * 0.75, sw = cw / NS;
      const R = (mobile ? 0.7 : 0.5) * w, P = (mobile ? 0.17 : 0.2) * h, Lr = Math.hypot(R, P), tilt = mobile ? 0.22 : 0.3;
      const ca = Math.cos(tilt), sa = Math.sin(tilt), zOff = mobile ? 60 : 200, yOff = (mobile ? 0.02 : 0.08) * h;
      ribbonBox.style.setProperty('--ga', 1);
      ribbonBox.style.setProperty('--sw', sw + 'px'); ribbonBox.style.setProperty('--sh', ch + 'px');
      // a point and its direction on the spiral, for arc length s
      const at = (s) => {
        const th = s / Lr, sn = Math.sin(th), cs = Math.cos(th);
        const X = R * sn, Y = -P * th, Z = R * cs - R * 0.92;
        const tx = R * cs / Lr, ty = -P / Lr, tz = -R * sn / Lr;
        return { th, p: [X, Y * ca - Z * sa + yOff, Y * sa + Z * ca + zOff], t: [tx, ty * ca - tz * sa, ty * sa + tz * ca] };
      };
      const frame = (t) => { // image axes for a strip direction t: across = t, down = the spiral's axis made square to t
        const ax = [0, ca, sa], d = ax[0] * t[0] + ax[1] * t[1] + ax[2] * t[2];
        let u = [ax[0] - d * t[0], ax[1] - d * t[1], ax[2] - d * t[2]]; const ul = Math.hypot(...u) || 1; u = u.map((v) => v / ul);
        return u;
      };
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
      const mat = (T, U, sx, sy, pos) => { const N = cross(T, U); return `matrix3d(${T[0] * sx},${T[1] * sx},${T[2] * sx},0,${U[0] * sy},${U[1] * sy},${U[2] * sy},0,${N[0]},${N[1]},${N[2]},0,${pos[0]},${pos[1]},${pos[2]},1)`; };
      const thIn = -Math.PI * 1.0, thOut = Math.PI * 0.8;
      const A1r = seg(p, [0, 0.5]), A1 = A1r + 0.12 * Math.sin(2 * Math.PI * A1r);
      const sStart = thIn * Lr, sEnd = thOut * Lr + 8 * cw;
      const s0 = lerp(sStart, sEnd, A1);
      const vis = (th) => clamp((th - thIn) / 0.6) * clamp((thOut - th) / 0.5);
      const heroOrder = hero.map((g, i) => [g, i]).filter((x) => x[0] >= 0).map((x) => x[1]);
      let landed = 0;
      ribbon.forEach((el, i) => {
        const g0 = hero[i], sl = curveSlices[i];
        let k = 0, raw = 0, cr = null;
        if (g0 >= 0) {
          const d = heroOrder.indexOf(i) * 0.05;
          raw = seg(p, [0.47 + d, 0.72 + d]);
          k = easeIO(raw);
          if (raw > 0) cr = cells[g0].getBoundingClientRect();
        }
        // project frames come back from the end of the curve
        const sLeft = raw > 0 ? sEdgeOut : s0 - (i + 1) * cw; // project frames come back from the exit
        const st = cr ? cr.width / cw : 1;
        let opMin = 1;
        // grid target, and how the image is cropped to fill it (like background-size: cover)
        let Wimg = cw, Himg = ch, sxT = 1, syT = 1, cwT = cw;
        if (cr) {
          sxT = cr.width / cw; syT = cr.height / ch; cwT = cr.width;
          const cover = Math.max(cr.width / cw, cr.height / ch);
          Wimg = cw * cover; Himg = ch * cover;
        }
        sl.forEach((node, jx) => {
          const f = at(sLeft + (jx + 0.5) * sw);
          let T = f.t, U = frame(T), pos = f.p, sx = 1.04, sy = 1, o = vis(f.th);
          let bw = cw, bh = ch, ox = jx * sw, oy = 0;
          if (cr) {
            const gx = cr.left + cr.width * (jx + 0.5) / NS - pcx, gy = cr.top + cr.height / 2 - pcy;
            pos = pos.map((v, m) => v + ([gx, gy, 0][m] - v) * k);
            pos[2] += Math.sin(k * Math.PI) * 200;
            pos[1] += Math.sin(k * Math.PI) * 0.08 * h;
            T = norm(T.map((v, m) => v + ([1, 0, 0][m] - v) * k));
            let Ul = U.map((v, m) => v + ([0, 1, 0][m] - v) * k);
            const dd = Ul[0] * T[0] + Ul[1] * T[1] + Ul[2] * T[2];
            U = norm(Ul.map((v, m) => v - dd * T[m]));
            sx = lerp(1.04, sxT * 1.012, k); sy = lerp(1, syT, k);
            // the crop opens up gradually as the frame lands
            const gbw = Wimg / sx, gbh = Himg / sy;
            const gox = ((Wimg - cwT) / 2 + jx * cwT / NS) / sx, goy = ((Himg - cr.height) / 2) / sy;
            bw = lerp(cw, gbw, k); bh = lerp(ch, gbh, k); ox = lerp(jx * sw, gox, k); oy = lerp(0, goy, k);
            o = Math.min(1, raw * 3);
          }
          node.style.transform = mat(T, U, sx, sy, pos);
          node.style.backgroundSize = `${bw}px ${bh}px`;
          node.style.backgroundPosition = `${-ox}px ${-oy}px`;
          node.style.opacity = o;
          node.style.pointerEvents = o > 0.4 ? 'auto' : 'none';
          opMin = Math.min(opMin, o);
        });
        // corners round off (and the shadow appears) only once a frame has landed
        const land = ease(seg(k, [0.6, 1]));
        const Rs = land * (mobile ? 12 : 18), sxN = lerp(1.04, sxT * 1.012, k), syN = lerp(1, syT, k);
        const a = Rs / sxN, b = Rs / syN;
        sl[0].style.borderRadius = `${a}px 0 0 ${a}px / ${b}px 0 0 ${b}px`; sl[NS - 1].style.borderRadius = `0 ${a}px ${a}px 0 / 0 ${b}px ${b}px 0`;
        if (g0 >= 0) cells[g0].style.setProperty('--land', ease(seg(k, [0.9, 1])));
        el.tabIndex = opMin > 0.4 ? 0 : -1;
        if (raw >= 1) landed++;
      });
      built = landed === 4 && p > 0.85;
      caps.forEach((cap, k) => {
        const v = ease(seg(p, [0.74 + k * 0.025, 0.86 + k * 0.025]));
        cap.style.opacity = v;
        cap.style.transform = `translateY(${(1 - v) * 12}px)`;
        cap.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
      });
      if (!built) hot(-1);
      return;
    }
    if (MODE === 'film') {
      // act 1: one strip runs through the frame and out the left side
      // act 2: the four project frames come back from where the strip left, and swoop into the grid
      const cw = pr.width * FS, S = (mobile ? 0.9 : 0.55) * w;
      const bend = 0.3 + 0.7 * easeIO(seg(p, [0.06, 0.4]));
      const A1 = seg(p, [0, 0.5]);
      const sStart = -0.75 * w, sEnd = 7 * cw + 1.8 * S;
      const s0 = lerp(sStart, sEnd, A1 * 0.55 + easeIO(A1) * 0.45);
      const fade = (s) => clamp((1.45 * S - s) / (0.4 * S)); // frames melt away as they leave on the left
      const heroOrder = hero.map((g, i) => [g, i]).filter((x) => x[0] >= 0).map((x) => x[1]);
      let landed = 0;
      ribbon.forEach((el, i) => {
        const g0 = hero[i];
        const s = s0 - i * cw;
        const a = filmPose(s, cw, w, h, mobile, bend); a[6] = FS * 1.006;
        let q = a, k = 0, o = fade(s);
        if (g0 >= 0) {
          const d = heroOrder.indexOf(i) * 0.05;
          const raw = seg(p, [0.3 + d, 0.58 + d]);
          if (raw > 0) {
            k = easeIO(raw);
            // the frame's last pose on the strip, just outside the frame on the left
            const st = filmPose(1.3 * S, cw, w, h, mobile, bend); st[6] = FS;
            const cr = cells[g0].getBoundingClientRect();
            const g = [cr.left + cr.width / 2 - pcx, cr.top + cr.height / 2 - pcy, 0, 0, 0, 0, cr.width / Math.max(1, pr.width)];
            q = st.map((v, m) => v + (g[m] - v) * k);
            // come back in on a wide arc, still leaning like the strip, then settle flat
            q[1] += Math.sin(k * Math.PI) * 0.1 * h;
            q[2] += Math.sin(k * Math.PI) * 220;
            q[3] = st[3] * (1 - k) * (1 - k);
            q[5] = st[5] * (1 - k) + Math.sin(k * Math.PI) * 6 * (g0 % 2 ? -1 : 1);
            o = Math.min(1, raw * 3);
            if (raw >= 1) landed++;
          }
        }
        el.style.transform = `translate3d(${q[0]}px, ${q[1]}px, ${q[2]}px) rotateY(${q[3]}deg) rotateX(${q[4]}deg) rotateZ(${q[5]}deg) scale(${q[6]})`;
        el.style.opacity = o;
        el.style.setProperty('--g', ease(seg(k, [0.55, 1])));
        el.style.zIndex = k > 0 ? 400 + Math.round(Math.sin(k * Math.PI) * 50) : 100 + Math.round(a[2] / 10);
        el.style.pointerEvents = o > 0.4 ? 'auto' : 'none';
        el.tabIndex = o > 0.4 ? 0 : -1;
      });
      ribbonBox.style.setProperty('--ga', ease(seg(p, [0.45, 0.7])));
      built = landed === 4 && p > 0.9;
      caps.forEach((cap, k) => {
        const v = ease(seg(p, [0.8 + k * 0.02, 0.92 + k * 0.02]));
        cap.style.opacity = v;
        cap.style.transform = `translateY(${(1 - v) * 12}px)`;
        cap.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
      });
      if (!built) hot(-1);
      return;
    }
    ribbon.forEach((el, i) => {
      let u = 1.6 - t * span + i * GAP;
      // ring and orbit are closed loops: images come round again instead of leaving
      if (MODE !== 'wave') u = ((u + 1.6) % 3.2 + 3.2) % 3.2 - 1.6;
      const c = Math.max(-1.6, Math.min(1.6, u)), au = Math.abs(u);
      let a = pose(c, w, h, mobile);
      if (MODE === 'film') {
        const cw = pr.width * FS;
        const tf = seg(p, W.ribbon);
        // the head enters from the right, the strip slides left and settles centred, then drifts on while it builds
        const s0 = lerp(-1.25 * w - (mobile ? 0.6 * w : 0), 3.5 * cw, ease(tf)) + ease(B) * 0.8 * cw;
        a = filmPose(s0 - i * cw, cw, w, h, mobile, 0.3 + 0.7 * easeIO(seg(p, [0.08, 0.5])));
        a[6] = FS * 1.006; // a hair of overlap so no seam shows between frames
      }
      let o = MODE === 'film' ? 1 : MODE === 'wave' ? (au > 1.55 ? 0 : au > 1.2 ? (1.55 - au) / 0.35 : 1) : (au > 1.35 ? (1.6 - au) / 0.25 * 0.6 + 0.2 : 1);
      if (MODE === 'ring' && Math.cos(c * Math.PI / 1.6) < -0.2) o *= 0.55;
      let q = a, k = 0, z = 0;
      const g0 = hero[i];
      if (g0 >= 0) {
        const cr = cells[g0].getBoundingClientRect();
        const g = [cr.left + cr.width / 2 - pcx, cr.top + cr.height / 2 - pcy, 0, 0, 0, 0, cr.width / Math.max(1, pr.width)];
        const d = g0 * 0.08;
        const raw = seg(B, [d, d + 0.62]);
        if (MODE === 'ring' || MODE === 'film') {
          // step forward out of the ring, then glide into place
          k = easeIO(raw);
          q = a.map((v, m) => v + (g[m] - v) * k);
          q[2] += Math.sin(k * Math.PI) * 260;
          q[3] = a[3] * (1 - k) * (1 - k);
        } else if (MODE === 'wave') {
          // ride a curve in, with a soft overshoot as it lands
          k = easeBack(raw);
          const kk = Math.min(1, k);
          q = a.map((v, m) => v + (g[m] - v) * (m < 2 ? k : kk));
          const dx = g[0] - a[0], dy = g[1] - a[1], len = Math.hypot(dx, dy) || 1;
          const bend = Math.sin(Math.min(1, raw) * Math.PI) * 0.22 * len * (g0 % 2 ? -1 : 1);
          q[0] += (-dy / len) * bend; q[1] += (dx / len) * bend;
          q[5] = a[5] * (1 - kk) + Math.sin(raw * Math.PI * 1.5) * 4 * (1 - raw);
          q[2] += Math.sin(kk * Math.PI) * 120;
          k = kk;
        } else {
          // spiral in around the centre of the grid
          k = easeIO(raw);
          const gr = $('g-grid').getBoundingClientRect();
          const ox = gr.left + gr.width / 2 - pcx, oy = gr.top + gr.height / 2 - pcy;
          const pa = Math.atan2(a[1] - oy, a[0] - ox), ra = Math.hypot(a[0] - ox, a[1] - oy);
          const pg = Math.atan2(g[1] - oy, g[0] - ox), rg = Math.hypot(g[0] - ox, g[1] - oy);
          let dphi = pg - pa; while (dphi < 0) dphi += TAU; // always swirl the same way
          const phi = pa + dphi * k, rad = ra + (rg - ra) * k;
          q = a.map((v, m) => v + (g[m] - v) * k);
          q[0] = ox + Math.cos(phi) * rad; q[1] = oy + Math.sin(phi) * rad;
          q[5] = a[5] * (1 - k) + Math.sin(k * Math.PI) * -8;
        }
        o = o + (1 - o) * Math.min(1, k * 2.2);
        z = 300 + Math.round(Math.sin(k * Math.PI) * 50) + g0;
      } else {
        // the rest of the film steps back and fades away
        const out = ease(seg(B, [0, 0.55]));
        q = a.slice(); q[2] -= out * 500;
        o *= 1 - out;
      }
      el.style.transform = `translate3d(${q[0]}px, ${q[1]}px, ${q[2]}px) rotateY(${q[3]}deg) rotateX(${q[4]}deg) rotateZ(${q[5]}deg) scale(${q[6]})`;
      el.style.opacity = o;
      el.style.setProperty('--g', ease(seg(k, [0.6, 1])));
      el.style.zIndex = k > 0 ? z : 100 + Math.round(a[2] / 10);
      el.style.pointerEvents = o > 0.4 ? 'auto' : 'none';
      el.tabIndex = o > 0.4 ? 0 : -1;
    });
    built = B > 0.97;
    caps.forEach((cap, k) => {
      const v = ease(seg(B, [0.7 + k * 0.05, Math.min(1, 0.92 + k * 0.05)]));
      cap.style.opacity = v;
      cap.style.transform = `translateY(${(1 - v) * 12}px)`;
      cap.style.pointerEvents = v > 0.5 ? 'auto' : 'none';
    });
    if (!built) hot(-1);
  };

  if (reduced) { applyWork(1); addEventListener('resize', () => applyWork(1)); }

  /* ---------- one loop for everything ---------- */
  let prev = performance.now();
  const frame = (now) => {
    const dt = Math.min((now - prev) / 1000, 0.05); prev = now;
    if (!reduced) {
      const target = Math.sin(now / 1400) * IDLE_AMP;
      vel += (-STIFFNESS * (angle - target) - DAMPING * vel) * dt;
      angle = Math.max(-25, Math.min(25, angle + vel * dt));
      step(tiltX, dt); step(tiltY, dt);

      // scroll: smoothed progress + a lagging sway from scroll speed
      const raw = sceneProgress();
      const speed = dt > 0 ? (raw - lastRaw) / dt : 0; lastRaw = raw;
      inertiaTarget = clamp(speed * 4, -8, 8);
      for (let i = 0; i < 4; i++) {
        const h = dt / 4;
        prog.v += (-350 * (prog.x - raw) - 70 * prog.v) * h; prog.x += prog.v * h;
        inertia.v += (-150 * (inertia.x - inertiaTarget) - 15 * inertia.v) * h; inertia.x += inertia.v * h;
      }
      if (Math.abs(prog.x - raw) < 0.0005 && Math.abs(prog.v) < 0.001) prog.x = raw;
      applyScene(raw, prog.x);
      const wraw = workProgress();
      for (let i = 0; i < 4; i++) { const hh = dt / 4; wprog.v += (-350 * (wprog.x - wraw) - 70 * wprog.v) * hh; wprog.x += wprog.v * hh; }
      if (Math.abs(wprog.x - wraw) < 0.0005 && Math.abs(wprog.v) < 0.001) wprog.x = wraw;
      applyWork(wprog.x);
    }
    step(flip, dt);
    if (reduced) flip.x = flip.t;
    const rotY = flip.x + tiltY.x;
    swing.style.transform = `rotate(${angle}deg)`;
    turn.style.transform = `rotateY(${rotY}deg) rotateX(${tiltX.x}deg)`;
    const edge = Math.max(0.04, Math.abs(Math.cos(rotY * Math.PI / 180)));
    shadow.style.transform = `translate(${16 + angle * 0.7 - tiltY.x * 0.4}px, ${18 + tiltX.x * 0.6}px) rotate(${angle}deg)`;
    shadow.style.transformOrigin = '44.35% 0';
    shadowCard.style.transform = `scaleX(${edge})`;
    shadowCard.style.opacity = 0.1 + 0.14 * edge;
    const g = `linear-gradient(115deg, transparent ${lightX - 25}%, rgba(255,255,255,.35) ${lightX}%, transparent ${lightX + 25}%)`;
    sheens.forEach((s) => (s.style.backgroundImage = g));
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
// demo only: switch between the three hover ideas
document.querySelectorAll('.hover-switch button').forEach((b) => b.addEventListener('click', () => {
  document.body.dataset.hover = b.dataset.h;
  document.querySelectorAll('.hover-switch button').forEach((x) => x.setAttribute('aria-pressed', x === b));
}));

/* ===== FLOOR 4: Let's Talk entrance (plays once when the floor comes into view) ===== */
(function(){
  const ft=document.getElementById('contact'); if(!ft) return;
  if(!('IntersectionObserver' in window)){ft.classList.add('in');return}
  const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){ft.classList.add('in');io.disconnect()}})},{threshold:.18});
  io.observe(ft);
})();

/* phones: the hero buttons span exactly the width of the word PORTFOLIO */
(function(){
  const t=document.querySelector('.hero-title-word'); if(!t) return;
  const h1=t.parentElement, root=document.documentElement;
  const set=()=>{
    if(innerWidth<768){
      // F: size PORTFOLIO so the word plus its star (which hangs .54em past the O) fill the text column
      root.style.removeProperty('--title-fs');
      const fs=parseFloat(getComputedStyle(h1).fontSize), k=t.getBoundingClientRect().width/fs;
      const avail=h1.parentElement.clientWidth;
      root.style.setProperty('--title-fs', Math.min(72, avail/(k+0.56))+'px');
    } else root.style.removeProperty('--title-fs');
    root.style.setProperty('--title-w', t.getBoundingClientRect().width+'px');
  };
  set(); addEventListener('resize', set); if(document.fonts) document.fonts.ready.then(set);
})();

/* no orphans: join the last two words of every paragraph with a non-breaking space,
   so a single word never sits alone on the last line (works in every browser) */
(function(){
  const els=document.querySelectorAll('p, h2, h3, li, .hero-text');
  els.forEach(el=>{
    if((el.textContent.trim().split(/\s+/).length)<4) return;
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); const nodes=[]; let n;
    while((n=w.nextNode())) nodes.push(n);
    for(let i=nodes.length-1;i>=0;i--){
      const t=nodes[i].nodeValue, trimmed=t.replace(/\s+$/,''), k=trimmed.lastIndexOf(' ');
      if(k>0){ nodes[i].nodeValue=trimmed.slice(0,k)+'\u00A0'+t.slice(k+1); return; }
      if(/\S/.test(trimmed) && trimmed.length>1) return; // a single longer word in its own node: leave it
    }
  });
})();

/* logo hover animation: plays every time the pointer (or keyboard focus) enters the logo */
(function(){
  const link=document.querySelector('.logo-link'); if(!link) return;
  const svg=link.querySelector('.logo-svg');
  const q=new URLSearchParams(location.search).get('logo');
  const mode=['1','2','3','4'].includes(q)?q:'3';
  document.documentElement.dataset.lg=mode;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t=0, hover=false, state='';
  const set=c=>{ svg.classList.remove('lg-'+state); state=c; if(c) svg.classList.add('lg-'+c); };
  const restart=c=>{ set(''); void svg.getBoundingClientRect(); set(c); };
  // 3: one trip at a time; when it ends it checks whether the pointer is still on
  const step=()=>{
    if(state==='go'||state==='back') return; // mid-jump: keep its timer, it calls step() again when it lands
    clearTimeout(t);
    const want=hover?'at':'';
    if(state===want) return;
    if(still){ set(want); return; }
    set(want==='at'?'go':'back');
    t=setTimeout(()=>{ set(want); t=setTimeout(step,120); },1000);
  };
  const enter=()=>{
    hover=true;
    if(mode==='1'){ if(state!=='play'){ restart('play'); clearTimeout(t); t=setTimeout(()=>set(''),1100); } }
    else if(mode==='2'){ set('on'); }
    else if(mode==='3'){ step(); }
    else { if(state!=='blink'){ restart('blink'); clearTimeout(t); t=setTimeout(()=>set(''),560); } }
  };
  const leave=()=>{
    hover=false;
    if(mode==='2') set('off');
    else if(mode==='3') step();
  };
  link.addEventListener('pointerenter',e=>{ if(e.pointerType!=='touch') enter(); });
  link.addEventListener('pointerleave',e=>{ if(e.pointerType!=='touch') leave(); });
  link.addEventListener('focus',enter); link.addEventListener('blur',leave);
  if(mode!=='4'||still) return;
  // 4: the o looks toward the pointer, letters near it lift a little
  const look=svg.querySelector('.look'), star=svg.querySelector('.sx'), ls=[...svg.querySelectorAll('.l')];
  const centers=[52,67.9,84.2,100.8,115,134.3,146.6,159.2,175.2];
  let raf=0, mx=null, my=null;
  const aim=()=>{
    raf=0;
    const r=svg.getBoundingClientRect(); if(!r.width) return;
    const k=182.6/r.width, px=(mx-r.left)*k, py=(my-r.top)*k;
    let a=Math.atan2(py-19.6,px-67.9)*180/Math.PI-45; while(a>90)a-=180; while(a<-90)a+=180;
    look.style.transform='rotate('+a.toFixed(1)+'deg)';
    const dx=px-16.4, dy=py-16.6, m=Math.hypot(dx,dy)||1, f=Math.min(3,m/6);
    star.style.transform='translate('+(dx/m*f).toFixed(2)+'px,'+(dy/m*f).toFixed(2)+'px)';
    ls.forEach((l,i)=>{ const up=py>-12&&py<46?4.5*Math.exp(-Math.pow((px-centers[i])/15,2)):0; l.style.transform=up>.05?'translateY('+(-up).toFixed(2)+'px)':''; });
  };
  addEventListener('pointermove',e=>{ if(e.pointerType==='touch') return; mx=e.clientX; my=e.clientY; if(!raf) raf=requestAnimationFrame(aim); },{passive:true});
})();
