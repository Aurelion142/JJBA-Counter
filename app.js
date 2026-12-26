let activeCollectionKey = 'home';
let userState = {};
let customCollections = {}; // Stored locally per user/browser
let currentFilter = 'all';
let selectedVolumeId = null;
let uploadedCoverDataUrl = '';

const AUTO_FETCH_COLLECTIONS = ['vinyl', 'books', 'jojo', 'games'];
const coverQueue = [];
let isProcessingQueue = false;
let jikanUnavailable = false;
let googleBooksUnavailable = false;
const failedAutoCovers = new Set();
let autoCoverObserver = null;

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, match => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[match]));
}

function getAllCollections() {
  const merged = {};
  Object.keys(collectionsConfig).forEach(key => {
    merged[key] = {
      ...collectionsConfig[key],
      isCustom: false,
      categories: collectionsConfig[key].categories.map(cat => ({
        ...cat,
        volumes: [...cat.volumes]
      }))
    };
  });

  Object.keys(customCollections).forEach(key => {
    const customCol = customCollections[key];
    if (merged[key]) {
      customCol.categories.forEach(cCat => {
        const existingCat = merged[key].categories.find(c => c.id === cCat.id);
        if (existingCat) {
          existingCat.volumes.push(...cCat.volumes);
        } else {
          merged[key].categories.push(cCat);
        }
      });
    } else {
      merged[key] = {
        ...customCol,
        isCustom: true
      };
    }
  });

  return merged;
}

function getCollectionStats(col) {
  let owned = 0;
  let wishlist = 0;
  let missing = 0;
  let skip = 0;
  let active = 0;

  col.categories.forEach(cat => {
    cat.volumes.forEach(vol => {
      const status = userState[vol.id]?.status || 'missing';
      if (status === 'skip') {
        skip++;
      } else {
        active++;
        if (status === 'owned') owned++;
        else if (status === 'wishlist') wishlist++;
        else missing++;
      }
    });
  });

  const percent = active > 0 ? Math.round((owned / active) * 100) : 0;
  return { owned, wishlist, missing, skip, active, percent };
}

function renderSidebarNav() {
  const allCols = getAllCollections();
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  const homeActive = activeCollectionKey === 'home' ? 'active' : '';
  let html = `
    <button class="nav-item ${homeActive}" data-collection="home" onclick="switchCollection('home')">
      <i class="fa-solid fa-house"></i>
      <span class="nav-label">Home</span>
    </button>
    <div class="nav-divider"></div>
  `;

  Object.keys(allCols).forEach(key => {
    const col = allCols[key];
    const stats = getCollectionStats(col);
    const isActive = key === activeCollectionKey ? 'active' : '';
    const label = col.navLabel || col.name;
    const icon = col.fallbackIcon || 'fa-layer-group';
    const deleteBtn = col.isCustom
      ? `<span class="nav-del" onclick="deleteCustomCollection(event, '${key}')" title="Delete collection"><i class="fa-solid fa-xmark"></i></span>`
      : '';

    html += `
      <button class="nav-item ${isActive}" data-collection="${key}" onclick="switchCollection('${key}')">
        <i class="fa-solid ${icon}"></i>
        <span class="nav-label">${escapeHTML(label)}</span>
        <span class="nav-count">${stats.owned}/${stats.active}</span>
        ${deleteBtn}
      </button>
    `;
  });

  nav.innerHTML = html;
}

function switchCollection(key) {
  const allCols = getAllCollections();
  if (key !== 'home' && !allCols[key]) key = 'home';
  activeCollectionKey = key;
  localStorage.setItem('archive_active_collection', key);

  if (autoCoverObserver) {
    autoCoverObserver.disconnect();
    autoCoverObserver = null;
  }

  const homeView = document.getElementById('home-view');
  const colView = document.getElementById('collection-view');

  if (key === 'home') {
    document.body.className = 'col-home';
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent-soft');
    document.documentElement.style.removeProperty('--icon-color');

    document.title = 'Archive Hub — Collection Tracker';
    document.getElementById('sidebar-title').innerText = 'Archive Hub';
    document.getElementById('brand-icon').innerHTML = `<path d="M50 0 L63 35 L100 38 L72 63 L80 100 L50 79 L20 100 L28 63 L0 38 L37 35 Z" />`;
    document.getElementById('footer-title').innerText = 'Personal Collection Archive';

    homeView.style.display = 'block';
    colView.style.display = 'none';
    renderHome();
    return;
  }

  homeView.style.display = 'none';
  colView.style.display = 'block';

  const cfg = allCols[key];
  document.body.className = `col-${key}`;

  if (cfg.customColor) {
    document.documentElement.style.setProperty('--accent', cfg.customColor);
    document.documentElement.style.setProperty('--accent-soft', `${cfg.customColor}24`);
    document.documentElement.style.setProperty('--icon-color', cfg.customColor);
  } else {
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent-soft');
    document.documentElement.style.removeProperty('--icon-color');
  }

  document.title = `${cfg.name} — Collection Tracker`;
  document.getElementById('sidebar-title').innerText = cfg.name;
  document.getElementById('brand-icon').innerHTML = `<path d="${cfg.svgPath || 'M50 0 L63 35 L100 38 L72 63 L80 100 L50 79 L20 100 L28 63 L0 38 L37 35 Z'}" />`;
  document.getElementById('unit-label-owned').innerText = cfg.unit || 'items';
  document.getElementById('footer-title').innerText = cfg.footer || `${cfg.name} — Personal Collection`;
  document.getElementById('search-input').value = '';

  renderApp();
}

