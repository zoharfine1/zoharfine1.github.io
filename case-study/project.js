/* Case study template.
   project.html?p=<slug> loads projects/<slug>.js, which calls CASE({...}) with the content.
   Every section is optional: if the data has no "research", that section is not drawn. */
(() => {
  const $ = (id) => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = $('cs');
  const list = window.PROJECTS || [];
  const slug = (new URLSearchParams(location.search).get('p') || list[0]?.slug || 'smartmove').replace(/[^a-z0-9-]/g, '');

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // text in [brackets] is a placeholder: show it, but mark it so it is easy to spot
  const t = (s) => { const v = String(s ?? ''); return /^\[.*\]$/s.test(v.trim()) ? `<span class="ph">${esc(v.trim().slice(1, -1))}</span>` : esc(v); };
  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  const rt = (v) => esc(v).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const icard = (c, i) => `<li class="ic${c.glow ? ' glow-' + esc(c.glow) : ''} ic-${c.stat && !c.top ? 'statfirst' : c.mid ? 'mid' : c.stat || c.ring ? 'spread' : 'top'}" aria-roledescription="slide"><div class="ic-in"><small>Insight ${i + 1}</small>
      ${c.top ? `<h3>${rt(c.top)}</h3>` : ''}
      ${c.stat ? `<b class="ic-stat">${esc(c.stat)}<i>${esc(c.unit || '%')}</i></b>${c.statLabel ? `<span class="ic-statlabel">${esc(c.statLabel)}</span>` : ''}` : ''}
      ${c.ring ? `<span class="ic-ring" style="--p:${+c.ring}"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="icg${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--ba)"/><stop offset="1" style="stop-color:var(--bb)"/></linearGradient></defs><circle cx="50" cy="50" r="44" class="trk"/><circle cx="50" cy="50" r="44" class="arc" stroke="url(#icg${i})" pathLength="100"/></svg><em>${+c.ring}%</em></span>` : ''}
      ${c.mid ? `<h3 class="ic-mid">${rt(c.mid)}</h3>` : ''}
      ${c.text ? `<p>${rt(c.text)}</p>` : ''}
      </div>${c.glow ? '<span class="ic-glow" aria-hidden="true"></span>' : ''}</li>`;
  const carousel = (c) => `<div class="cs-ins rv" style="--o:3">
      ${c.label ? `<span class="cs-ins-label">${esc(c.label)}</span>` : ''}
      ${c.statement ? `<p class="cs-ins-statement">${rt(c.statement)}</p>` : ''}
      ${c.text ? `<p class="cs-ins-text">${rt(c.text)}</p>` : ''}
      <div class="ic-stage"><div class="ic-viewport" aria-roledescription="carousel" aria-label="Research insights"><ol class="ic-track">${c.cards.map(icard).join('')}${c.cards.map(icard).join('').replace(/<li class="ic/g, '<li aria-hidden="true" class="clone ic')}</ol></div><button type="button" class="ic-arrow prev" aria-label="Previous insight"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><button type="button" class="ic-arrow next" aria-label="Next insight"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
      <div class="ic-dots" role="tablist" aria-label="Choose an insight">${c.cards.map((_, i) => `<button type="button" role="tab" aria-label="Insight ${i + 1}"${i ? '' : ' class="on" aria-selected="true"'}></button>`).join('')}</div>
      ${c.source ? `<p class="cs-ins-source">${rt(c.source)}</p>` : ''}
    </div>`;
  const vid = (src, poster, label) => /\.(svg|webp|png|jpe?g)$/.test(src) ? `<img src="${esc(src)}" alt="${esc(label || '')}" loading="lazy">` : `<video src="${esc(src)}"${poster ? ` poster="${esc(poster)}"` : ''} muted loop playsinline preload="none" aria-label="${esc(label || '')}"></video>`;
  const protos = (pr) => {
    const list = Array.isArray(pr) ? pr : pr ? [pr] : [];
    if (!list.length) return '';
    const btn = (x, i) => `<a class="contact-button ${i ? 'ghost cs-ghost-btn' : 'cs-brand-btn'} rolling-control" href="${esc(x.url || '#')}" ${x.url ? 'target="_blank" rel="noopener"' : 'data-soon'}>${roll(esc(x.label || 'Try the prototype'))}${arrow}</a>`;
    return `<div class="cs-proto rv">${list.map(btn).join('')}</div>`;
  };
  // showcase: one clip at a time in a phone (left), its text in a clickable list (right)
  const figmaEmbed = (u) => 'https://www.figma.com/embed?embed_host=share&url=' + encodeURIComponent(u);
  const film = (f) => `<div class="cs-show cs-film${f.film.wide ? ' wide' : ''} rv" data-rate="${f.film.rate || 1}">
      <div class="cs-show-stage"><div class="cs-clip-frame"><div class="cs-show-item on">${vid(f.film.src, f.film.poster, f.film.label || 'App walkthrough')}</div></div></div>
      <ol class="cs-show-list" role="tablist" aria-label="Chapters">${f.clips.map((c, i) => `<li><button type="button" role="tab" data-at="${c.at || 0}" aria-selected="${i ? 'false' : 'true'}"><small>${esc(c.label || '')}</small>${c.caption ? `<span>${esc(c.caption)}</span>` : ''}<i class="cs-show-bar" aria-hidden="true"></i></button></li>`).join('')}</ol>
    </div>`;
  const showcase = (clips) => `<div class="cs-show rv">
      <div class="cs-show-stage"><div class="cs-clip-frame">${clips.map((c, i) => `<div class="cs-show-item${i ? '' : ' on'}${c.proto || !c.src ? ' is-proto' : ''}">${c.proto
        ? `<div class="cs-proto-embed" data-src="${esc(figmaEmbed(c.proto))}"><span>Loading the prototype…</span></div>`
        : c.src ? vid(c.src, c.poster, c.label).replace(' loop ', ' ') : `<div class="cs-show-ph"><span>Video coming soon</span></div>`}</div>`).join('')}</div></div>
      <ol class="cs-show-list" role="tablist" aria-label="App screens">${clips.map((c, i) => `<li><button type="button" role="tab" aria-selected="${i ? 'false' : 'true'}"${c.proto || !c.src ? ' class="is-proto"' : ''}><small>${esc(c.label || '')}</small>${c.caption ? `<span>${esc(c.caption)}</span>` : ''}<i class="cs-show-bar" aria-hidden="true"></i></button>${c.proto ? `<a class="cs-show-open" href="${esc(c.proto)}" target="_blank" rel="noopener">Open full screen ↗</a>` : ''}</li>`).join('')}</ol>
    </div>`;
  const roll = (label) => `<span class="rolling-text"><span>${label}</span><span aria-hidden="true">${label}</span></span>`;
  const toast = (msg) => {
    const el = $('soon-toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200);
  };

  /* ---------- section builders ---------- */
  let n = 0; const index = [];
  const head = (id, label, title) => {
    n += 1; const num = String(n).padStart(2, '0'); index.push({ id, num, label });
    return `<div class="cs-head rv"><span class="cs-label">${label}</span></div>
      <h2 class="cs-h2 rv" style="--o:1">${t(title)}</h2>`;
  };

  const hero = (d, k) => `
    <section class="cs-hero" id="top">
      <a class="cs-back rolling-control enter" style="--d:0" href="../index.html#work"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>${roll('All projects')}</a>
      <h1 class="cs-title font-wide text-glow enter" style="--d:2">${esc(d.name)}<img src="img/star.svg" alt="" class="cs-title-star"></h1>
      <p class="cs-lead enter" style="--d:3">${t(d.oneLiner)}</p>
      ${d.disclaimer ? `<p class="cs-note enter" style="--d:3">${rt(d.disclaimer)}</p>` : ''}
      <div class="cs-hero-card enter" style="--d:4">
        <div class="cs-hero-info">
          ${d.hero?.logo ? `<img class="cs-hero-logo" src="${esc(d.hero.logo)}" alt="${esc(d.name)} logo">` : ''}
          ${d.meta ? `<dl class="cs-meta">${d.meta.map((m, i) => `<div class="enter" style="--d:${6 + i}"><dt>${esc(m.label)}</dt><dd>${t(m.value)}</dd></div>`).join('')}</dl>` : ''}
        </div>
        <img class="cs-hero-star" src="img/star.svg" alt="" aria-hidden="true">
        ${d.hero?.image ? `<img class="cs-hero-img${d.hero.wide ? ' wide' : ''}${d.hero.hand ? ' hand' : ''}" data-par="${d.hero.wide ? '-0.05' : '-0.12'}" src="${esc(d.hero.image)}" alt="${esc(d.hero.alt || d.name)}">` : ''}
      </div>
    </section>`;

  const overview = (o) => `
    <section class="cs-sec" id="overview">
      ${head('overview', 'Overview', o.title)}
      <div class="cs-cards3">
        ${[['The challenge', o.challenge], ['The solution', o.solution], ['My role', o.role]].map(([h, v], i) => `
          <article class="cs-card rv" style="--o:${i + 2}"><h3>${h}</h3><p>${t(v)}</p></article>`).join('')}
      </div>
      ${o.film && o.clips ? film(o) : ''}
    </section>`;

  // phones: the diagram opens alone in a full-screen popup (pinch to zoom, drag to move)
  const flowDlg = (m, id) => `
        <dialog class="cs-flow" id="${id}-dlg" aria-label="${esc(m.panAlt || m.label || 'Diagram')}">
          <div class="cs-flow-stage" tabindex="0"><img src="${esc(m.pan)}" alt="${esc(m.panAlt || '')}" loading="lazy" draggable="false"></div>
          <button type="button" class="cs-flow-x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        </dialog>`;

  const more = (m, id) => m ? `
      <div class="cs-more rv">
        <button class="cs-more-btn" type="button" aria-expanded="false" aria-controls="${id}"${m.panPopup && m.pan ? ` data-pop="${id}-dlg"` : ''}><span>${esc(m.label || 'Read more')}</span><i aria-hidden="true"></i></button>
        <div class="cs-more-body" id="${id}"><div>
          ${m.text ? `<p${m.personaFace ? ' class="cs-persona-intro"' : ''}>${m.personaFace ? `<img class="cs-persona-face" src="${esc(m.personaFace)}" alt="" loading="lazy">` : ''}${m.personaFace ? `<span>${t(m.text)}</span>` : t(m.text)}</p>` : ''}
          ${m.persona ? `<div class="cs-persona"><img src="${esc(m.persona)}" alt="${esc(m.personaAlt || '')}" loading="lazy"><div class="cs-persona-cards">${(m.lists || []).map((l) => `<div><h4>${esc(l.title)}</h4><ul>${l.items.map((x) => `<li>${t(x)}</li>`).join('')}</ul></div>`).join('')}</div></div>` : ''}
          ${m.lists && !m.persona ? `<div class="cs-more-lists">${m.lists.map((l) => `<div><h4>${esc(l.title)}</h4><ul>${l.items.map((x) => `<li>${t(x)}</li>`).join('')}</ul></div>`).join('')}</div>` : ''}
          ${m.pan ? `<div class="cs-pan-wrap"><div class="cs-pan${m.panHeight ? ' free' : ''}${m.panZoom ? ' zoomable' : ''}" tabindex="0" role="region" aria-label="${esc(m.panAlt || 'Scrollable diagram')}" style="--ratio:${m.panRatio || '1320/765'}${m.panHeight ? `;--ph:${+m.panHeight}px` : ''}"><img src="${esc(m.pan)}" alt="${esc(m.panAlt || '')}" loading="lazy" draggable="false"></div>${m.panZoom ? `<div class="cs-zoom" role="toolbar" aria-label="Zoom"><button type="button" data-z="out" aria-label="Zoom out">&minus;</button><output aria-live="polite">100%</output><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="fs" class="cs-zoom-fs" aria-label="Full screen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>` : ''}</div><p class="cs-pan-hint">${m.panZoom ? '<span class="h-hover">Drag to explore. Double-click or use + to zoom in</span><span class="h-touch">Drag sideways to explore. Tap + to zoom in</span>' : m.panHeight ? 'Drag to explore the full flow' : 'Drag sideways to follow the full flow'}</p>` : ''}
          ${m.images ? `<div class="cs-more-grid">${m.images.map((s) => /\.(webp|png|jpe?g|svg|gif)$/i.test(s) ? `<img src="${esc(s)}" alt="" loading="lazy">` : `<div class="cs-ph-box">${t(s)}</div>`).join('')}</div>` : ''}
        </div></div>${m.panPopup && m.pan ? flowDlg(m, id) : ''}
      </div>` : '';

  const research = (r) => `
    <section class="cs-sec" id="research">
      ${head('research', r.label || 'Research', r.title)}
      <div class="cs-split">
        ${r.text ? `<div class="cs-texts">${[].concat(r.text).map((x, i) => `<p class="cs-text rv${i ? ' cs-text-sum' : ''}" style="--o:${i + 2}">${rt(x)}</p>`).join('')}</div>` : ''}
        ${r.carousel ? carousel(r.carousel) : ''}
        <ol class="cs-insights">${(r.insights || []).map((s, i) => typeof s === 'string'
          ? `<li class="rv" style="--o:${i + 2}"><p>${t(s)}</p></li>`
          : `<li class="rv rich" style="--o:${i + 2}"><div>${s.stat ? `<b class="font-wide">${esc(s.stat)}</b>` : ''}<h3>${t(s.title)}</h3>${s.text ? `<p>${t(s.text)}</p>` : ''}</div></li>`).join('')}</ol>
      ${r.video ? `<figure class="cs-wide-video rv" style="aspect-ratio:${r.videoRatio || '16/9'}">${vid(r.video, r.videoPoster, r.videoAlt)}</figure>` : ''}
      ${r.source ? `<p class="cs-source rv">${esc(r.source)}</p>` : ''}
      </div>
      ${more(r.more, 'more-research')}
    </section>`;

  const process = (p) => `
    <section class="cs-sec" id="process">
      ${head('process', p.label || 'Process', p.title)}
      <p class="cs-text rv" style="--o:2">${t(p.text)}</p>
      ${p.steps ? (typeof p.steps[0] === 'string'
        ? `<ol class="cs-steps">${p.steps.map((s, i) => `<li class="rv" style="--o:${i + 2}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(s)}</li>`).join('')}</ol>`
        : `<ol class="cs-phases">${p.steps.map((s, i) => `<li class="rv" style="--o:${i + 2}"><h3>${esc(s.title)}</h3><ul>${(s.items || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ol>`) : ''}
      ${p.stages ? `<ol class="cs-stages">${p.stages.map((s, i) => `<li class="rv" style="--o:${i + 2}"><img src="${esc(s.src)}" alt="${esc(s.alt || '')}" loading="lazy"><h3>${esc(s.title)}</h3><p>${t(s.text)}</p></li>`).join('')}</ol>` : ''}
      ${p.compareTitle ? `<div class="cs-compare"><div class="cs-compare-text rv"><h3>${t(p.compareTitle)}</h3><p>${t(p.compareText)}</p></div><div>` : ''}
      ${p.screens && p.reveal ? `<div class="uxs-grid${p.screens.length > 3 ? ' four' : ''}${p.web ? ' web' : ''}"${p.web ? ` style="--n:${p.screens.length}"` : ''}>${p.screens.map((x, i) => `<figure class="uxs rv" style="--o:${i + 3}" tabindex="0" aria-label="${esc(x.name)}: wireframe, hover or tap to see the final UI"><div class="uxs-frame"><img class="uxs-ui" src="${esc(x.after.src)}" alt="${esc(x.name)} final UI" loading="lazy" draggable="false"><img class="uxs-ux" src="${esc(x.before.src)}" alt="${esc(x.name)} wireframe" loading="lazy" draggable="false"></div><figcaption><b>${esc(x.name)}</b><span class="uxs-state"><i>UX</i><i>UI</i></span></figcaption></figure>`).join('')}</div>` : ''}
      ${p.screens ? (p.before = p.screens[0].before, p.after = p.screens[0].after, p.mOnly = p.reveal ? ' only-m' : '', `<div class="ba-tabs rv${p.mOnly}" role="tablist" aria-label="Choose a screen">${p.screens.map((x, i) => `<button type="button" role="tab" aria-selected="${!i}" class="${i ? '' : 'on'}" data-b="${esc(x.before.src)}" data-a="${esc(x.after.src)}">${esc(x.name)}</button>`).join('')}</div>`) : ''}
      ${p.before && p.after ? `
      <div class="ba rv${p.phone ? ' phone' : ''}${p.web ? ' web' : ''}${p.page ? ' page' : ''}${p.mOnly || ''}" style="--o:3" id="ba">
        <img class="ba-after" src="${esc(p.after.src)}" alt="${esc(p.after.label)}" loading="lazy" draggable="false">
        <div class="ba-before${p.before.placeholder ? ' is-ph' : ''}"><img src="${esc(p.before.src)}" alt="${esc(p.before.label)}" loading="lazy" draggable="false"></div>
        <span class="ba-tag l">${esc(p.before.label)}</span><span class="ba-tag r">${esc(p.after.label)}</span>
        <div class="ba-handle" role="slider" tabindex="0" aria-label="Compare wireframe and final design" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>
      </div>
      <p class="ba-hint rv${p.mOnly || ''}" style="--o:4">Drag to compare</p>` : ''}
      ${p.compareTitle ? '</div></div>' : ''}
      ${more(p.more, 'more-process')}
    </section>`;

  const branding = (b) => `
    <section class="cs-sec" id="branding">
      ${head('branding', b.label || 'Branding', b.title)}
      <p class="cs-text rv" style="--o:2">${t(b.text)}</p>
      ${b.image ? `<figure class="cs-brand-story rv" style="--o:3"><img src="${esc(b.image)}" alt="${esc(b.imageAlt || '')}" loading="lazy"></figure>` : ''}
      ${b.videos ? `<div class="cs-brand-videos">${b.videos.map((x, i) => `<figure class="cs-brand-video${x.wide ? ' wide' : ''} rv" style="--o:${i + 3};${x.ratio ? `aspect-ratio:${esc(x.ratio)};` : ''}background:${esc(x.bg || 'transparent')}">${vid(x.src, x.poster, x.alt)}</figure>`).join('')}</div>` : ''}
      <div class="cs-brand${b.logo ? '' : ' no-logo'}">
        ${b.logo ? `<div class="cs-logo-card rv${b.logoOn === 'light' ? ' light' : ''}${b.logoFull ? ' full' : ''}" style="--o:2"><img src="${esc(b.logo)}" alt="${esc(window.__case.name)} logo" loading="lazy"><span>Logo</span></div>` : ''}
        ${b.colors ? `<div class="cs-swatches rv" style="--o:3">${b.colors.map((c, i) => `<div class="sw${c.gradient ? ' grad' : ''}" style="--c:${c.gradient ? `linear-gradient(135deg,${c.gradient.map(esc).join(',')})` : esc(c.hex)};--i:${i}"><i></i><b>${esc(c.gradient ? c.gradient.join(' → ') : c.hex)}</b><small>${t(c.name)}</small></div>`).join('')}</div>` : ''}
        ${b.fonts ? `<div class="cs-type rv" style="--o:4">${b.fonts.map((f) => `<div><span class="aa"${f.family ? ` style="font-family:${f.stack ? esc(f.stack) + ',' : ''}'${esc(f.family)}',sans-serif;font-stretch:100%;font-weight:${+f.weight || 500}"` : ''}>Aa</span><b>${t(f.name)}</b><small>${esc(f.role)}</small></div>`).join('')}</div>` : ''}
      </div>
      ${b.applied ? `<div class="cs-applied">${b.applied.map((x, i) => `<figure class="rv${x.wide ? ' wide' : ''}" style="--o:${i + 2}"><img src="${esc(x.src)}" alt="${esc(x.alt || '')}" loading="lazy">${x.caption ? `<figcaption>${t(x.caption)}</figcaption>` : ''}</figure>`).join('')}</div>` : ''}
    </section>`;

  const final = (f) => `
    <section class="cs-sec" id="final">
      ${head('final', 'Final design', f.title)}
      <p class="cs-text rv" style="--o:2">${t(f.text)}</p>
      ${f.lead ? `<figure class="cs-lead rv" style="--o:2"><img src="${esc(f.lead)}" alt="${esc(f.leadAlt || '')}" loading="lazy">${f.leadCaption ? `<figcaption>${f.leadLabel ? `<small>${esc(f.leadLabel)}</small>` : ''}${t(f.leadCaption)}</figcaption>` : ''}</figure>` : ''}
      ${f.clips && f.film ? film(f) : f.clips && f.showcase ? showcase(f.clips) : ''}
      ${f.clips && !f.showcase ? `<div class="cs-clips">${f.clips.map((c, i) => `<figure class="cs-clip rv" style="--o:${i + 2}"><div class="cs-clip-frame">${vid(c.src, c.poster, c.label)}</div>${c.label || c.caption ? `<figcaption>${c.label ? `<small>${esc(c.label)}</small>` : ''}${c.caption ? t(c.caption) : ''}</figcaption>` : ''}</figure>`).join('')}</div>` : ''}
      ${f.mosaic ? `<div class="cs-mosaic rv" style="--cols:${Math.max(2, Math.ceil(f.mosaic.length / 2))}">${[...Array(Math.max(2, Math.ceil(f.mosaic.length / 2))).keys()].map((c) => `<div class="cs-mosaic-col${c % 2 ? ' flip' : ''}">${(f.mosaic.length < 3 ? f.mosaic.slice(c, c + 1) : f.mosaic.slice(c * 2, c * 2 + 2)).map((g, k) => g && g.src
        ? `<figure class="${(c % 2 === 0) === (k === 0) ? 'tall' : 'short'}"${g.bg ? ` style="background:${esc(g.bg)}"` : ''}><img src="${esc(g.src)}" alt="${esc(g.alt || '')}" loading="lazy" style="object-position:${esc(g.pos || '50% 50%')}${g.fit ? `;object-fit:${esc(g.fit)}` : ''}"></figure>`
        : `<figure class="ph ${(c % 2 === 0) === (k === 0) ? 'tall' : 'short'}"><span>Image coming soon</span></figure>`).join('')}</div>`).join('')}</div>` : ''}
      ${f.board ? `<div class="cs-board">${f.board.map((row) => `<div class="cs-board-row rv">${row.map((g) => `<figure${g.post ? ' class="post"' : ''} style="--r:${g.r}">${g.post ? `<div class="post-top"><i><img src="${esc(g.avatar)}" alt=""></i><span>${esc(g.post)}</span></div>` : ''}<img src="${esc(g.src)}" alt="${esc(g.alt || '')}" loading="lazy" style="object-position:${esc(g.pos || '50% 50%')}"></figure>`).join('')}</div>`).join('')}</div>` : ''}
      <div class="cs-gallery">${(f.gallery || []).map((g, i) => `<figure class="rv${g.wide ? ' wide' : ''}${g.caption ? ' has-cap' : ''}" style="--o:${(i % 2) + 2}"><div class="ph-img"><img src="${esc(g.src)}" alt="${esc(g.alt || '')}" loading="lazy"></div>${g.caption || g.label ? `<figcaption>${g.label ? `<small>${esc(g.label)}</small>` : ''}${g.caption ? t(g.caption) : ''}</figcaption>` : ''}</figure>`).join('')}</div>
      ${protos(f.prototype)}
    </section>`;

  const results = (r) => `
    <section class="cs-sec" id="results">
      ${head('results', r.label || 'Results', r.title)}
      ${r.stats ? `<div class="cs-stats">${r.stats.map((s, i) => `<div class="rv" style="--o:${i + 2}"><b class="font-wide"><span data-count="${+s.value || 0}">0</span>${esc(s.suffix || '')}</b><p>${t(s.label)}</p></div>`).join('')}</div>` : ''}
      ${r.learnings ? `<div class="cs-learn rv${typeof r.learnings[0] === 'object' ? ' rich' : ''}" style="--o:2">${r.boxTitle === '' ? '' : `<h3>${esc(r.boxTitle || 'What I learned')}</h3>`}<ul>${r.learnings.map((l) => typeof l === 'object' ? `<li><b>${esc(l.title)}</b>${t(l.text)}</li>` : `<li>${t(l)}</li>`).join('')}</ul></div>` : ''}
    </section>`;

  // more projects: every other project, in home-page order starting after this one; hover = brand fill + logo (like the home grid)
  const next = (k) => {
    if (list.length < 2) return '';
    const more = list.slice(k + 1).concat(list.slice(0, k));
    return `<section class="cs-others-wrap"><h2 class="cs-h2 cs-others-h rv">More projects</h2><div class="cs-others">${more.map((p, i) => `<a class="cs-others-card rv" style="--o:${i + 1};--brand:${esc(p.hover || p.brand[0])}" href="${p.ready ? `project.html?p=${esc(p.slug)}` : '#'}"${p.ready ? '' : ` data-coming="${esc(p.name)}"`}>
      <span class="cs-others-img">${p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy">` : ''}<span class="cs-others-fill" aria-hidden="true"></span>${p.logo ? `<img class="cs-others-logo ${esc(p.logoClass || '')}" src="${esc(p.logo)}" alt="" aria-hidden="true">` : ''}</span>
      <span class="cs-others-row"><span><span class="cs-others-name font-wide">${esc(p.name)}</span><span class="cs-others-tags">${esc(p.tags)}</span></span><span class="cs-others-arrow">${arrow}</span></span>
    </a>`).join('')}</div></section>`;
  };

  /* ---------- render ---------- */
  window.CASE = (d) => {
    window.__case = d;
    const k = Math.max(0, list.findIndex((p) => p.slug === d.slug));
    const b = d.brand || {};
    const s = document.documentElement.style;
    s.setProperty('--ba', b.a || '#2E33CF'); s.setProperty('--bb', b.b || b.a || '#2E33CF');
    if (b.cards) { s.setProperty('--ic-strong', b.cards.strong); s.setProperty('--ic-glow', b.cards.glow); s.setProperty('--ic-font', b.cards.font); } // insight cards in this project's colours
    s.setProperty('--bacc', b.accent || b.b || '#2E33CF'); s.setProperty('--bink', b.ink || '#fff');
    document.title = `${d.name} · Case study · Zohar Fine`;
    const fams = (d.branding?.fonts || []).map((f) => f.family).filter(Boolean);
    if (fams.length) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + [...new Set(fams)].map((f) => 'family=' + encodeURIComponent(f) + ':wght@400;500;600;700').join('&') + '&display=swap'; document.head.appendChild(l); }

    const body = (d.overview ? overview(d.overview) : '')
      + (d.research ? research(d.research) : '')
      + (d.process ? process(d.process) : '')
      + (d.branding ? branding(d.branding) : '')
      + (d.final ? final(d.final) : '')
      + (d.results ? results(d.results) : '');
    // from Overview on the page splits: a sticky index on the left quarter, the story on the right
    const nav = `<nav class="cs-index" id="cs-index" aria-label="On this page"><p class="cs-index-k"><a href="#top" title="Back to top">${esc(d.name)}</a></p><ol>${index.map((i) => `<li><a href="#${i.id}" data-id="${i.id}"><span class="l">${i.label}</span></a></li>`).join('')}</ol></nav>`;
    root.innerHTML = hero(d, k)
      + (body ? `<div class="cs-body" id="cs-body"><aside class="cs-aside">${nav}</aside><div class="cs-main">${body}</div></div>` : '')
      + next(k);
    wire();
    foldSections();
  };

  const script = document.createElement('script');
  script.src = `projects/${slug}.js?v=${document.querySelector('script[src^="project.js"]')?.src.split('v=')[1] || ''}`;
  script.onerror = () => { root.innerHTML = `<section class="cs-hero"><a class="cs-back" href="../index.html#work">← All projects</a><h1 class="cs-title font-wide">Not found</h1><p class="cs-lead">This project page does not exist yet.</p></section>`; };
  document.body.appendChild(script);

  /* ---------- phones: sections fold under their titles ----------
     Overview never folds. KEEP: that part of a section stays visible, and a pill under it opens the rest. */
  const KEEP = { branding: { sel: '.cs-brand-videos', label: 'More about the brand' } };
  function foldSections() {
    if (!matchMedia('(max-width:759px)').matches) return;
    root.querySelectorAll('.cs-body .cs-sec:not(#overview)').forEach((s) => {
      const head = s.querySelector('.cs-head'), h2 = s.querySelector('.cs-h2');
      const top = document.createElement('div'), body = document.createElement('div'), inner = document.createElement('div');
      top.className = 'fold-top'; body.className = 'fold-body'; body.id = 'fold-' + s.id;
      const k = !window.__case[s.id]?.foldAll && KEEP[s.id], kept = k && s.querySelector(k.sel);
      const rest = [...s.children].filter((x) => x !== head && x !== h2 && x !== kept);
      top.append(head, h2);
      const btn = document.createElement('button');
      btn.type = 'button'; btn.setAttribute('aria-controls', body.id);
      if (kept) { btn.className = 'cs-more-btn fold-pill'; btn.innerHTML = `<span>${k.label}</span><i aria-hidden="true"></i>`; }
      else { btn.className = 'fold-btn'; btn.setAttribute('aria-label', head.textContent.trim()); top.append(btn); }
      const close = document.createElement('button');
      close.type = 'button'; close.className = 'fold-close'; close.textContent = 'Close ' + head.textContent.trim().toLowerCase();
      inner.append(...rest, close); body.append(inner);
      s.classList.add('fold'); s.append(top);
      if (kept) { s.classList.add('has-kept'); s.append(kept, btn); }
      let timer;
      const set = (on) => {
        clearTimeout(timer); s.classList.remove('done');
        s.classList.toggle('open', on); btn.setAttribute('aria-expanded', on);
        if (on) timer = setTimeout(() => s.classList.add('done'), 600);
        dispatchEvent(new Event('scroll'));
      };
      s.append(body);
      (kept ? btn : top).addEventListener('click', () => set(!s.classList.contains('open')));
      close.addEventListener('click', () => { set(false); const y = (kept ? btn.getBoundingClientRect().top - innerHeight / 2 : top.getBoundingClientRect().top - 70) + scrollY; scrollTo({ top: y, behavior: 'instant' }); btn.focus({ preventScroll: true }); });
      set(false);
    });
  }

  /* ---------- behaviour ---------- */
  function wire() {
    // header, menu
    const trigger = $('menu-trigger'), menu = $('mobile-menu'), overlay = $('menu-overlay');
    const close = () => { document.body.classList.remove('menu-open'); trigger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); };
    trigger.addEventListener('click', () => { document.body.classList.add('menu-open'); trigger.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false'); $('menu-close').focus(); });
    $('menu-close').addEventListener('click', close); overlay.addEventListener('click', close);
    addEventListener('keydown', (e) => e.key === 'Escape' && close());
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    root.querySelector('.cs-index-k a')?.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
    document.querySelectorAll('a[href="#contact"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); close(); $('contact').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }));
    document.querySelectorAll('[data-coming]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); toast(a.dataset.coming + ': full case study coming soon ✦'); }));
    document.querySelectorAll('[data-soon]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); toast('Prototype link coming soon ✦'); }));
    // CV links: the modal lives on the home page, here they just open the PDF

    // long project names: shrink the title until it (and its star) fits the column
    const title = root.querySelector('.cs-title');
    const fit = () => {
      if (!title) return; title.style.fontSize = '';
      const room = root.querySelector('.cs-hero').clientWidth * 0.9;
      const w = title.scrollWidth; if (w > room) title.style.fontSize = parseFloat(getComputedStyle(title).fontSize) * room / w + 'px';
    };
    fit(); addEventListener('resize', fit); document.fonts?.ready.then(fit);

    // hero entrance waits for the hero image
    const heroImg = root.querySelector('.cs-hero-img');
    const go = () => document.body.classList.add('cs-ready');
    if (!heroImg || heroImg.complete) requestAnimationFrame(go); else { heroImg.addEventListener('load', go); heroImg.addEventListener('error', go); setTimeout(go, 2500); }

    // reveal on scroll
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      if (e.target.classList.contains('cs-head')) rollNum(e.target.querySelector('.cs-num'));
      if (e.target.id === 'ba') nudge();
    }), { rootMargin: '0px 0px -12% 0px' });
    root.querySelectorAll('.rv').forEach((el) => io.observe(el));
    const ft = $('contact');
    new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { ft.classList.add('in'); o.disconnect(); } }), { threshold: .25 }).observe(ft);

    // read more
    const phoneQ = matchMedia('(max-width: 759px)');
    root.querySelectorAll('.cs-more-btn').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.pop && phoneQ.matches) return;
      const open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', open); b.parentElement.classList.toggle('open', open);
    }));

    // before / after slider
    const ba = $('ba');
    let setX = () => {};
    if (ba) {
      const handle = ba.querySelector('.ba-handle');
      setX = (x) => { x = Math.max(0, Math.min(100, x)); ba.style.setProperty('--x', x + '%'); handle.setAttribute('aria-valuenow', Math.round(x)); ba.dataset.x = x; };
      setX(50);
      let drag = false;
      const at = (e) => { const r = ba.getBoundingClientRect(); setX(((e.clientX - r.left) / r.width) * 100); };
      ba.addEventListener('pointerdown', (e) => { drag = true; ba.classList.add('dragging'); ba.setPointerCapture(e.pointerId); at(e); });
      ba.addEventListener('pointermove', (e) => drag && at(e));
      const up = () => { drag = false; ba.classList.remove('dragging'); };
      ba.addEventListener('pointerup', up); ba.addEventListener('pointercancel', up);
      handle.addEventListener('keydown', (e) => {
        const step = e.shiftKey ? 10 : 2, x = +ba.dataset.x;
        if (e.key === 'ArrowLeft') { setX(x - step); e.preventDefault(); }
        if (e.key === 'ArrowRight') { setX(x + step); e.preventDefault(); }
      });
    }
    // research insight carousel: one card step every 3.2s, endless loop, pauses on hover / when off screen
    document.querySelectorAll('.ic-viewport').forEach((vp) => {
      const track = vp.querySelector('.ic-track'), n = track.children.length / 2;
      let i = 0, timer = null, onScreen = false, hover = false;
      const step = () => { const c = track.children[0]; return c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0); };
      const dots = vp.closest('.cs-ins').querySelectorAll('.ic-dots button');
      const go = (k, anim = true) => { i = k; track.style.transition = anim ? '' : 'none'; track.style.transform = `translateX(${-i * step()}px)`; dots.forEach((d, j) => { const on = j === i % n; d.classList.toggle('on', on); d.setAttribute('aria-selected', on); }); };
      dots.forEach((d, j) => d.addEventListener('click', () => { if (i >= n) go(i - n, false), track.offsetWidth; go(j); run(); }));
      const prev = () => { if (i <= 0) { go(n, false); track.offsetWidth; } go(i - 1); };
      const stage = vp.parentElement;
      stage.querySelector('.ic-arrow.prev')?.addEventListener('click', () => { prev(); run(); });
      stage.querySelector('.ic-arrow.next')?.addEventListener('click', () => { next(); run(); });
      // swipe sideways (touch / pen)
      let sx = null, sy = 0;
      vp.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; sx = e.clientX; sy = e.clientY; }, { passive: true });
      vp.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); run(); } }, { passive: true });
      vp.addEventListener('pointercancel', () => { sx = null; });
      track.addEventListener('transitionend', () => { if (i >= n) { go(i - n, false); track.offsetWidth; track.style.transition = ''; } });
      const next = () => { if (i >= n) { go(i - n, false); track.offsetWidth; } go(i + 1); };
      const still = () => { const all = n <= Math.floor((vp.clientWidth + 20) / step()); vp.closest('.cs-ins').classList.toggle('all-in', all); if (all && i) go(0, false); return all; }; // every card already visible: nothing to slide
      const run = () => { clearInterval(timer); timer = null; if (still()) return; if (onScreen && !hover && !reduced && !document.hidden) timer = setInterval(next, 3200); };
      document.addEventListener('visibilitychange', run);
      vp.addEventListener('mouseenter', () => { hover = true; run(); });
      vp.addEventListener('mouseleave', () => { hover = false; run(); });
      addEventListener('resize', () => { go(i, false); run(); });
      if ('IntersectionObserver' in window) new IntersectionObserver((es) => es.forEach((e) => { onScreen = e.isIntersecting; vp.classList.toggle('live', onScreen); run(); }), { threshold: .3 }).observe(vp);
    });
    // popup diagram viewer: drag to move, pinch / wheel / buttons to zoom
    root.querySelectorAll('.cs-more-btn[data-pop]').forEach((btn) => {
      const dlg = document.getElementById(btn.dataset.pop); if (!dlg) return;
      const st = dlg.querySelector('.cs-flow-stage'), img = st.querySelector('img');
      let s = 1, x = 0, y = 0, base = 1, ready = false;
      const pts = new Map(); let last = null;
      const W = () => st.clientWidth, H = () => st.clientHeight, iw = () => img.naturalWidth, ih = () => img.naturalHeight;
      const lo = () => Math.min(W() / iw(), H() / ih()), hi = () => Math.max(base * 4, 1.2);
      const clamp = () => {
        const w = iw() * s, h = ih() * s;
        x = w <= W() ? (W() - w) / 2 : Math.min(0, Math.max(W() - w, x));
        y = h <= H() ? (H() - h) / 2 : Math.min(0, Math.max(H() - h, y));
      };
      const draw = () => { clamp(); img.style.transform = `translate(${x}px,${y}px) scale(${s})`; };
      const zoomAt = (k, cx = W() / 2, cy = H() / 2) => { const n = Math.min(hi(), Math.max(lo(), s * k)); x = cx - (cx - x) * n / s; y = cy - (cy - y) * n / s; s = n; draw(); };
      const fit = () => { if (!iw()) return; base = Math.max(lo(), H() / ih()); s = base; x = 0; y = 0; draw(); };
      const open = () => {
        dlg.showModal(); document.documentElement.classList.add('flow-open');
        if (img.complete && iw()) fit(); else img.addEventListener('load', fit, { once: true });
        st.focus({ preventScroll: true });
      };
      btn.addEventListener('click', () => { if (phoneQ.matches) open(); });
      const close = () => dlg.close();
      dlg.addEventListener('close', () => document.documentElement.classList.remove('flow-open'));
      dlg.querySelector('.cs-flow-x').addEventListener('click', close);
      dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
      addEventListener('resize', () => { if (dlg.open) { if (phoneQ.matches) fit(); else close(); } });
      const rel = (e) => { const r = st.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const pinch = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; };
      st.addEventListener('pointerdown', (e) => { try { st.setPointerCapture(e.pointerId); } catch (_) {} pts.set(e.pointerId, rel(e)); last = pts.size === 2 ? pinch() : null; st.classList.add('grabbing'); });
      st.addEventListener('pointermove', (e) => {
        if (!pts.has(e.pointerId)) return;
        const prev = pts.get(e.pointerId), now = rel(e); pts.set(e.pointerId, now);
        if (pts.size === 1) { x += now[0] - prev[0]; y += now[1] - prev[1]; draw(); }
        else if (pts.size === 2) { const p = pinch(); if (last) { x += p.m[0] - last.m[0]; y += p.m[1] - last.m[1]; zoomAt(p.d / last.d, p.m[0], p.m[1]); } last = p; }
      });
      const up = (e) => { pts.delete(e.pointerId); last = pts.size === 2 ? pinch() : null; if (!pts.size) st.classList.remove('grabbing'); };
      st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
      st.addEventListener('wheel', (e) => { e.preventDefault(); const [cx, cy] = rel(e); if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.shiftKey) zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), cx, cy); else { x -= e.deltaX || e.deltaY; draw(); } }, { passive: false });
      st.addEventListener('dblclick', (e) => { const [cx, cy] = rel(e); if (s >= hi() * .99) fit(); else zoomAt(2, cx, cy); });
      st.addEventListener('keydown', (e) => { const k = e.key; if (k === '+' || k === '=') zoomAt(1.5); else if (k === '-') zoomAt(1 / 1.5); else if (k.startsWith('Arrow')) { e.preventDefault(); x += k === 'ArrowLeft' ? 60 : k === 'ArrowRight' ? -60 : 0; y += k === 'ArrowUp' ? 60 : k === 'ArrowDown' ? -60 : 0; draw(); } });
    });

    // drag-to-pan diagrams (mouse drag; touch scrolls natively)
    document.querySelectorAll('.cs-pan').forEach((el) => {
      let x0 = 0, s0 = 0, y0 = 0, t0 = 0, down = false;
      el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; x0 = e.clientX; s0 = el.scrollLeft; y0 = e.clientY; t0 = el.scrollTop; el.classList.add('grabbing'); el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', (e) => { if (down) { el.scrollLeft = s0 - (e.clientX - x0); el.scrollTop = t0 - (e.clientY - y0); } });
      const up = () => { down = false; el.classList.remove('grabbing'); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      const edge = () => { el.classList.toggle('at-end', el.scrollLeft + el.clientWidth >= el.scrollWidth - 4); el.classList.toggle('at-start', el.scrollLeft <= 4); };
      el.addEventListener('scroll', edge, { passive: true }); edge();
      el.querySelector('img').addEventListener('load', edge);
      // zoom: buttons, double-click, ctrl/cmd + wheel; keeps the point under the cursor in place
      const bar = el.parentElement.querySelector('.cs-zoom');
      if (!bar) return;
      const Z = [1, 1.5, 2, 3, 4], out = bar.querySelector('output');
      let zi = 0;
      const setZ = (k, cx = el.clientWidth / 2, cy = el.clientHeight / 2) => {
        k = Math.max(0, Math.min(Z.length - 1, k)); if (k === zi) return;
        const fx = (el.scrollLeft + cx) / el.scrollWidth, fy = (el.scrollTop + cy) / el.scrollHeight;
        zi = k; el.style.setProperty('--z', Z[k]); el.classList.toggle('zoomed', k > 0);
        el.scrollLeft = fx * el.scrollWidth - cx; el.scrollTop = fy * el.scrollHeight - cy;
        out.textContent = Math.round(Z[k] * 100) + '%';
        bar.querySelector('[data-z="out"]').disabled = k === 0; bar.querySelector('[data-z="in"]').disabled = k === Z.length - 1; edge();
      };
      bar.querySelector('[data-z="out"]').disabled = true;
      bar.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.z === 'in') setZ(zi + 1); else if (b.dataset.z === 'out') setZ(zi - 1);
        else { const w = el.parentElement; if (document.fullscreenElement) document.exitFullscreen(); else if (w.requestFullscreen) w.requestFullscreen(); }
      });
      if (!document.fullscreenEnabled) bar.querySelector('.cs-zoom-fs').hidden = true;
      el.addEventListener('dblclick', (e) => { const r = el.getBoundingClientRect(); setZ(zi === Z.length - 1 ? 0 : zi + 1, e.clientX - r.left, e.clientY - r.top); });
      el.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = el.getBoundingClientRect(); setZ(zi + (e.deltaY < 0 ? 1 : -1), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
      el.addEventListener('keydown', (e) => { if (e.key === '+' || e.key === '=') setZ(zi + 1); else if (e.key === '-') setZ(zi - 1); });
    });
    // autoplay: phones refuse it in battery saver, so a play button appears and any tap on the page starts the clip
    const blocked = new Set();
    const playButton = (v) => { if (!v.parentElement.querySelector('.cs-play')) v.insertAdjacentHTML('afterend', '<button type="button" class="cs-play" aria-label="Play the video"></button>'); };
    const start = (v) => {
      v.muted = true; v.defaultMuted = true; v.setAttribute('playsinline', '');
      const p = v.play();
      if (p) p.then(() => { blocked.delete(v); v.parentElement.querySelector('.cs-play')?.remove(); if (v.onAllowed) v.onAllowed(); })
        .catch((e) => { if (e.name === 'NotAllowedError') { blocked.add(v); if (!(v.onBlocked && v.onBlocked())) playButton(v); } });
    };
    ['touchend', 'click'].forEach((ev) => document.addEventListener(ev, () => blocked.forEach((v) => {
      const r = v.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) start(v);
    }), { passive: true }));
    // Low Power Mode on iPhone refuses to autoplay <video>. The same mp4 is then decoded frame by frame onto a canvas,
    // which needs no permission. Browsers without VideoDecoder get the play button instead.
    const mp4Samples = (buf) => {
      const d = new DataView(buf), u = (o) => d.getUint32(o), box = (from, to, path) => {
        for (let o = from; o + 8 <= to;) { let n = u(o), h = 8; if (n === 1) { n = Number(d.getBigUint64(o + 8)); h = 16; } if (!n) n = to - o;
          if (String.fromCharCode(d.getUint8(o + 4), d.getUint8(o + 5), d.getUint8(o + 6), d.getUint8(o + 7)) === path[0]) return path[1] ? box(o + h, o + n, path.slice(1)) : [o + h, o + n];
          o += n; } return null; };
      const all = [0, buf.byteLength], mdia = box(...all, ['moov', 'trak', 'mdia']), stbl = box(...mdia, ['minf', 'stbl']), get = (k) => box(...stbl, [k])?.[0];
      const mdhd = box(...mdia, ['mdhd'])[0], scale = u(mdhd + (d.getUint8(mdhd) ? 20 : 12));
      const entry = get('stsd') + 8, avcC = box(entry + 86, entry + u(entry), ['avcC']); // the video entry has 86 bytes before its own boxes
      const hex = (o) => d.getUint8(o).toString(16).padStart(2, '0');
      const config = { codec: `avc1.${hex(avcC[0] + 1)}${hex(avcC[0] + 2)}${hex(avcC[0] + 3)}`, description: new Uint8Array(buf, avcC[0], avcC[1] - avcC[0]), codedWidth: d.getUint16(entry + 32), codedHeight: d.getUint16(entry + 34) };
      const sz = get('stsz'), n = u(sz + 8), out = [], stco = get('stco'), stsc = get('stsc'), stts = get('stts'), ctts = get('ctts'), stss = get('stss');
      let s = 0, t = 0;
      for (let c = 0, e = 0; c < u(stco + 4); c++) { // chunks to samples
        while (e + 1 < u(stsc + 4) && u(stsc + 8 + (e + 1) * 12) <= c + 1) e++;
        let at = u(stco + 8 + c * 4);
        for (let k = u(stsc + 8 + e * 12 + 4); k-- && s < n; s++) { const size = u(sz + 4) || u(sz + 12 + s * 4); out.push({ at, size, key: !stss }); at += size; }
      }
      s = 0; for (let e = 0; e < u(stts + 4); e++) for (let k = u(stts + 8 + e * 8); k--; s++) { out[s].t = t; t += u(stts + 12 + e * 8); }
      if (ctts) { s = 0; for (let e = 0; e < u(ctts + 4); e++) for (let k = u(ctts + 8 + e * 8); k--; s++) out[s].t += d.getInt32(ctts + 12 + e * 8); }
      if (stss) for (let e = 0; e < u(stss + 4); e++) out[u(stss + 8 + e * 4) - 1].key = true;
      const first = Math.min(...out.map((x) => x.t)); out.forEach((x) => { x.t = (x.t - first) / scale; });
      return { config, samples: out, length: t / scale };
    };
    const canvasFilm = (v, rate, onFail) => {
      const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.className = 'cs-film-canvas'; cv.setAttribute('aria-hidden', 'true');
      let film = null, buf = null, dec = null, next = 0, frames = [], from = 0, t0 = 0, dead = false, last = 0;
      const drop = () => { frames.forEach((f) => f.close()); frames = []; };
      const fail = (e) => { if (dead) return; api.stop(); onFail(e); };
      const feed = () => { // stay a few frames ahead, no more: phones only lend out a handful at a time
        while (!dead && dec && next < film.samples.length && frames.length + dec.decodeQueueSize < 8) {
          const s = film.samples[next++]; dec.decode(new EncodedVideoChunk({ type: s.key ? 'key' : 'delta', timestamp: Math.round(s.t * 1e6), data: new Uint8Array(buf, s.at, s.size) }));
          if (next === film.samples.length) dec.flush().catch(() => {});
        }
      };
      const seek = (t) => {
        from = last = t; t0 = 0; drop(); if (!film) return;
        try {
          if (dec && dec.state !== 'closed') dec.close();
          const mine = dec = new VideoDecoder({ error: fail, output: (f) => { if (dead || dec !== mine || f.timestamp / 1e6 < from - .02) f.close(); else { frames.push(f); frames.sort((a, b) => a.timestamp - b.timestamp); } if (!dead && dec === mine) feed(); } });
          dec.configure(film.config);
          next = 0; for (let i = 0; i < film.samples.length && film.samples[i].t <= t; i++) if (film.samples[i].key) next = i;
          feed();
        } catch (e) { fail(e); }
      };
      const api = {
        seek, drawn: 0,
        // called once per screen refresh: draws the frame that is due, returns the time in the film
        time() {
          if (!film) return last; if (!t0 && !frames.length) { feed(); return last; }
          const now = performance.now(); if (!t0) t0 = now - (frames[0].timestamp / 1e6 - from) * 1000 / rate;
          let t = from + (now - t0) / 1000 * rate, due = null;
          if (frames.length && t - frames[frames.length - 1].timestamp / 1e6 > .25) { from = frames[0].timestamp / 1e6; t0 = now; t = from; } // fell behind: go on from here, do not skip
          while (frames.length && frames[0].timestamp / 1e6 <= t + .004) { if (due) due.close(); due = frames.shift(); }
          if (due) { if (!cv.isConnected) v.after(cv); g.drawImage(due, 0, 0, cv.width, cv.height); due.close(); api.drawn++; }
          if (t >= film.length) { seek(0); return 0; }
          feed(); return last = t;
        },
        stop() { dead = true; drop(); if (dec && dec.state !== 'closed') dec.close(); cv.remove(); }
      };
      fetch(v.currentSrc || v.src).then((r) => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(async (b) => {
        if (dead) return; const f = mp4Samples(b); if (!(await VideoDecoder.isConfigSupported(f.config)).supported) throw Error('codec');
        if (dead) return; buf = b; film = f; cv.width = f.config.codedWidth; cv.height = f.config.codedHeight; seek(last);
      }).catch(fail);
      return api;
    };
    // looping clips play only while on screen (saves battery); reduced motion = tap to play
    const vids = document.querySelectorAll('.cs-clip video, .cs-brand-video video, .cs-wide-video video');
    if (vids.length && 'IntersectionObserver' in window) {
      if (reduced) vids.forEach((v) => { v.controls = true; v.preload = 'metadata'; });
      else {
        const vo = new IntersectionObserver((es) => es.forEach((e) => {
          const v = e.target;
          if (e.isIntersecting) { v.preload = 'auto'; start(v); } else v.pause();
        }), { threshold: .35 });
        vids.forEach((v) => vo.observe(v));
      }
    }
    // showcase player: plays the active clip while in view, moves to the next clip when it ends
    // film: one continuous video; the chapter that matches the playhead lights up, click jumps to it
    document.querySelectorAll('.cs-film').forEach((box) => {
      const v = box.querySelector('video'); const tabs = [...box.querySelectorAll('.cs-show-list button')];
      const at = tabs.map((b) => +b.dataset.at); let cur = 0, inView = false, raf = 0;
      v.loop = true; v.playbackRate = +box.dataset.rate || 1;
      const set = (i) => { if (i === cur) return; tabs[cur].setAttribute('aria-selected', 'false'); tabs[cur].style.removeProperty('--p'); cur = i; tabs[cur].setAttribute('aria-selected', 'true'); };
      const rate = +box.dataset.rate || 1; let cf = null, failed = !('VideoDecoder' in window);
      const stopCanvas = () => { if (cf) cf.stop(); cf = null; };
      v.onBlocked = () => { if (failed) return false; if (!cf && inView) { cf = canvasFilm(v, rate, () => { failed = true; cf = null; playButton(v); }); cf.seek(at[cur]); } return true; };
      v.onAllowed = () => { if (!cf) return; v.addEventListener('seeked', stopCanvas, { once: true }); v.currentTime = cf.time(); };
      const tick = () => {
        const t = cf ? cf.time() : v.currentTime, end = v.duration || at[at.length - 1] + 1;
        let i = 0; for (let k = 0; k < at.length; k++) if (t >= at[k] - .05) i = k;
        set(i); const nx = i + 1 < at.length ? at[i + 1] : end;
        tabs[i].style.setProperty('--p', Math.min(1, Math.max(0, (t - at[i]) / (nx - at[i]))).toFixed(4));
        raf = requestAnimationFrame(tick);
      };
      const run = () => { cancelAnimationFrame(raf); if (reduced) { v.controls = true; v.preload = 'metadata'; return; }
        if (inView) { v.preload = 'auto'; v.playbackRate = +box.dataset.rate || 1; start(v); raf = requestAnimationFrame(tick); } else { v.pause(); stopCanvas(); } };
      tabs.forEach((b, i) => {
        b.addEventListener('click', () => { if (cf) cf.seek(at[i]); v.currentTime = at[i] + .01; set(i); if (inView && v.paused) run(); });
        b.addEventListener('keydown', (e) => { const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
          if (!d) return; e.preventDefault(); const j = (cur + d + tabs.length) % tabs.length; tabs[j].click(); tabs[j].focus(); });
      });
      if ('IntersectionObserver' in window) new IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; run(); }, { threshold: .35 }).observe(box);
      else { inView = true; run(); }
    });
    document.querySelectorAll('.cs-show:not(.cs-film)').forEach((box) => {
      const items = [...box.querySelectorAll('.cs-show-item')];
      const tabs = [...box.querySelectorAll('.cs-show-list button')];
      let cur = 0, inView = false, raf = 0;
      const video = (i) => items[i].querySelector('video');
      const tick = () => {
        const v = video(cur);
        if (v && v.duration) tabs[cur].style.setProperty('--p', (v.currentTime / v.duration).toFixed(4));
        raf = requestAnimationFrame(tick);
      };
      const run = () => {
        cancelAnimationFrame(raf);
        const v = video(cur);
        if (!v) return;
        if (reduced) { v.controls = true; v.preload = 'metadata'; return; }
        if (inView) { v.preload = 'auto'; start(v); raf = requestAnimationFrame(tick); } else v.pause();
      };
      const go = (i) => {
        if (i === cur) return;
        const old = video(cur); if (old) { old.pause(); old.currentTime = 0; }
        tabs[cur].style.removeProperty('--p');
        items[cur].classList.remove('on'); tabs[cur].setAttribute('aria-selected', 'false');
        cur = i;
        items[cur].classList.add('on'); tabs[cur].setAttribute('aria-selected', 'true');
        const emb = items[cur].querySelector('.cs-proto-embed:not(.loaded)');
        if (emb) { emb.classList.add('loaded'); emb.insertAdjacentHTML('beforeend', `<iframe src="${emb.dataset.src}" title="Interactive Smartmove prototype" allowfullscreen loading="lazy"></iframe>`); }
        run();
      };
      const nextVideo = () => { for (let k = 1; k <= items.length; k++) { const j = (cur + k) % items.length; if (video(j)) return j; } return cur; };
      items.forEach((it) => { const v = it.querySelector('video'); if (v) v.addEventListener('ended', () => go(nextVideo())); });
      tabs.forEach((b, i) => {
        b.addEventListener('click', () => go(i));
        b.addEventListener('keydown', (e) => {
          const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
          if (!d) return; e.preventDefault(); const j = (cur + d + tabs.length) % tabs.length; go(j); tabs[j].focus();
        });
      });
      if ('IntersectionObserver' in window) new IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; run(); }, { threshold: .35 }).observe(box);
      else { inView = true; run(); }
    });
    // UX -> UI reveal cards: hover on desktop; on touch they flip once in view, tap toggles
    const sws = document.querySelectorAll('.uxs');
    const touch = matchMedia('(hover: none)').matches;
    sws.forEach((f) => f.addEventListener('click', () => f.classList.toggle('flip')));
    if (touch && sws.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        setTimeout(() => e.target.classList.add('flip'), 700 + [...sws].indexOf(e.target) % 2 * 250);
      }), { threshold: .75 });
      sws.forEach((f) => io.observe(f));
    }
    // screen tabs above the slider swap the compared pair
    document.querySelectorAll('.ba-tabs button').forEach((b) => b.addEventListener('click', () => {
      if (!ba || b.classList.contains('on')) return;
      document.querySelectorAll('.ba-tabs button').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
      ba.classList.add('swap');
      setTimeout(() => {
        ba.querySelector('.ba-after').src = b.dataset.a; ba.querySelector('.ba-before img').src = b.dataset.b;
        setX(50); ba.classList.remove('swap');
      }, 180);
    }));
    // preload the other pairs so switching is instant
    document.querySelectorAll('.ba-tabs button').forEach((b) => { new Image().src = b.dataset.a; new Image().src = b.dataset.b; });
    // a one-time nudge shows that the slider can be dragged
    function nudge() {
      if (reduced || !ba) return;
      const keys = [[0, 50], [500, 28], [1100, 68], [1600, 50]], t0 = performance.now() + 500;
      const ease = (p) => p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      const tick = (now) => {
        if (ba.classList.contains('dragging')) return;
        const t1 = now - t0; if (t1 < 0) return requestAnimationFrame(tick);
        let i = 0; while (i < keys.length - 2 && t1 > keys[i + 1][0]) i++;
        const [ta, xa] = keys[i], [tb, xb] = keys[i + 1];
        const p = Math.min(1, (t1 - ta) / (tb - ta));
        setX(xa + (xb - xa) * ease(p));
        if (t1 < keys[keys.length - 1][0]) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    // count-up numbers in Results
    function countUp(el) {
      const to = +el.dataset.count; if (reduced) { el.textContent = to; return; }
      const t0 = performance.now(), dur = 1400;
      const tick = (now) => { const p = Math.min(1, (now - t0) / dur); el.textContent = Math.round(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }
    // section numbers roll in like an odometer
    function rollNum(el) {
      if (!el || reduced) return;
      const s = el.dataset.num;
      el.innerHTML = [...s].map((c, i) => `<span class="odo" style="--i:${i}"><span style="--to:${+c}">${'0123456789'.split('').map((x) => `<span>${x}</span>`).join('')}</span></span>`).join('');
      el.setAttribute('aria-label', s);
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('go')));
    }

    // side index + progress bar + parallax
    const links = [...document.querySelectorAll('#cs-index a[data-id]')];
    const secs = links.map((a) => $(a.dataset.id));
    const bar = $('cs-progress');
    const par = [...root.querySelectorAll('[data-par]')].filter((el) => +el.dataset.par);
    const indexEl = $('cs-index');
    const onScroll = () => {
      const h = innerHeight, max = document.documentElement.scrollHeight - h;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      let cur = -1; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < h * .45) cur = i; });
      links.forEach((a, i) => a.toggleAttribute('aria-current', i === cur));
      // the fill line beside the index follows the reading position
      const bd = $('cs-body');
      if (bd && indexEl) { const r = bd.getBoundingClientRect(); indexEl.style.setProperty('--fill', Math.max(0, Math.min(1, (h * .45 - r.top) / r.height)).toFixed(4)); }
      if (!reduced) par.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        const off = Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / h));
        el.style.translate = `0 ${(off * +el.dataset.par * 100).toFixed(2)}%`;
      });
    };
    let raf = 0;
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; onScroll(); }); }, { passive: true });
    addEventListener('resize', onScroll);
    onScroll();
  }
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
    if(state==='go'||state==='back') return;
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

/* logo pill: on only while something sits under the fixed logo */
(()=>{const r=document.documentElement,f=()=>{const l=document.querySelector(".logo-link");if(!l)return;const L=l.getBoundingClientRect();if(!L.width){r.classList.remove("hdr-on");return}const c=document.querySelector(".cs-hero-card");let on=scrollY>8&&!!c&&c.getBoundingClientRect().bottom>L.top-8;if(scrollY>8&&!on)for(const e of document.querySelectorAll(".cs-index,.cs-next,.cs-others-wrap")){const t=e.getBoundingClientRect();if(t.width&&t.top<L.bottom+8&&t.bottom>L.top-8&&t.left<L.right+8){on=true;break}}r.classList.toggle("hdr-on",on)};addEventListener("scroll",f,{passive:true});addEventListener("resize",f);addEventListener("load",f);setTimeout(f,600);f()})();
