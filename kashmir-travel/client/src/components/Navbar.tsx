import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const cls = ({ isActive }: { isActive: boolean }) =>
  `py-2 font-semibold border-b-2 hover:text-lake ${isActive ? 'text-lake border-lake' : 'text-ink border-transparent'}`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]); // close the phone menu after every navigation

  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/packages', label: 'Packages' },
    { to: '/reviews', label: 'Reviews' },
    ...(user ? [{ to: '/bookings', label: 'My bookings' }] : []),
    ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : []),
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between" aria-label="Main">
        <Link to="/" className="font-bold text-xl text-lake">Kashmir Travel</Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={cls}>{l.label}</NavLink>)}
        </div>

        <div className="hidden md:flex items-center gap-4 text-sm font-semibold">
          {user ? (
            <>
              <span className="text-slate-600">Hi, {user.name.split(' ')[0]}</span>
              <button onClick={logout} className="underline">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/register" className="px-3 py-1.5 rounded bg-lake text-white">Sign up</Link>
            </>
          )}
        </div>

        <button className="md:hidden p-2" aria-label="Menu" aria-expanded={open} aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}>
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={open ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-nav" className="md:hidden border-t bg-white px-4 pb-4 grid gap-1">
          {links.map((l) => <NavLink key={l.to} to={l.to} end={l.end} className={cls}>{l.label}</NavLink>)}
          <div className="pt-2 border-t flex gap-4 font-semibold">
            {user ? (
              <button onClick={logout}>Log out ({user.name.split(' ')[0]})</button>
            ) : (
              <>
                <Link to="/login">Log in</Link>
                <Link to="/register" className="text-lake">Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}