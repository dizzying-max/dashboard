import { mountLayout } from './layout/sidebar.js';
import { initNavDelegation } from './nav.js';
import { renderProfile } from './render/profile.js';
import { renderStatsCards } from './render/stats-cards.js';
import { renderSubjects } from './render/subjects.js';
import { renderLessonList } from './render/lessons.js';
import { renderPetalChart } from './render/petal-chart.js';
import { initLiveDate } from './live-date.js';

function initApp() {
  mountLayout();
  initNavDelegation(document.getElementById('app-dashboard') ?? document);

  renderProfile();
  renderStatsCards();
  renderSubjects();
  renderLessonList('today-lessons-root');
  renderLessonList('schedule-lessons-root');
  renderPetalChart();

  initLiveDate();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
