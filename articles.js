// =============================================
//  SAVEPOINT — articles.js
//  Fetches all data from Supabase.
//  No hardcoded articles — everything lives
//  in the database now.
// =============================================

const SUPABASE_URL = 'https://ehwaashmadacaooqnmvg.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVod2Fhc2htYWRhY2Fvb3FubXZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3MzcxOTYsImV4cCI6MjA5MjMxMzE5Nn0.7_pEpyMtaT-S5AaBghu_6yDVRpjQBDqppU7bLO_ivio';

// These will be populated after fetching from Supabase
let REVIEWS = [];
let DEEPDIVES = [];

async function fetchFromSupabase(table) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*&order=id.asc`, {
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    console.error(`Failed to fetch ${table}:`, response.status, response.statusText);
    return [];
  }

  const data = await response.json();

  // Normalize snake_case DB fields to camelCase used in the JS
  return data.map(row => ({
    slug:      row.slug,
    title:     row.title,
    subtitle:  row.subtitle,
    tag:       row.tag,
    tagStyle:  row.tag_style,
    image:     row.image,
    imageFull: row.image_full,
    date:      row.date,
    readTime:  row.read_time,
    score:     row.score || null,
    body:      row.body
  }));
}

async function loadAllData() {
  const [reviews, deepdives] = await Promise.all([
    fetchFromSupabase('reviews'),
    fetchFromSupabase('deepdives')
  ]);

  REVIEWS   = reviews;
  DEEPDIVES = deepdives;

  renderFeatured();
}

function renderFeatured() {
  const card = document.getElementById('featured-card');
  if (!card) return;

  if (!REVIEWS || REVIEWS.length === 0) return;

  // Latest review = last item (highest id)
  const latest = REVIEWS[REVIEWS.length - 1];
  const tagClass = latest.tagStyle === 'dark' ? 'tag tag-dark' : 'tag';

  card.onclick = () => openArticle(latest.slug, 'review');
  card.innerHTML = `
    <div class="featured-img">
      <img src="${latest.imageFull || latest.image}" alt="${latest.title}" loading="lazy"/>
      <div class="img-overlay"></div>
    </div>
    <div class="featured-body">
      <span class="${tagClass}">${latest.tag}</span>
      <h2>${latest.title}</h2>
      <p>${latest.subtitle}</p>
      <div class="post-meta">${latest.date} &middot; ${latest.readTime} min read</div>
    </div>
  `;
}
