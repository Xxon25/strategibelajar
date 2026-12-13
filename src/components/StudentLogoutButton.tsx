'use client';

import { useFormStatus } from 'react-dom';
import { logoutStudent } from '@/app/actions';

function LogoutBtn({ variant }: { variant: 'topbar' | 'sidebar' }) {
  const { pending } = useFormStatus();

  if (variant === 'sidebar') {
    return (
      <button type="submit" className="side-logout" disabled={pending}>
        <span className="side-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </span>
        <span className="side-text">
          <span>{pending ? 'Keluar…' : 'Keluar'}</span>
          <span className="side-sub">Akhiri sesi perangkat</span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: '6px 14px',
        borderRadius: 'var(--r)',
        border: '1.5px solid var(--line)',
        background: 'transparent',
        color: 'var(--accent)',
        fontWeight: 700,
        fontSize: 13,
        cursor: pending ? 'not-allowed' : 'pointer',
        opacity: pending ? 0.6 : 1,
        whiteSpace: 'nowrap',
      }}
    >
      {pending ? 'Keluar…' : 'Keluar'}
    </button>
  );
}

/** Tombol keluar untuk siswa dengan konfirmasi karena sesi perangkat tanpa kata sandi. */
export default function StudentLogoutButton({
  variant = 'topbar',
}: {
  variant?: 'topbar' | 'sidebar';
}) {
  return (
    <form
      action={logoutStudent}
      className={variant === 'sidebar' ? 'side-logout-form' : undefined}
      onSubmit={(e) => {
        if (
          !confirm(
            'Keluar dari perangkat ini? Tanpa kata sandi, kamu tidak bisa membuka data ini lagi setelah keluar.',
          )
        ) {
          e.preventDefault();
        }
      }}
    >
      <LogoutBtn variant={variant} />
    </form>
  );
}
