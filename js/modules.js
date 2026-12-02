// ===== modules.js — Logic untuk Halaman Modul (modules.html) =====

document.addEventListener('DOMContentLoaded', function () {
  renderTopicGrid('all');
  updateModulesPct();
  initModalEvents();
});

// Render kad-kad topik mengikut filter
function renderTopicGrid(filter) {
  const grid      = document.getElementById('topic-grid');
  const allTopics = getTopics();
  const filtered  = filter === 'all' ? allTopics : allTopics.filter(t => t.status === filter);

  if (filtered.length === 0) {
    const labels = { done: 'Selesai', active: 'Aktif', locked: 'Belum Buka' };
    grid.innerHTML = `
      <div class="topic-empty">
        <span class="empty-icon">📭</span>
        Tiada topik dalam kategori <strong>${labels[filter] || filter}</strong>.
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(topic => {
    const statusLabel = topic.status === 'done'   ? '✅ Selesai'
                      : topic.status === 'active' ? '🔄 Aktif'
                      : '🔒 Belum Buka';

    const isLocked  = topic.status === 'locked';
    const clickAttr = isLocked ? '' : `onclick="openModal(${topic.id})" tabindex="0" role="button"
      onkeydown="if(event.key==='Enter'||event.key===' ')openModal(${topic.id})"`;

    const deadlineBadge = buildDeadlineBadge(topic.deadline);

    return `
      <div class="topic-card status-${topic.status} ${isLocked ? 'locked-card' : ''}" ${clickAttr}>
        <div class="topic-card-header">
          <div class="topic-num">${topic.id}</div>
          <div class="topic-title">${topic.title}</div>
          <span class="status-badge">${statusLabel}</span>
        </div>
        <div class="topic-card-body">
          <p class="topic-desc">${topic.description}</p>
          <div class="topic-week">📅 Minggu ${topic.week}</div>
          ${deadlineBadge}
        </div>
      </div>
    `;
  }).join('');
}

// Filter topik & update butang aktif
function filterTopics(filter) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    const isActive = btn.dataset.filter === filter;
    btn.className = 'btn filter-btn ' + (isActive ? 'btn-primary' : 'btn-secondary');
  });
  renderTopicGrid(filter);
}

// Update peratusan dalam header
function updateModulesPct() {
  const allTopics = getTopics();
  const done  = allTopics.filter(t => t.status === 'done').length;
  const pct   = Math.round((done / allTopics.length) * 100);
  document.getElementById('modules-pct').textContent = pct + '%';
}

// ===== MODAL =====

function initModalEvents() {
  const overlay = document.getElementById('modal-overlay');

  // Klik luar modal untuk tutup
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });

  // Butang tutup
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('modal-close-btn2').addEventListener('click', closeModal);

  // ESC key untuk tutup modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('show')) {
      closeModal();
    }
  });
}

function openModal(id) {
  const allTopics = getTopics();
  const topic = allTopics.find(t => t.id === id);
  if (!topic || topic.status === 'locked') return;

  document.getElementById('modal-chapter').textContent = topic.chapter || '';
  document.getElementById('modal-week').textContent  = 'Minggu ' + topic.week;
  document.getElementById('modal-title').textContent = topic.title;
  document.getElementById('modal-desc').textContent  = topic.description;
  document.getElementById('modal-nota').textContent  = topic.nota;

  // Key points
  const ul = document.getElementById('modal-keypoints-list');
  ul.innerHTML = topic.keyPoints.map(pt => `<li>${pt}</li>`).join('');

  // Bahan pembelajaran
  const bahansEl = document.getElementById('modal-bahans');
  if (topic.bahans && topic.bahans.length > 0) {
    bahansEl.innerHTML = topic.bahans.map(b =>
      `<a href="${b.path}" class="bahan-link" target="_blank" rel="noopener">${b.label}</a>`
    ).join('');
    bahansEl.closest('.modal-section').style.display = '';
  } else {
    bahansEl.closest('.modal-section').style.display = 'none';
  }

  // Makmal / Lab
  const labsEl = document.getElementById('modal-labs');
  if (topic.labs && topic.labs.length > 0) {
    labsEl.innerHTML = topic.labs.map(b =>
      `<a href="${b.path}" class="bahan-link bahan-lab" target="_blank" rel="noopener">${b.label}</a>`
    ).join('');
    labsEl.closest('.modal-section').style.display = '';
  } else {
    labsEl.closest('.modal-section').style.display = 'none';
  }

  // Butang video
  const videoBtn = document.getElementById('modal-video-btn');
  if (topic.video) {
    videoBtn.href          = topic.video;
    videoBtn.style.display = '';
  } else {
    videoBtn.style.display = 'none';
  }

  document.getElementById('modal-overlay').classList.add('show');
  document.body.style.overflow = 'hidden';

  // Fokus ke butang tutup untuk accessibility
  setTimeout(function () {
    document.getElementById('modal-close-btn').focus();
  }, 220);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('show');
  document.body.style.overflow = '';
}

// Bina badge HTML untuk deadline topik
function buildDeadlineBadge(deadlineStr) {
  if (!deadlineStr) return '';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dDate   = new Date(deadlineStr);
  const diffDay = Math.ceil((dDate - today) / (1000 * 60 * 60 * 24));

  let cls, text;
  if (diffDay < 0) {
    cls  = 'deadline-badge past';
    text = '⏰ Telah lepas';
  } else if (diffDay === 0) {
    cls  = 'deadline-badge urgent';
    text = '⏰ Hari ini!';
  } else if (diffDay <= 3) {
    cls  = 'deadline-badge urgent';
    text = '⏰ ' + diffDay + ' hari lagi';
  } else if (diffDay <= 7) {
    cls  = 'deadline-badge soon';
    text = '⏰ ' + diffDay + ' hari lagi';
  } else {
    cls  = 'deadline-badge ok';
    text = '⏰ ' + formatDate(deadlineStr);
  }

  return '<span class="' + cls + '">' + text + '</span>';
}

// Format tarikh: "2026-12-15" → "15 Disember 2026"
function formatDate(str) {
  return new Date(str).toLocaleDateString('ms-MY', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
}
