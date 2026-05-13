import { resolveNavHref } from './utils/paths.js';

export function initNavDelegation(root = document) {
  root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const btn = target?.closest('[data-nav]');
    if (!btn || !(btn instanceof HTMLElement)) return;
    const path = btn.dataset.nav;
    if (!path) return;
    event.preventDefault();
    window.location.href = resolveNavHref(path);
  });
}
