(() => {
  const productionEnabled = false;
  const productionEndpoint = 'https://visitor-analytics-vercel-demo.vercel.app/api/track';
  const preview = location.origin === 'http://127.0.0.1:8081' &&
    document.currentScript.dataset.collector === '/view';
  if (!preview && (!productionEnabled || location.protocol !== 'https:')) return;
  const endpoint = preview ? '/view' : productionEndpoint;

  const settings = document.querySelector('#analytics');
  const buttons = settings.querySelectorAll('button');
  const preference = preview ? 'universe.analytics.v1:' : 'universe.analytics.production.v1:';
  const key = preference + location.pathname.replace(/index\.html$/, '');
  let delivery = 'idle';
  let allowed = false;

  function readConsent() {
    try { return localStorage.getItem(key); }
    catch { return null; }
  }

  function showStatus() {
    const labels = {
      idle: 'On', sending: 'On · Sending…', sent: 'On · View counted',
      failed: 'On · View unconfirmed. Select Allow to retry.'
    };
    settings.querySelector('span').textContent = allowed ? labels[delivery] : 'Off';
  }

  async function update(choice) {
    allowed = choice === 'allow';
    settings.classList.toggle('pending', !allowed && choice !== 'decline');
    showStatus();
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(choice === button.value));
    }
    if (!allowed || delivery === 'sending' || delivery === 'sent') return;
    delivery = 'sending';
    showStatus();
    try {
      const device = matchMedia('(max-width: 740px)').matches ? 'compact' : 'wide';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': preview ? 'text/plain' : 'application/json' },
        body: preview ? device : JSON.stringify({ consent: true, screen_size: device }),
        credentials: 'omit', keepalive: true,
        referrerPolicy: 'no-referrer', redirect: 'error', cache: 'no-store'
      });
      delivery = response.ok ? 'sent' : 'failed';
    } catch {
      delivery = 'failed';
    }
    showStatus();
  }

  for (const button of buttons) {
    button.onclick = () => {
      const warning = settings.querySelector('.storage-warning');
      try {
        localStorage.setItem(key, button.value);
        warning.hidden = true;
      } catch { warning.hidden = false; }
      update(button.value);
    };
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) update(readConsent());
  });
  update(readConsent());
  settings.hidden = false;
})();
