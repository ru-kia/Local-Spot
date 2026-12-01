/* =========================================================
   LocalSpot — app logic
   Multi-page site: index, explore, place, profile, login, signup
   Accounts, favourites and reviews are saved in localStorage
   (demo only — a real product would use a backend).
   ========================================================= */
'use strict';

/* ---------- Helpers ---------- */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = () => $('#app');

window.FALLBACK_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd9c4"/><stop offset="1" stop-color="#f6b48f"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><text x="200" y="165" font-size="64" text-anchor="middle">📍</text></svg>'
  );
const IMG_ERR = `onerror="this.onerror=null;this.src=FALLBACK_IMG"`;

const ICON = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
};
const ico = (name) =>
  `<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON[name]}</svg></span>`;

const catIcon = (name) => (CATEGORIES.find((c) => c.name === name) || {}).icon || '📍';
const fmtDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

function toast(message, type = 'success') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  $('#toasts').appendChild(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 320);
  }, 3000);
}

/* ---------- Storage ---------- */
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  },
};

/* ---------- Auth ---------- */
const Auth = {
  users: () => store.get('ls_users', []),
  current() {
    const email = store.get('ls_session', null);
    return email ? this.users().find((u) => u.email === email) || null : null;
  },
  signup({ name, email, password }) {
    const users = this.users();
    if (users.some((u) => u.email === email)) return { error: 'An account with that email already exists.' };
    users.push({ id: Date.now(), name, email, password });
    store.set('ls_users', users);
    store.set('ls_session', email);
    Favs.mergeGuest(email);
    return { ok: true };
  },
  login(email, password) {
    const user = this.users().find((u) => u.email === email && u.password === password);
    if (!user) return { error: 'Incorrect email or password.' };
    store.set('ls_session', email);
    Favs.mergeGuest(email);
    return { ok: true };
  },
  logout() {
    store.set('ls_session', null);
  },
};

/* ---------- Favourites ---------- */
// Favourites work without an account (saved under "__guest" on this device).
// When someone logs in or signs up, their guest favourites move into their account.
const GUEST = '__guest';
const Favs = {
  all: () => store.get('ls_favs', {}),
  key() {
    const u = Auth.current();
    return u ? u.email : GUEST;
  },
  list() {
    return this.all()[this.key()] || [];
  },
  has(id) {
    return this.list().includes(id);
  },
  toggle(id) {
    const all = this.all();
    const key = this.key();
    const list = all[key] || [];
    const idx = list.indexOf(id);
    if (idx > -1) list.splice(idx, 1);
    else list.push(id);
    all[key] = list;
    store.set('ls_favs', all);
    return idx === -1; // true if now saved
  },
  mergeGuest(email) {
    const all = this.all();
    const guest = all[GUEST] || [];
    if (!guest.length) return;
    all[email] = [...new Set([...(all[email] || []), ...guest])];
    delete all[GUEST];
    store.set('ls_favs', all);
  },
};

