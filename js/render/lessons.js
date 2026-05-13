import { SUBJECTS } from '../data/subjects.js';

export function renderLessonList(rootId) {
  const root = document.getElementById(rootId);
  if (!root) return;
  const rows = SUBJECTS.filter((s) => s.lessonTime);
  root.replaceChildren(
    ...rows.map((s) => {
      const row = document.createElement('div');
      row.className = 'lesson';
      const time = document.createElement('span');
      time.textContent = s.lessonTime;
      const title = document.createElement('p');
      title.textContent = s.name;
      row.append(time, title);
      return row;
    }),
  );
}