function renderHome() {
  const allCols = getAllCollections();
  const grid = document.getElementById('home-collections-grid');

  const builtInColors = {
    jojo: '#c084fc',
    vinyl: '#f59e0b',
    games: '#38bdf8',
    books: '#10b981',
    funko: '#ec4899',
    figures: '#a855f7'
  };

  let totalOwned = 0;
  let totalActive = 0;
  let totalWishlist = 0;
  let totalMissing = 0;
  let cardsHTML = '';

  Object.keys(allCols).forEach(key => {
    const col = allCols[key];
    const stats = getCollectionStats(col);
    totalOwned += stats.owned;
    totalActive += stats.active;
    totalWishlist += stats.wishlist;
    totalMissing += stats.missing;

    const accent = col.customColor || builtInColors[key] || '#c084fc';
    const icon = col.fallbackIcon || 'fa-layer-group';

    cardsHTML += `
      <div class="home-col-card" onclick="switchCollection('${key}')">
        <div class="home-col-top">
          <div class="home-col-icon" style="color: ${accent}; background: ${accent}20;">
            <i class="fa-solid ${icon}"></i>
          </div>
          <div class="home-col-info">
            <div class="home-col-name">${escapeHTML(col.name)}</div>
            <div class="home-col-sub">${stats.owned} / ${stats.active} ${escapeHTML(col.unit || 'items')}</div>
          </div>
          <div class="home-col-pct" style="color: ${accent};">${stats.percent}%</div>
        </div>
        <div class="progress-track" style="margin-top: 2px;">
          <div class="progress-fill" style="width: ${stats.percent}%; background: ${accent};"></div>
        </div>
      </div>
    `;
  });

  const overallPercent = totalActive > 0 ? Math.round((totalOwned / totalActive) * 100) : 0;
  document.getElementById('home-total-percent').innerText = `${overallPercent}%`;
  document.getElementById('home-total-text').innerText = `${totalOwned} / ${totalActive} items`;
  document.getElementById('home-progress-bar').style.width = `${overallPercent}%`;
  document.getElementById('home-owned-count').innerText = totalOwned;
  document.getElementById('home-wishlist-count').innerText = totalWishlist;
  document.getElementById('home-missing-count').innerText = totalMissing;

  grid.innerHTML = cardsHTML;
  renderSidebarNav();
}

