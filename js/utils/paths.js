/**
 * @param {string} pathFromRoot например `index.html` или `pages/schedule.html`
 * @returns {string} href относительно текущего документа
 */
export function resolveNavHref(pathFromRoot) {
  const path = location.pathname.replace(/\\/g, '/');
  const inPages = /(^|\/)pages\//.test(path);

  if (pathFromRoot === 'index.html') {
    return inPages ? '../index.html' : './index.html';
  }

  const m = pathFromRoot.match(/^pages\/(.+\.html)$/);
  if (m) {
    return inPages ? m[1] : `pages/${m[1]}`;
  }

  return pathFromRoot;
}

/** Текущий пункт меню по имени файла из корня проекта */
export function isCurrentNavPath(pathFromRoot) {
  const path = location.pathname.replace(/\\/g, '/');
  const file = path.split('/').pop() || '';

  if (pathFromRoot === 'index.html') {
    return file === 'index.html' || file === '';
  }

  const leaf = pathFromRoot.split('/').pop();
  return file === leaf;
}
