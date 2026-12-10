export function monitor(registration) {
  const status = document.getElementById('offline-status');
  const failed = 'Offline copy unavailable. Reconnect to retry.';
  const scope = new URL('./', location.href).href;
  const workers = navigator.serviceWorker;
  let check = 0;

  function verify() {
    const worker = workers.controller;
    if (worker?.scriptURL !== new URL('sw.js', scope).href) return;
    const id = ++check;
    const channel = new MessageChannel();
    function finish(ready) {
      clearTimeout(timer);
      channel.port1.close();
      if (id === check) status.textContent = ready ? '' : failed;
    }
    const timer = setTimeout(() => finish(false), 30000);
    channel.port1.onmessage = event => finish(event.data === true);
    try {
      worker.postMessage({ type: 'check-offline', online: navigator.onLine }, [channel.port2]);
    } catch { finish(false); }
  }

  function watchRegistration(registration) {
    function watchInstall() {
      const worker = registration.installing;
      if (!worker) return;
      function changed() {
        if (worker.state === 'redundant' && !workers.controller) status.textContent = failed;
      }
      worker.addEventListener('statechange', changed);
      changed();
    }
    registration.addEventListener('updatefound', watchInstall);
    watchInstall();
    if (!registration.active && !registration.installing && !registration.waiting) status.textContent = failed;
  }

  workers.addEventListener('controllerchange', verify);
  window.addEventListener('pageshow', event => {
    if (event.persisted) verify();
  });
  window.addEventListener('online', async () => {
    verify();
    try {
      const registration = await workers.getRegistration(scope);
      if (registration?.scope === scope) await registration.update();
      else watchRegistration(await workers.register('./sw.js', { scope: './', updateViaCache: 'none' }));
    } catch { /* The connection may still be down. */ }
  });
  if (registration) watchRegistration(registration);
  else if (!workers.controller) status.textContent = failed;
  verify();
}