/* Helper: fetch with timeout so slow/blocked APIs don't freeze the queue */
async function fetchWithTimeout(url, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function cleanBookQuery(rawTitle) {
  return rawTitle
    .replace(/\(.*?\)/g, ' ')
    .replace(/\bVolume III\b/gi, 'Volume 3')
    .replace(/\bVolume II\b/gi, 'Volume 2')
    .replace(/\bVolume I\b/gi, 'Volume 1')
    .replace(/,?\s*\bVol\.?\s*/gi, ' Vol ')
    .replace(/[,:;\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanGameQuery(rawTitle) {
  return rawTitle
    .replace(/\((PS[2-5]|PSP|PS Vita|Xbox[^)]*|PC|Switch)\)/gi, '')
    .replace(/\(\s*(\d{4})\s*\/[^)]*\)/g, '($1)')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchFromOpenLibrary(query) {
  try {
    const olRes = await fetchWithTimeout(
      `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=3`,
      5000
    );
    if (olRes.ok) {
      const olData = await olRes.json();
      const match = olData.docs && olData.docs.find(d => d.cover_i);
      if (match) return `https://covers.openlibrary.org/b/id/${match.cover_i}-L.jpg`;
    }
  } catch (e) {}
  return null;
}

async function fetchFromBooksAPIs(rawTitle) {
  const fullQuery = cleanBookQuery(rawTitle);
  const fromFull = await fetchFromOpenLibrary(fullQuery);
  if (fromFull) return fromFull;

  // Retry Open Library with subtitle after "-" removed (helps long guide titles)
  const withoutSubtitle = rawTitle.replace(/\s*[-–—]\s*.*$/, '');
  const shortQuery = cleanBookQuery(withoutSubtitle);
  if (shortQuery && shortQuery !== fullQuery) {
    const fromShort = await fetchFromOpenLibrary(shortQuery);
    if (fromShort) return fromShort;
  }

  // Google Books fallback (circuit-breaker stops hammering on HTTP 429)
  if (!googleBooksUnavailable) {
    try {
      const gbRes = await fetchWithTimeout(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(fullQuery)}&maxResults=3`,
        5000
      );
      if (gbRes.status === 429) {
        googleBooksUnavailable = true;
        console.warn('[AutoCover] Google Books rate limited (429) — paused for this session.');
        return null;
      }
      if (gbRes.ok) {
        const gbData = await gbRes.json();
        const item = gbData.items && gbData.items.find(it =>
          it.volumeInfo?.imageLinks?.thumbnail || it.volumeInfo?.imageLinks?.smallThumbnail
        );
        if (item) {
          const thumb = item.volumeInfo.imageLinks.thumbnail || item.volumeInfo.imageLinks.smallThumbnail;
          return thumb.replace(/^http:\/\//i, 'https://').replace('&edge=curl', '');
        }
      }
    } catch (e) {}
  }

  return null;
}

/* Auto-fetch missing covers with a queue (iTunes, Open Library, Google Books, Jikan, Wikipedia) */
async function fetchCoverFromAPI(colKey, rawTitle, artistOrPart) {
  const cleanTitle = rawTitle.replace(/\(.*?\)/g, '').trim();

  if (colKey === 'vinyl') {
    let query = cleanTitle;
    if (cleanTitle.includes(' - ')) {
      query = cleanTitle.replace(' - ', ' ');
    } else if (artistOrPart && !/metal|rock|hip-hop|essentials/i.test(artistOrPart)) {
      query = `${artistOrPart} ${cleanTitle}`;
    }

    const res = await fetchWithTimeout(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&entity=album&limit=5`,
      6000
    );
    if (res.ok) {
      const data = await res.json();
      const match = data.results && data.results.find(r => r.artworkUrl100);
      if (match) return match.artworkUrl100.replace('100x100bb', '600x600bb');
    }
    return null;
  }

  if (colKey === 'books') {
    const fromBooks = await fetchFromBooksAPIs(rawTitle);
    if (fromBooks) return fromBooks;

    if (/manga/i.test(artistOrPart || '') && !jikanUnavailable) {
      try {
        const mangaQuery = cleanTitle.replace(/,?\s*Vol\.?\s*\d+$/i, '').trim();
        const jRes = await fetchWithTimeout(
          `https://api.jikan.moe/v4/manga?q=${encodeURIComponent(mangaQuery)}&limit=2`,
          4000
        );
        if (jRes.ok) {
          const jData = await jRes.json();
          const m = jData.data && jData.data.find(d => d.images?.jpg?.large_image_url || d.images?.jpg?.image_url);
          if (m) return m.images.jpg.large_image_url || m.images.jpg.image_url;
        }
      } catch (e) {
        jikanUnavailable = true;
      }
    }
    return null;
  }

  if (colKey === 'jojo') {
    if (!jikanUnavailable) {
      try {
        const mangaQuery = cleanTitle.replace(/,?\s*Vol\.?\s*\d+$/i, '').replace(/\s*-\s*.*$/, '').trim();
        const res = await fetchWithTimeout(
          `https://api.jikan.moe/v4/manga?q=${encodeURIComponent(mangaQuery)}&limit=3`,
          4000
        );
        if (res.ok) {
          const data = await res.json();
          const match = data.data && data.data.find(m => m.images?.jpg?.large_image_url || m.images?.jpg?.image_url);
          if (match) return match.images.jpg.large_image_url || match.images.jpg.image_url;
        }
      } catch (e) {
        jikanUnavailable = true;
      }
    }
    return await fetchFromBooksAPIs(rawTitle);
  }

  if (colKey === 'games') {
    const gameQuery = `${cleanGameQuery(rawTitle)} video game`;
    const res = await fetchWithTimeout(
      `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(gameQuery)}&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilicense=any&format=json&origin=*`,
      5000
    );
    if (res.ok) {
      const data = await res.json();
      const pages = data.query?.pages;
      if (pages) {
        const sortedPages = Object.values(pages).sort((a, b) => (a.index || 999) - (b.index || 999));
        const pageWithThumb = sortedPages.find(p => p.thumbnail?.source);
        if (pageWithThumb) return pageWithThumb.thumbnail.source;
      }
    }
    return null;
  }

  return null;
}

function applyCoverUrl(targetElement, url, rawTitle, artistOrPart, itemNumber) {
  if (!targetElement || !targetElement.isConnected) return;
  if (targetElement.tagName === 'IMG') {
    targetElement.src = url;
    return;
  }

  const img = document.createElement('img');
  img.src = url;
  img.alt = rawTitle;
  img.dataset.group = artistOrPart;
  img.dataset.autoFetched = 'true';
  img.loading = 'lazy';
  img.onerror = function() {
    handleImageError(img, itemNumber);
  };
  targetElement.replaceWith(img);
}

function queueAutoCover(targetElement, colKey, rawTitle, artistOrPart, itemNumber) {
  if (!targetElement || targetElement.dataset.queued === 'true') return;

  const cacheKey = `autocover_${colKey}_${rawTitle}`;
  if (failedAutoCovers.has(cacheKey)) return;

  const cachedUrl = localStorage.getItem(cacheKey);
  if (cachedUrl) {
    targetElement.dataset.queued = 'true';
    applyCoverUrl(targetElement, cachedUrl, rawTitle, artistOrPart, itemNumber);
    return;
  }

  if (coverQueue.some(item => item.cacheKey === cacheKey)) return;

  targetElement.dataset.queued = 'true';
  coverQueue.push({ targetElement, colKey, rawTitle, artistOrPart, itemNumber, cacheKey });
  if (!isProcessingQueue) {
    processCoverQueue();
  }
}

async function processCoverQueue() {
  isProcessingQueue = true;

  while (coverQueue.length > 0) {
    const { targetElement, colKey, rawTitle, artistOrPart, itemNumber, cacheKey } = coverQueue.shift();

    if (!targetElement.isConnected) continue;

    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      applyCoverUrl(targetElement, cached, rawTitle, artistOrPart, itemNumber);
      continue;
    }

    try {
      const foundUrl = await fetchCoverFromAPI(colKey, rawTitle, artistOrPart);

      if (foundUrl) {
        try { localStorage.setItem(cacheKey, foundUrl); } catch (e) {}
        applyCoverUrl(targetElement, foundUrl, rawTitle, artistOrPart, itemNumber);
      } else {
        failedAutoCovers.add(cacheKey);
        console.warn('[AutoCover] Not found:', colKey, rawTitle);
        if (targetElement.isConnected && targetElement.tagName === 'IMG') {
          showFallbackIcon(targetElement, colKey, itemNumber);
        }
      }
    } catch (err) {
      failedAutoCovers.add(cacheKey);
      console.warn('[AutoCover] Request error:', colKey, rawTitle, err);
      if (targetElement.isConnected && targetElement.tagName === 'IMG') {
        showFallbackIcon(targetElement, colKey, itemNumber);
      }
    }

    if (coverQueue.length > 0) {
      const delay = colKey === 'jojo' ? 500 : 400;
      await new Promise(r => setTimeout(r, delay));
    }
  }

  isProcessingQueue = false;
}

function observePendingAutoCovers() {
  if (autoCoverObserver) {
    autoCoverObserver.disconnect();
    autoCoverObserver = null;
  }

  const targets = document.querySelectorAll('#parts-container .cover-fallback[data-auto-title]');
  if (targets.length === 0) return;

  const colKey = activeCollectionKey;
  if ('IntersectionObserver' in window) {
    autoCoverObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        autoCoverObserver.unobserve(el);
        queueAutoCover(el, colKey, el.dataset.autoTitle, el.dataset.autoGroup || '', el.dataset.autoNum || '');
      });
    }, { rootMargin: '150px' });

    targets.forEach(el => autoCoverObserver.observe(el));
  } else {
    targets.forEach(el => {
      queueAutoCover(el, colKey, el.dataset.autoTitle, el.dataset.autoGroup || '', el.dataset.autoNum || '');
    });
  }
}

