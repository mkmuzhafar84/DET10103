// ===== storage.js — localStorage helper untuk status topik =====

const STORAGE_KEY = 'ec1_topic_status';

/**
 * Baca overrides status dari localStorage.
 * Pulangkan objek { [topicId]: status } atau {} jika tiada data.
 */
function loadStatusOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

/**
 * Simpan satu override status untuk topik tertentu.
 * @param {number} topicId
 * @param {string} status  — 'done' | 'active' | 'locked'
 */
function saveTopicStatus(topicId, status) {
  const overrides = loadStatusOverrides();
  overrides[topicId] = status;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
}

/**
 * Padam semua overrides — kembali ke data asal dalam topics.js.
 */
function resetAllStatus() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Pulangkan senarai topik dengan status yang telah di-merge dengan localStorage.
 * Data asal dalam `topics` array tidak diubah.
 */
function getTopics() {
  const overrides = loadStatusOverrides();
  return topics.map(function (t) {
    if (overrides[t.id] !== undefined) {
      return Object.assign({}, t, { status: overrides[t.id] });
    }
    return t;
  });
}
