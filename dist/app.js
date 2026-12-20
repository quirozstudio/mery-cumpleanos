(function () {
  document.documentElement.classList.add('has-js');
  if (!window.location.hash) {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }

  const content = window.MERY_CONTENT;
  const introGate = document.querySelector('#intro-gate');
  const introGateKicker = document.querySelector('#intro-gate-kicker');
  const introGateTitle = document.querySelector('#intro-gate-title');
  const introGateLead = document.querySelector('#intro-gate-lead');
  const introGateLove = document.querySelector('#intro-gate-love');
  const introGateCta = document.querySelector('#intro-gate-cta');
  const introGateImage = document.querySelector('#intro-gate-image');
  const introGateCaption = document.querySelector('#intro-gate-caption');
  const introGateEnter = document.querySelector('#intro-gate-enter');
  const heroEyebrow = document.querySelector('#hero-eyebrow');
  const heroIntro = document.querySelector('#hero-intro');
  const heroLove = document.querySelector('#hero-love');
  const heroCta = document.querySelector('#hero-cta');
  const heroImage = document.querySelector('#hero-image');
  const heroCoverLabel = document.querySelector('#hero-cover-label');
  const heroCaption = document.querySelector('#hero-caption');
  const collectiveGrid = document.querySelector('#collective-grid');
  const soloVideoGrid = document.querySelector('#solo-video-grid');
  const peopleList = document.querySelector('#people-list');
  const closingVideoSection = document.querySelector('#cierre-video');
  const closingVideoTitle = document.querySelector('#closing-video-title');
  const closingVideoNote = document.querySelector('#closing-video-note');
  const closingVideo = document.querySelector('#closing-video');
  const closingVideoCaption = document.querySelector('#closing-video-caption');
  const closingVideoToggle = document.querySelector('#closing-video-toggle');
  const quadrillaPortalLink = document.querySelector('.friends-portal-link');
  const quadrillaIntroDialog = document.querySelector('#quadrilla-intro-dialog');
  const quadrillaIntroVideo = document.querySelector('#quadrilla-intro-video');
  const quadrillaIntroCaption = document.querySelector('#quadrilla-intro-caption');
  const quadrillaIntroContinue = document.querySelector('#quadrilla-intro-continue');
  const quadrillaIntroSkip = document.querySelector('#quadrilla-intro-skip');

  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const imageButton = (media, className = '') => `
    <button class="media-button ${className}" type="button" data-media-src="${escapeHtml(media.src)}" data-media-alt="${escapeHtml(media.alt)}" aria-label="Abrir fotografía">
      <img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" width="${media.width}" height="${media.height}" loading="lazy" decoding="async" />
    </button>`;

  const memoryMedia = (media) => media.type === 'video' ? `
    <div class="memory-video">
      <video controls preload="metadata" playsinline ${media.poster ? `poster="${escapeHtml(media.poster)}"` : ''} width="${media.width}" height="${media.height}" aria-label="${escapeHtml(media.alt)}">
        <source src="${escapeHtml(media.src)}" type="video/mp4" />
        Tu navegador no puede reproducir este vídeo.
      </video>
    </div>` : imageButton(media);

  const personMedia = (person) => person.media || person.photos || [];

  const personStatusLabel = (person) => person.dedication
    ? 'Una dedicatoria para ti'
    : 'Aquí guardaremos sus palabras';

  const personExcerpt = (person) => {
    const source = person.dedication?.greeting || person.dedication?.paragraphs?.[0] || '';
    if (!source) return '';
    return source.length > 118 ? `${source.slice(0, 115).trimEnd()}…` : source;
  };

  const personPreview = (person) => {
    const media = personMedia(person);
    if (!media.length) return '<span class="person-media-placeholder" role="status">Fotografía pendiente</span>';
    return `<span class="person-media-gallery">${media.slice(0, 3).map((item) => `
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" />`).join('')}</span>`;
  };

  const dedicationBlock = (dedication) => dedication ? `
    <section class="dedication-card" aria-label="Dedicatoria de ${escapeHtml(dedication.signature)}">
      ${dedication.greeting ? `<p class="dedication-greeting">${escapeHtml(dedication.greeting)}</p>` : ''}
      <div class="dedication-body">
        ${dedication.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
      </div>
      <p class="dedication-signoff">
        ${dedication.closing ? `<span>${escapeHtml(dedication.closing)}</span>` : ''}
        <strong>${escapeHtml(dedication.signature)}</strong>
      </p>
    </section>` : '';

  introGateKicker.textContent = content.site.entry.kicker;
  introGateTitle.textContent = content.site.entry.title;
  introGateLead.textContent = content.site.entry.lead;
  introGateLove.textContent = content.site.entry.love;
  introGateCta.textContent = content.site.entry.cta;
  introGateImage.src = content.site.cover.src;
  introGateImage.alt = content.site.cover.alt;
  introGateCaption.textContent = content.site.entry.caption;

  heroEyebrow.textContent = content.site.home.kicker;
  heroIntro.textContent = content.site.home.lead;
  heroLove.textContent = content.site.home.note;
  heroCta.textContent = content.site.home.cta;
  if (heroImage) {
    heroImage.src = content.site.home.image || content.site.cover.src;
    heroImage.alt = content.site.home.imageAlt || content.site.cover.alt;
  }
  heroCoverLabel.textContent = content.site.home.label;
  heroCaption.textContent = content.site.home.caption;

  collectiveGrid.innerHTML = content.collectiveArchive.map((media, index) => `
    <figure class="memory-card reveal ${index === 0 ? 'is-visible' : ''}">
      ${memoryMedia(media)}
      <figcaption><span>${escapeHtml(media.label)}</span><span>${String(index + 1).padStart(2, '0')}</span></figcaption>
    </figure>`).join('');

  if (soloVideoGrid) {
    soloVideoGrid.innerHTML = (content.soloVideoArchive || []).map((media, index) => `
      <figure class="solo-video-card reveal ${index === 0 ? 'is-visible' : ''}">
        ${memoryMedia(media)}
        <figcaption><span>${escapeHtml(media.label)}</span><span>${String(index + 1).padStart(2, '0')}</span></figcaption>
      </figure>`).join('');
  }

  if (peopleList) peopleList.innerHTML = content.individualArchive.map((person, index) => `
    <a class="person-record reveal" href="./persona.html?id=${encodeURIComponent(person.id)}">
      <span class="person-index">${String(index + 1).padStart(2, '0')}</span>
      <span class="person-name">${escapeHtml(person.name)}</span>
      <span class="person-media">
        ${personPreview(person)}
        <span class="person-status">${escapeHtml(personStatusLabel(person))}</span>
        ${personExcerpt(person) ? `<span class="person-excerpt">${escapeHtml(personExcerpt(person))}</span>` : ''}
      </span>
      <span class="person-open">Abrir carta <span aria-hidden="true">↗</span></span>
    </a>`).join('');

  if (content.site.closingVideo?.src && closingVideoSection && closingVideo) {
    const finalVideo = content.site.closingVideo;
    closingVideoSection.hidden = false;
    closingVideoTitle.textContent = finalVideo.title || content.closing.title || 'Qué suerte tenerte, Mery.';
    closingVideoNote.textContent = finalVideo.note || content.closing.note || '';
    closingVideo.src = finalVideo.src;
    closingVideo.width = finalVideo.width || 474;
    closingVideo.height = finalVideo.height || 850;
    closingVideo.setAttribute('aria-label', finalVideo.alt || 'Último recuerdo de Mery');
    closingVideoCaption.textContent = finalVideo.caption || content.closing.status || 'Con todo nuestro cariño';
    closingVideo.autoplay = true;
    closingVideo.muted = true;
    closingVideo.loop = true;
    closingVideo.playsInline = true;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const syncVideoToggle = () => {
      const paused = closingVideo.paused;
      closingVideoToggle?.setAttribute('aria-pressed', String(paused));
      if (closingVideoToggle) closingVideoToggle.textContent = paused ? 'Reproducir vídeo' : 'Pausar vídeo';
    };
    const startBackgroundVideo = () => {
      if (!reducedMotion) closingVideo.play().catch(() => {});
      syncVideoToggle();
    };
    closingVideo.addEventListener('loadeddata', startBackgroundVideo, { once: true });
    closingVideo.addEventListener('play', syncVideoToggle);
    closingVideo.addEventListener('pause', syncVideoToggle);
    closingVideoToggle?.addEventListener('click', () => {
      if (closingVideo.paused) closingVideo.play().catch(() => {});
      else closingVideo.pause();
    });
    if (closingVideo.readyState >= 2) startBackgroundVideo();
  }

  const openQuadrilla = () => {
    const introVideo = content.site.quadrillaIntroVideo;
    if (!introVideo || !quadrillaIntroDialog || !quadrillaIntroVideo) {
      window.location.assign(quadrillaPortalLink.href);
      return;
    }
    quadrillaIntroVideo.src = introVideo.src;
    quadrillaIntroVideo.alt = introVideo.alt;
    quadrillaIntroVideo.setAttribute('aria-label', introVideo.alt);
    quadrillaIntroCaption.textContent = `${introVideo.owner} · ${introVideo.label}`;
    quadrillaIntroDialog.showModal();
    quadrillaIntroVideo.play().catch(() => {});
  };

  const enterQuadrilla = () => {
    quadrillaIntroVideo?.pause();
    quadrillaIntroDialog?.close();
    window.location.assign(quadrillaPortalLink.href);
  };

  quadrillaPortalLink?.addEventListener('click', (event) => {
    if (!content.site.quadrillaIntroVideo || !quadrillaIntroDialog) return;
    event.preventDefault();
    openQuadrilla();
  });
  quadrillaIntroContinue?.addEventListener('click', enterQuadrilla);
  quadrillaIntroSkip?.addEventListener('click', enterQuadrilla);
  quadrillaIntroDialog?.addEventListener('close', () => quadrillaIntroVideo?.pause());

  if (window.location.hash) {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target) target.scrollIntoView({ block: 'start' });
      });
    });
  }

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  }));

  document.body.classList.add('intro-is-open');
  introGateEnter.addEventListener('click', () => {
    introGate.classList.add('is-dismissed');
    introGate.setAttribute('aria-hidden', 'true');
    introGateEnter.disabled = true;
    document.body.classList.remove('intro-is-open');
    window.setTimeout(() => document.querySelector('#inicio')?.focus(), 700);
  });

  const dialog = document.querySelector('#media-dialog');
  const dialogImage = document.querySelector('#dialog-image');
  const dialogClose = document.querySelector('.dialog-close');
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-media-src]');
    if (!trigger) return;
    dialogImage.src = trigger.dataset.mediaSrc;
    dialogImage.alt = trigger.dataset.mediaAlt;
    dialog.showModal();
  });
  dialogClose.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  const revealItems = document.querySelectorAll('.reveal, .reveal-on-load');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.02 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
