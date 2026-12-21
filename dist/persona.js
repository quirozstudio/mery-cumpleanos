(function () {
  document.documentElement.classList.add('has-js');

  const content = window.MERY_CONTENT;
  const people = [...content.individualArchive, ...content.friendArchives];
  const personId = new URLSearchParams(window.location.search).get('id');
  const person = people.find((entry) => entry.id === personId) || people[0];

  const title = document.querySelector('#person-title');
  const eyebrow = document.querySelector('#person-eyebrow');
  const lead = document.querySelector('#person-lead');
  const heroPhoto = document.querySelector('#person-hero-photo');
  const dedication = document.querySelector('#person-dedication');
  const audioSection = document.querySelector('#person-audio-section');
  const audioRoot = document.querySelector('#person-audio');
  const gallerySection = document.querySelector('#person-gallery-section');
  const gallery = document.querySelector('#person-gallery');
  const videosSection = document.querySelector('#person-videos-section');
  const videos = document.querySelector('#person-videos');

  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const imageButton = (media) => `
    <button class="media-button" type="button" data-media-src="${escapeHtml(media.src)}" data-media-alt="${escapeHtml(media.alt)}" aria-label="Abrir fotografía">
      <img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" width="${media.width}" height="${media.height}" loading="lazy" decoding="async" />
    </button>`;

  const audioPlayer = (media) => `
    <figure class="person-audio-card">
      <div class="person-audio-card-head">
        <span class="person-audio-mark" aria-hidden="true">♪</span>
        <div>
          <p class="section-kicker">Mensaje de voz</p>
          <h3>${escapeHtml(media.label || 'Escuchar el mensaje')}</h3>
        </div>
      </div>
      <audio controls preload="metadata" src="${escapeHtml(media.src)}" aria-label="${escapeHtml(media.alt)}"></audio>
    </figure>`;

  const dedicationBlock = (entry) => entry ? `
    <section class="dedication-card person-letter" aria-label="Dedicatoria de ${escapeHtml(entry.signature)}">
      ${entry.greeting ? `<p class="dedication-greeting">${escapeHtml(entry.greeting)}</p>` : ''}
      <div class="dedication-body">
        ${entry.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
      </div>
      <p class="dedication-signoff">
        ${entry.closing ? `<span>${escapeHtml(entry.closing)}</span>` : ''}
        <strong>${escapeHtml(entry.signature)}</strong>
      </p>
    </section>` : `
    <section class="person-pending" aria-live="polite">
      <p class="section-kicker">Un espacio guardado para ti</p>
      <h2>Este rincón queda reservado<br /><em>para sus palabras.</em></h2>
      <p>La fotografía ya está aquí. Cuando llegue su mensaje, tendrá un lugar especial junto a ella.</p>
    </section>`;

  const media = person.media || person.photos || [];
  const imageMedia = media.filter((item) => item.type !== 'audio');
  const audioMedia = media.filter((item) => item.type === 'audio');
  const personName = person.name;
  const hasDedication = Boolean(person.dedication);

  document.title = `${personName} — El álbum de Mery`;
  title.innerHTML = `${escapeHtml(personName)}<br /><em>una carta para ti.</em>`;
  eyebrow.textContent = hasDedication ? 'Una carta para ti' : 'Un espacio guardado para ti';
  lead.textContent = hasDedication
    ? (person.note || 'Una voz, unas fotografías y todo lo que quiso dejarte por escrito.')
    : 'La fotografía ya está aquí. Este rincón queda listo para guardar sus palabras.';

  if (imageMedia[0]) {
    heroPhoto.innerHTML = `
      <div class="person-hero-photo-frame">
        <img src="${escapeHtml(imageMedia[0].src)}" alt="${escapeHtml(imageMedia[0].alt)}" width="${imageMedia[0].width}" height="${imageMedia[0].height}" />
      </div>
      <figcaption>Un recuerdo de ${escapeHtml(personName)}.</figcaption>`;
  } else if (audioMedia[0]) {
    heroPhoto.innerHTML = `
      <div class="person-hero-audio">
        <span class="person-hero-audio-mark" aria-hidden="true">♪</span>
        <span class="section-kicker">Un mensaje para ti</span>
        <strong>La voz de ${escapeHtml(personName)}</strong>
        <span>Un recuerdo que se escucha.</span>
      </div>
      <figcaption>Una voz para Mery.</figcaption>`;
  } else {
    heroPhoto.innerHTML = '<div class="person-hero-placeholder">Una carta hecha de palabras</div>';
  }

  dedication.innerHTML = dedicationBlock(person.dedication);

  if (audioMedia.length) {
    audioRoot.innerHTML = audioMedia.map(audioPlayer).join('');
    audioSection.hidden = false;
  }

  const remainingPhotos = person.includeHeroInGallery ? imageMedia : imageMedia.slice(1);
  if (remainingPhotos.length) {
    gallery.innerHTML = remainingPhotos.map(imageButton).join('');
  } else {
    gallerySection.hidden = true;
  }

  if (person.videos?.length) {
    videos.innerHTML = person.videos.map((video) => `
      <figure class="video-card">
        <video controls playsinline preload="metadata" width="${video.width}" height="${video.height}" src="${escapeHtml(video.src)}"></video>
        <figcaption>${escapeHtml(video.label)}</figcaption>
      </figure>`).join('');
  } else {
    videosSection.hidden = true;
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
