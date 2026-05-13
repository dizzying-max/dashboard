import { STATS_CARDS } from '../data/stats-cards.js';

export function renderStatsCards() {
  const root = document.getElementById('stats-cards-root');
  if (!root) return;
  root.replaceChildren(
    ...STATS_CARDS.map((c) => {
      const card = document.createElement('div');
      card.className = ['card', c.variant].filter(Boolean).join(' ');
      const title = document.createElement('h2');
      title.textContent = String(c.value);
      const caption = document.createElement('p');
      caption.textContent = c.label;
      card.append(title, caption);
      return card;
    }),
  );
}
