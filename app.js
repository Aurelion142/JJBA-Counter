let activeCollectionKey = 'jojo';
let userState = {};
let currentFilter = 'all';
let selectedVolumeId = null;

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, match => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[match]));
}

function updateSidebarBadges() {
  Object.keys(collectionsConfig).forEach(key => {
    const badge = document.getElementById(`nav-count-${key}`);
    if (!badge) return;
    let owned = 0;
    let active = 0;
    collectionsConfig[key].categories.forEach(cat => {
      cat.volumes.forEach(vol => {
        const status = userState[vol.id]?.status || 'missing';
        if (status !== 'skip') {
          active++;
          if (status === 'owned') owned++;
        }
      });
    });
    badge.innerText = `${owned}/${active}`;
  });
}

function switchCollection(key) {
  if (!collectionsConfig[key]) key = 'jojo';
  activeCollectionKey = key;
  localStorage.setItem('archive_active_collection', key);
  
  const cfg = collectionsConfig[key];
  document.body.className = `col-${key}`;
  document.title = `${cfg.name} — Collection Tracker`;
  document.getElementById('sidebar-title').innerText = cfg.name;
  document.getElementById('brand-icon').innerHTML = `<path d="${cfg.svgPath}" />`;
  document.getElementById('unit-label-owned').innerText = cfg.unit;
  document.getElementById('footer-title').innerText = cfg.footer;
  document.getElementById('search-input').value = '';

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.collection === key);
  });
  
  renderApp();
}

function handleImageError(imgElement, itemNumber) {
  const cfg = collectionsConfig[activeCollectionKey];
  const container = imgElement.parentElement;
  container.innerHTML = `
    <div class="cover-fallback">
      <i class="fa-solid ${cfg.fallbackIcon}"></i>
      <span>${cfg.itemPrefix} ${itemNumber}</span>
    </div>
  `;
}

function loadState() {
  const saved = localStorage.getItem('jojo_manga_collection');
  if (saved) {
    try { userState = JSON.parse(saved); } catch(e) { userState = {}; }
  }
  const savedCol = localStorage.getItem('archive_active_collection') || 'jojo';
  switchCollection(savedCol);
}

function saveState() {
  localStorage.setItem('jojo_manga_collection', JSON.stringify(userState));
  renderApp();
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
  const current = userState[volId]?.status || 'missing';
  const notes = userState[volId]?.notes || '';
  const order = ['missing', 'wishlist', 'owned', 'skip'];
  const next = order[(order.indexOf(current) + 1) % order.length];
  
  userState[volId] = { status: next, notes };
  saveState();
};

window.openModal = function(volId) {
  selectedVolumeId = volId;
  const cfg = collectionsConfig[activeCollectionKey];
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

  document.getElementById('modal-vol-title').innerText = volObj.title;
  const status = userState[volId]?.status || 'missing';
  const notes = userState[volId]?.notes || '';

  document.querySelectorAll('.status-choice').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.status === status);
  });

  // Dynamic search links based on active collection
  let amazonSearch = volObj.title;
  let skroutzSearch = volObj.title;

  if (activeCollectionKey === 'jojo') {
    const cleanPart = partObj.title.split(':')[0].split('(')[0].trim();
    const cleanVol = volObj.title.split('-')[0].trim();
    amazonSearch = `JoJo's Bizarre Adventure ${partObj.title.split('(')[0].trim()} ${volObj.title}`;
    skroutzSearch = partObj.id === 9 ? cleanVol : `JoJo's Bizarre Adventure ${cleanPart} ${cleanVol}`;
  } else if (activeCollectionKey === 'vinyl') {
    const cleanTitle = volObj.title.split('(')[0].trim();
    const artistPrefix = (partObj.id === 1 || partObj.id === 2 || partObj.id === 4) ? `${partObj.title} ` : '';
    amazonSearch = `${artistPrefix}${cleanTitle} Vinyl`;
    skroutzSearch = `${artistPrefix}${cleanTitle} Βινύλιο`;
  } else if (activeCollectionKey === 'games') {
    amazonSearch = volObj.title;
    skroutzSearch = volObj.title;
  }

  document.getElementById('amazon-link').href = `https://www.amazon.de/s?k=${encodeURIComponent(amazonSearch)}`;
  document.getElementById('skroutz-link').href = `https://www.google.com/search?q=${encodeURIComponent('site:skroutz.gr ' + skroutzSearch)}`;

  document.getElementById('modal-notes').value = notes;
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

  userState[selectedVolumeId] = { status, notes };
  saveState();
  closeModal();
};

window.exportData = function() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userState, null, 2));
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
        userState = JSON.parse(ev.target.result);
        saveState();
      } catch(err) {
        alert('Invalid backup file.');
      }
    };
  };
  input.click();
};

window.resetDataConfirmation = function() {
  if (confirm('Are you sure you want to reset all saved data across your collections?')) {
    userState = {};
    saveState();
  }
};

function renderApp() {
  const cfg = collectionsConfig[activeCollectionKey];
  const searchQuery = document.getElementById('search-input').value.toLowerCase();
  const partsContainer = document.getElementById('parts-container');
  partsContainer.innerHTML = '';

  let activeItems = 0;
  let ownedCount = 0;
  let wishlistCount = 0;
  let missingCount = 0;
  let skipCount = 0;

  cfg.categories.forEach(part => {
    let partOwned = 0;
    let partActiveTotal = 0;
    let visibleCount = 0;
    let volumesHTML = '';

    part.volumes.forEach(vol => {
      const volState = userState[vol.id] || { status: 'missing', notes: '' };
      const status = volState.status;
      const trimmedNote = (volState.notes || '').trim();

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

      volumesHTML += `
        <div class="vol-card status-${status}" onclick="openModal('${vol.id}')" oncontextmenu="quickToggleStatus(event, '${vol.id}')">
          <div class="cover-box">
            ${noteDot}
            <img src="${vol.cover}" alt="${vol.title}" loading="lazy" onerror="handleImageError(this, ${vol.number})">
          </div>
          <div class="vol-meta">
            <div>
              <div class="vol-num">${cfg.itemPrefix} ${vol.number}</div>
              <div class="vol-name">${vol.title}</div>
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
            <span class="part-name">${part.title}</span>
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
  document.getElementById('total-count-text').innerText = `${ownedCount} / ${activeItems} ${cfg.unit}`;
  document.getElementById('total-progress-bar').style.width = `${totalPercent}%`;
  
  document.getElementById('owned-count').innerText = ownedCount;
  document.getElementById('wishlist-count').innerText = wishlistCount;
  document.getElementById('missing-count').innerText = missingCount;
  document.getElementById('skip-count').innerText = skipCount;

  updateSidebarBadges();
}

document.getElementById('volume-modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

loadState();