/* ---------- Reviews ---------- */
const Reviews = {
  userReviews: () => store.get('ls_reviews', []),
  forPlace(placeId) {
    return [...SEED_REVIEWS, ...this.userReviews()]
      .filter((r) => r.placeId === placeId)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  mine() {
    const u = Auth.current();
    return u ? this.userReviews().filter((r) => r.email === u.email) : [];
  },
  add(review) {
    const list = this.userReviews();
    list.push(review);
    store.set('ls_reviews', list);
  },
  update(id, rating, text) {
    const list = this.userReviews();
    const r = list.find((x) => x.id === id);
    if (r) {
      r.rating = rating;
      r.text = text;
      r.edited = true;
    }
    store.set('ls_reviews', list);
  },
  remove(id) {
    store.set('ls_reviews', this.userReviews().filter((r) => r.id !== id));
  },
  stats(placeId) {
    const list = this.forPlace(placeId);
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    list.forEach((r) => dist[r.rating]++);
    const count = list.length;
    const avg = count ? list.reduce((s, r) => s + r.rating, 0) / count : 0;
    return { avg, count, dist };
  },
};

/* ---------- Reusable components ---------- */
const starsHTML = (avg) =>
  `<span class="stars" style="--pct:${(avg / 5) * 100}%" role="img" aria-label="${avg.toFixed(1)} out of 5 stars"></span>`;

function placeCard(p) {
  const { avg, count } = Reviews.stats(p.id);
  const saved = Favs.has(p.id);
  return `
  <article class="card place-card">
    <a class="card-img" href="place.html?id=${p.id}" aria-label="View ${esc(p.name)}">
      <img loading="lazy" src="${p.images[0]}" alt="${esc(p.name)}" ${IMG_ERR} />
      <span class="tag">${catIcon(p.category)} ${esc(p.category)}</span>
    </a>
    <button class="fav-btn ${saved ? 'active' : ''}" data-fav="${p.id}" aria-pressed="${saved}"
      aria-label="Save ${esc(p.name)} to favourites">${ico('heart')}</button>
    <div class="card-body">
      <div class="card-top">
        <h3><a href="place.html?id=${p.id}">${esc(p.name)}</a></h3>
        <span class="rating">${count ? `<b>★</b> ${avg.toFixed(1)} <small>(${count})</small>` : '<small>New</small>'}</span>
      </div>
      <p class="loc">${ico('pin')} ${esc(p.location)}</p>
      <p class="desc">${esc(p.short)}</p>
      <a class="btn btn-outline btn-sm" href="place.html?id=${p.id}">View details</a>
    </div>
  </article>`;
}

const locationOptions = (selected = 'All') =>
  ['All', ...LOCATIONS].map((l) => `<option value="${l}" ${l === selected ? 'selected' : ''}>${l === 'All' ? 'All locations' : l}</option>`).join('');
const categoryOptions = (selected = 'All') =>
  ['All', ...CATEGORIES.map((c) => c.name)].map((c) => `<option value="${c}" ${c === selected ? 'selected' : ''}>${c === 'All' ? 'All categories' : c}</option>`).join('');

function fieldGroup(id, label, type, autocomplete, placeholder = '') {
  return `
  <div class="field-group">
    <label for="${id}">${label}</label>
    <input class="control" id="${id}" name="${id}" type="${type}" autocomplete="${autocomplete}" placeholder="${placeholder}" />
    <p class="error" data-err="${id}"></p>
  </div>`;
}

function setError(form, name, message) {
  const el = $(`[data-err="${name}"]`, form);
  if (el) el.textContent = message || '';
  const input = form.elements[name];
  if (input && input.classList) input.classList.toggle('invalid', Boolean(message));
}

const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

/* ---------- Query / sort ---------- */
// Lower-cases and strips accents so "cafe" matches "Café"
const normalize = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function queryPlaces({ q = '', cat = 'All', loc = 'All', sort = 'popular' }) {
  const term = normalize(q.trim());
  const list = PLACES.filter((p) => {
    if (cat !== 'All' && p.category !== cat) return false;
    if (loc !== 'All' && p.location !== loc) return false;
    if (!term) return true;
    return normalize([p.name, p.location, p.address, p.category, p.short].join(' ')).includes(term);
  });
  const sorters = {
    popular: (a, b) => b.popularity - a.popularity,
    rating: (a, b) => Reviews.stats(b.id).avg - Reviews.stats(a.id).avg || b.popularity - a.popularity,
    newest: (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return list.sort(sorters[sort] || sorters.popular);
}

/* =========================================================
   PAGES
   ========================================================= */

/* ---------- Home ---------- */
function renderHome() {
  document.title = 'LocalSpot — Discover Places Worth Exploring';
  const trending = [...PLACES].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const recent = [...PLACES].sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt)).slice(0, 4);
  const [m1, m2, m3] = [PLACES[0], PLACES[1], PLACES[2]];
  const topRated = [...PLACES].sort((a, b) => Reviews.stats(b.id).avg - Reviews.stats(a.id).avg || b.popularity - a.popularity)[0];
  const top = Reviews.stats(topRated.id);

  app().innerHTML = `
  <section class="hero">
    <div class="container">
      <span class="hero-eyebrow">📍 Nairobi · Naivasha · Kiambu</span>
      <h1>Discover Places <em>Worth Exploring.</em></h1>
      <p class="lead">Find restaurants, cafés, bowling, go-karting, outdoor escapes and more across Nairobi, Naivasha and Kiambu.</p>

      <form class="hero-search" id="heroSearch" role="search">
        <label class="field grow">${ico('search')}
          <span class="visually-hidden">Search places</span>
          <input type="search" name="q" placeholder="Search by place name or location" />
        </label>
        <label class="field">${ico('pin')}
          <span class="visually-hidden">Location</span>
          <select name="loc">${locationOptions()}</select>
        </label>
        <label class="field">
          <span class="visually-hidden">Category</span>
          <select name="cat">${categoryOptions()}</select>
        </label>
        <button class="btn btn-primary" type="submit">Search</button>
      </form>

      <div class="hero-visual">
        <div class="mosaic">
          ${[m1, m2, m3]
            .map(
              (p) => `<a href="place.html?id=${p.id}" aria-label="${esc(p.name)}">
                <img src="${p.images[0]}" alt="${esc(p.name)}" ${IMG_ERR} />
                <span class="cap">${catIcon(p.category)} ${esc(p.name)}</span>
              </a>`
            )
            .join('')}
        </div>
        <div class="float-card left">
          <div class="badge-ico">🎳</div>
          <strong>Eat, play, explore</strong>
          <span>Restaurants, activities and day trips in three areas.</span>
        </div>
        <a class="float-card right" href="place.html?id=${topRated.id}">
          <strong>${esc(topRated.name)}</strong>
          <span>${top.count ? `${starsHTML(top.avg)} ${top.avg.toFixed(1)} · Top rated` : `${esc(topRated.location)} · Trending now`}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="section container" aria-labelledby="catHead">
    <div class="section-head">
      <div><h2 id="catHead">Browse by category</h2><p>Jump straight to what you’re in the mood for.</p></div>
    </div>
    <div class="categories">
      ${CATEGORIES.map(
        (c) => `<a class="cat-tile" href="explore.html?cat=${encodeURIComponent(c.name)}">
          <div class="emoji" aria-hidden="true">${c.icon}</div>${c.name}</a>`
      ).join('')}
    </div>
  </section>

  <section class="section container" aria-labelledby="trendHead">
    <div class="section-head">
      <div><h2 id="trendHead">Featured &amp; trending</h2><p>The places everyone’s talking about right now.</p></div>
      <a class="link-arrow" href="explore.html">See all →</a>
    </div>
    <div class="grid">${trending.map(placeCard).join('')}</div>
  </section>

  <section class="section container" aria-labelledby="newHead">
    <div class="section-head">
      <div><h2 id="newHead">Recently added</h2><p>Fresh discoveries from the community.</p></div>
      <a class="link-arrow" href="explore.html?sort=newest">Browse newest →</a>
    </div>
    <div class="grid">${recent.map(placeCard).join('')}</div>
  </section>

  ${
    Auth.current()
      ? ''
      : `<section class="container">
      <div class="cta">
        <div><h2>Save your favourites. Share your finds.</h2>
        <p>Create a free account to save places, rate them and write reviews for other explorers.</p></div>
        <a class="btn" href="signup.html">Create free account</a>
      </div></section>`
  }`;

  $('#heroSearch').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const p = new URLSearchParams();
    ['q', 'loc', 'cat'].forEach((k) => {
      const v = (f.get(k) || '').trim();
      if (v && v !== 'All') p.set(k, v);
    });
    location.href = 'explore.html' + (p.toString() ? '?' + p.toString() : '');
  });
}

