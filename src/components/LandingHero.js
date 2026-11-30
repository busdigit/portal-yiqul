/**
 * COMPONENT: LANDING PAGE HERO SECTION (OBSIDIAN ROYAL VIOLET — SS1 STYLE)
 * Portal Yiqul - Unified Digital Ecosystem Launcher
 * 
 * Menampilkan Floating Pill Navbar, Status Pill, Headline Bold Sans + Lavender Italic,
 * Hero CTA, Inline Mini Stats, 3D Browser Showcase, dan 7-Jenjang Trust Strip.
 */

import { getBranding, getAllApps } from '../services/storage.js';
import { escapeHtml } from '../services/sanitizer.js';
import { convertGoogleDriveToDirectLink } from '../services/uploader.js';
import { initLandingHeroAnimation } from '../services/animation.js';

let typewriterTimeoutId = null;

function startTypewriterAnimation(phrases) {
  if (typeof window === 'undefined') return;
  if (typewriterTimeoutId) {
    clearTimeout(typewriterTimeoutId);
    typewriterTimeoutId = null;
  }

  const el = document.getElementById('hero-typewriter-text');
  if (!el || !phrases || phrases.length === 0) return;

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function loop() {
    const current = phrases[phraseIndex % phrases.length];

    if (isDeleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      el.textContent = current.substring(0, charIndex);
    }

    let speed = isDeleting ? 38 : 75;

    if (!isDeleting && charIndex === current.length) {
      speed = 2500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex++;
      speed = 380;
    }

    typewriterTimeoutId = setTimeout(loop, speed);
  }

  typewriterTimeoutId = setTimeout(loop, 2200);
}

/**
 * Render seluruh elemen Hero & Floating Navbar di Landing Page
 */
