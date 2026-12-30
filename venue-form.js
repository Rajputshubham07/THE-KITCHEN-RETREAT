document.querySelectorAll('form[data-web3form]').forEach(form => {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const msg = form.querySelector('[role="status"], #cf-msg');
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    if (msg) msg.textContent = 'Sending...';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (msg) msg.textContent = 'Thank you! Your query has been sent.';
        form.reset();
      } else {
        if (msg) msg.textContent = data.message || 'Could not send query. Please try again.';
      }
    } catch {
      if (msg) msg.textContent = 'Network error. Please try again or call +91 88082 44816.';
    } finally {
      btn.disabled = false;
    }
  });
});

document.querySelectorAll('video').forEach(v => {
  v.muted = true;
  v.defaultMuted = true;
  v.volume = 0;
  v.addEventListener('volumechange', () => {
    if (!v.muted || v.volume) {
      v.muted = true;
      v.volume = 0;
    }
  });
});
