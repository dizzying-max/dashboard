import { SUBJECTS } from '../data/subjects.js';

const MAX_GRADE = 5;

function subjectFill(s) {
  if (s.variant === 'blue') return '#3b82f6';
  if (s.variant === 'purple') return '#8b5cf6';
  return '#f59e0b';
}

function polarPoint(cx, cy, r, angleRad) {
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

export function renderPetalChart() {
  const root = document.getElementById('petal-chart-root');
  if (!root) return;

  const items = SUBJECTS.filter((s) => typeof s.grade === 'number');
  if (items.length === 0) {
    root.textContent = 'Нет данных об оценках.';
    return;
  }

  const size = 400;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.36;
  const n = items.length;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.setAttribute('class', 'petal-chart__svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute(
    'aria-label',
    'Лепестковый график: расстояние от центра по каждому предмету пропорционально оценке',
  );

  for (let g = 1; g <= MAX_GRADE; g += 1) {
    const rr = (g / MAX_GRADE) * maxR;
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', String(cx));
    circle.setAttribute('cy', String(cy));
    circle.setAttribute('r', String(rr));
    circle.setAttribute('class', 'petal-chart__ring');
    svg.appendChild(circle);
  }

  items.forEach((s, i) => {
    const a0 = -Math.PI / 2 + (2 * Math.PI * i) / n;
    const a1 = -Math.PI / 2 + (2 * Math.PI * (i + 1)) / n;
    const grade = Math.min(MAX_GRADE, Math.max(0, s.grade));
    const r = (grade / MAX_GRADE) * maxR;

    const p0 = polarPoint(cx, cy, r, a0);
    const p1 = polarPoint(cx, cy, r, a1);
    const largeArc = a1 - a0 > Math.PI ? 1 : 0;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const d = [
      `M ${cx} ${cy}`,
      `L ${p0.x} ${p0.y}`,
      `A ${r} ${r} 0 ${largeArc} 1 ${p1.x} ${p1.y}`,
      'Z',
    ].join(' ');
    path.setAttribute('d', d);
    path.setAttribute('fill', subjectFill(s));
    path.setAttribute('fill-opacity', '0.88');
    path.setAttribute('stroke', '#fff');
    path.setAttribute('stroke-width', '2.5');
    svg.appendChild(path);

    const mid = (a0 + a1) / 2;
    const labelR = Math.max(r * 0.52, 28);
    const pt = polarPoint(cx, cy, labelR, mid);
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', String(pt.x));
    text.setAttribute('y', String(pt.y));
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'middle');
    text.setAttribute('class', 'petal-chart__grade');
    text.textContent = String(s.grade);
    svg.appendChild(text);
  });

  const legend = document.createElement('ul');
  legend.className = 'petal-chart__legend';
  for (const s of items) {
    const li = document.createElement('li');
    const dot = document.createElement('span');
    dot.className = 'petal-chart__dot';
    dot.style.background = subjectFill(s);
    li.append(dot, document.createTextNode(`${s.name} — оценка ${s.grade}`));
    legend.appendChild(li);
  }

  const layout = document.createElement('div');
  layout.className = 'petal-chart__layout';
  layout.append(svg, legend);

  root.replaceChildren(layout);
}
