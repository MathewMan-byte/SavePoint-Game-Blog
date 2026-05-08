// =============================================
//  SAVEPOINT — main.js
//  Navigation, modal, scroll-to-top.
//  Data is fetched from Supabase via articles.js
// =============================================

// =============================================
//  BOOTSTRAP — load data then render
// =============================================

document.addEventListener('DOMContentLoaded', async () => {
  showLoadingState();
  await loadAllData();
  hideLoadingState();
  renderHomeDiveGrid();
});

function showLoadingState() {
  const grid = document.getElementById('home-deepdives-grid');
  if (grid) grid.innerHTML = '<div class="empty-state">Loading...</div>';
}

function hideLoadingState() {
  const grid = document.getElementById('home-deepdives-grid');
  if (grid && grid.innerHTML === '<div class="empty-state">Loading...</div>') {
    grid.innerHTML = '';
  }
}

// =============================================
//  PAGE NAVIGATION
// =============================================

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navMap = {
    reviews:   'nav-reviews',
    deepdives: 'nav-deepdives',
    about:     'nav-about',
  };
  if (navMap[pageId]) {
    document.getElementById(navMap[pageId]).classList.add('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeDropdown();

  // Render the page's content
  if (pageId === 'home')      renderHomeDiveGrid();
  if (pageId === 'reviews')   renderReviews();
  if (pageId === 'deepdives') renderDiveArchive('all');
}

function scrollToSection(id) {
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, 50);
}

// =============================================
//  ARTICLE MODAL
// =============================================

function openArticle(slug, type) {
  const list = type === 'review' ? REVIEWS : DEEPDIVES;
  const a = list.find(item => item.slug === slug);
  if (!a) return;

  const modal   = document.getElementById('article-modal');
  const content = document.getElementById('modal-content');

  const scoreHTML = a.score
    ? `<span class="modal-score">Score: ${a.score}</span>`
    : '';
  const tagClass = a.tagStyle === 'dark' ? 'tag tag-dark' : 'tag';

  content.innerHTML = `
    <div class="modal-hero-img">
      <img src="${a.imageFull || a.image}" alt="${a.title}" loading="lazy"/>
    </div>
    <div class="modal-body">
      <div class="modal-meta">
        <span class="${tagClass}">${a.tag}</span>
        ${scoreHTML}
        <span class="post-meta">${a.date} &middot; ${a.readTime} min read</span>
      </div>
      <h2 class="modal-title">${a.title}</h2>
      <div class="modal-article-body">${a.body}</div>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('article-modal').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// =============================================
//  NAV — HAMBURGER MENU
// =============================================

const menuBtn      = document.getElementById('menuBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

menuBtn.addEventListener('click', e => {
  e.stopPropagation();
  const isOpen = dropdownMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

document.addEventListener('click', closeDropdown);

function closeDropdown() {
  dropdownMenu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
}

// =============================================
//  SCROLL TO TOP
// =============================================

const scrollTopBtn = document.getElementById('scroll-top-btn');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
