(() => {
  const links = [...document.querySelectorAll('[data-tab-link]')];
  const panels = [...document.querySelectorAll('[data-tab-panel]')];
  const validTabs = new Set(panels.map(panel => panel.dataset.tabPanel));

  function activateTab(name, updateHistory = true) {
    const tab = validTabs.has(name) ? name : 'home';

    panels.forEach(panel => {
      const active = panel.dataset.tabPanel === tab;
      panel.hidden = !active;
      panel.classList.toggle('is-visible', active);
    });

    links.forEach(link => {
      const active = link.dataset.tabLink === tab;
      link.classList.toggle('is-active', active && link.classList.contains('nav-link'));
      if (active && link.classList.contains('nav-link')) {
        link.setAttribute('aria-current', 'page');
      } else if (link.classList.contains('nav-link')) {
        link.removeAttribute('aria-current');
      }
    });

    if (updateHistory && window.location.hash !== `#${tab}`) {
      history.pushState(null, '', `#${tab}`);
    }
    const siteName = document.querySelector('.site-name')?.textContent.trim() || 'Personal Site';
    document.title = `${tab.charAt(0).toUpperCase()}${tab.slice(1)} — ${siteName}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  links.forEach(link => {
    link.addEventListener('click', event => {
      const tab = link.dataset.tabLink;
      if (!tab) return;
      event.preventDefault();
      activateTab(tab);
    });
  });

  window.addEventListener('popstate', () => activateTab(location.hash.slice(1), false));
  window.addEventListener('hashchange', () => activateTab(location.hash.slice(1), false));
  activateTab(location.hash.slice(1) || 'home', false);

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
