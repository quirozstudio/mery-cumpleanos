(function () {
  document.documentElement.classList.add('has-js');

  const content = window.MERY_CONTENT;
  const directory = document.querySelector('#dedications-directory');

  const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  // La cuadrilla tiene su propia experiencia. Aquí solo viven las cartas
  // individuales para que ninguna persona aparezca dos veces.
  const people = content.individualArchive;

  const mediaFor = (person) => person.media || person.photos || [];
  const textFor = (person) => {
    const dedication = person.dedication;
    const source = dedication?.greeting || dedication?.paragraphs?.[0] || dedication?.closing || '';
    return source.length > 146 ? `${source.slice(0, 143).trimEnd()}…` : source;
  };

  const render = () => {
    directory.innerHTML = people.map((person, index) => {
      const media = mediaFor(person)[0];
      return `
        <a class="directory-card" href="./persona.html?id=${encodeURIComponent(person.id)}">
          <span class="directory-card-index">${String(index + 1).padStart(2, '0')}</span>
          <span class="directory-card-media">
            ${media ? `<img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" width="${media.width}" height="${media.height}" loading="lazy" decoding="async" />` : '<span>Fotografía pendiente</span>'}
          </span>
          <span class="directory-card-copy">
            <strong>${escapeHtml(person.name)}</strong>
            <span class="directory-card-excerpt">${escapeHtml(textFor(person))}</span>
          </span>
          <span class="directory-card-arrow" aria-hidden="true">↗</span>
        </a>`;
    }).join('');
  };

  render();
})();