function showFallbackIcon(imgElement, colKey, itemNumber) {
  const allCols = getAllCollections();
  const cfg = allCols[colKey] || {};
  const container = imgElement.parentElement;
  if (!container) return;
  container.innerHTML = `
    <div class="cover-fallback">
      <i class="fa-solid ${cfg.fallbackIcon || 'fa-box-open'}"></i>
      <span>${cfg.itemPrefix || '#'} ${itemNumber}</span>
    </div>
  `;
}

function handleImageError(imgElement, itemNumber) {
  const src = imgElement.getAttribute('src') || '';
  const colKey = activeCollectionKey;
  const rawTitle = imgElement.getAttribute('alt') || '';

  // Custom user URL failed -> show fallback without overwriting
  if (imgElement.dataset.customCover === 'true') {
    console.warn('[CustomCover] Failed to load:', rawTitle, src);
    showFallbackIcon(imgElement, colKey, itemNumber);
    return;
  }

  // If a cached auto-cover URL failed, remove bad cache entry and skip re-fetching this session
  if (imgElement.dataset.autoFetched === 'true') {
    const cacheKey = `autocover_${colKey}_${rawTitle}`;
    if (localStorage.getItem(cacheKey) === src) {
      localStorage.removeItem(cacheKey);
    }
    failedAutoCovers.add(cacheKey);
    showFallbackIcon(imgElement, colKey, itemNumber);
    return;
  }

  // 1. Auto-try .jpeg <-> .jpg for local files only
  const isLocal = !/^(https?:|data:)/i.test(src);
  if (isLocal && !imgElement.dataset.retried) {
    imgElement.dataset.retried = 'true';
    if (/\.jpg$/i.test(src)) {
      imgElement.src = src.replace(/\.jpg$/i, '.jpeg');
      return;
    } else if (/\.jpeg$/i.test(src)) {
      imgElement.src = src.replace(/\.jpeg$/i, '.jpg');
      return;
    }
  }

  // 2. If missing locally, queue online fetch (vinyl, books, jojo, games)
  if (!imgElement.dataset.autoFetched) {
    imgElement.dataset.autoFetched = 'true';
    const artistOrPart = imgElement.dataset.group || '';
    if (AUTO_FETCH_COLLECTIONS.includes(colKey)) {
      queueAutoCover(imgElement, colKey, rawTitle, artistOrPart, itemNumber);
      return;
    }
  }

  // 3. Final fallback icon
  showFallbackIcon(imgElement, colKey, itemNumber);
}

function loadState() {
  const saved = localStorage.getItem('jojo_manga_collection');
  if (saved) {
    try { userState = JSON.parse(saved); } catch (e) { userState = {}; }
  }
  const savedCustom = localStorage.getItem('archive_custom_collections');
  if (savedCustom) {
    try { customCollections = JSON.parse(savedCustom); } catch (e) { customCollections = {}; }
  }
  const savedCol = localStorage.getItem('archive_active_collection') || 'home';
  switchCollection(savedCol);
}

function saveState() {
  try {
    localStorage.setItem('jojo_manga_collection', JSON.stringify(userState));
    localStorage.setItem('archive_custom_collections', JSON.stringify(customCollections));
  } catch (e) {
    alert('Browser storage limit reached. Try using smaller images or image URLs.');
  }
  if (activeCollectionKey === 'home') {
    renderHome();
  } else {
    renderApp();
  }
}

