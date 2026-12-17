(function () {
  document.documentElement.classList.add('has-js');
  if (!window.location.hash) {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }

  const content = window.MERY_CONTENT;
  const heroIntro = document.querySelector('#hero-intro');
  const heroCover = document.querySelector('#hero-cover');
  const heroCoverLabel = document.querySelector('#hero-cover-label');
  const collectiveGrid = document.querySelector('#collective-grid');
  const peopleList = document.querySelector('#people-list');
  const friendArchives = document.querySelector('#friend-archives');
  const closingTitle = document.querySelector('#closing-title');
  const closingNote = document.querySelector('#closing-note');
  const closingStatus = document.querySelector('#closing-status');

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

  const personMediaBlock = (person) => person.media?.length
    ? `<div class="person-media-gallery">${person.media.map((media) => imageButton(media, 'person-image')).join('')}</div>`
    : '<div class="person-media-placeholder" role="status">Fotografía pendiente</div>';

  heroIntro.textContent = content.site.intro;
  heroCover.src = content.site.cover.src;
  heroCover.alt = content.site.cover.alt;
  heroCoverLabel.textContent = content.site.cover.label;

  collectiveGrid.innerHTML = content.collectiveArchive.map((media, index) => `
    <figure class="memory-card reveal ${index === 0 ? 'is-visible' : ''}">
      ${imageButton(media)}
      <figcaption><span>${escapeHtml(media.label)}</span><span>${String(index + 1).padStart(2, '0')}</span></figcaption>
    </figure>`).join('');

  peopleList.innerHTML = content.individualArchive.map((person, index) => `
    <article class="person-record reveal">
      <span class="person-index">${String(index + 1).padStart(2, '0')}</span>
      <h3 class="person-name">${escapeHtml(person.name)}</h3>
      <div class="person-media">
        ${personMediaBlock(person)}
        <p class="person-status">${escapeHtml(person.status)}</p>
      </div>
      ${person.dedication ? `<div class="person-dedication">${dedicationBlock(person.dedication)}</div>` : ''}
    </article>`).join('');

  friendArchives.innerHTML = content.friendArchives.map((archive) => `
    <article class="friend-archive reveal" data-variant="${escapeHtml(archive.id)}">
      <div class="friend-archive-heading">
        <div>
          <p class="section-kicker">Archivo recibido</p>
          <h3>${escapeHtml(archive.name)}</h3>
        </div>
        <p class="friend-archive-note">${escapeHtml(archive.note)}</p>
      </div>
      ${dedicationBlock(archive.dedication)}
      <div class="friend-photo-grid">
        ${archive.photos.map((media) => imageButton(media)).join('')}
      </div>
      <div class="video-strip">
        ${archive.videos.map((video) => `
          <figure class="video-card">
            <video controls playsinline preload="metadata" width="${video.width}" height="${video.height}" src="${escapeHtml(video.src)}"></video>
            <figcaption>${escapeHtml(video.label)}</figcaption>
          </figure>`).join('')}
      </div>
    </article>`).join('');

  closingTitle.textContent = content.closing.title;
  closingNote.textContent = content.closing.note;
  closingStatus.textContent = content.closing.status;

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
