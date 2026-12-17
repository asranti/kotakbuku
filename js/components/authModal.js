// Auth Modal (Login / Register / Forgot Password & Role Quick Switcher)
import { Icons } from '../utils/svgIcons.js';
import { store } from '../store.js';

export function renderAuthModal(initialTab = 'login', extraData = {}) {
  const isForgot = initialTab === 'forgot';
  const isReset = initialTab === 'reset-password';
  const { identifier = '', method = 'whatsapp', resetCode = '729401' } = extraData;
  const cleanPhone = (identifier || '').replace(/[^0-9]/g, '') || '6281234567890';
  const waText = encodeURIComponent(`Halo Admin Kotak Buku, saya mengajukan reset kata sandi untuk akun: ${identifier}. Kode verifikasi saya: ${resetCode}`);

  return `
    <div id="auth-modal" class="modal-overlay active" onclick="if(event.target === this) window.app.closeModal('auth-modal')">
      <div class="modal-window animate-fade-in" style="max-width: 480px;">
        <div class="modal-header">
          ${isForgot || isReset ? `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <button 
                type="button" 
                class="modal-close-btn" 
                style="width: 32px; height: 32px;" 
                onclick="window.app.openAuthModal('login')" 
                title="Kembali ke Masuk"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <h3 class="modal-title" style="font-size: 1.1rem; font-weight: 700; color: #1E293B; margin: 0;">
                ${isReset ? 'Buat Kata Sandi Baru' : 'Lupa Kata Sandi'}
              </h3>
            </div>
          ` : `
            <div class="auth-tabs-container">
              <button 
                type="button" 
                class="auth-tab-btn ${initialTab === 'login' ? 'active' : ''}" 
                onclick="window.app.openAuthModal('login')"
              >
                Masuk (Login)
              </button>
              <button 
                type="button" 
                class="auth-tab-btn ${initialTab === 'register' ? 'active' : ''}" 
                onclick="window.app.openAuthModal('register')"
              >
                Daftar Anggota
              </button>
            </div>
          `}
          <button class="modal-close-btn" aria-label="Tutup" onclick="window.app.closeModal('auth-modal')">
            ${Icons.x(20)}
          </button>
        </div>

        <div class="modal-body">
          ${isReset ? `
            <!-- Step 2: Set New Password Form (Secure - Code NOT displayed) -->
            <form onsubmit="window.app.handleResetPasswordSubmit(event)">
              <input type="hidden" name="identifier" value="${identifier}" />
              <input type="hidden" name="expectedCode" value="${resetCode}" />

              <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 1rem; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.65rem;">
                  <span style="font-size: 0.8rem; color: #64748B; font-weight: 600;">Akun yang Dipulihkan:</span>
                  <span style="font-size: 0.85rem; color: #0F172A; font-weight: 700;">${identifier}</span>
                </div>

                <div style="background: #FEF3C7; border: 1px solid #FDE68A; border-radius: 8px; padding: 0.65rem 0.85rem; font-size: 0.8rem; color: #92400E; display: flex; align-items: flex-start; gap: 0.5rem; line-height: 1.45;">
                  <span style="font-size: 1.1rem; line-height: 1;">🔒</span>
                  <div>
                    <strong>Keamanan Terlindungi:</strong>
                    Demi keamanan akun, kode verifikasi OTP 6 digit dirahasiakan. Silakan hubungi WhatsApp Pengelola Kotak Buku untuk validasi dan menerima kode OTP resmi.
                  </div>
                </div>

                <a 
                  href="https://api.whatsapp.com/send?phone=628118876543&text=${encodeURIComponent(`Halo Admin Kotak Buku, saya mengajukan pemulihan kata sandi untuk akun saya: ${identifier}. Mohon bantuan kode verifikasi OTP.`)}" 
                  target="_blank" 
                  class="reset-wa-btn" 
                  style="display: flex; align-items: center; justify-content: center; gap: 0.45rem; width: 100%; margin-top: 0.75rem; color: #15803d; background: #DCFCE7; border: 1px solid #86EFAC; font-size: 0.825rem; font-weight: 700; padding: 0.55rem 0.75rem; border-radius: 8px; text-decoration: none;"
                >
                  <span>💬 Dapatkan Kode OTP via WhatsApp Admin (0811-8876-543)</span>
                </a>
              </div>

              <div class="form-group">
                <label class="form-label" style="font-weight: 600;">Masukkan 6 Digit Kode OTP Verifikasi <span style="color: #ef4444;">*</span></label>
                <input 
                  type="text" 
                  name="code" 
                  class="form-input" 
                  placeholder="Masukkan 6 digit kode OTP" 
                  value="" 
                  required 
                  maxlength="6" 
                  style="text-align: center; font-size: 1.15rem; font-weight: 700; letter-spacing: 4px;" 
                  autofocus
                />
              </div>

              <div class="form-group">
                <label class="form-label" style="font-weight: 600;">Kata Sandi Baru <span style="color: #ef4444;">*</span></label>
                <input 
                  type="password" 
                  name="newPassword" 
                  class="form-input" 
                  placeholder="Minimal 6 karakter" 
                  required 
                  minlength="6" 
                />
              </div>

              <div class="form-group">
                <label class="form-label" style="font-weight: 600;">Konfirmasi Kata Sandi Baru <span style="color: #ef4444;">*</span></label>
                <input 
                  type="password" 
                  name="confirmPassword" 
                  class="form-input" 
                  placeholder="Ulangi kata sandi baru" 
                  required 
                  minlength="6" 
                />
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                Verifikasi & Simpan Kata Sandi Baru
              </button>

              <div style="text-align: center; margin-top: 1rem;">
                <button 
                  type="button" 
                  class="auth-back-link" 
                  onclick="window.app.openAuthModal('forgot')"
                >
                  ← Ubah Kontak / Nomor
                </button>
              </div>
            </form>
          ` : isForgot ? `
            <!-- Step 1: Request Reset Form -->
            <form onsubmit="window.app.handleForgotPasswordSubmit(event)">
              <div style="text-align: center; margin-bottom: 1.25rem;">
                <div style="width: 52px; height: 52px; border-radius: 50%; background: #EFF6FF; color: #1D6FB8; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 0.75rem;">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <h4 style="font-size: 1rem; font-weight: 700; color: #1E293B; margin: 0 0 0.35rem 0;">Pemulihan Akun</h4>
                <p style="font-size: 0.85rem; color: #64748B; line-height: 1.45; margin: 0;">
                  Masukkan email atau nomor WhatsApp terdaftar Anda untuk mengajukan reset kata sandi.
                </p>
              </div>

              <div class="form-group">
                <label class="form-label" style="font-weight: 600;">Email atau Nomor WhatsApp Terdaftar <span style="color: #ef4444;">*</span></label>
                <input 
                  type="text" 
                  name="identifier" 
                  class="form-input" 
                  placeholder="contoh: asrianti@gmail.com atau 08118876543" 
                  value="asrianti@gmail.com" 
                  required 
                />
              </div>

              <div class="form-group">
                <label class="form-label" style="font-weight: 600;">Metode Verifikasi</label>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-top: 0.25rem;">
                  <label class="reset-method-chip">
                    <input type="radio" name="resetMethod" value="whatsapp" checked />
                    <span>📱 WhatsApp</span>
                  </label>
                  <label class="reset-method-chip">
                    <input type="radio" name="resetMethod" value="email" />
                    <span>✉️ Email</span>
                  </label>
                </div>
              </div>

              <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; padding: 0.65rem 0.85rem; margin-top: 0.85rem; font-size: 0.8rem; color: #475569; display: flex; align-items: flex-start; gap: 0.5rem;">
                <span style="font-size: 1rem; line-height: 1.2;">🛡️</span>
                <div>
                  <strong>Jaminan Keamanan:</strong>
                  Kode OTP hanya diberikan ke pemilik akun yang sah melalui kontak terdaftar demi mencegah pihak lain mengubah kata sandi Anda.
                </div>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1.15rem;">
                Lanjutkan ke Verifikasi Kode OTP
              </button>

              <div style="text-align: center; margin-top: 1.15rem;">
                <button 
                  type="button" 
                  class="auth-back-link" 
                  onclick="window.app.openAuthModal('login')"
                >
                  ← Kembali ke Halaman Masuk
                </button>
              </div>
            </form>
          ` : initialTab === 'login' ? `
            <!-- Login Form -->
            <form onsubmit="window.app.handleLoginSubmit(event)">
              <div class="form-group">
                <label class="form-label">Email atau Nomor WhatsApp</label>
                <input type="text" name="identifier" class="form-input" placeholder="contoh: asrianti@gmail.com atau 08118876543" required />
              </div>

              <div class="form-group">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
                  <label class="form-label" style="margin-bottom: 0;">Kata Sandi</label>
                  <button 
                    type="button" 
                    class="auth-forgot-link" 
                    onclick="window.app.openAuthModal('forgot')"
                  >
                    Lupa Kata Sandi?
                  </button>
                </div>
                <input type="password" name="password" class="form-input" placeholder="••••••••" value="password123" />
                <span style="font-size: 0.75rem; color: var(--text-muted);">*Untuk pengujian akun demo, password apa saja diterima.</span>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                Masuk ke Kotak Buku
              </button>
            </form>
          ` : `
            <!-- Register Form -->
            <form onsubmit="window.app.handleRegisterSubmit(event)">
              <div class="form-group">
                <label class="form-label">Nama Lengkap</label>
                <input type="text" name="name" class="form-input" placeholder="Nama Anda atau Nama Anak" required />
              </div>

              <div class="form-group">
                <label class="form-label">Alamat Email</label>
                <input type="email" name="email" class="form-input" placeholder="email@domain.com" required />
              </div>

              <div class="form-group">
                <label class="form-label">Nomor WhatsApp Aktif</label>
                <input type="tel" name="phone" class="form-input" placeholder="08xxxxxxxxxx" required />
              </div>

              <div class="form-group">
                <label class="form-label">Kata Sandi</label>
                <input type="password" name="password" class="form-input" placeholder="Minimal 6 karakter" required minlength="6" />
              </div>

              <button type="submit" class="btn btn-accent" style="width: 100%; margin-top: 1rem;">
                Daftar Sebagai Anggota
              </button>
            </form>
          `}

          ${!isForgot && !isReset ? `
            <!-- 1-Click Quick Demo Role Switcher -->
            <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px dashed var(--border-medium);">
              <p style="font-size: 0.8rem; font-weight: 700; color: var(--text-secondary); text-align: center; margin-bottom: 0.85rem;">
                ⚡ Coba Langsung (1-Click Demo Profiles):
              </p>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.65rem;">
                <button 
                  type="button" 
                  class="btn btn-outline-primary btn-sm"
                  onclick="window.app.switchDemoRole('admin')"
                >
                  ${Icons.shield(16)}
                  Masuk sbg Admin (Asrianti)
                </button>
                <button 
                  type="button" 
                  class="btn btn-outline btn-sm"
                  onclick="window.app.switchDemoRole('member')"
                >
                  ${Icons.user(16)}
                  Masuk sbg Member (Kayisa)
                </button>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}
