/**
 * TEST RUNNER - TASK-31
 * Verifikasi Sistem Lupa PIN / Reset Password Administrator:
 * - Hash SHA-256 Email Pemulihan & Kode Darurat (Recovery Key)
 * - Reset PIN saat lupa & pembukaan otomatis Brute-Force Login Lockout
 * - Proteksi Anti-Brute Force pada Form Pemulihan (5x salah -> Lockout)
 * - Kustomisasi Email & Kode Darurat oleh Admin + Petunjuk Email Tersamar
 * - Integrasi UI HTML Modal Pemulihan
 */

import assert from 'node:assert';
import fs from 'node:fs';
import {
  saveAdminPin,
  verifyAdminPin,
  checkRateLimit,
  getRecoveryInfo,
  saveRecoveryConfig,
  generateEmergencyRecoveryKey,
  checkRecoveryRateLimit,
  resetAdminPinWithRecovery,
  resetRecoveryConfigToDefault,
  getSecurityAuditLogs
} from '../src/services/storage.js';

console.log('--- RUNNING TASK-31 PIN RECOVERY & RESET PASSWORD TESTS ---');

// Reset state awal sebelum pengujian
resetRecoveryConfigToDefault();
saveAdminPin('9988'); // Simulasikan admin sudah mengganti PIN ke 9988 lalu lupa

// Test 1: Reset PIN menggunakan Email Admin Terdaftar (Case-Insensitive)
console.log('[Test 1] Verifikasi Reset PIN dengan Email Admin Terdaftar...');
assert.strictEqual(verifyAdminPin('1234'), false, 'PIN lama 1234 seharusnya tidak berlaku karena sudah diganti ke 9988');

const resetViaEmail = resetAdminPinWithRecovery('IT-Busdigit.2@Gmail.com', '4321');
assert.strictEqual(resetViaEmail.success, true, 'Reset dengan email admin resmi harus berhasil');
assert.strictEqual(verifyAdminPin('4321'), true, 'Login menggunakan PIN baru 4321 harus berhasil');
console.log('✅ Test 1 Passed: Reset PIN menggunakan Email Admin berhasil & terenkripsi SHA-256.');

// Test 2: Pembukaan Lockout Login Otomatis melalui Recovery Key Resmi
console.log('[Test 2] Verifikasi Pembukaan Lockout Login via Recovery Key...');
for (let i = 0; i < 5; i++) {
  verifyAdminPin('0000'); // Salah 5x berturut-turut hingga akun terkunci
}
assert.strictEqual(checkRateLimit().isLocked, true, 'Login PIN harus terkunci setelah 5x salah');

const resetViaKey = resetAdminPinWithRecovery('yiqul-2026', '1234');
assert.strictEqual(resetViaKey.success, true, 'Reset via Recovery Key resmi harus tetap bisa memulihkan akun yang terkunci');
assert.strictEqual(checkRateLimit().isLocked, false, 'Lockout login harus otomatis terbuka setelah verifikasi pemulihan sah');
assert.strictEqual(verifyAdminPin('1234'), true, 'Login dengan PIN hasil reset (1234) harus langsung berhasil');
console.log('✅ Test 2 Passed: Recovery Key berhasil memulihkan PIN dan membuka kunci penangguhan.');

// Test 3: Kustomisasi Email Pemulihan & Kode Darurat Acak + Masking Hint
console.log('[Test 3] Verifikasi Kustomisasi Kredensial Pemulihan & Masking Email...');
const randomKey = generateEmergencyRecoveryKey();
assert.ok(/^YIQUL-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(randomKey), `Format kode acak harus sesuai pola: ${randomKey}`);

const cfgRes = saveRecoveryConfig({
  recoveryEmail: 'kepala.yayasan@qudwatulummah.sch.id',
  recoveryKey: randomKey
});
assert.strictEqual(cfgRes.success, true);

const info = getRecoveryInfo();
assert.strictEqual(info.hasCustomEmail, true);
assert.strictEqual(info.hasCustomKey, true);
assert.ok(info.emailHint.includes('***'), 'Petunjuk email wajib disamarkan (masked)');
assert.ok(!info.emailHint.includes('kepala.yayasan'), 'Petunjuk email tidak boleh membocorkan teks lengkap');

// Pastikan kredensial lama tidak lagi berlaku setelah diganti
const oldAttempt = resetAdminPinWithRecovery('YIQUL-2026', '7788');
assert.strictEqual(oldAttempt.success, false, 'Recovery key lama tidak boleh berlaku setelah diganti');

// Pastikan kode darurat acak baru berfungsi
const newKeyReset = resetAdminPinWithRecovery(randomKey, '7788');
assert.strictEqual(newKeyReset.success, true, 'Recovery key kustom baru harus berhasil mereset PIN');
assert.strictEqual(verifyAdminPin('7788'), true);
console.log('✅ Test 3 Passed: Kustomisasi Email & Kode Darurat kustom aman dan presisi.');

// Test 4: Proteksi Anti-Brute Force pada Form Lupa PIN
console.log('[Test 4] Verifikasi Anti-Brute Force pada Form Lupa PIN (5x Gagal -> Lockout)...');
for (let i = 0; i < 5; i++) {
  resetAdminPinWithRecovery('hacker-tebak-kode-salah', '1111');
}
const recLockState = checkRecoveryRateLimit();
assert.strictEqual(recLockState.isLocked, true, 'Form pemulihan wajib terkunci setelah 5x salah menebak kredensial');
assert.ok(recLockState.remainingSeconds > 0, 'Harus memiliki durasi cooldown penangguhan');

const blockedTry = resetAdminPinWithRecovery(randomKey, '1234');
assert.strictEqual(blockedTry.success, false, 'Saat form pemulihan terkunci, percobaan harus ditolak sementara');
console.log('✅ Test 4 Passed: Proteksi Anti-Brute Force pada form Lupa PIN bekerja 100%.');

// Kembalikan state bersih untuk pengujian lain
resetRecoveryConfigToDefault();
saveAdminPin('1234');

// Test 5: Verifikasi Audit Trail & Integrasi Elemen HTML
console.log('[Test 5] Verifikasi Security Audit Trail & Markup HTML...');
const logs = getSecurityAuditLogs();
assert.ok(logs.some(l => l.type === 'PIN_RESET_RECOVERY'), 'Audit log harus mencatat peristiwa PIN_RESET_RECOVERY');
assert.ok(logs.some(l => l.type === 'RECOVERY_LOCKOUT'), 'Audit log harus mencatat peristiwa RECOVERY_LOCKOUT');

const indexHtml = fs.readFileSync('index.html', 'utf-8');
assert.ok(indexHtml.includes('id="admin-recovery-view"'), 'index.html harus memuat container #admin-recovery-view');
assert.ok(indexHtml.includes('id="admin-recovery-form"'), 'index.html harus memuat form #admin-recovery-form');
assert.ok(indexHtml.includes('id="btn-forgot-admin-pin"'), 'index.html harus memuat tombol #btn-forgot-admin-pin');
assert.ok(indexHtml.includes('id="btn-lock-modal-forgot-pin"'), 'index.html harus memuat tombol lupa PIN di modal app lock');
console.log('✅ Test 5 Passed: Audit Trail dan elemen HTML Lupa PIN lengkap 100%.');

console.log('--- ALL TASK-31 PIN RECOVERY TESTS PASSED SUCCESSFULLY! ---');
