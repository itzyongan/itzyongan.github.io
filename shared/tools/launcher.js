(() => {
  const launcher = document.createElement('div');
  // Local SVGs sized for the classic Edge launcher.
  const arrow = `<svg aria-hidden="true" width="14" height="13" viewBox="0 0 14 13" fill="none" stroke="currentColor">
    <path d="M0 6.5h13M7 .5l6 6-6 6"/>
  </svg>`;
  const grid = `<svg class="waffle-icon" width="24" height="24" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><circle cx="4" cy="4" r="1.6"/><circle cx="10" cy="4" r="1.6"/><circle cx="16" cy="4" r="1.6"/><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/><circle cx="4" cy="16" r="1.6"/><circle cx="10" cy="16" r="1.6"/><circle cx="16" cy="16" r="1.6"/></svg>`;
  launcher.innerHTML = `
    <button id="tools-toggle" type="button" popovertarget="tools-panel" aria-label="Portfolio tools" title="Portfolio tools">
      ${grid}
    </button>
    <nav id="tools-panel" popover aria-label="Portfolio navigation">
      <header><strong>Tools</strong><a href="../">Home ${arrow}</a></header>
      <div class="tool-links">
        <a href="../sugar-calculator/"><img src="../sugar-calculator/assets/icons/favicon.svg" alt="">Sugar Calculator</a>
        <a href="../password-strength-checker/"><img src="../password-strength-checker/assets/icons/favicon.svg" alt="">Password Strength Checker</a>
      </div>
      <footer><a href="../#projects">All Tools ${arrow}</a></footer>
    </nav>`;
  const panel = launcher.querySelector('nav');
  for (const link of panel.querySelectorAll('.tool-links a')) {
    if (link.href === new URL('./', location.href).href) link.setAttribute('aria-current', 'page');
  }
  document.body.prepend(launcher);
})();
