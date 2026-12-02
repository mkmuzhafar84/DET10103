// ===== main.js — Logic untuk Halaman Utama (index.html) =====

document.addEventListener('DOMContentLoaded', function () {
  initDashboard();
});

function initDashboard() {
  // Maklumat kursus
  document.getElementById('course-name').textContent = courseInfo.name;
  document.getElementById('course-sub').textContent =
    courseInfo.code + ' · ' + courseInfo.semester + ' · ' + courseInfo.year;
  document.getElementById('week-display').textContent  = 'Minggu ' + courseInfo.currentWeek;
  document.getElementById('week-total').textContent    = courseInfo.totalWeeks + ' minggu';

  // Animate week progress bar
  const weekPct = Math.round((courseInfo.currentWeek / courseInfo.totalWeeks) * 100);
  const weekBar = document.getElementById('week-progress-bar');
  const weekBg  = weekBar ? weekBar.closest('[role="progressbar"]') : null;
  if (weekBg) weekBg.setAttribute('aria-valuenow', weekPct);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      if (weekBar) weekBar.style.width = weekPct + '%';
    });
  });

  // Guna getTopics() supaya status dari localStorage diambil kira
  const currentTopics = getTopics();

  // Kira status topik
  const done   = currentTopics.filter(t => t.status === 'done').length;
  const active = currentTopics.filter(t => t.status === 'active').length;
  const locked = currentTopics.filter(t => t.status === 'locked').length;
  const total  = currentTopics.length;

  document.getElementById('count-done').textContent   = done;
  document.getElementById('count-active').textContent = active;
  document.getElementById('count-locked').textContent = locked;

  // Progress bar — animasi selepas render (bagi CSS transition berfungsi)
  const pct = Math.round((done / total) * 100);
  document.getElementById('progress-pct').textContent = pct + '%';
  document.getElementById('progress-label').textContent = done + ' / ' + total + ' topik';

  const bar = document.getElementById('progress-bar');
  const progressBg = bar.closest('[role="progressbar"]');
  if (progressBg) progressBg.setAttribute('aria-valuenow', pct);

  // Delay kecil supaya CSS transition berjalan selepas paint
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      bar.style.width = pct + '%';
    });
  });

  // Topik semasa (status = active)
  const activeTopic = currentTopics.find(t => t.status === 'active');
  if (activeTopic) {
    document.getElementById('current-topic-title').textContent = activeTopic.title;
    document.getElementById('current-topic-desc').textContent  = activeTopic.description;
  } else {
    const lastDone = currentTopics.filter(t => t.status === 'done').pop();
    if (lastDone) {
      document.getElementById('current-topic-title').textContent = lastDone.title;
      document.getElementById('current-topic-desc').textContent  = 'Topik terakhir selesai. Semak modul seterusnya!';
    } else {
      document.getElementById('current-topic-title').textContent = 'Belum bermula';
      document.getElementById('current-topic-desc').textContent  = 'Klik "Teruskan Belajar" untuk mula topik pertama.';
    }
  }

  // Panel status kursus
  renderCourseStatus(currentTopics);

  // Deadline
  renderDeadlines();

  // Alert banner
  renderAlertBanner();
}

function renderCourseStatus(currentTopics) {
  const list = document.getElementById('course-status-list');
  if (!list) return;

  list.innerHTML = currentTopics.map(function (t) {
    const icon  = t.status === 'done'   ? '✅'
                : t.status === 'active' ? '🔄'
                : '🔒';
    const cls   = 'cs-item cs-' + t.status;
    return `
      <div class="${cls}">
        <span class="cs-icon">${icon}</span>
        <span class="cs-title">Topik ${t.id}: ${t.title}</span>
        <span class="cs-week">Minggu ${t.week}</span>
      </div>
    `;
  }).join('');
}

function resetProgress() {
  if (!confirm('Reset semua progress kursus ke status asal?\n\nSemua perubahan yang anda buat akan dipadam.')) return;
  resetAllStatus();
  initDashboard();
}

function renderAlertBanner() {
  const banner   = document.getElementById('alert-banner');
  const msgEl    = document.getElementById('alert-banner-msg');
  const closeBtn = document.getElementById('alert-banner-close');
  const deadlines = courseInfo.upcomingDeadlines;

  if (!deadlines || deadlines.length === 0) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Cari deadline yang paling hampir dalam ≤3 hari
  let nearest = null;
  let nearestDiff = Infinity;

  deadlines.forEach(function (d) {
    const dDate   = new Date(d.date);
    const diffDay = Math.ceil((dDate - today) / (1000 * 60 * 60 * 24));
    if (diffDay <= 3 && diffDay >= 0 && diffDay < nearestDiff) {
      nearestDiff = diffDay;
      nearest     = d;
    }
  });

  if (!nearest) return;

  const daysText = nearestDiff === 0 ? 'hari ini!'
                 : nearestDiff === 1 ? 'esok!'
                 : nearestDiff + ' hari lagi!';

  msgEl.textContent = '⏰ Peringatan: "' + nearest.title + '" perlu dihantar ' + daysText;

  if (nearestDiff <= 1) banner.classList.add('urgent');

  banner.style.display = 'flex';

  closeBtn.addEventListener('click', function () {
    banner.style.display = 'none';
  });
}

function renderDeadlines() {
  const list     = document.getElementById('deadline-list');
  const deadlines = courseInfo.upcomingDeadlines;

  if (!deadlines || deadlines.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:13px;">Tiada deadline akan datang.</p>';
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  list.innerHTML = deadlines.map(d => {
    const dDate   = new Date(d.date);
    const diffDay = Math.ceil((dDate - today) / (1000 * 60 * 60 * 24));

    const icon = d.type === 'assignment' ? '📝'
               : d.type === 'quiz'       ? '📋'
               : '📌';

    let daysClass = 'ok';
    let daysText  = diffDay + ' hari lagi';
    if (diffDay < 0) {
      daysText  = 'Telah lepas';
      daysClass = '';
    } else if (diffDay === 0) {
      daysText  = 'Hari ini!';
      daysClass = '';
    } else if (diffDay <= 3) {
      daysText  = diffDay + ' hari lagi';
      daysClass = '';
    } else if (diffDay <= 7) {
      daysClass = 'soon';
    }

    const dateStr = dDate.toLocaleDateString('ms-MY', {
      day: 'numeric', month: 'long', year: 'numeric'
    });

    return `
      <div class="deadline-item ${d.type}">
        <div class="deadline-icon">${icon}</div>
        <div class="deadline-info">
          <div class="title">${d.title}</div>
          <div class="date">${dateStr}</div>
        </div>
        <div class="deadline-days ${daysClass}">${daysText}</div>
      </div>
    `;
  }).join('');
}
