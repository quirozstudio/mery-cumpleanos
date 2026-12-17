(function () {
  document.documentElement.classList.add('has-js');
  const content = window.MERY_CONTENT;
  const archiveRoot = document.querySelector('#quadrilla-archives');
  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const photoButton = (media, index) => `
    <figure class="memory-photo">
      <button class="media-button" type="button" data-media-src="${escapeHtml(media.src)}" data-media-alt="${escapeHtml(media.alt)}" aria-label="Abrir fotografía ${index + 1}">
        <img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" width="${media.width}" height="${media.height}" loading="lazy" decoding="async" />
      </button>
      <figcaption>Fotografía ${String(index + 1).padStart(2, '0')}</figcaption>
    </figure>`;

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

  const friendArchives = content.friendArchives.filter((archive) => ['alba', 'idoia'].includes(archive.id));
  const maider = content.individualArchive.find((person) => person.id === 'maider');
  const entries = [
    friendArchives.find((archive) => archive.id === 'alba'),
    maider ? {
      id: 'maider',
      name: maider.name,
      dedication: maider.dedication,
      photos: maider.media || [],
      videos: []
    } : null,
    friendArchives.find((archive) => archive.id === 'idoia')
  ].filter(Boolean);

  archiveRoot.innerHTML = entries.map((entry, entryIndex) => `
    <article class="quadrilla-entry reveal" data-person="${escapeHtml(entry.id)}">
      <header class="entry-heading">
        <div class="entry-name-wrap">
          <span class="entry-index">0${entryIndex + 1}</span>
          <h3>${escapeHtml(entry.name)}</h3>
        </div>
        <p class="entry-count">${entry.photos.length} ${entry.photos.length === 1 ? 'fotografía' : 'fotografías'}${entry.videos.length ? ` · ${entry.videos.length} ${entry.videos.length === 1 ? 'vídeo' : 'vídeos'}` : ''}</p>
      </header>
      <div class="entry-grid">
        <div class="entry-story">
          ${dedicationBlock(entry.dedication)}
        </div>
        <div class="entry-media">
          <div class="memory-gallery">
            ${entry.photos.map((media, index) => photoButton(media, index)).join('')}
          </div>
          ${entry.videos.length ? `
            <div class="video-gallery">
              ${entry.videos.map((video, index) => `
                <figure class="memory-video">
                  <video controls playsinline preload="metadata" width="${video.width}" height="${video.height}" src="${escapeHtml(video.src)}"></video>
                  <figcaption>Vídeo ${String(index + 1).padStart(2, '0')}</figcaption>
                </figure>`).join('')}
            </div>` : ''}
        </div>
      </div>
    </article>`).join('');

  const dialog = document.querySelector('#memory-dialog');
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
    const observer = new IntersectionObserver((entriesToReveal, currentObserver) => {
      entriesToReveal.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.04 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
