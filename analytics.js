(() => {
  const productionEnabled = true;
  const productionEndpoint = 'https://visitor-analytics-vercel-demo.vercel.app/api/track';
  const preview = location.origin === 'http://127.0.0.1:8187' &&
    document.currentScript.dataset.collector === '/view';
  if (!preview && (!productionEnabled || location.origin !== 'https://jiiannt.github.io' || !/^\/our-little-universe\.\/(index\.html)?$/.test(location.pathname))) return;
  const endpoint = preview ? '/view' : productionEndpoint;

  const settings = document.querySelector('#analytics');
  if (settings?.dataset.notice !== 'survey-v6' || window.top !== window.self) return;
  const buttons = settings.querySelectorAll('button');
  const preference = preview ? 'universe.location.preview.survey.v6:' : 'universe.location.production.survey.v6:';
  const key = preference + location.pathname.replace(/index\.html$/, '');
  let requestKey;
  let delivery = 'idle';
  let allowed = false;

  function readConsent() {
    try { return sessionStorage.getItem(key); }
    catch { return null; }
  }

  // Only one non-identifying month marker is retained. Never transmit it.
  // This reduces ordinary reloads, not deliberate resets or multiple devices.
  const marker = (preview ? 'demo' : 'production') + ':our-little-universe:geo-month';
  async function claimGeography() {
    try {
      return await navigator.locks.request(marker, { ifAvailable: true }, lock => {
        if (!lock || readConsent() !== 'allow') return false;
        const month = new Date().toISOString().slice(0, 7);
        if ((localStorage.getItem(marker) ?? '') >= month) return false;
        // Claim before sending. A lost response must not enable a second attempt.
        localStorage.setItem(marker, month);
        return localStorage.getItem(marker) === month ? month : false;
      });
    } catch {
      return false;
    }
  }

  function showStatus() {
    const labels = {
      idle: 'On', sending: 'On · Sending…', sent: 'On · View counted',
      failed: 'On · View unconfirmed. Select your choice to retry.'
    };
    settings.querySelector('span').textContent = allowed ? labels[delivery] : 'Off';
  }

  async function update(choice) {
    allowed = choice === 'allow' || choice === 'traffic';
    showStatus();
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(choice === button.value));
    }
    if (!allowed || delivery === 'sending' || delivery === 'sent') return;
    delivery = 'sending';
    showStatus();
    try {
      const geographic = choice === 'allow' && await claimGeography();
      const current = readConsent();
      if (!allowed || (current !== 'allow' && current !== 'traffic')) {
        delivery = 'idle';
        showStatus();
        return;
      }
      const includeGeo = geographic && current === 'allow';
      requestKey ??= crypto.randomUUID();
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ consent: true, location_consent: includeGeo,
          notice: includeGeo ? 'traffic-geo-v6/' + geographic : 'traffic-only-v2', request_key: requestKey }),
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
        sessionStorage.setItem(key, button.value);
        warning.hidden = true;
      } catch {
        warning.hidden = false;
        update('decline');
        return;
      }
      update(button.value);
    };
  }
  window.addEventListener('pageshow', event => {
    if (event.persisted) update(readConsent());
  });
  update(readConsent());
  document.querySelector('#analytics-off').hidden = true;
  settings.hidden = false;
})();
