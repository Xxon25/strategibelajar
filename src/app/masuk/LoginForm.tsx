'use client';

import { useActionState } from 'react';
import { loginStaff, registerStudent } from '@/app/actions';
import Submit from '@/components/Submit';
import { CLASSES } from '@/lib/constants';

export default function LoginForm() {
  const [staffState, staffAction] = useActionState(loginStaff, undefined);
  const [siswaState, siswaAction] = useActionState(registerStudent, undefined);

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {/* ── Guru BK & Admin ── */}
      <section style={{ display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#0e9f8a,#0a7a68)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </span>
          <div>
            <b style={{ fontFamily: 'var(--fd)', fontSize: 16, color: 'var(--ink2)' }}>Guru BK &amp; Admin</b>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>Email &amp; kata sandi · diarahkan otomatis</div>
          </div>
        </div>
        {staffState?.error && <div className="note" role="alert">{staffState.error}</div>}
        <form action={staffAction} style={{ display: 'grid', gap: 16 }}>
          <div>
            <label className="q" htmlFor="email">Email</label>
            <input type="email" id="email" name="email" autoComplete="username" placeholder="nama@sekolah.sch.id" required />
          </div>
          <div>
            <label className="q" htmlFor="password">Kata sandi</label>
            <input type="password" id="password" name="password" autoComplete="current-password" required />
          </div>
          <Submit pendingText="Memeriksa peran…">Masuk</Submit>
        </form>
      </section>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--muted)', fontSize: 12, fontWeight: 700 }}>
        <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />ATAU<span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
      </div>

      {/* ── Siswa ── */}
      <section style={{ display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#e8524a,#c73b35)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </span>
          <div>
            <b style={{ fontFamily: 'var(--fd)', fontSize: 16, color: 'var(--ink2)' }}>Siswa</b>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>Tanpa kata sandi · cukup nama panggilan &amp; kode sekolah</div>
          </div>
        </div>
        {siswaState?.error && <div className="note" role="alert">{siswaState.error}</div>}
        <form action={siswaAction} style={{ display: 'grid', gap: 16 }}>
          <div>
            <label className="q" htmlFor="nick">Nama panggilan</label>
            <input type="text" id="nick" name="nick" maxLength={20} autoComplete="off" placeholder="Contoh: Dinda" required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label className="q" htmlFor="cls">Kelas</label>
              <select id="cls" name="cls" required defaultValue="">
                <option value="" disabled>Pilih</option>
                {CLASSES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="q" htmlFor="code">Kode sekolah</label>
              <input type="text" id="code" name="code" maxLength={12} autoComplete="off" placeholder="Dari guru BK" required />
            </div>
          </div>
          <Submit pendingText="Mendaftar…">Masuk sebagai Siswa</Submit>
        </form>
        <p className="small" style={{ margin: 0 }}>
          Tidak ada kata sandi untuk siswa. Datamu terhubung ke peramban di perangkat ini — pakai perangkat yang sama untuk melanjutkan.
        </p>
      </section>
    </div>
  );
}
