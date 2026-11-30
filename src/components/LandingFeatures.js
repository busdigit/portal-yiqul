/**
 * COMPONENT: LANDING FEATURES & STATS SECTION (OBSIDIAN ROYAL VIOLET — SS1 STYLE)
 * Portal Yiqul - Unified Digital Ecosystem Launcher
 * 
 * Menampilkan Asymmetric About & Live Analytics Sparkline Bento,
 * 6 Pilar Ekosistem Utama dengan kartu aktif ungu menyala, serta Bottom CTA Banner.
 */

import { getAllApps, getBranding } from '../services/storage.js';
import { escapeHtml } from '../services/sanitizer.js';
import { getAnalyticsData, formatVisitorNumber } from '../services/analytics.js';
import { initStatsAnimation, initPillarsAnimation } from '../services/animation.js';

export function renderLandingFeatures() {
  const container = document.getElementById('landing-features-container');
  if (!container) return;

  const allApps = getAllApps();
  const branding = getBranding();
  const analytics = getAnalyticsData();

  container.innerHTML = `
    <!-- Asymmetric About & Live Stats Bento (SS1 "A Creative Partner" + Sparkline Curve) -->
    <section class="landing-stats-row" id="stats-section" aria-label="Statistik Ekosistem & Pemantauan Pengunjung">
      <div class="about-bento-layout">
        <!-- Left Copy Column -->
        <div class="about-bento-copy">
          <span class="section-eyebrow-violet">TENTANG EKOSISTEM</span>
          <h2 class="about-bento-heading">
            Satu Gerbang Cerdas untuk Seluruh Layanan Pendidikan
          </h2>
          <p class="about-bento-desc">
            Kami memadukan efisiensi sistem digital, nilai-nilai Qur'ani, dan keamanan tingkat tinggi agar
            civitas akademika, asatidz, santri, dan wali murid dapat mengakses semua layanan dari mana saja.
          </p>
          <ul class="about-check-list">
            <li class="about-check-item">
              <span class="about-check-badge"><i data-lucide="check" width="12" height="12"></i></span>
              <span>Akses Instan Single-Hub & Mode Preview Iframe</span>
            </li>
            <li class="about-check-item">
              <span class="about-check-badge"><i data-lucide="check" width="12" height="12"></i></span>
              <span>Keamanan Panel Admin Digembok Enkripsi SHA-256</span>
            </li>
            <li class="about-check-item">
              <span class="about-check-badge"><i data-lucide="check" width="12" height="12"></i></span>
              <span>Pendaftaran SPMB Online 7 Jenjang & Jadwal Real-Time</span>
            </li>
          </ul>
          <div>
            <a href="#/portal" class="btn-landing-secondary" style="padding: 0.65rem 1.35rem; font-size: 0.85rem; min-height: 42px;">
              <span>Jelajahi Portal Lengkap</span>
              <i data-lucide="arrow-right" width="15" height="15"></i>
            </a>
          </div>
        </div>

        <!-- Right Asymmetric Bento Stats with Neon Purple Sparkline -->
        <div class="stats-grid">
          <div class="stat-card stat-card-highlight">
            <div class="stat-card-top">
              <div class="stat-badge-live">
                <span class="live-pulse-dot"></span>
                <span>Terpantau Hari Ini</span>
              </div>
              <a href="#/portal" class="stat-circle-arrow" aria-label="Buka Portal">
                <i data-lucide="arrow-up-right" width="15" height="15"></i>
              </a>
            </div>
            <div>
              <div class="stat-number" id="stat-daily-visitors">${formatVisitorNumber(analytics.todayVisits)}+</div>
              <div class="stat-label">Pengunjung Harian Aktif Civitas Yiqul</div>
            </div>
            <!-- Neon Purple Sparkline Wave Curve (SS1 Signature) -->
            <svg class="stat-sparkline-svg" viewBox="0 0 320 56" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="yiqulSparkStroke" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#6D28D9" stop-opacity="0.35"/>
                  <stop offset="50%" stop-color="#C084FC"/>
                  <stop offset="100%" stop-color="#A855F7"/>
                </linearGradient>
                <linearGradient id="yiqulSparkFill" x1="0" y1="0" x2="0" y2="56" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#A855F7" stop-opacity="0.32"/>
                  <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 48 C 45 46, 65 28, 105 32 C 145 36, 175 16, 220 20 C 260 24, 285 6, 320 10 L 320 56 L 0 56 Z" fill="url(#yiqulSparkFill)"/>
              <path d="M0 48 C 45 46, 65 28, 105 32 C 145 36, 175 16, 220 20 C 260 24, 285 6, 320 10" stroke="url(#yiqulSparkStroke)" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="314" cy="10" r="4" fill="#E9D5FF"/>
            </svg>
          </div>

          <div class="stat-card">
            <div class="stat-card-top">
              <span class="stat-badge-pill">Akumulasi</span>
              <a href="#/portal" class="stat-circle-arrow" aria-label="Lihat Statistik">
                <i data-lucide="arrow-up-right" width="14" height="14"></i>
              </a>
            </div>
            <div>
              <div class="stat-number" id="stat-total-visitors">${formatVisitorNumber(analytics.totalVisits)}+</div>
              <div class="stat-label">Total Kunjungan Portal</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-card-top">
              <span class="stat-badge-pill">Ekosistem</span>
              <a href="#/portal" class="stat-circle-arrow" aria-label="Lihat Modul">
                <i data-lucide="arrow-up-right" width="14" height="14"></i>
              </a>
            </div>
            <div>
              <div class="stat-number" id="stat-modules-count">${allApps.length}+</div>
              <div class="stat-label">Modul & Aplikasi Aktif</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Ecosystem Pillars (SS1 "How I Can Help You" Interactive Violet Cards) -->
    <section class="landing-pillars-section" id="pillars-section" aria-label="Pilar Ekosistem">
      <div class="pillars-header-row">
        <div>
          <div class="pillars-tagline">ARSITEKTUR LAYANAN</div>
          <h2 class="pillars-title">6 Pilar Utama Ekosistem Yiqul</h2>
        </div>
        <p class="pillars-subtitle-right">
          Solusi digital end-to-end untuk operasional akademik, tahfidz, keuangan, dan layanan wali santri.
        </p>
      </div>

      <div class="pillars-grid">
        <!-- Pillar 1 (Featured Vivid Violet Card like SS1) -->
        <a href="#/portal" class="pillar-item-card pillar-card-featured">
          <div class="pillar-card-top">
            <div class="pillar-icon-box">
              <i data-lucide="graduation-cap" width="22" height="22"></i>
            </div>
            <span class="pillar-arrow-circle" aria-hidden="true">
              <i data-lucide="arrow-right" width="14" height="14"></i>
            </span>
          </div>
          <div>
            <h3 class="pillar-card-title">Akademik & E-Rapor</h3>
            <p class="pillar-card-desc">
              Pengelolaan nilai santri, pencetakan buku rapor digital, kalender akademik, dan portal LMS terintegrasi.
            </p>
          </div>
        </a>

        <!-- Pillar 2 -->
        <a href="#/portal" class="pillar-item-card">
          <div class="pillar-card-top">
            <div class="pillar-icon-box">
              <i data-lucide="book-open" width="22" height="22"></i>
            </div>
            <span class="pillar-arrow-circle" aria-hidden="true">
              <i data-lucide="arrow-right" width="14" height="14"></i>
            </span>
          </div>
          <div>
            <h3 class="pillar-card-title">Tahfidz & Kepesantrenan</h3>
            <p class="pillar-card-desc">
              Pencatatan mutaba'ah setoran hafalan Al-Quran, tracking muroja'ah halaqah, dan perizinan santri asrama.
            </p>
          </div>
        </a>

        <!-- Pillar 3 -->
        <a href="#/portal" class="pillar-item-card">
          <div class="pillar-card-top">
            <div class="pillar-icon-box">
              <i data-lucide="coins" width="22" height="22"></i>
            </div>
            <span class="pillar-arrow-circle" aria-hidden="true">
              <i data-lucide="arrow-right" width="14" height="14"></i>
            </span>
          </div>
          <div>
            <h3 class="pillar-card-title">Keuangan & Kasir SPP</h3>
            <p class="pillar-card-desc">
              Sistem penagihan syahriyah bulanan, kuitansi pembayaran digital, rekap kasir pondok, dan bot arus kas.
            </p>
          </div>
        </a>

        <!-- Pillar 4 -->
        <a href="#/portal" class="pillar-item-card">
          <div class="pillar-card-top">
            <div class="pillar-icon-box">
              <i data-lucide="users" width="22" height="22"></i>
            </div>
            <span class="pillar-arrow-circle" aria-hidden="true">
              <i data-lucide="arrow-right" width="14" height="14"></i>
            </span>
          </div>
          <div>
            <h3 class="pillar-card-title">SDM & Presensi Asatidz</h3>
            <p class="pillar-card-desc">
              Absensi kehadiran rapat, barcode check-in asatidz, manajemen divisi tilawah, dan HRIS kepegawaian.
            </p>
          </div>
        </a>

        <!-- Pillar 5 -->
        <a href="#/portal" class="pillar-item-card">
          <div class="pillar-card-top">
            <div class="pillar-icon-box">
              <i data-lucide="building-2" width="22" height="22"></i>
            </div>
            <span class="pillar-arrow-circle" aria-hidden="true">
              <i data-lucide="arrow-right" width="14" height="14"></i>
            </span>
          </div>
          <div>
            <h3 class="pillar-card-title">Sarpras & Agrobisnis</h3>
            <p class="pillar-card-desc">
              Inventarisasi aset pondok, booking ruang rapat, dan sistem pengelolaan bisnis agrosantri binaan yayasan.
            </p>
          </div>
        </a>

        <!-- Pillar 6 -->
        <a href="#/portal" class="pillar-item-card">
          <div class="pillar-card-top">
            <div class="pillar-icon-box">
              <i data-lucide="heart-handshake" width="22" height="22"></i>
            </div>
            <span class="pillar-arrow-circle" aria-hidden="true">
              <i data-lucide="arrow-right" width="14" height="14"></i>
            </span>
          </div>
          <div>
            <h3 class="pillar-card-title">Layanan Wali & SPMB</h3>
            <p class="pillar-card-desc">
              Portal transparan perkembangan santri bagi orang tua, infaq online, dan pendaftaran santri baru (SPMB).
            </p>
          </div>
        </a>
      </div>
    </section>

    <!-- Bottom Glowing CTA Banner (SS1 "Have a Project in Mind?" Style) -->
    <section class="landing-bottom-cta">
      <div class="bottom-cta-banner">
        <div class="bottom-cta-left">
          <div class="bottom-cta-icon" aria-hidden="true">
            <i data-lucide="send" width="24" height="24"></i>
          </div>
          <div>
            <h2 class="bottom-cta-title">Siap Menjelajahi Ekosistem Digital Yiqul?</h2>
            <p class="bottom-cta-desc">
              Masuk ke portal launcher sekarang untuk mencari dan membuka seluruh layanan dalam 1 klik.
            </p>
          </div>
        </div>
        <a href="#/portal" class="btn-landing-primary" style="padding: 0.9rem 2rem; white-space: nowrap;">
          <span>Buka Portal Sekarang</span>
          <i data-lucide="arrow-right" width="18" height="18"></i>
        </a>
      </div>
    </section>

    <!-- Landing Footer -->
    <footer style="border-top: 1px solid rgba(139, 92, 246, 0.16); padding: 2.5rem 1rem; text-align: center; color: #7C7499; font-size: 0.8125rem;">
      <div class="yiqul-container" style="display: flex; flex-direction: column; align-items: center; gap: 0.75rem;">
        <p style="color: #E2DCF5; font-weight: 700; font-size: 0.9375rem;">
          ${escapeHtml(branding.portalTitle || 'PORTAL YIQUL')} • ${escapeHtml(branding.organizationName || 'Yayasan Islam Qudwatul Ummah')}
        </p>
        <p>© 2026 Yayasan Islam Qudwatul Ummah Lebak - Banten. Seluruh Hak Cipta Dilindungi.</p>
        <p>Bantuan Teknis IT: <a href="mailto:it-busdigit.2@gmail.com" style="color: #C084FC; text-decoration: none; font-weight: 600;">it-busdigit.2@gmail.com</a></p>
      </div>
    </footer>
  `;

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // Trigger animasi rolling ticker GSAP & staggered entrance
  initStatsAnimation(analytics, allApps.length);
  initPillarsAnimation();

  // Live real-time update jika analitik bertambah
  window.addEventListener('yiqul-analytics-updated', (e) => {
    const updated = e.detail;
    if (!updated) return;
    const dailyEl = document.getElementById('stat-daily-visitors');
    const totalEl = document.getElementById('stat-total-visitors');
    if (dailyEl && typeof updated.todayVisits === 'number') {
      dailyEl.textContent = `${formatVisitorNumber(updated.todayVisits)}+`;
    }
    if (totalEl && typeof updated.totalVisits === 'number') {
      totalEl.textContent = `${formatVisitorNumber(updated.totalVisits)}+`;
    }
  });
}
