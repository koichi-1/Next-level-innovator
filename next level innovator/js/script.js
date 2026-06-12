/* =============================================
   NEXT LEVEL INNOVATOR — script.js
   ============================================= */

'use strict';

/* ===== NAVBAR: Sticky + Active Link ===== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const navCta = document.querySelector('.nav-cta');
  const sections = document.querySelectorAll('section[id], footer[id]');
  const links = navLinks.querySelectorAll('a');

  // Scroll handler
  function onScroll() {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link based on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile hamburger
  function closeMobileMenu() {
    navLinks.classList.remove('mobile-open');
    navCta && navCta.classList.remove('mobile-open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    navCta && navCta.classList.toggle('mobile-open', isOpen);
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close on link click (mobile)
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeMobileMenu();
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) closeMobileMenu();
  });
})();


/* ===== SMOOTH SCROLL ===== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72');
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ===== SCROLL ANIMATIONS (AOS-lite) ===== */
(function initAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
})();


/* ===== TESTIMONIAL SLIDER ===== */
(function initTestimonialSlider() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoInterval;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Testimoni ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  nextBtn.addEventListener('click', () => { next(); resetAuto(); });
  prevBtn.addEventListener('click', () => { prev(); resetAuto(); });

  function startAuto() {
    autoInterval = setInterval(next, 4500);
  }
  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }
  startAuto();

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(autoInterval));
  track.addEventListener('mouseleave', startAuto);

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
      resetAuto();
    }
  }, { passive: true });
})();


/* ===== BACK TO TOP BUTTON ===== */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ===== QUOTA BAR ANIMATION ===== */
(function initQuotaBars() {
  const bars = document.querySelectorAll('.quota-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = width; }, 100);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();


/* ===== STAT COUNTER ANIMATION ===== */
(function initCounters() {
  const stats = document.querySelectorAll('.stat strong');
  if (!stats.length) return;

  const parseValue = (str) => {
    const num = parseInt(str.replace(/\D/g, ''), 10);
    const suffix = str.replace(/[0-9]/g, '');
    return { num, suffix };
  };

  const animateCounter = (el, target, suffix, duration = 1200) => {
    let start = 0;
    const step = target / (duration / 16);
    const tick = () => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start) + suffix;
      if (start < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const { num, suffix } = parseValue(el.textContent);
        animateCounter(el, num, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => observer.observe(stat));
})();


/* ===== HOVER GLOW on CARDS ===== */
(function initCardGlow() {
  const cards = document.querySelectorAll('.program-card, .class-card, .about-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--glow-x', x + '%');
      card.style.setProperty('--glow-y', y + '%');
    });
    card.addEventListener('mouseleave', () => {
      card.style.removeProperty('--glow-x');
      card.style.removeProperty('--glow-y');
    });
  });
})();


/* ===== ROADMAP STEP HIGHLIGHT ===== */
(function initRoadmap() {
  const items = document.querySelectorAll('.roadmap-item');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const dot = entry.target.querySelector('.roadmap-dot');
      if (entry.isIntersecting && dot) {
        dot.style.background = 'var(--primary)';
        dot.style.color = '#fff';
        setTimeout(() => {
          dot.style.background = '';
          dot.style.color = '';
        }, 600);
      }
    });
  }, { threshold: 0.6 });

  items.forEach(item => observer.observe(item));
})();


/* ===== ACTIVE SECTION INDICATOR in Roadmap ===== */
(function initProgressiveReveal() {
  const roadmapItems = document.querySelectorAll('.roadmap-item');
  if (!roadmapItems.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
      }
    });
  }, { threshold: 0.2 });

  roadmapItems.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
    observer.observe(item);
  });
})();


/* ===== INIT LOG ===== */
console.log('%c🚀 Next Level Innovator', 'color:#6868E8;font-size:1.2rem;font-weight:800;');
console.log('%cLearn. Grow. Impact.', 'color:#F5B400;font-size:0.9rem;font-weight:600;');