/* ---------- Explore ---------- */
function renderExplore(params) {
  document.title = 'Explore places · LocalSpot';
  const state = {
    q: params.get('q') || '',
    cat: params.get('cat') || 'All',
    loc: params.get('loc') || 'All',
    sort: params.get('sort') || 'popular',
  };

  app().innerHTML = `
  <div class="container">
    <div class="page-head">
      <h1>Explore places</h1>
      <p>Search, filter and sort to find your next favourite spot.</p>

      <div class="card filters">
        <div class="filter-row">
          <div class="input-wrap">${ico('search')}
            <label class="visually-hidden" for="fQ">Search places</label>
            <input class="control" id="fQ" type="search" placeholder="Search by name, area or keyword" value="${esc(state.q)}" />
          </div>
          <div>
            <label class="visually-hidden" for="fLoc">Location</label>
            <select class="control" id="fLoc">${locationOptions(state.loc)}</select>
          </div>
          <div>
            <label class="visually-hidden" for="fSort">Sort by</label>
            <select class="control" id="fSort">
              <option value="popular">Sort: Most popular</option>
              <option value="rating">Sort: Highest rated</option>
              <option value="newest">Sort: Newest</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>
          </div>
        </div>
        <div class="chips" id="chips" role="group" aria-label="Filter by category"></div>
      </div>
    </div>

    <div class="results-meta"><span id="resultCount"></span></div>
    <div class="grid" id="results" aria-live="polite"></div>
  </div>`;

  $('#fSort').value = state.sort;

  function drawChips() {
    $('#chips').innerHTML = ['All', ...CATEGORIES.map((c) => c.name)]
      .map(
        (c) =>
          `<button type="button" class="chip ${state.cat === c ? 'active' : ''}" data-cat="${c}" aria-pressed="${state.cat === c}">${
            c === 'All' ? 'All' : catIcon(c) + ' ' + c
          }</button>`
      )
      .join('');
  }

  function update() {
    drawChips();
    const list = queryPlaces(state);
    $('#resultCount').innerHTML = `<strong>${list.length}</strong> ${list.length === 1 ? 'place' : 'places'} found`;
    $('#results').innerHTML = list.length
      ? list.map(placeCard).join('')
      : `<div class="empty card">
          <div class="big">🔎</div>
          <h3>No places match your search</h3>
          <p class="muted">Try a different keyword or clear your filters.</p>
          <button class="btn btn-primary" id="clearFilters">Clear filters</button>
        </div>`;

    const p = new URLSearchParams();
    if (state.q.trim()) p.set('q', state.q.trim());
    if (state.cat !== 'All') p.set('cat', state.cat);
    if (state.loc !== 'All') p.set('loc', state.loc);
    if (state.sort !== 'popular') p.set('sort', state.sort);
    history.replaceState(null, '', 'explore.html' + (p.toString() ? '?' + p.toString() : ''));
  }

  $('#fQ').addEventListener('input', (e) => { state.q = e.target.value; update(); });
  $('#fLoc').addEventListener('change', (e) => { state.loc = e.target.value; update(); });
  $('#fSort').addEventListener('change', (e) => { state.sort = e.target.value; update(); });
  $('#chips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.cat = b.dataset.cat;
    update();
  });
  $('#results').addEventListener('click', (e) => {
    if (!e.target.closest('#clearFilters')) return;
    Object.assign(state, { q: '', cat: 'All', loc: 'All', sort: 'popular' });
    $('#fQ').value = '';
    $('#fLoc').value = 'All';
    $('#fSort').value = 'popular';
    update();
  });

  update();
}