export function renderLandingHero() {
  const container = document.getElementById('landing-hero-container');
  if (!container) return;

  const branding = getBranding();
  const allApps = getAllApps();
  const previewApps = allApps.slice(0, 6);
  const orgName = branding.organizationName || 'Yayasan Islam Qudwatul Ummah';

  const directLogo = branding.logoUrl ? convertGoogleDriveToDirectLink(branding.logoUrl) : '';

  container.innerHTML = `
    <!-- Ambient Neon Violet Glows -->
    <div class="landing-glow-1" aria-hidden="true"></div>
    <div class="landing-glow-2" aria-hidden="true"></div>

    <!-- Floating Pill Navigation Bar (SS1 Sleek Glass Header) -->
    <div class="floating-navbar-wrapper">
      <nav class="floating-pill-nav" aria-label="Navigasi Landing Page">
        <a href="#/" class="landing-brand">
          <div class="landing-brand-logo" aria-hidden="true">
            ${directLogo ? `<img src="${directLogo}" alt="Logo" />` : `
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            `}
          </div>
          <div class="landing-brand-meta">
            <span class="landing-brand-title">${escapeHtml(branding.portalTitle || 'PORTAL YIQUL')}</span>
            <span class="landing-brand-sub">Unified Digital Ecosystem</span>
          </div>
        </a>

        <!-- Center Minimalist Nav Links -->
        <ul class="landing-nav-links">
          <li><a href="#/" class="landing-nav-link active">Beranda</a></li>
          <li><a href="#stats-section" class="landing-nav-link">Tentang</a></li>
          <li><a href="#pillars-section" class="landing-nav-link">Layanan</a></li>
          <li><a href="#showcase-section" class="landing-nav-link">Ekosistem</a></li>
        </ul>

        <!-- Electric Violet Pill Action Button -->
        <a href="#/portal" class="btn-white-pill" id="landing-open-portal-btn" aria-label="Buka Portal Ekosistem">
          <span>Masuk Portal</span>
          <span class="btn-white-pill-arrow" aria-hidden="true">→</span>
        </a>
      </nav>
    </div>

    <!-- Hero Content -->
    <header class="landing-hero yiqul-container">
      <!-- Live Status & Trust Pill Bar (SS1 Style) -->
      <div class="trust-badges-bar">
        <div class="trust-item">
          <span class="trust-status-dot" aria-hidden="true"></span>
          <span>Ekosistem Aktif 24/7</span>
        </div>
        <span class="trust-item-divider" aria-hidden="true"></span>
        <div class="trust-item">
          <span class="trust-stars" aria-label="Rating 5 bintang">★★★★★</span>
          <span>Akreditasi A Unggul</span>
        </div>
        <span class="trust-item-divider" aria-hidden="true"></span>
        <div class="trust-item">
          <i data-lucide="layers" width="14" height="14" style="color: #C084FC;"></i>
          <span>${allApps.length}+ Sistem Terintegrasi</span>
        </div>
      </div>

      <!-- Main Split Headline (Crisp White Sans + Lavender Violet Italic Accent) -->
      <h1 class="landing-headline">
        Pusat Komando & Portal Navigasi<br>
        <span class="headline-serif-italic">
          <span id="hero-typewriter-text" class="typewriter-text">${escapeHtml(orgName)}</span><span class="typewriter-cursor" aria-hidden="true">|</span>
        </span>
      </h1>

      <!-- Subtitle Description -->
      <p class="landing-subheadline">
        Satu gerbang minimalis dan terpadu untuk mengakses seluruh sistem akademik, mutaba'ah tahfidz,
        billing kasir & SPP, HRIS asatidz, hingga portal wali santri secara cepat, aman, dan responsif.
      </p>

      <!-- Action CTA Pills -->
      <div class="landing-hero-cta">
        <a href="#/portal" class="btn-landing-primary" id="hero-enter-portal-btn">
          <span>Buka Portal Ekosistem</span>
          <i data-lucide="arrow-right" width="18" height="18"></i>
        </a>
        <a href="#showcase-section" class="btn-landing-secondary">
          <i data-lucide="layout-grid" width="16" height="16"></i>
          <span>Lihat Preview Sistem</span>
        </a>
      </div>

      <!-- Compact Inline Hero Metrics Row (SS1 Signature) -->
      <div class="hero-inline-metrics">
        <div class="hero-metric-item">
          <div class="hero-metric-icon" aria-hidden="true">
            <i data-lucide="cpu" width="18" height="18"></i>
          </div>
          <div>
            <div class="hero-metric-val">${allApps.length}+</div>
            <div class="hero-metric-lbl">Sistem Terhubung</div>
          </div>
        </div>
        <div class="hero-metric-item">
          <div class="hero-metric-icon" aria-hidden="true">
            <i data-lucide="graduation-cap" width="18" height="18"></i>
          </div>
          <div>
            <div class="hero-metric-val">7 Jenjang</div>
            <div class="hero-metric-lbl">Day Care s.d SMAT</div>
          </div>
        </div>
        <div class="hero-metric-item">
          <div class="hero-metric-icon" aria-hidden="true">
            <i data-lucide="shield-check" width="18" height="18"></i>
          </div>
          <div>
            <div class="hero-metric-val">99.9%</div>
            <div class="hero-metric-lbl">Akses Aman & Cepat</div>
          </div>
        </div>
      </div>

      <!-- Interactive 3D Browser Mockup Showcase with Neon Violet Aura -->
      <div class="showcase-browser-wrapper" id="showcase-section">
        <div class="showcase-browser-frame">
          <!-- Browser Header Bar -->
          <div class="browser-header-bar">
            <div class="browser-dots">
              <span class="browser-dot red"></span>
              <span class="browser-dot yellow"></span>
              <span class="browser-dot green"></span>
            </div>
            <div class="browser-address-bar">
              <i data-lucide="lock" width="12" height="12" style="color: #C084FC;"></i>
              <span>https://portal.qudwatulummah.sch.id/launcher</span>
            </div>
            <a href="#/portal" style="font-size: 0.75rem; color: #C084FC; text-decoration: none; font-weight: 600; white-space: nowrap;">
              Layar Penuh ↗
            </a>
          </div>

          <!-- Inside Preview Bento Grid -->
          <div class="browser-inner-content">
            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1.5rem; text-align: left;">
              <div>
                <span style="font-size: 0.72rem; color: #C084FC; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em;">Featured Ecosystem</span>
                <h3 style="font-size: 1.25rem; font-weight: 800; color: #FFFFFF; margin-top: 0.15rem;">Katalog Aplikasi Siap Buka</h3>
              </div>
              <a href="#/portal" class="btn-white-pill" style="font-size: 0.75rem; padding: 0.42rem 1rem;">
                Buka Semua (${allApps.length}) ↗
              </a>
            </div>

            <div class="preview-grid-cards">
              ${previewApps.map(app => `
                <a href="#/portal" class="preview-mini-card">
                  <div style="display: flex; align-items: center; justify-content: space-between;">
                    <div class="preview-card-icon-box">
                      ${app.customIconUrl ? `<img src="${escapeHtml(convertGoogleDriveToDirectLink(app.customIconUrl))}" alt="${escapeHtml(app.title)}" style="width: 100%; height: 100%; object-fit: contain; border-radius: 8px;" />` : `<i data-lucide="${escapeHtml(app.iconName || 'Globe')}" width="18" height="18"></i>`}
                    </div>
                    <span style="font-size: 0.6875rem; font-weight: 600; padding: 0.2rem 0.55rem; border-radius: 999px; background: rgba(34, 197, 94, 0.14); border: 1px solid rgba(34, 197, 94, 0.3); color: #4ADE80;">
                      ● Aktif
                    </span>
                  </div>
                  <div>
                    <h4 style="font-size: 0.95rem; font-weight: 700; color: #FFFFFF; margin-bottom: 0.25rem;">
                      ${escapeHtml(app.title)}
                    </h4>
                    <p style="font-size: 0.75rem; color: #A49DBE; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                      ${escapeHtml(app.shortDescription || '')}
                    </p>
                  </div>
                  <div style="display: inline-flex; align-items: center; justify-content: space-between; font-size: 0.75rem; font-weight: 600; color: #C084FC; padding-top: 0.6rem; border-top: 1px solid rgba(139, 92, 246, 0.18);">
                    <span>Akses di Portal</span>
                    <i data-lucide="arrow-up-right" width="15" height="15"></i>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- 7-Unit Education Trust Strip (SS1 "Trusted by Global Brands" Style) -->
      <div class="landing-trust-strip" aria-label="Unit Pendidikan Terpadu Al-Qudwah">
        <span class="trust-strip-label">Unit Pendidikan Terpadu</span>
        <div class="trust-strip-logos">
          <span class="trust-unit-chip"><i data-lucide="sparkles" width="14" height="14"></i> Day Care</span>
          <span class="trust-unit-chip"><i data-lucide="smile" width="14" height="14"></i> Play Group</span>
          <span class="trust-unit-chip"><i data-lucide="book-heart" width="14" height="14"></i> RAT Al-Qudwah</span>
          <span class="trust-unit-chip"><i data-lucide="palette" width="14" height="14"></i> TKT Al-Qudwah</span>
          <span class="trust-unit-chip"><i data-lucide="book-open" width="14" height="14"></i> SDT Al-Qudwah</span>
          <span class="trust-unit-chip"><i data-lucide="graduation-cap" width="14" height="14"></i> SMPT Al-Qudwah</span>
          <span class="trust-unit-chip"><i data-lucide="award" width="14" height="14"></i> SMAT Al-Qudwah</span>
        </div>
      </div>
    </header>
  `;

  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // Trigger animasi halus GSAP untuk Hero & Floating Navbar
  initLandingHeroAnimation();

  // Mulai animasi Typewriter teks berputar terus menerus
  const phrases = [
    orgName,
    'Ekosistem Akademik & Tahfidz Quran',
    'Sistem Keuangan & Billing SPP Santri',
    'Portal Asatidz, Santri & Wali Murid',
    'Navigasi 18+ Sistem Terintegrasi'
  ];
  startTypewriterAnimation(phrases);
}
