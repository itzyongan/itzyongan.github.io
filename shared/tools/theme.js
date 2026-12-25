(() => {
  document.documentElement.dataset.theme =
    window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    function syncTheme() {
      document.dispatchEvent(new Event('themechange'));
      const dark = root.dataset.theme === 'dark';
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }

    themeToggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncTheme();
    });

    // If the user hasn't picked a theme manually, follow OS changes live
    if (window.matchMedia) {
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        let saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) {}
        if (saved === 'dark' || saved === 'light') return;
        root.dataset.theme = e.matches ? 'dark' : 'light';
        syncTheme();
      });
    }

    syncTheme();

    // Storage can require starting another process on a cold mobile launch.
    requestAnimationFrame(() => setTimeout(() => {
      let saved;
      try { saved = localStorage.getItem('theme'); } catch { return; }
      if ((saved === 'light' || saved === 'dark') && saved !== root.dataset.theme) {
        root.dataset.theme = saved;
        syncTheme();
      }
    }, 0));
  });
})();
