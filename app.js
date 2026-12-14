let activeCollectionKey = 'jojo';
let userState = {};
let customCollections = {}; // Stored locally per user/browser
let currentFilter = 'all';
let selectedVolumeId = null;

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

  // Merge user-created collections and user-added items
  Object.keys(customCollections).forEach(key => {
    const customCol = customCollections[key];
    if (merged[key]) {
      // Custom categories/items added inside a built-in collection
      customCol.categories.forEach(cCat => {
        const existingCat = merged[key].categories.find(c => c.id === cCat.id);
        if (existingCat) {
          existingCat.volumes.push(...cCat.volumes);
        } else {
          merged[key].categories.push(cCat);
        }
      });
    } else {
      // Standalone custom collection created by this user
      merged[key] = {
        ...customCol,
        isCustom: true
      };
    }
  });

  return merged;
}

function renderSidebarNav() {
  const allCols = getAllCollections();
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  const builtInLabels = {
    jojo: 'JoJo Manga',
    vinyl: 'Βινύλια',
    games: 'Παιχνίδια'
  };

  let html = '';
  Object.keys(allCols).forEach(key => {
    const col = allCols[key];
    let owned = 0;
    let active = 0;

    col.categories.forEach(cat => {
      cat.volumes.forEach(vol => {
        const status = userState[vol.id]?.status || 'missing';
        if (status !== 'skip') {
          active++;
          if (status === 'owned') owned++;
        }
      });
    });

    const isActive = key === activeCollectionKey ? 'active' : '';
    const label = builtInLabels[key] || col.name;
    const icon = col.fallbackIcon || 'fa-layer-group';
    const deleteBtn = col.isCustom
      ? `<span class="nav-del" onclick="deleteCustomCollection(event, '${key}')" title="Διαγραφή συλλογής"><i class="fa-solid fa-xmark"></i></span>`
      : '';

    html += `
      <button class="nav-item ${isActive}" data-collection="${key}" onclick="switchCollection('${key}')">
        <i class="fa-solid ${icon}"></i>
        <span class="nav-label">${escapeHTML(label)}</span>
        <span class="nav-count">${owned}/${active}</span>
        ${deleteBtn}
      </button>
    `;
  });

  nav.innerHTML = html;
}

function switchCollection(key) {
  const allCols = getAllCollections();
  if (!allCols[key]) key = 'jojo';
  activeCollectionKey = key;
  localStorage.setItem('archive_active_collection', key);
  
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

function handleImageError(imgElement, itemNumber) {
  const allCols = getAllCollections();
  const cfg = allCols[activeCollectionKey];
  const container = imgElement.parentElement;
  container.innerHTML = `
    <div class="cover-fallback">
      <i class="fa-solid ${cfg.fallbackIcon || 'fa-box-open'}"></i>
      <span>${cfg.itemPrefix || '#'} ${itemNumber}</span>
    </div>
  `;
}

function loadState() {
  const saved = localStorage.getItem('jojo_manga_collection');
  if (saved) {
    try { userState = JSON.parse(saved); } catch(e) { userState = {}; }
  }
  const savedCustom = localStorage.getItem('archive_custom_collections');
  if (savedCustom) {
    try { customCollections = JSON.parse(savedCustom); } catch(e) { customCollections = {}; }
  }
  const savedCol = localStorage.getItem('archive_active_collection') || 'jojo';
  switchCollection(savedCol);
}

function saveState() {
  localStorage.setItem('jojo_manga_collection', JSON.stringify(userState));
  localStorage.setItem('archive_custom_collections', JSON.stringify(customCollections));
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
  const allCols = getAllCollections();
  const cfg = allCols[activeCollectionKey];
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

  // Show delete button only for user-created items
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
    const artistPrefix = (partObj.id === 1 || partObj.id === 2 || partObj.id === 4) ? `${partObj.title} ` : '';
    amazonSearch = `${artistPrefix}${cleanTitle} Vinyl`;
    skroutzSearch = `${artistPrefix}${cleanTitle} Βινύλιο`;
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

/* Custom Collections & Items Logic (Private to User's LocalStorage) */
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
    alert('Γράψε ένα όνομα για τη συλλογή σου.');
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
  if (!confirm('Να διαγραφεί αυτή η προσωπική συλλογή;')) return;
  delete customCollections[colId];
  saveState();
  if (activeCollectionKey === colId) {
    switchCollection('jojo');
  }
};

window.openNewItemModal = function() {
  const allCols = getAllCollections();
  const cfg = allCols[activeCollectionKey];
  const select = document.getElementById('new-item-category');
  const customInput = document.getElementById('new-item-custom-cat');

  let optionsHTML = '';
  cfg.categories.forEach(cat => {
    optionsHTML += `<option value="${cat.id}">${escapeHTML(cat.title)}</option>`;
  });
  optionsHTML += `<option value="__new__">+ Νέα ενότητα...</option>`;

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
  document.getElementById('new-item-modal').classList.add('open');
};

window.closeNewItemModal = function() {
  document.getElementById('new-item-modal').classList.remove('open');
};

window.toggleCustomCatInput = function(val) {
  document.getElementById('new-item-custom-cat').style.display = val === '__new__' ? 'block' : 'none';
};

window.createCustomItem = function() {
  const catVal = document.getElementById('new-item-category').value;
  const customCatName = document.getElementById('new-item-custom-cat').value.trim();
  const title = document.getElementById('new-item-title').value.trim();
  const cover = document.getElementById('new-item-cover').value.trim();

  if (!title) {
    alert('Γράψε έναν τίτλο για το αντικείμενο.');
    return;
  }

  if (catVal === '__new__' && !customCatName) {
    alert('Γράψε όνομα για τη νέα ενότητα.');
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
    cover: cover || '',
    isCustom: true
  };

  localCat.volumes.push(newItem);
  saveState();
  closeNewItemModal();
};

window.deleteCustomItem = function() {
  if (!selectedVolumeId) return;
  if (!confirm('Να διαγραφεί αυτό το αντικείμενο;')) return;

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

/* Export & Import (includes both statuses and user's custom collections) */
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
      } catch(err) {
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
    switchCollection('jojo');
  }
};

function renderApp() {
  const allCols = getAllCollections();
  const cfg = allCols[activeCollectionKey];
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
        <p>Η συλλογή <strong>${escapeHTML(cfg.name)}</strong> είναι ακόμα άδεια.</p>
        <button class="btn accent-btn" onclick="openNewItemModal()">
          <i class="fa-solid fa-plus"></i> Προσθήκη πρώτου αντικειμένου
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
            <img src="${vol.cover}" alt="${escapeHTML(vol.title)}" loading="lazy" onerror="handleImageError(this, ${vol.number})">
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

// Close modals on backdrop click or Escape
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