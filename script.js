/* ============================================================
   script.js — Zavira Haramain Landing Page
   JavaScript sederhana untuk interaksi halaman.
   Setiap bagian diberi komentar agar mudah dipelajari.
   ============================================================ */


/* ============================================================
   1. NAVBAR — Shadow saat di-scroll
   ============================================================ */

// Ambil elemen navbar dari HTML
const navbar = document.getElementById('navbar');

// Dengarkan event scroll pada halaman
window.addEventListener('scroll', function () {
  // Jika halaman sudah di-scroll lebih dari 50px, tambahkan kelas 'scrolled'
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* ============================================================
   2. HAMBURGER MENU — Buka & tutup menu mobile
   ============================================================ */

// Ambil tombol hamburger dan menu navigasi
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

// Saat tombol hamburger diklik
hamburger.addEventListener('click', function () {
  // Toggle kelas 'active' pada hamburger (animasi ikon)
  hamburger.classList.toggle('active');

  // Toggle kelas 'open' pada menu (tampilkan/sembunyikan)
  navMenu.classList.toggle('open');
});

// Tutup menu saat salah satu link diklik (pengalaman mobile lebih baik)
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});


/* ============================================================
   3. SMOOTH SCROLL — Gulir halus ke section yang dituju
   ============================================================ */

// Ambil semua link yang mengarah ke section (href dimulai dengan #)
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    e.preventDefault(); // Cegah lompatan default browser

    // Temukan elemen tujuan berdasarkan id
    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      // Hitung posisi scroll dengan memperhitungkan tinggi navbar
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

      // Gulir ke posisi tersebut
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});


/* ============================================================
   4. ANIMASI SCROLL — Elemen muncul saat terlihat di layar
   ============================================================ */

// Ambil semua elemen dengan kelas 'fade-in'
const fadeElements = document.querySelectorAll('.fade-in');

// Gunakan IntersectionObserver untuk memantau apakah elemen terlihat
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    // Jika elemen masuk ke area pandang, tambahkan kelas 'visible'
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Berhenti memantau elemen ini setelah muncul
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12  // Mulai animasi saat 12% elemen terlihat
});

// Daftarkan setiap elemen untuk dipantau
fadeElements.forEach(function (el) {
  observer.observe(el);
});


/* ============================================================
   5. FALLBACK GAMBAR — Tangani gambar yang gagal dimuat
   ============================================================ */

// Ambil semua gambar di halaman
const allImages = document.querySelectorAll('img');

allImages.forEach(function (img) {
  // Dengarkan event 'error' jika gambar gagal dimuat
  img.addEventListener('error', function () {
    // Sembunyikan gambar yang error
    img.style.display = 'none';

    // Tambahkan kelas fallback pada pembungkus gambar
    const wrapper = img.parentElement;
    if (wrapper) {
      wrapper.classList.add('img-fallback');

      // Tampilkan teks fallback di dalam wrapper (jika ada)
      const fallbackText = wrapper.querySelector('.fallback-text');
      if (fallbackText) {
        fallbackText.style.display = 'block';
      }
    }
  });
});


/* ============================================================
   6. TAHUN OTOMATIS — Perbarui tahun di footer secara otomatis
      (Opsional, berguna agar tidak perlu update manual tiap tahun)
   ============================================================ */

// Jika ada elemen dengan id 'footer-year', isi dengan tahun saat ini
const yearEl = document.getElementById('footer-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


/* ============================================================
   TAMBAHAN UNTUK belajar.html — Navigasi sidebar
   Kode ini juga berfungsi di halaman belajar.html.
   ============================================================ */

// Ambil semua tombol navigasi bab di sidebar
const babLinks = document.querySelectorAll('.bab-link');
const babContents = document.querySelectorAll('.bab-content');

if (babLinks.length > 0) {
  babLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      // Hapus kelas 'active' dari semua link
      babLinks.forEach(function (l) { l.classList.remove('active'); });

      // Tambahkan kelas 'active' pada link yang diklik
      link.classList.add('active');

      // Sembunyikan semua konten bab
      babContents.forEach(function (content) { content.classList.remove('active'); });

      // Tampilkan konten bab yang sesuai
      const targetBab = link.getAttribute('data-bab');
      const targetContent = document.getElementById(targetBab);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  // Aktifkan bab pertama secara otomatis saat halaman dimuat
  if (babLinks[0]) {
    babLinks[0].click();
  }
}

// Tombol toggle sidebar untuk mobile (belajar.html)
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar       = document.getElementById('sidebar');

if (sidebarToggle && sidebar) {
  sidebarToggle.addEventListener('click', function () {
    sidebar.classList.toggle('open');
    sidebarToggle.textContent = sidebar.classList.contains('open') ? '✕ Tutup Daftar Bab' : '☰ Daftar Bab';
  });
}