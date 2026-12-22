'use strict';
const chapters = [...document.querySelectorAll('.deck > .page')];
const chapterSelect = document.getElementById('academyChapter');
const chapterPosition = document.getElementById('chapterPosition');
const academyHeader = document.querySelector('.topbar');

chapters.forEach((chapter, index) => {
  chapter.id = `capitulo-${index + 1}`;
  const title = chapter.querySelector('h1');
  title.id = `titulo-capitulo-${index + 1}`;
  chapter.setAttribute('aria-labelledby', title.id);
  const option = document.createElement('option');
  option.value = chapter.id;
  option.textContent = `${String(index + 1).padStart(2, '0')} · ${title.textContent.trim()}`;
  chapterSelect.append(option);
});

// Keep wide tables readable inside their own scroll area, never clipped by a card.
document.querySelectorAll('.page table').forEach(table => {
  const container = document.createElement('div');
  container.className = 'academy-table-scroll';
  container.tabIndex = 0;
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', `${table.closest('.page').querySelector('h1').textContent}. Deslize para ver todas as colunas.`);
  table.before(container);
  container.append(table);
});

function updateHeaderHeight() {
  document.documentElement.style.setProperty('--academy-header-height', `${academyHeader.offsetHeight}px`);
}
if (window.ResizeObserver) new ResizeObserver(updateHeaderHeight).observe(academyHeader);
else window.addEventListener('resize', updateHeaderHeight);
updateHeaderHeight();

function showChapterPosition(index) {
  chapterPosition.value = `${String(index + 1).padStart(2, '0')} / ${chapters.length}`;
  chapterPosition.textContent = chapterPosition.value;
}
function updateCurrentChapter() {
  const threshold = academyHeader.getBoundingClientRect().bottom + 28;
  let current = 0;
  chapters.forEach((chapter, index) => { if (chapter.getBoundingClientRect().top <= threshold) current = index; });
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2) current = chapters.length - 1;
  chapterSelect.value = chapters[current].id;
  showChapterPosition(current);
}
chapterSelect.addEventListener('change', () => {
  const chapter = document.getElementById(chapterSelect.value);
  if (!chapter) return;
  showChapterPosition(chapters.indexOf(chapter));
  chapter.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
});
let scrollTimer;
window.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(updateCurrentChapter, 150);
}, { passive: true });
document.getElementById('printAcademy').addEventListener('click', () => window.print());
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && window.parent !== window) {
    window.parent.postMessage({ type: 'autozap:academy-close' }, location.protocol === 'file:' ? '*' : location.origin);
  }
});
document.fonts?.ready.then(updateHeaderHeight);
updateCurrentChapter();
