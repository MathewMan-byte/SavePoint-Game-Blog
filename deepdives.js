// =============================================
//  SAVEPOINT — deepdives.js
//  Renders the deep dives archive and home grid
//  from DEEPDIVES array fetched via articles.js
// =============================================

function renderDiveArchive(filter) {
  const list = document.getElementById('dive-archive-list');
  if (!list) return;

  const filtered = filter === 'all'
    ? DEEPDIVES
    : DEEPDIVES.filter(d => d.tag === filter);

  if (!filtered || filtered.length === 0) {
    list.innerHTML = '<div class="empty-state">No entries in this category yet.</div>';
    return;
  }

  list.innerHTML = filtered.map(d => {
    const tagClass = d.tagStyle === 'dark' ? 'tag tag-dark' : 'tag';
    return `
      <div class="review-row dive-row" onclick="openArticle('${d.slug}', 'deepdive')">
        <div class="review-row-img">
          <img src="${d.image}" alt="${d.title}" loading="lazy"/>
        </div>
        <div class="review-row-body">
          <div style="margin-bottom:0.35rem;">
            <span class="${tagClass}" style="margin-bottom:0">${d.tag}</span>
          </div>
          <h3>${d.title}</h3>
          <p>${d.subtitle}</p>
          <div class="post-meta" style="margin-top:0.5rem;">${d.date} &middot; ${d.readTime} min read</div>
        </div>
        <div class="dive-read-indicator">
          <span class="dive-arrow">&rarr;</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderHomeDiveGrid() {
  const grid = document.getElementById('home-deepdives-grid');
  if (!grid) return;

  if (!DEEPDIVES || DEEPDIVES.length === 0) {
    grid.innerHTML = '<div class="empty-state">No deep dives yet.</div>';
    return;
  }

  const recent = [...DEEPDIVES].reverse().slice(0, 6);

  grid.innerHTML = recent.map(d => {
    const tagClass = d.tagStyle === 'dark' ? 'tag tag-dark' : 'tag';
    return `
      <div class="post-card" onclick="openArticle('${d.slug}', 'deepdive')">
        <div class="post-card-img">
          <img src="${d.image}" alt="${d.title}" loading="lazy"/>
        </div>
        <div class="post-card-body">
          <span class="${tagClass}">${d.tag}</span>
          <h3>${d.title}</h3>
          <p>${d.subtitle.split('.')[0]}.</p>
          <div class="post-meta">${d.date} &middot; ${d.readTime} min</div>
        </div>
      </div>
    `;
  }).join('');
}

function filterDives(category) {
  document.querySelectorAll('.dive-filter-pills .score-pill').forEach(pill => {
    const text = pill.textContent.trim();
    pill.classList.remove('active-filter', 's', 'a', 'b', 'c');

    if (text === 'All') {
      pill.classList.add(category === 'all' ? 's' : 'c');
      if (category === 'all') pill.classList.add('active-filter');
    } else if (text === 'Deep Dive') {
      pill.classList.add(category === 'Deep Dive' ? 'a' : 'c');
      if (category === 'Deep Dive') pill.classList.add('active-filter');
    } else if (text === 'Essay') {
      pill.classList.add(category === 'Essay' ? 'b' : 'c');
      if (category === 'Essay') pill.classList.add('active-filter');
    }
  });

  renderDiveArchive(category);
}
