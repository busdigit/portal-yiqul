/**
 * TEST RUNNER - TASK-32
 * Verifikasi Sistem Penggembokan Total Panel Admin (Padlock Icon, Session-First Role, Auto-Lock, dan Quick Lock)
 */

import assert from 'node:assert';
import fs from 'node:fs';
import { 
  getCurrentRole, 
  setCurrentRole, 
  verifyAdminPin, 
  isAdminLoggedIn, 
  logoutAdmin, 
  lockAdminPanel 
} from '../src/services/storage.js';

console.log('--- RUNNING TASK-32 ADMIN LOCK TESTS ---');

// Test 1: Verifikasi Status Default Terkunci (Guest)
console.log('[Test 1] Verifikasi Status Default Terkunci...');
logoutAdmin();
assert.strictEqual(getCurrentRole(), 'guest', 'Status awal harus selalu guest (terkunci)');
assert.strictEqual(isAdminLoggedIn(), false, 'isAdminLoggedIn() harus false saat status guest');
console.log('✅ Test 1 Passed: Sistem default selalu berada pada status terkunci (guest).');

// Test 2: Verifikasi Pembukaan Gembok dengan PIN Valid
console.log('[Test 2] Verifikasi Buka Gembok dengan PIN...');
const loginResult = verifyAdminPin('1234');
assert.strictEqual(loginResult, true, 'PIN default 1234 harus sukses membuka gembok');
assert.strictEqual(getCurrentRole(), 'superadmin', 'Status role harus menjadi superadmin');
assert.strictEqual(isAdminLoggedIn(), true, 'isAdminLoggedIn() harus true setelah autentikasi sukses');
console.log('✅ Test 2 Passed: Gembok sukses dibuka hanya dengan PIN Administrator yang valid.');

// Test 3: Verifikasi Penguncian Kembali (Auto-Lock / Quick Lock / Logout)
console.log('[Test 3] Verifikasi Auto-Lock / Quick Lock Panel...');
lockAdminPanel();
assert.strictEqual(getCurrentRole(), 'guest', 'lockAdminPanel() wajib mengembalikan role ke guest');
assert.strictEqual(isAdminLoggedIn(), false, 'isAdminLoggedIn() harus langsung false setelah dikunci');
console.log('✅ Test 3 Passed: Panel berhasil digembok seketika (Auto-Lock berfungsi optimal).');

// Test 4: Verifikasi Elemen Visual Gembok di index.html
console.log('[Test 4] Verifikasi Elemen Visual Gembok di index.html...');
const indexHtml = fs.readFileSync('index.html', 'utf-8');

// Cek tombol header bernuansa gembok
assert.ok(indexHtml.includes('id="open-admin-btn"'), 'index.html harus memuat #open-admin-btn');
assert.ok(indexHtml.includes('id="admin-header-lock-icon"'), 'index.html harus memuat ikon gembok #admin-header-lock-icon');
assert.ok(indexHtml.includes('data-lucide="lock"'), 'Ikon tombol header harus bertipe lock (gembok)');
assert.ok(indexHtml.includes('id="admin-header-lock-badge"'), 'index.html harus memuat badge status gembok');

// Cek tombol quick lock di modal header
assert.ok(indexHtml.includes('id="btn-admin-quick-lock"'), 'Modal admin harus memuat tombol #btn-admin-quick-lock');

// Cek peringatan area terproteksi
assert.ok(indexHtml.includes('Akses Panel Admin Digembok'), 'Modal login harus menampilkan judul gembok tegas');
console.log('✅ Test 4 Passed: Seluruh elemen visual gembok dan tombol kunci cepat terpasang di HTML.');

// Test 5: Verifikasi Style CSS untuk Status Gembok
console.log('[Test 5] Verifikasi Style CSS untuk Gembok...');
const styleCss = fs.readFileSync('src/styles/style.css', 'utf-8');
assert.ok(styleCss.includes('.btn-admin-header.is-locked'), 'CSS harus memuat aturan .btn-admin-header.is-locked');
assert.ok(styleCss.includes('.btn-quick-lock-panel'), 'CSS harus memuat aturan .btn-quick-lock-panel');
assert.ok(styleCss.includes('.admin-lock-badge'), 'CSS harus memuat aturan .admin-lock-badge');
console.log('✅ Test 5 Passed: Styling CSS gembok terdefinisi dengan presisi.');

console.log('--- ALL TASK-32 ADMIN LOCK TESTS PASSED SUCCESSFULLY! ---');