/* ---------- Place details ---------- */
function renderPlace(params, id = params.get('id')) {
  const p = PLACES.find((x) => x.id === Number(id));
  if (!p) return renderNotFound();
  document.title = `${p.name} · LocalSpot`;
  const saved = Favs.has(p.id);
  let editingId = null;

  app().innerHTML = `
  <div class="container detail">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="explore.html">Explore</a> / <span>${esc(p.name)}</span></nav>
    <div class="detail-grid">
      <div>
        <div class="gallery">
          <div class="gallery-main"><img id="mainImg" src="${p.images[0]}" alt="${esc(p.name)} photo 1" ${IMG_ERR} /></div>
          <div class="thumbs">
            ${p.images
              .map(
                (src, i) => `<button class="thumb ${i === 0 ? 'active' : ''}" data-thumb="${i}" aria-label="Show photo ${i + 1}">
                  <img src="${src}" alt="" ${IMG_ERR} /></button>`
              )
              .join('')}
          </div>
        </div>

        <div class="detail-head">
          <span class="tag tag-soft">${catIcon(p.category)} ${esc(p.category)}</span>
          <h1>${esc(p.name)}</h1>
          <p class="loc">${ico('pin')} ${esc(p.address)}</p>
          <div class="rating-line" id="headRating"></div>
        </div>

        <h2 class="h-sm">About this place</h2>
        <p class="about">${esc(p.description)}</p>

        <section class="reviews" aria-labelledby="revHead">
          <h2 class="h-sm" id="revHead">Ratings &amp; reviews</h2>
          <div id="reviews"></div>
        </section>
      </div>

      <aside class="side">
        <div class="card side-card">
          <button class="btn btn-outline btn-block fav-toggle ${saved ? 'active' : ''}" data-fav="${p.id}" aria-pressed="${saved}">
            ${ico('heart')} <span class="fav-label">${saved ? 'Saved to favourites' : 'Add to favourites'}</span>
          </button>
          <div>
            <h3>Opening hours</h3>
            <ul class="hours">${p.hours.map(([d, t]) => `<li><span>${d}</span><span>${t}</span></li>`).join('')}</ul>
          </div>
          <div>
            <h3>Location &amp; contact</h3>
            <ul class="contact">
              <li>${ico('pin')} <span>${esc(p.address)}</span></li>
              ${p.phone ? `<li>${ico('phone')} <a href="tel:${p.phone.replace(/\s/g, '')}">${esc(p.phone)}</a></li>` : ''}
              ${p.website ? `<li>${ico('globe')} <span>${esc(p.website)}</span></li>` : ''}
              ${!p.phone ? `<li class="muted">No phone number listed.</li>` : ''}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  </div>`;

  // Gallery
  $$('.thumb').forEach((btn) =>
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.thumb);
      const img = $('#mainImg');
      img.onerror = () => { img.onerror = null; img.src = FALLBACK_IMG; };
      img.src = p.images[i];
      img.alt = `${p.name} photo ${i + 1}`;
      $$('.thumb').forEach((b) => b.classList.toggle('active', b === btn));
    })
  );

  /* Reviews block */
  function drawReviews() {
    const user = Auth.current();
    const list = Reviews.forPlace(p.id);
    const { avg, count, dist } = Reviews.stats(p.id);
    const mine = user ? list.find((r) => r.email === user.email) : null;
    const editing = editingId ? list.find((r) => r.id === editingId) : null;
    const showForm = user && (!mine || editing);

    $('#headRating').innerHTML = count
      ? `${starsHTML(avg)} <span>${avg.toFixed(1)}</span>
         <span class="muted">(${count} ${count === 1 ? 'review' : 'reviews'})</span>`
      : `<span class="muted">No reviews yet. Be the first to rate this place.</span>`;

    $('#reviews').innerHTML = `
      <div class="card rating-summary">
        <div class="big-score">
          <div class="num">${count ? avg.toFixed(1) : '–'}</div>
          ${starsHTML(avg)}
          <div class="muted">${count ? `${count} ${count === 1 ? 'review' : 'reviews'}` : 'No reviews yet'}</div>
        </div>
        <div class="dist">
          ${[5, 4, 3, 2, 1]
            .map(
              (s) => `<div class="dist-row"><span>${s}★</span>
                <div class="bar"><i style="width:${count ? (dist[s] / count) * 100 : 0}%"></i></div>
                <span>${dist[s]}</span></div>`
            )
            .join('')}
        </div>
      </div>

      ${
        !user
          ? `<div class="card notice">
              <div><strong>Been here?</strong><br><span class="muted">Log in to rate this place and share your thoughts.</span></div>
              <a class="btn btn-primary btn-sm" href="login.html" data-redirect>Log in to review</a>
            </div>`
          : mine && !editing
          ? `<div class="card notice"><span>✅ You’ve reviewed this place. You can edit or delete your review below.</span></div>`
          : ''
      }

      ${
        showForm
          ? `<form class="card review-form" id="reviewForm" novalidate>
              <h3>${editing ? 'Edit your review' : 'Write a review'}</h3>
              <div class="field-group">
                <label id="rateLabel">Your rating</label>
                <div class="star-input" role="radiogroup" aria-labelledby="rateLabel">
                  ${[5, 4, 3, 2, 1]
                    .map(
                      (n) => `<input type="radio" name="rating" id="star${n}" value="${n}" />
                              <label for="star${n}" title="${n} star${n > 1 ? 's' : ''}"><span class="visually-hidden">${n} stars</span>★</label>`
                    )
                    .join('')}
                </div>
                <p class="error" data-err="rating"></p>
              </div>
              <div class="field-group">
                <label for="comment">Your review</label>
                <textarea class="control" id="comment" name="comment" maxlength="500" placeholder="What did you love? Any tips for other visitors?"></textarea>
                <div class="hint"><span class="error" data-err="comment"></span><span id="charCount">0/500</span></div>
              </div>
              <div class="form-actions">
                <button class="btn btn-primary" type="submit">${editing ? 'Update review' : 'Submit review'}</button>
                ${editing ? '<button class="btn btn-outline" type="button" data-cancel>Cancel</button>' : ''}
              </div>
            </form>`
          : ''
      }

      <div class="review-list">
        ${list
          .map((r) => {
            const isMine = user && r.email === user.email;
            return `<article class="card review ${isMine ? 'mine' : ''}">
              <div class="review-top">
                <div class="avatar">${esc(r.user.charAt(0).toUpperCase())}</div>
                <div>
                  <div class="who">${esc(r.user)}${isMine ? '<span class="badge">You</span>' : ''}</div>
                  <div class="when">${fmtDate(r.date)}${r.edited ? ' · edited' : ''}</div>
                </div>
              </div>
              ${starsHTML(r.rating)}
              <p>${esc(r.text)}</p>
              ${
                isMine
                  ? `<div class="review-actions">
                      <button class="btn btn-outline btn-sm" data-edit="${r.id}">Edit</button>
                      <button class="btn btn-danger btn-sm" data-delete="${r.id}">Delete</button>
                    </div>`
                  : ''
              }
            </article>`;
          })
          .join('')}
      </div>`;

    const form = $('#reviewForm');
    if (!form) return;
    const ta = form.elements.comment;
    if (editing) {
      $(`#star${editing.rating}`, form).checked = true;
      ta.value = editing.text;
    }
    const count2 = () => ($('#charCount').textContent = `${ta.value.length}/500`);
    count2();
    ta.addEventListener('input', count2);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const rating = Number(form.elements.rating.value || 0);
      const text = ta.value.trim();
      setError(form, 'rating', rating ? '' : 'Please choose a star rating.');
      setError(form, 'comment', text.length < 10 ? 'Please write at least 10 characters.' : '');
      if (!rating || text.length < 10) return;

      if (editing) {
        Reviews.update(editing.id, rating, text);
        toast('Your review was updated');
      } else {
        Reviews.add({
          id: 'u' + Date.now(),
          placeId: p.id,
          user: user.name,
          email: user.email,
          rating,
          text,
          date: new Date().toISOString(),
        });
        toast('Thanks! Your review was posted');
      }
      editingId = null;
      drawReviews();
    });
  }

  $('#reviews').addEventListener('click', (e) => {
    const edit = e.target.closest('[data-edit]');
    const del = e.target.closest('[data-delete]');
    if (edit) {
      editingId = edit.dataset.edit;
      drawReviews();
      $('#reviewForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (del) {
      if (confirm('Delete your review? This can’t be undone.')) {
        Reviews.remove(del.dataset.delete);
        editingId = null;
        drawReviews();
        toast('Review deleted', 'info');
      }
    } else if (e.target.closest('[data-cancel]')) {
      editingId = null;
      drawReviews();
    }
  });

  drawReviews();
}