window.setStatusFilter = function(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderApp();
};

window.quickToggleStatus = function(e, volId) {
  e.preventDefault();
  const prev = userState[volId] || {};
  const current = prev.status || 'missing';
  const order = ['missing', 'wishlist', 'owned', 'skip'];
  const next = order[(order.indexOf(current) + 1) % order.length];

  userState[volId] = { ...prev, status: next, notes: prev.notes || '' };
  saveState();
};

function ensureModalCoverControls() {
  if (document.getElementById('modal-cover-section')) return;
  const actionsRow = document.querySelector('#volume-modal .modal-actions-row');
  if (!actionsRow) return;

  const wrapper = document.createElement('div');
  wrapper.id = 'modal-cover-section';
  wrapper.innerHTML = `
    <span class="field-label">Cover Image URL (leave empty for local / auto)</span>
    <div style="display:flex; gap:8px; margin-bottom:16px;">
      <input type="text" class="text-input" id="modal-cover-url" placeholder="https://... (paste image URL)" style="margin-bottom:0; flex:1;">
      <button type="button" class="btn" id="modal-cover-reset" title="Clear cover & retry auto-fetch">
        <i class="fa-solid fa-rotate-left"></i>
      </button>
    </div>
  `;
  actionsRow.parentNode.insertBefore(wrapper, actionsRow);

  document.getElementById('modal-cover-reset').addEventListener('click', () => {
    document.getElementById('modal-cover-url').value = '';
    if (!selectedVolumeId) return;
    const allCols = getAllCollections();
    const cfg = allCols[activeCollectionKey];
    let volObj = null;
    cfg?.categories.forEach(p => {
      const f = p.volumes.find(v => v.id === selectedVolumeId);
      if (f) volObj = f;
    });
    if (volObj) {
      const cacheKey = `autocover_${activeCollectionKey}_${volObj.title}`;
      localStorage.removeItem(cacheKey);
      failedAutoCovers.delete(cacheKey);
      googleBooksUnavailable = false;
    }
    if (userState[selectedVolumeId]) {
      delete userState[selectedVolumeId].customCover;
    }
    saveState();
  });
}

window.openModal = function(volId) {
  selectedVolumeId = volId;
  const allCols = getAllCollections();
  const cfg = allCols[activeCollectionKey];
  if (!cfg) return;

  let volObj = null;
  let partObj = null;

  cfg.categories.forEach(p => {
    const found = p.volumes.find(v => v.id === volId);
    if (found) {
      volObj = found;
      partObj = p;
    }
  });

  if (!volObj) return;

  ensureModalCoverControls();

  document.getElementById('modal-vol-title').innerText = volObj.title;
  const status = userState[volId]?.status || 'missing';
  const notes = userState[volId]?.notes || '';
  const customCover = userState[volId]?.customCover || '';

  document.querySelectorAll('.status-choice').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.status === status);
  });

  const delBtn = document.getElementById('delete-custom-item-btn');
  delBtn.style.display = volObj.isCustom ? 'inline-flex' : 'none';

  let amazonSearch = volObj.title;
  let skroutzSearch = volObj.title;

  if (activeCollectionKey === 'jojo') {
    const cleanPart = partObj.title.split(':')[0].split('(')[0].trim();
    const cleanVol = volObj.title.split('-')[0].trim();
    amazonSearch = `JoJo's Bizarre Adventure ${partObj.title.split('(')[0].trim()} ${volObj.title}`;
    skroutzSearch = partObj.id === 9 ? cleanVol : `JoJo's Bizarre Adventure ${cleanPart} ${cleanVol}`;
  } else if (activeCollectionKey === 'vinyl') {
    const cleanTitle = volObj.title.split('(')[0].trim();
    const artistPrefix = (partObj.id === 1 || partObj.id === 2) ? `${partObj.title} ` : '';
    amazonSearch = `${artistPrefix}${cleanTitle} Vinyl`;
    skroutzSearch = `${artistPrefix}${cleanTitle} Vinyl`;
  }

  document.getElementById('amazon-link').href = `https://www.amazon.de/s?k=${encodeURIComponent(amazonSearch)}`;
  document.getElementById('skroutz-link').href = `https://www.google.com/search?q=${encodeURIComponent('site:skroutz.gr ' + skroutzSearch)}`;

  document.getElementById('modal-notes').value = notes;
  document.getElementById('modal-cover-url').value = customCover;
  document.getElementById('volume-modal').classList.add('open');
};

window.closeModal = function() {
  document.getElementById('volume-modal').classList.remove('open');
  selectedVolumeId = null;
};

window.setVolumeStatus = function(status) {
  document.querySelectorAll('.status-choice').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.status === status);
  });
};

window.saveModalData = function() {
  if (!selectedVolumeId) return;
  const activeBtn = document.querySelector('.status-choice.active');
  const status = activeBtn ? activeBtn.dataset.status : 'missing';
  const notes = document.getElementById('modal-notes').value;
  const coverInput = document.getElementById('modal-cover-url');
  const customCover = coverInput ? coverInput.value.trim() : '';

  const entry = { status, notes };
  if (customCover) entry.customCover = customCover;

  userState[selectedVolumeId] = entry;
  saveState();
  closeModal();
};

