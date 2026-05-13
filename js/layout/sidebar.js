import { NAV_LINKS } from '../data/nav.js';
import { isCurrentNavPath } from '../utils/paths.js';

function createSidebar() {
  const aside = document.createElement('aside');
  aside.className = 'sidebar';

  const profile = document.createElement('div');
  profile.className = 'profile';

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.id = 'profile-avatar';
  avatar.setAttribute('aria-hidden', 'true');

  const textBlock = document.createElement('div');
  const nameHeading = document.createElement('h2');
  nameHeading.id = 'profile-name';
  const classLine = document.createElement('p');
  classLine.id = 'profile-class';
  textBlock.append(nameHeading, classLine);
  profile.append(avatar, textBlock);

  const nav = document.createElement('nav');
  nav.className = 'menu';
  nav.setAttribute('aria-label', 'Разделы дашборда');

  for (const link of NAV_LINKS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = link.label;
    btn.dataset.nav = link.path;
    if (isCurrentNavPath(link.path)) {
      btn.classList.add('menu-button--active');
    }
    nav.append(btn);
  }

  aside.append(profile, nav);
  return aside;
}

/** Вставляет сайдбар в `.dashboard`, если его ещё нет */
export function mountLayout() {
  const dash = document.getElementById('app-dashboard');
  if (!dash || dash.querySelector('.sidebar')) return;
  dash.insertBefore(createSidebar(), dash.firstChild);
}