/* ---------- Auth (login / signup) ---------- */
function renderAuth(params, mode) {
  if (Auth.current()) {
    location.replace('profile.html');
    return;
  }
  const isLogin = mode === 'login';
  document.title = `${isLogin ? 'Log in' : 'Sign up'} · LocalSpot`;

  app().innerHTML = `
  <section class="auth">
    <div class="card auth-card">
      <div class="tabs">
        <a href="login.html" class="${isLogin ? 'active' : ''}">Log in</a>
        <a href="signup.html" class="${!isLogin ? 'active' : ''}">Sign up</a>
      </div>
      <h1>${isLogin ? 'Welcome back 👋' : 'Create your account'}</h1>
      <p class="muted">${isLogin ? 'Log in to see your saved places and reviews.' : 'Save places, rate them and write reviews.'}</p>
      <form id="authForm" novalidate>
        ${isLogin ? '' : fieldGroup('name', 'Full name', 'text', 'name', 'Jane Doe')}
        ${fieldGroup('email', 'Email', 'email', 'email', 'you@example.com')}
        ${fieldGroup('password', 'Password', 'password', isLogin ? 'current-password' : 'new-password', isLogin ? 'Your password' : 'At least 6 characters')}
        ${isLogin ? '' : fieldGroup('confirm', 'Confirm password', 'password', 'new-password', 'Repeat password')}
        <p class="error form-error" id="formError" role="alert"></p>
        <button class="btn btn-primary btn-block" type="submit">${isLogin ? 'Log in' : 'Create account'}</button>
      </form>
      <p class="switch">${
        isLogin
          ? 'New to LocalSpot? <a href="signup.html">Create an account</a>'
          : 'Already have an account? <a href="login.html">Log in</a>'
      }</p>
    </div>
  </section>`;

  const form = $('#authForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (n) => (form.elements[n] ? form.elements[n].value.trim() : '');
    const email = v('email').toLowerCase();
    const password = form.elements.password.value;
    let valid = true;
    const check = (name, msg) => {
      setError(form, name, msg);
      if (msg) valid = false;
    };

    if (!isLogin) check('name', v('name').length < 2 ? 'Please enter your name.' : '');
    check('email', isEmail(email) ? '' : 'Enter a valid email address.');
    check('password', password.length < (isLogin ? 1 : 6) ? (isLogin ? 'Enter your password.' : 'Use at least 6 characters.') : '');
    if (!isLogin) check('confirm', form.elements.confirm.value !== password ? 'Passwords do not match.' : '');
    $('#formError').textContent = '';
    if (!valid) return;

    const result = isLogin ? Auth.login(email, password) : Auth.signup({ name: v('name'), email, password });
    if (result.error) {
      $('#formError').textContent = result.error;
      return;
    }
    const user = Auth.current();
    flash(isLogin ? `Welcome back, ${user.name.split(' ')[0]}!` : `Welcome to LocalSpot, ${user.name.split(' ')[0]}!`);
    let to = null;
    try { to = sessionStorage.getItem('ls_redirect'); sessionStorage.removeItem('ls_redirect'); } catch { /* ignore */ }
    location.href = to && !/^(login|signup)\.html/.test(to) ? to : 'profile.html';
  });
}