/* Custom Collections & Items Logic */
window.openNewCollectionModal = function() {
  document.getElementById('new-col-name').value = '';
  document.getElementById('new-col-unit').value = 'items';
  document.getElementById('new-collection-modal').classList.add('open');
};

window.closeNewCollectionModal = function() {
  document.getElementById('new-collection-modal').classList.remove('open');
};

window.createCustomCollection = function() {
  const name = document.getElementById('new-col-name').value.trim();
  const unit = document.getElementById('new-col-unit').value.trim() || 'items';
  const activeIconBtn = document.querySelector('#new-col-icons .icon-choice.active');
  const activeColorBtn = document.querySelector('#new-col-colors .color-choice.active');

  if (!name) {
    alert('Please enter a name for your collection.');
    return;
  }

  const colId = 'custom-' + Date.now();
  const icon = activeIconBtn ? activeIconBtn.dataset.icon : 'fa-layer-group';
  const color = activeColorBtn ? activeColorBtn.dataset.color : '#10b981';

  customCollections[colId] = {
    name,
    footer: `${name} — Private Local Collection`,
    unit,
    itemPrefix: '#',
    fallbackIcon: icon,
    customColor: color,
    svgPath: "M50 0 L63 35 L100 38 L72 63 L80 100 L50 79 L20 100 L28 63 L0 38 L37 35 Z",
    categories: []
  };

  saveState();
  closeNewCollectionModal();
  switchCollection(colId);
};

window.deleteCustomCollection = function(e, colId) {
  e.stopPropagation();
  if (!confirm('Delete this personal collection?')) return;
  delete customCollections[colId];
  saveState();
  if (activeCollectionKey === colId) {
    switchCollection('home');
  }
};

window.openNewItemModal = function() {
  const allCols = getAllCollections();
  const cfg = allCols[activeCollectionKey];
  if (!cfg) return;

  const select = document.getElementById('new-item-category');
  const customInput = document.getElementById('new-item-custom-cat');

  let optionsHTML = '';
  cfg.categories.forEach(cat => {
    optionsHTML += `<option value="${cat.id}">${escapeHTML(cat.title)}</option>`;
  });
  optionsHTML += `<option value="__new__">+ New section...</option>`;

  select.innerHTML = optionsHTML;
  if (cfg.categories.length === 0) {
    select.value = '__new__';
    customInput.style.display = 'block';
  } else {
    customInput.style.display = 'none';
  }

  customInput.value = '';
  document.getElementById('new-item-title').value = '';
  document.getElementById('new-item-cover').value = '';
  document.getElementById('new-item-file').value = '';
  document.getElementById('cover-preview-thumb').style.display = 'none';
  document.getElementById('upload-file-label').innerText = 'Drag & drop image here or click to browse';
  uploadedCoverDataUrl = '';
  document.getElementById('new-item-modal').classList.add('open');
};

window.closeNewItemModal = function() {
  document.getElementById('new-item-modal').classList.remove('open');
};

window.toggleCustomCatInput = function(val) {
  document.getElementById('new-item-custom-cat').style.display = val === '__new__' ? 'block' : 'none';
};

function processImageFile(file) {
  if (!file || !file.type.startsWith('image/')) {
    alert('Please drop a valid image file.');
    return;
  }

  document.getElementById('upload-file-label').innerText = file.name;

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      const maxWidth = 420;
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      uploadedCoverDataUrl = canvas.toDataURL('image/jpeg', 0.8);

      const thumb = document.getElementById('cover-preview-thumb');
      thumb.src = uploadedCoverDataUrl;
      thumb.style.display = 'block';
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

window.handleCustomCoverFile = function(input) {
  if (input.files && input.files[0]) {
    processImageFile(input.files[0]);
  }
};

window.handleCoverUrlPreview = function(url) {
  const thumb = document.getElementById('cover-preview-thumb');
  const trimmed = url.trim();
  if (trimmed) {
    uploadedCoverDataUrl = '';
    thumb.src = trimmed;
    thumb.style.display = 'block';
    thumb.onerror = () => { thumb.style.display = 'none'; };
  } else if (!uploadedCoverDataUrl) {
    thumb.style.display = 'none';
  }
};

// Drag & Drop events for the Cover Dropzone
const dropzone = document.getElementById('cover-dropzone');
if (dropzone) {
  ['dragenter', 'dragover'].forEach(evtName => {
    dropzone.addEventListener(evtName, e => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('dragover');
    });
  });

  ['dragleave', 'drop'].forEach(evtName => {
    dropzone.addEventListener(evtName, e => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('dragover');
    });
  });

  dropzone.addEventListener('drop', e => {
    const dt = e.dataTransfer;
    if (dt.files && dt.files.length > 0) {
      processImageFile(dt.files[0]);
    } else {
      const htmlData = dt.getData('text/html');
      const urlData = dt.getData('text/uri-list') || dt.getData('text/plain');
      let extractedUrl = urlData;

      if (htmlData) {
        const match = htmlData.match(/<img[^>]+src=["']([^"']+)["']/i);
        if (match && match[1]) extractedUrl = match[1];
      }

      if (extractedUrl && extractedUrl.startsWith('http')) {
        document.getElementById('new-item-cover').value = extractedUrl;
        handleCoverUrlPreview(extractedUrl);
        document.getElementById('upload-file-label').innerText = 'Image loaded from web';
      }
    }
  });
}

