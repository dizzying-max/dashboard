export function initLiveDate() {
  const el = document.getElementById('live-date');
  if (!el) return;

  const formatter = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  function tick() {
    const text = formatter.format(new Date()).replace(/\s*г\.?$/, '');
    if (el.textContent !== text) el.textContent = text;
  }

  tick();
  setInterval(tick, 1000);
}