/* ---------- Saved / profile (works with or without an account) ---------- */
function renderProfile() {
  const user = Auth.current();
  document.title = (user ? 'My profile' : 'Saved places') + ' · LocalSpot';
  const saved = Favs.list().map((id) => PLACES.find((p) => p.id === id)).filter(Boolean);
  const myReviews = Reviews.mine().sort((a, b) => new Date(b.date) - new Date(a.date));

  const head = user
    ? `<div class="avatar">${esc(user.name.charAt(0).toUpperCase())}</div>
       <div class="info"><h1>${esc(user.name)}</h1><p class="muted">${esc(user.email)}</p></div>
       <div class="stats">
         <div><b>${saved.length}</b><span>Saved</span></div>
         <div><b>${myReviews.length}</b><span>Reviews</span></div>
       </div>
       <button class="btn btn-outline btn-sm" id="logoutBtn">Log out</button>`
    : `<div class="avatar">♥</div>
       <div class="info"><h1>Your saved places</h1>
         <p class="muted">Saved on this device, no account needed. Log in to write reviews too.</p></div>
       <div class="stats"><div><b>${saved.length}</b><span>Saved</span></div></div>
       <div class="form-actions">
         <a class="btn btn-outline btn-sm" href="login.html" data-redirect>Log in</a>
         <a class="btn btn-primary btn-sm" href="signup.html" data-redirect>Sign up</a>
       </div>`;

  app().innerHTML = `
  <div class="container">
    <div class="card profile-head">${head}</div>

    <section class="section" aria-labelledby="savedHead">
      <div class="section-head"><div><h2 id="savedHead">Saved places</h2></div></div>
      ${
        saved.length
          ? `<div class="grid">${saved.map(placeCard).join('')}</div>`
          : `<div class="card empty"><div class="big">💛</div><h3>Nothing saved yet</h3>
              <p class="muted">Tap the heart on any place to save it here.</p>
              <a class="btn btn-primary" href="explore.html">Explore places</a></div>`
      }
    </section>

    ${
      user
        ? `<section class="section" aria-labelledby="myRevHead">
      <div class="section-head"><div><h2 id="myRevHead">My reviews</h2></div></div>
      ${
        myReviews.length
          ? `<div class="review-list">${myReviews
              .map((r) => {
                const place = PLACES.find((p) => p.id === r.placeId);
                if (!place) return '';
                return `<article class="card review my-review">
                  <div><a class="place-link" href="place.html?id=${place.id}">${esc(place.name)}</a>
                    <span class="muted"> · ${fmtDate(r.date)}${r.edited ? ' · edited' : ''}</span></div>
                  ${starsHTML(r.rating)}
                  <p>${esc(r.text)}</p>
                  <div class="review-actions">
                    <a class="btn btn-outline btn-sm" href="place.html?id=${place.id}">Edit or delete</a>
                  </div>
                </article>`;
              })
              .join('')}</div>`
          : `<div class="card empty"><div class="big">✍️</div><h3>No reviews yet</h3>
              <p class="muted">Visited somewhere great? Tell others about it.</p></div>`
      }
    </section>`
        : ''
    }
  </div>`;

  const lb = $('#logoutBtn');
  if (lb) lb.addEventListener('click', logout);
}