window.createCustomItem = function() {
  const catVal = document.getElementById('new-item-category').value;
  const customCatName = document.getElementById('new-item-custom-cat').value.trim();
  const title = document.getElementById('new-item-title').value.trim();
  const urlCover = document.getElementById('new-item-cover').value.trim();
  const finalCover = uploadedCoverDataUrl || urlCover || '';

  if (!title) {
    alert('Please enter an item title.');
    return;
  }

  if (catVal === '__new__' && !customCatName) {
    alert('Please enter a name for the new section.');
    return;
  }

  if (!customCollections[activeCollectionKey]) {
    customCollections[activeCollectionKey] = {
      categories: []
    };
  }

  const colRef = customCollections[activeCollectionKey];
  const allCols = getAllCollections();
  const currentCfg = allCols[activeCollectionKey];

  let targetCatId = catVal;
  let targetCatTitle = '';
  let targetCatColor = currentCfg.customColor || '#10b981';

  if (catVal === '__new__') {
    targetCatId = 'cat-' + Date.now();
    targetCatTitle = customCatName;
  } else {
    const existing = currentCfg.categories.find(c => String(c.id) === String(catVal));
    targetCatId = existing ? existing.id : catVal;
    targetCatTitle = existing ? existing.title : 'Custom';
    targetCatColor = existing ? existing.color : targetCatColor;
  }

  let localCat = colRef.categories.find(c => String(c.id) === String(targetCatId));
  if (!localCat) {
    localCat = {
      id: targetCatId,
      title: targetCatTitle,
      color: targetCatColor,
      volumes: []
    };
    colRef.categories.push(localCat);
  }

  const existingCount = (currentCfg.categories.find(c => String(c.id) === String(targetCatId))?.volumes.length || 0);
  const newItem = {
    id: 'item-' + Date.now(),
    title,
    number: existingCount + 1,
    cover: finalCover,
    isCustom: true
  };

  localCat.volumes.push(newItem);
  uploadedCoverDataUrl = '';
  saveState();
  closeNewItemModal();
};

window.deleteCustomItem = function() {
  if (!selectedVolumeId) return;
  if (!confirm('Delete this custom item?')) return;

  Object.keys(customCollections).forEach(colKey => {
    customCollections[colKey].categories.forEach(cat => {
      cat.volumes = cat.volumes.filter(v => v.id !== selectedVolumeId);
    });
    customCollections[colKey].categories = customCollections[colKey].categories.filter(cat => cat.volumes.length > 0);
  });

  delete userState[selectedVolumeId];
  saveState();
  closeModal();
};

/* Export & Import */
window.exportData = function() {
  const payload = {
    userState,
    customCollections
  };
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
  const a = document.createElement('a');
  a.setAttribute("href", dataStr);
  a.setAttribute("download", `collection_archive_backup.json`);
  document.body.appendChild(a);
  a.click();
  a.remove();
};

window.importData = function() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json';
  input.onchange = e => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsText(file, 'UTF-8');
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.userState) {
          userState = parsed.userState;
          customCollections = parsed.customCollections || {};
        } else {
          userState = parsed;
        }
        saveState();
        switchCollection(activeCollectionKey);
      } catch (err) {
        alert('Invalid backup file.');
      }
    };
  };
  input.click();
};

window.resetDataConfirmation = function() {
  if (confirm('Are you sure you want to reset all saved data and custom collections?')) {
    userState = {};
    customCollections = {};
    saveState();
    switchCollection('home');
  }
};

