// =============================================
//  SAVEPOINT — reviews.js
//  Renders the reviews list from REVIEWS array.
//  Data is now fetched from Supabase via articles.js
// =============================================

function renderReviews() {
  const list = document.getElementById('reviews-list');
  if (!list) return;

  if (!REVIEWS || REVIEWS.length === 0) {
    list.innerHTML = '<div class="empty-state">No reviews yet.</div>';
    return;
  }

  list.innerHTML = REVIEWS.map(r => {
    const tagClass = r.tagStyle === 'dark' ? 'tag tag-dark' : 'tag';
    return `
      <div class="review-row" onclick="openArticle('${r.slug}', 'review')">
        <div class="review-row-img">
          <img src="${r.image}" alt="${r.title}" loading="lazy"/>
        </div>
        <div class="review-row-body">
          <div style="margin-bottom:0.35rem;">
            <span class="${tagClass}" style="margin-bottom:0">${r.tag}</span>
          </div>
          <h3>${r.title}</h3>
          <p>${r.subtitle}</p>
          <div class="post-meta" style="margin-top:0.5rem;">${r.date} &middot; ${r.readTime} min read</div>
        </div>
        <div class="review-row-score ${r.score.toLowerCase()}">${r.score}</div>
      </div>
    `;
  }).join('');
}