function renderNotFound() {
  document.title = 'Page not found · LocalSpot';
  app().innerHTML = `
  <div class="container"><div class="card empty" style="margin:60px 0">
    <div class="big">🧭</div><h3>We couldn’t find that page</h3>
    <p class="muted">It may have moved, or the link might be wrong.</p>
    <a class="btn btn-primary" href="explore.html">Explore places</a>
  </div></div>`;
}

/* =========================================================
   SHARED HEADER / FOOTER, PAGE BOOT, GLOBAL EVENTS
   Each page is its own HTML file (index, explore, place, profile,
   login, signup). <body data-page="..."> tells us which one to draw.
   ========================================================= */
const PAGE = document.body.dataset.page;
const NAV_ACTIVE = { home: 'home', explore: 'explore', place: 'explore', profile: 'profile' };
const currentUrl = () => (location.pathname.split('/').pop() || 'index.html') + location.search;

const LOGO_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

function renderChrome() {
  $('#siteHeader').innerHTML = `
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="LocalSpot home">
        <span class="brand-mark">${LOGO_SVG}</span>LocalSpot
      </a>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="navPanel">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-panel" id="navPanel">
        <nav class="main-nav" aria-label="Main">
          <a href="index.html" data-nav="home">Home</a>
          <a href="explore.html" data-nav="explore">Explore</a>
          <a href="profile.html" data-nav="profile">Saved</a>
        </nav>
        <div class="auth-area" id="authArea"></div>
      </div>
    </div>`;

  $('#siteFooter').innerHTML = `
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="brand brand-light" href="index.html"><span class="brand-mark">${LOGO_SVG}</span>LocalSpot</a>
        <p>Find where to eat, play and explore across Nairobi, Naivasha and Kiambu.</p>
        <div class="socials">
          <a href="index.html" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="dot"/></svg></a>
          <a href="index.html" aria-label="Facebook"><svg viewBox="0 0 24 24" class="solid"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-2.9h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6v1.9h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg></a>
          <a href="index.html" aria-label="X"><svg viewBox="0 0 24 24" class="solid"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>
          <li><a href="explore.html?cat=Restaurants">Restaurants</a></li>
          <li><a href="explore.html?cat=Caf%C3%A9s">Cafés</a></li>
          <li><a href="explore.html?cat=Activities">Activities</a></li>
          <li><a href="explore.html?cat=Shopping">Shopping</a></li>
          <li><a href="explore.html?cat=Entertainment">Entertainment</a></li>
          <li><a href="explore.html?cat=Outdoors">Outdoors</a></li>
        </ul>
      </div>
      <div>
        <h4>LocalSpot</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="explore.html">Explore all places</a></li>
          <li><a href="login.html">Log in</a></li>
          <li><a href="signup.html">Create account</a></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom"><p>© ${new Date().getFullYear()} LocalSpot. All rights reserved.</p></div>`;

  const active = NAV_ACTIVE[PAGE];
  $$('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === active));
  renderAuthArea();

  $('#navToggle').addEventListener('click', () => {
    const open = $('#siteHeader').classList.toggle('open');
    $('#navToggle').setAttribute('aria-expanded', String(open));
  });
}

function renderAuthArea() {
  const user = Auth.current();
  $('#authArea').innerHTML = user
    ? `<a class="user-chip" href="profile.html"><span class="avatar">${esc(user.name.charAt(0).toUpperCase())}</span>${esc(user.name.split(' ')[0])}</a>
       <button class="btn btn-outline btn-sm" id="headerLogout">Log out</button>`
    : `<a class="btn btn-ghost btn-sm" href="login.html" data-redirect>Log in</a>
       <a class="btn btn-primary btn-sm" href="signup.html" data-redirect>Sign up</a>`;
  const out = $('#headerLogout');
  if (out) out.addEventListener('click', logout);
}

/* Messages that should survive a page change (e.g. "Welcome back!") */
function flash(message, type = 'success') {
  try { sessionStorage.setItem('ls_flash', JSON.stringify({ message, type })); } catch { /* ignore */ }
}
function showFlash() {
  try {
    const f = JSON.parse(sessionStorage.getItem('ls_flash') || 'null');
    sessionStorage.removeItem('ls_flash');
    if (f) toast(f.message, f.type);
  } catch { /* ignore */ }
}

function logout() {
  Auth.logout();
  flash('You’ve been logged out', 'info');
  location.href = 'index.html';
}

/* Global clicks: favourites (no login needed) and remembering where to return after login */
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-redirect]')) {
    try { sessionStorage.setItem('ls_redirect', currentUrl()); } catch { /* ignore */ }
  }

  const btn = e.target.closest('[data-fav]');
  if (!btn) return;
  e.preventDefault();
  const id = Number(btn.dataset.fav);

  const nowSaved = Favs.toggle(id);
  $$(`[data-fav="${id}"]`).forEach((b) => {
    b.classList.toggle('active', nowSaved);
    b.setAttribute('aria-pressed', String(nowSaved));
    const label = $('.fav-label', b);
    if (label) label.textContent = nowSaved ? 'Saved to favourites' : 'Add to favourites';
    if (b.classList.contains('fav-btn')) {
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
    }
  });
  toast(nowSaved ? 'Saved to your favourites' : 'Removed from favourites', nowSaved ? 'success' : 'info');

  if (PAGE === 'profile') renderProfile();
});

