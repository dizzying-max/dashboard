import { STUDENT } from '../data/student.js';

export function renderProfile() {
  const avatar = document.getElementById('profile-avatar');
  const nameEl = document.getElementById('profile-name');
  const classEl = document.getElementById('profile-class');
  if (!avatar || !nameEl || !classEl) return;
  avatar.textContent = STUDENT.initials;
  nameEl.textContent = STUDENT.name;
  classEl.textContent = STUDENT.classLabel;
}