/* ===== SISTEM KUOTA DINAMIS (Google Sheets) ===== */
(function initKuotaSystem() {

  // ============================================================
  // KONFIGURASI — SESUAIKAN SETELAH SETUP GOOGLE SHEETS
  // ============================================================
  const CONFIG = {
    // Daftar kelas — setiap kelas punya spreadsheet & gid sendiri
    // Spreadsheet ID dari URL: https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
    // GID dari URL: ...edit#gid=ANGKA
    KELAS: [
      {
        id: 'kelas1',
        nama: 'marketing',
        quotaMax: 30,
        spreadsheetId: '1f1EDzCi9VkvoeuggRVEKLWoNkir0fyZ5z1R7RWUNEd0', // ✅ Sudah dikonfigurasi
        gid: '1059629097',
        daftarUrl: 'https://forms.gle/Hvjk3mPQjPm8u99Y7',
      },
      {
        id: 'kelas2',
        nama: 'stategi pitching',
        quotaMax: 10,
        spreadsheetId: '1DWhJR8cjQkr53up7RO_6xn_2vNMbbawb-wWyJXX0ozI', // ⏳ Masih demo mode
        gid: '420380569',
        daftarUrl: 'https://forms.gle/QHSnCtKChwo78fEV8',
      },
    ],

    // Refresh otomatis setiap berapa menit?
    REFRESH_MENIT: 5,
  };
  // ============================================================

  // Pasang skeleton loading saat halaman pertama load
  CONFIG.KELAS.forEach(k => {
    const sisaEl = document.getElementById('sisa-' + k.id);
    if (sisaEl) sisaEl.innerHTML = '<span class="quota-skeleton"></span>';
    const teksEl = document.getElementById('teks-' + k.id);
    if (teksEl) teksEl.textContent = '⏳ Memuat data kuota...';
  });

  // Fungsi utama ambil & tampilkan data kuota
  async function fetchKuota(kelas) {
    const card    = document.querySelector(`[data-class-id="${kelas.id}"]`);
    const barEl   = document.getElementById('bar-' + kelas.id);
    const sisaEl  = document.getElementById('sisa-' + kelas.id);
    const teksEl  = document.getElementById('teks-' + kelas.id);
    const badgeEl = document.getElementById('badge-' + kelas.id);
    const btnEl   = document.getElementById('btn-' + kelas.id);
    if (!card) return;

    // Jika Spreadsheet ID kelas ini belum diisi, tampilkan demo mode
    if (!kelas.spreadsheetId || kelas.spreadsheetId === 'GANTI_DENGAN_SPREADSHEET_ID_ANDA') {
      tampilkanDemo(kelas, card, barEl, sisaEl, teksEl, badgeEl, btnEl);
      return;
    }

    try {
      // Ambil data dari Google Sheets (CSV publik)
      const url = `https://docs.google.com/spreadsheets/d/${kelas.spreadsheetId}/export?format=csv&gid=${kelas.gid}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Gagal fetch');
      const csv = await res.text();

      // Hitung baris data (kurangi 1 untuk header)
      // Gunakan parser yang menghormati tanda kutip, karena jawaban form
      // yang mengandung enter/baris baru akan menghasilkan newline literal
      // di dalam CSV jika split('\n') biasa digunakan, jumlah baris jadi salah.
      const jumlahBarisData = hitungBarisCSV(csv);
      const jumlahDaftar = Math.max(0, jumlahBarisData - 1); // -1 untuk header

      updateTampilan(kelas, card, barEl, sisaEl, teksEl, badgeEl, btnEl, jumlahDaftar);

    } catch (err) {
      console.warn('NLI Kuota: Gagal ambil data untuk', kelas.id, '-', err.message);
      if (teksEl) teksEl.textContent = '⚠️ Gagal memuat kuota';
      if (sisaEl) sisaEl.textContent = '?';
    }
  }

  // Hitung jumlah baris CSV secara akurat (menghormati field bertanda kutip
  // yang bisa mengandung koma atau newline literal di dalamnya)
  function hitungBarisCSV(csv) {
    let jumlahBaris = 0;
    let dalamKutip = false;
    let barisAdaIsi = false;

    for (let i = 0; i < csv.length; i++) {
      const char = csv[i];

      if (char === '"') {
        // Handle escaped quote ("")
        if (dalamKutip && csv[i + 1] === '"') {
          i++; // skip karakter kutip berikutnya
          barisAdaIsi = true;
          continue;
        }
        dalamKutip = !dalamKutip;
        barisAdaIsi = true;
        continue;
      }

      if (char === '\n' && !dalamKutip) {
        if (barisAdaIsi) jumlahBaris++;
        barisAdaIsi = false;
        continue;
      }

      if (char !== '\r' && char.trim() !== '') {
        barisAdaIsi = true;
      } else if (char !== '\r' && char !== '\n') {
        // karakter spasi tetap dianggap isi jika sudah ada konten sebelumnya
        barisAdaIsi = barisAdaIsi || false;
      }
    }
    // Baris terakhir (jika tidak diakhiri newline)
    if (barisAdaIsi) jumlahBaris++;

    return jumlahBaris;
  }


  function updateTampilan(kelas, card, barEl, sisaEl, teksEl, badgeEl, btnEl, jumlahDaftar) {
    const max  = kelas.quotaMax;
    const sisa = Math.max(0, max - jumlahDaftar);
    const pct  = Math.min(100, Math.round((jumlahDaftar / max) * 100));

    // Update teks sisa kuota
    if (sisaEl) sisaEl.textContent = sisa;

    // Update progress bar
    if (barEl) barEl.style.width = pct + '%';

    // Hapus semua state lama
    card.classList.remove('quota-available', 'quota-warning', 'quota-full');

    if (sisa === 0) {
      // PENUH
      card.classList.add('quota-full');
      if (teksEl) teksEl.textContent = '🔴 Kuota penuh! Daftar waiting list';
      if (badgeEl) { badgeEl.textContent = '🔴 Kuota Penuh'; badgeEl.className = 'class-badge'; }
      if (btnEl) {
        btnEl.textContent = 'Kuota Penuh';
        btnEl.removeAttribute('href');
        btnEl.style.pointerEvents = 'none';
      }
    } else if (pct >= 70) {
      // HAMPIR PENUH (≥70%)
      card.classList.add('quota-warning');
      if (teksEl) teksEl.textContent = `⚠️ Hampir penuh! Sisa ${sisa} kursi (${pct}% terisi)`;
      if (badgeEl) { badgeEl.textContent = '⚠️ Hampir Penuh'; }
    } else {
      // MASIH TERSEDIA
      card.classList.add('quota-available');
      if (teksEl) teksEl.textContent = `✅ ${pct}% kuota terisi · ${sisa} kursi tersisa`;
    }
  }

  // Mode demo saat Spreadsheet ID belum dikonfigurasi
  function tampilkanDemo(kelas, card, barEl, sisaEl, teksEl, badgeEl, btnEl) {
    const demoData = { kelas1: 21, kelas2: 3 };
    const daftar = demoData[kelas.id] || 0;
    console.info(`%cNLI Kuota [DEMO MODE] — ${kelas.nama}: ${daftar}/${kelas.quotaMax} pendaftar`, 'color:#6868E8');
    updateTampilan(kelas, card, barEl, sisaEl, teksEl, badgeEl, btnEl, daftar);
    if (teksEl) teksEl.textContent += ' (demo)';
  }

  // Jalankan untuk semua kelas
  function refreshSemua() {
    CONFIG.KELAS.forEach(k => fetchKuota(k));
  }

  // Load pertama kali
  refreshSemua();

  // Auto-refresh setiap N menit
  setInterval(refreshSemua, CONFIG.REFRESH_MENIT * 60 * 1000);

})();