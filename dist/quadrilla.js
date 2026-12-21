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

  const photoButton = (media) => `
    <figure class="memory-photo">
      <button class="media-button" type="button" data-media-src="${escapeHtml(media.src)}" data-media-alt="${escapeHtml(media.alt)}" aria-label="Abrir fotografía">
        <img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" width="${media.width}" height="${media.height}" loading="lazy" decoding="async" />
      </button>
      ${media.caption ? `<figcaption>${escapeHtml(media.caption)}</figcaption>` : ''}
    </figure>`;

  const dedicationBlock = (dedication) => dedication ? `
    <section class="dedication-card" aria-label="Dedicatoria de ${escapeHtml(dedication.signature)}">
      ${dedication.greeting ? `<p class="dedication-greeting">${escapeHtml(dedication.greeting)}</p>` : ''}
      <div class="dedication-body">
        ${dedication.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
      </div>
      <p class="dedication-signoff">
        ${(Array.isArray(dedication.closing) ? dedication.closing : [dedication.closing]).filter(Boolean).map((line) => `<span>${escapeHtml(line)}</span>`).join('')}
        <strong>${escapeHtml(dedication.signature)}</strong>
      </p>
    </section>` : '';

  const friendArchives = content.friendArchives.filter((archive) => ['maider', 'alba', 'idoia', 'aimar', 'andrea', 'itxaso'].includes(archive.id));
  const entries = [
    friendArchives.find((archive) => archive.id === 'maider'),
    friendArchives.find((archive) => archive.id === 'alba'),
    friendArchives.find((archive) => archive.id === 'idoia'),
    friendArchives.find((archive) => archive.id === 'aimar'),
    friendArchives.find((archive) => archive.id === 'andrea'),
    friendArchives.find((archive) => archive.id === 'itxaso')
  ].filter(Boolean);

  const videoRoot = document.querySelector('#quadrilla-videos');
  const introVideoSrc = content.site.quadrillaIntroVideo?.src;
  const collectiveVideos = (content.site.quadrillaVideos || []).map((video) => ({
    ...video,
    owner: video.owner || 'La cuadrilla'
  }));
  const videoMemories = [...collectiveVideos, ...entries.flatMap((entry) => (entry.videos || []).map((video) => ({
    ...video,
    owner: entry.name
  })))].filter((video) => video.src !== introVideoSrc);

  if (videoRoot) {
    videoRoot.innerHTML = videoMemories.map((video, index) => `
      <figure class="memory-film${index === 0 ? ' memory-film-featured' : ''}">
        <div class="memory-film-frame">
          <video controls playsinline preload="metadata" width="${video.width}" height="${video.height}" src="${escapeHtml(video.src)}" aria-label="Vídeo de ${escapeHtml(video.owner)}${video.label ? `: ${escapeHtml(video.label)}` : ''}"></video>
          <span class="memory-film-play" aria-hidden="true">Play</span>
        </div>
        <figcaption>
          <span class="memory-film-owner">${escapeHtml(video.owner)}</span>
          ${video.label ? `<span class="memory-film-label">${escapeHtml(video.label)}</span>` : ''}
        </figcaption>
      </figure>`).join('');
  }

  archiveRoot.innerHTML = entries.map((entry) => `
    <article class="quadrilla-entry reveal" data-person="${escapeHtml(entry.id)}">
      <header class="entry-heading">
        <div class="entry-name-wrap">
          <h3>${escapeHtml(entry.name)}</h3>
        </div>
        ${entry.note ? `<p class="entry-note">${escapeHtml(entry.note)}</p>` : ''}
      </header>
      <div class="entry-grid${entry.photos.length ? '' : ' entry-grid-story-only'}">
        <div class="entry-story">
          ${dedicationBlock(entry.dedication)}
        </div>
        ${entry.photos.length ? `<div class="entry-media">
          <div class="memory-gallery">
            ${entry.photos.map((media) => photoButton(media)).join('')}
          </div>
        </div>` : ''}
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
