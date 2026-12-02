# Dashboard Improvements Plan

## Overview

Tambahbaik tiga aspek dashboard EC1 untuk meningkatkan pengalaman pengguna:

1. **Deadline Banner Amaran** — banner mendesak di bahagian atas halaman utama apabila ada deadline dalam 3 hari ke bawah, boleh di-dismiss.
2. **Deadline Badge pada Modul Card** — badge berwarna pada topic card di halaman Modul yang menunjukkan deadline dengan warna berbeza mengikut keterdesakan.
3. **Progress Minggu Kursus dalam Header Badge** — tingkatkan header badge untuk tunjuk "Minggu 3 / 14" dengan mini progress bar.

Semua perubahan menggunakan data sedia ada dalam `data/topics.js` (`topics[]` dan `courseInfo`) tanpa perubahan pada struktur data.

---

## Sub-Task 1 — Deadline Banner Amaran

**Status:** [ ] pending

### Intent
Tunjukkan banner amaran di bawah navbar (atas page-header) dalam `index.html` apabila ada deadline dalam ≤3 hari. Banner boleh ditutup dengan butang ✕ dan kekal tertutup selagi halaman tidak di-refresh.

### Expected Outcomes
- Banner muncul secara automatik jika ada deadline ≤3 hari dari tarikh hari ini.
- Banner memaparkan nama deadline dan bilangan hari lagi.
- Jika ada lebih dari satu deadline mendesak, paparkan yang paling hampir sahaja.
- Butang ✕ menutup banner (guna `display:none`).
- Jika tiada deadline mendesak, tiada elemen banner ditunjukkan.

### Todo List
1. Tambah elemen `<div id="alert-banner">` dalam `index.html` — letakkan antara `<nav class="navbar">` dan `<header class="page-header">`, hidden secara default.
2. Tambah CSS untuk `.alert-banner` dalam `css/style.css` — guna warna `--warning` / `--danger` bergantung pada hari, flex layout, dan butang ✕.
3. Dalam `js/main.js`, tambah fungsi `renderAlertBanner()` yang:
   - Cari deadline dalam `courseInfo.upcomingDeadlines` yang ≤3 hari dari hari ini.
   - Ambil deadline paling hampir.
   - Jika wujud, populate dan tunjukkan `#alert-banner`.
   - Pasang event listener pada butang ✕ untuk sembunyikan banner.
4. Panggil `renderAlertBanner()` dalam fungsi `initDashboard()` yang sedia ada.

### Relevant Context
- `index.html` — struktur halaman utama; navbar ada di baris 12–23, page-header di baris 26–37.
- `js/main.js` — fungsi `initDashboard()` di baris 7; `renderDeadlines()` sebagai rujukan logik pengiraan hari di baris 60–110.
- `data/topics.js` — `courseInfo.upcomingDeadlines` di baris 139–143 (array objek dengan `title`, `date`, `type`).
- `css/style.css` — CSS variables `--warning`, `--warning-light`, `--danger`, `--danger-light` tersedia.

---

## Sub-Task 2 — Deadline Badge pada Modul Card

**Status:** [ ] pending

### Intent
Tingkatkan paparan deadline pada topic card di halaman Modul dari teks kecil kepada badge berwarna yang lebih ketara, dengan warna berubah mengikut keterdesakan deadline.

### Expected Outcomes
- Topic card yang ada deadline paparkan badge "⏰ X hari lagi" atau "⏰ Hari ini!" atau "⏰ Telah lepas".
- Badge berwarna merah jika ≤3 hari, oren/kuning jika ≤7 hari, hijau jika >7 hari.
- Topic card yang tiada deadline tidak tunjukkan badge langsung.
- Badge muncul dalam `topic-card-body` menggantikan `deadlineStr` yang sedia ada.

### Todo List
1. Dalam `js/modules.js`, ubah logik `deadlineStr` (baris 34–36) untuk hasilkan HTML badge penuh dengan class CSS bergantung pada bilangan hari.
2. Kira bilangan hari dari hari ini sama seperti logik dalam `renderDeadlines()` di `main.js`.
3. Tentukan class: `deadline-badge urgent` (≤3 hari), `deadline-badge soon` (≤7 hari), `deadline-badge ok` (>7 hari), `deadline-badge past` (telah lepas).
4. Tambah CSS untuk `.deadline-badge` dan state-nya dalam `css/style.css`.
5. Letakkan badge di dalam `topic-card-body`, selepas `.topic-week` div.

### Relevant Context
- `js/modules.js` — fungsi `renderTopicGrid()` baris 10–52; `deadlineStr` sedia ada di baris 34–36; `formatDate()` helper di baris 129–133.
- `data/topics.js` — setiap topik ada field `deadline` (string ISO atau `null`), contoh: `"2026-12-15"`.
- `css/style.css` — `.deadline-days` dan state `.soon`, `.ok` di baris 437–448 boleh jadi rujukan reka bentuk.

---

## Sub-Task 3 — Progress Minggu Kursus dalam Header Badge

**Status:** [ ] pending

### Intent
Tingkatkan `header-badge` dalam `index.html` untuk memaparkan kemajuan minggu secara visual — "Minggu 3 / 14" dengan mini progress bar di bawahnya, bukan sekadar nombor minggu sahaja.

### Expected Outcomes
- Header badge tunjukkan label "Minggu 3 / 14" (atau "Minggu X / Y" bergantung data).
- Mini progress bar di dalam badge menunjukkan peratusan semester yang sudah berlalu.
- Reka bentuk kekal dalam tema header (warna putih transparent, glassmorphism).
- Responsive — badge disembunyikan pada mobile (behavior sedia ada dikekalkan).

### Todo List
1. Dalam `index.html`, ubah struktur `div.header-badge` — tukar dari satu `.value` + `.label` kepada layout yang ada `Minggu X`, sub-label `/ Y minggu`, dan mini progress bar.
2. Tambah `id="week-total"` untuk papar total minggu, dan `id="week-progress-bar"` untuk progress bar.
3. Dalam `js/main.js`, kemas kini bahagian yang set `week-display` (baris 12) untuk turut set `week-total` dan animate `week-progress-bar` berdasarkan `courseInfo.currentWeek / courseInfo.totalWeeks`.
4. Tambah CSS untuk `.week-progress-bg` dan `.week-progress-fill` dalam `.header-badge` context di `css/style.css` — guna warna putih semi-transparent supaya sesuai dengan background gradient biru.

### Relevant Context
- `index.html` — `header-badge` di baris 32–36; `id="week-display"` adalah target JS semasa.
- `js/main.js` — baris 12 set `week-display`; baris 34–38 ada pattern animate progress bar yang boleh diikuti.
- `data/topics.js` — `courseInfo.currentWeek = 3` dan `courseInfo.totalWeeks = 14` di baris 137–138.
- `css/style.css` — `.header-badge` di baris 164–187; `.page-header` gradient biru di baris 123–128.
