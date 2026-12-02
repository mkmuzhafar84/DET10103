// ===== student.js — Pendaftaran pelajar & maklumat navbar =====

const STUDENT_KEY = 'ec1_student';

function getStudent() {
  try {
    const raw = localStorage.getItem(STUDENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveStudent(nama, matrik) {
  localStorage.setItem(STUDENT_KEY, JSON.stringify({ nama: nama, matrik: matrik }));
}

function submitRegistration(event) {
  event.preventDefault();

  const nama   = document.getElementById('reg-nama').value.trim();
  const matrik = document.getElementById('reg-matrik').value.trim().toUpperCase();
  const errEl  = document.getElementById('reg-error');

  // Validasi asas
  if (nama.length < 2) {
    errEl.textContent = 'Sila masukkan nama penuh yang sah.';
    errEl.style.display = 'block';
    document.getElementById('reg-nama').focus();
    return;
  }
  if (matrik.length < 3) {
    errEl.textContent = 'Sila masukkan no. matrik yang sah.';
    errEl.style.display = 'block';
    document.getElementById('reg-matrik').focus();
    return;
  }

  errEl.style.display = 'none';
  saveStudent(nama, matrik);
  hideRegOverlay();
  showStudentInNavbar(nama, matrik);
}

function hideRegOverlay() {
  const overlay = document.getElementById('reg-overlay');
  if (overlay) {
    overlay.classList.add('reg-hidden');
    document.body.style.overflow = '';
  }
}

function showStudentInNavbar(nama, matrik) {
  const wrap   = document.getElementById('navbar-student');
  const namaEl = document.getElementById('navbar-nama');
  const matEl  = document.getElementById('navbar-matrik');
  if (!wrap) return;
  if (namaEl) namaEl.textContent = nama;
  if (matEl)  matEl.textContent  = matrik;
  wrap.style.display = 'flex';
}

// Jalankan semasa halaman dimuat
document.addEventListener('DOMContentLoaded', function () {
  const student = getStudent();

  if (student && student.nama && student.matrik) {
    // Dah daftar — terus papar nama di navbar
    showStudentInNavbar(student.nama, student.matrik);
    // Pastikan overlay tersembunyi
    const overlay = document.getElementById('reg-overlay');
    if (overlay) {
      overlay.classList.add('reg-hidden');
      document.body.style.overflow = '';
    }
  } else {
    // Belum daftar — tunjuk overlay, kunci scroll
    const overlay = document.getElementById('reg-overlay');
    if (overlay) {
      overlay.classList.add('reg-show');
      document.body.style.overflow = 'hidden';
      // Auto fokus ke input nama
      setTimeout(function () {
        const inp = document.getElementById('reg-nama');
        if (inp) inp.focus();
      }, 100);
    }
  }
});
