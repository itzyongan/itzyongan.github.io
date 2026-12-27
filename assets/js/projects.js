// GitHub repository IDs stay the same across renames and transfers.
const projectGrid = document.querySelector('#projects .projects');
const refreshInterval = 10 * 60 * 1000;
function renderLanguages(container, languages) {
  const entries = Object.entries(languages).sort((a, b) => b[1] - a[1]);
  container.replaceChildren(
    ...entries.map(([name]) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = name;
      return chip;
    }),
  );
  container.style.display = entries.length ? '' : 'none';
}

const refreshers = Array.from(projectGrid.children, (card) => {
  const id = card.dataset.repoId;
  const key = 'project-metadata:' + id;
  const languageKey = 'project-languages:' + id;
  const languages = card.querySelector('.chips');

  let languageCheck = 0;
  async function refreshLanguages() {
    if (Date.now() - languageCheck < refreshInterval) return;
    try {
      const cached = JSON.parse(localStorage.getItem(languageKey));
      if (cached?.updated > languageCheck) {
        renderLanguages(languages, cached.languages);
        languageCheck = cached.updated;
        if (Date.now() - languageCheck < refreshInterval) return;
      }
    } catch {
      /* Storage is optional. */
    }
    languageCheck = Date.now();
    try {
      const response = await fetch('https://api.github.com/repositories/' + id + '/languages', {
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return;
      const data = { languages: await response.json(), updated: languageCheck };
      renderLanguages(languages, data.languages);
      localStorage.setItem(languageKey, JSON.stringify(data));
    } catch {
      /* Keep the last available breakdown. */
    }
  }

  const live = card.querySelector('.btn.p');
  const repo = card.querySelector('.btn:not(.p)');
  const description = card.querySelector('p');
  const title = card.querySelector('h3');
  const heading = document.createElement('div');
  heading.className = 'project-heading';
  title.before(heading);
  heading.append(title);
  const stars = document.createElement('span');
  stars.className = 'project-stars';
  stars.setAttribute('role', 'img');

  function render(data) {
    if (!data.html_url?.startsWith('https://github.com/')) return;
    repo.href = data.html_url;
    const count = data.stargazers_count;
    if (Number.isInteger(count)) {
      card.dataset.stars = count;
      stars.textContent = count.toLocaleString();
      stars.title = count === 1 ? '1 GitHub star' : count.toLocaleString() + ' GitHub stars';
      stars.setAttribute('aria-label', stars.title);
      heading.append(stars);
    }
    description.textContent = data.description || '';
    description.hidden = !data.description;
    const hasWebsite = /^https?:\/\//i.test(data.homepage || '');
    live.hidden = !hasWebsite;
    if (hasWebsite) live.href = data.homepage;
    else live.removeAttribute('href');
  }

  let updated = 0;
  let lastAttempt = 0;
  return async () => {
    void refreshLanguages();
    try {
      const cached = JSON.parse(localStorage.getItem(key));
      if (cached && cached.updated > updated) {
        render(cached);
        if (Number.isInteger(cached.stargazers_count)) updated = cached.updated;
      }
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
    if (Date.now() - Math.max(updated, lastAttempt) < refreshInterval) return;
    lastAttempt = Date.now();

    try {
      const response = await fetch('https://api.github.com/repositories/' + id, {
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return;
      const { html_url, homepage, description, stargazers_count } = await response.json();
      updated = Date.now();
      const data = { html_url, homepage, description, stargazers_count, updated };
      render(data);
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      /* Keep the last available card details while offline. */
    }
  };
});

function sortProjects() {
  const cards = Array.from(projectGrid.children);
  cards.sort((a, b) => (b.dataset.stars ?? -1) - (a.dataset.stars ?? -1));
  cards.forEach((card, index) => {
    const current = projectGrid.children[index];
    if (current !== card) projectGrid.insertBefore(card, current);
  });
}

async function refreshProjects() {
  const requests = refreshers.map((refresh) => refresh());
  sortProjects();
  await Promise.all(requests);
  sortProjects();
}

refreshProjects();
setInterval(() => {
  if (!document.hidden) refreshProjects();
}, 60000);
