(function () {
  const nav = document.querySelector('[data-bottom-nav]');
  if (!nav) return;

  const links = [...nav.querySelectorAll('[data-nav]')];
  const path = window.location.pathname.split('/').pop() || 'index.html';

  const activeKey = () => {
    if (path === 'persona.html') return 'dedications';
      if (path === 'dedicatorias.html') return 'dedications';
    if (path === 'cuadrilla.html') return 'quadrilla';
    if (path === 'regalo.html') return 'gift';
    const hash = window.location.hash.replace('#', '');
    if (hash === 'archivo') return 'memories';
    if (hash === 'dedicatorias') return 'dedications';
    if (hash === 'amigas') return 'quadrilla';
    if (hash === 'cierre' || hash === 'cierre-video') return 'gift';
    return 'home';
  };

  const sync = () => {
    const current = activeKey();
    links.forEach((link) => {
      if (link.dataset.nav === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  };

  links.forEach((link) => link.addEventListener('click', () => {
    window.setTimeout(sync, 60);
  }));
  window.addEventListener('hashchange', sync);
  sync();
})();