const PAGES = {
  home: renderHome,
  explore: renderExplore,
  place: (params) => renderPlace(params),
  profile: renderProfile,
  login: (params) => renderAuth(params, 'login'),
  signup: (params) => renderAuth(params, 'signup'),
};

/* If styles.css or data.js isn't in the same folder as the pages, say so clearly
   instead of showing a broken, unstyled page. */
function missingFiles() {
  const missing = [];
  if (typeof PLACES === 'undefined') missing.push('data.js');
  if (!getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()) missing.push('styles.css');
  return missing;
}

function boot() {
  const missing = missingFiles();
  if (missing.length) {
    document.body.innerHTML = `<div style="font-family:system-ui,sans-serif;max-width:560px;margin:70px auto;padding:0 20px;line-height:1.6">
      <h1 style="font-size:1.5rem;margin-bottom:12px">LocalSpot can’t find all of its files</h1>
      <p>Not loading: <b>${missing.join(' and ')}</b></p>
      <p style="margin-top:10px">Put <b>index.html, explore.html, place.html, profile.html, login.html, signup.html, styles.css, data.js and app.js</b>
      together in the <u>same folder</u>, open that folder in VS Code, then start Live Server from <b>index.html</b>.</p></div>`;
    return;
  }
  renderChrome();
  const draw = PAGES[PAGE] || renderNotFound;
  draw(new URLSearchParams(location.search));
  showFlash();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
