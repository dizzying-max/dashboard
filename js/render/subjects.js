import { SUBJECTS } from '../data/subjects.js';

export function renderSubjects() {
  const root = document.getElementById('subjects-root');
  if (!root) return;
  root.replaceChildren(
    ...SUBJECTS.map((s) => {
      const row = document.createElement('div');
      row.className = 'subject';
      const label = document.createElement('span');
      label.textContent = s.name;
      const barWrap = document.createElement('div');
      barWrap.className = ['progress', s.variant].filter(Boolean).join(' ');
      const bar = document.createElement('div');
      bar.style.width = `${Math.min(100, Math.max(0, s.percent))}%`;
      barWrap.append(bar);
      row.append(label, barWrap);
      return row;
    }),
  );
}
