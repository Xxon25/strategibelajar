import { redirect } from 'next/navigation';
import { getStudent, getGuru, getAdmin } from '@/lib/session';
import LoginForm from './LoginForm';

export const dynamic = 'force-dynamic';

export default async function MasukPage({ searchParams }: { searchParams: Promise<{ ditolak?: string }> }) {
  const sp = await searchParams;

  // Auto-routing: kalau sudah login, langsung ke dashboard sesuai role
  const [a, g, s] = await Promise.all([getAdmin(), getGuru(), getStudent()]);
  if (a) redirect('/admin');
  if (g) redirect('/guru');
  if (s) redirect('/siswa');

  return (
    <div className="page-auth">
      <nav className="page-auth-nav">
        <b>Study Fit</b>
        <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 600 }}>Satu pintu masuk · sesuai peranmu</span>
      </nav>
      <div className="page-auth-body">
        <div className="page-auth-card" style={{ maxWidth: 520 }}>
          <div style={{ textAlign: 'center' }}>
            <span className="eyebrow">Masuk</span>
            <h2 style={{ fontSize: '24px', fontWeight: 800, marginTop: 4 }}>Selamat datang kembali</h2>
            <p className="lead" style={{ fontSize: '14px' }}>
              Satu halaman untuk semua. Kamu akan diarahkan otomatis sesuai peranmu.
            </p>
          </div>
          {sp.ditolak && (
            <div className="note" role="alert">Akses ditolak: halaman tersebut khusus Guru BK / Admin.</div>
          )}
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