function renderApp() {
  if (autoCoverObserver) {
    autoCoverObserver.disconnect();
    autoCoverObserver = null;
  }

  const allCols = getAllCollections();
  const cfg = allCols[activeCollectionKey];
  if (!cfg) return;

  const searchQuery = document.getElementById('search-input').value.toLowerCase();
  const partsContainer = document.getElementById('parts-container');
  partsContainer.innerHTML = '';

  let activeItems = 0;
  let ownedCount = 0;
  let wishlistCount = 0;
  let missingCount = 0;
  let skipCount = 0;

  if (cfg.categories.length === 0) {
    partsContainer.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid ${cfg.fallbackIcon || 'fa-layer-group'}"></i>
        <p>Your <strong>${escapeHTML(cfg.name)}</strong> collection is empty.</p>
        <button class="btn accent-btn" onclick="openNewItemModal()">
          <i class="fa-solid fa-plus"></i> Add First Item
        </button>
      </div>
    `;
  }

  cfg.categories.forEach(part => {
    let partOwned = 0;
    let partActiveTotal = 0;
    let visibleCount = 0;
    let volumesHTML = '';

    part.volumes.forEach(vol => {
      const volState = userState[vol.id] || { status: 'missing', notes: '' };
      const status = volState.status;
      const trimmedNote = (volState.notes || '').trim();
      const customCover = (volState.customCover || '').trim();

      if (status === 'skip') {
        skipCount++;
      } else {
        activeItems++;
        partActiveTotal++;
        if (status === 'owned') { ownedCount++; partOwned++; }
        else if (status === 'wishlist') wishlistCount++;
        else missingCount++;
      }

      if (currentFilter !== 'all' && status !== currentFilter) return;
      if (
        searchQuery &&
        !vol.title.toLowerCase().includes(searchQuery) &&
        !part.title.toLowerCase().includes(searchQuery) &&
        !trimmedNote.toLowerCase().includes(searchQuery)
      ) return;

      visibleCount++;

      let statusLabel = 'Missing';
      if (status === 'owned') statusLabel = 'Owned';
      if (status === 'wishlist') statusLabel = 'Wishlist';
      if (status === 'skip') statusLabel = 'Skip';

      const noteDot = trimmedNote ? `<span class="note-dot" title="${escapeHTML(trimmedNote)}"></span>` : '';
      const noteInline = trimmedNote ? `<div class="vol-note" title="${escapeHTML(trimmedNote)}">${escapeHTML(trimmedNote)}</div>` : '';

      const effectiveCover = customCover || vol.cover;
      const autoCacheKey = `autocover_${activeCollectionKey}_${vol.title}`;
      let coverContent = '';

      if (effectiveCover) {
        const customAttr = customCover ? 'data-custom-cover="true"' : '';
        coverContent = `<img src="${escapeHTML(effectiveCover)}" alt="${escapeHTML(vol.title)}" data-group="${escapeHTML(part.title)}" ${customAttr} loading="lazy" onerror="handleImageError(this, ${vol.number})">`;
      } else if (AUTO_FETCH_COLLECTIONS.includes(activeCollectionKey)) {
        const cachedAuto = localStorage.getItem(autoCacheKey);
        if (cachedAuto) {
          coverContent = `<img src="${escapeHTML(cachedAuto)}" alt="${escapeHTML(vol.title)}" data-group="${escapeHTML(part.title)}" data-auto-fetched="true" loading="lazy" onerror="handleImageError(this, ${vol.number})">`;
        } else if (failedAutoCovers.has(autoCacheKey)) {
          coverContent = `<div class="cover-fallback"><i class="fa-solid ${cfg.fallbackIcon || 'fa-box-open'}"></i><span>${cfg.itemPrefix || '#'} ${vol.number}</span></div>`;
        } else {
          coverContent = `<div class="cover-fallback" data-auto-title="${escapeHTML(vol.title)}" data-auto-group="${escapeHTML(part.title)}" data-auto-num="${vol.number}"><i class="fa-solid ${cfg.fallbackIcon || 'fa-box-open'}"></i><span>${cfg.itemPrefix || '#'} ${vol.number}</span></div>`;
        }
      } else {
        coverContent = `<div class="cover-fallback"><i class="fa-solid ${cfg.fallbackIcon || 'fa-box-open'}"></i><span>${cfg.itemPrefix || '#'} ${vol.number}</span></div>`;
      }

      volumesHTML += `
        <div class="vol-card status-${status}" onclick="openModal('${vol.id}')" oncontextmenu="quickToggleStatus(event, '${vol.id}')">
          <div class="cover-box">
            ${noteDot}
            ${coverContent}
          </div>
          <div class="vol-meta">
            <div>
              <div class="vol-num">${cfg.itemPrefix || '#'} ${vol.number}</div>
              <div class="vol-name">${escapeHTML(vol.title)}</div>
              ${noteInline}
            </div>
            <div class="vol-badge">${statusLabel}</div>
          </div>
        </div>
      `;
    });

    if (visibleCount > 0) {
      const partPercent = partActiveTotal > 0 ? Math.round((partOwned / partActiveTotal) * 100) : 100;
      const section = document.createElement('div');
      section.className = 'part-block';
      section.innerHTML = `
        <div class="part-header">
          <div class="part-heading">
            <span class="part-dot" style="background: ${part.color}"></span>
            <span class="part-name">${escapeHTML(part.title)}</span>
          </div>
          <span class="part-counter">${partOwned} / ${partActiveTotal} · ${partPercent}%</span>
        </div>
        <div class="volumes-grid">${volumesHTML}</div>
      `;
      partsContainer.appendChild(section);
    }
  });

  const totalPercent = activeItems > 0 ? Math.round((ownedCount / activeItems) * 100) : 0;
  document.getElementById('total-percent').innerText = `${totalPercent}%`;
  document.getElementById('total-count-text').innerText = `${ownedCount} / ${activeItems} ${cfg.unit || 'items'}`;
  document.getElementById('total-progress-bar').style.width = `${totalPercent}%`;

  document.getElementById('owned-count').innerText = ownedCount;
  document.getElementById('wishlist-count').innerText = wishlistCount;
  document.getElementById('missing-count').innerText = missingCount;
  document.getElementById('skip-count').innerText = skipCount;

  renderSidebarNav();
  observePendingAutoCovers();
}

// Icon & Color pickers inside New Collection Modal
document.querySelectorAll('#new-col-icons .icon-choice').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#new-col-icons .icon-choice').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

document.querySelectorAll('#new-col-colors .color-choice').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#new-col-colors .color-choice').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

['volume-modal', 'new-collection-modal', 'new-item-modal'].forEach(id => {
  document.getElementById(id).addEventListener('click', function(e) {
    if (e.target === this) this.classList.remove('open');
  });
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
    closeNewCollectionModal();
    closeNewItemModal();
  }
});

loadState();
