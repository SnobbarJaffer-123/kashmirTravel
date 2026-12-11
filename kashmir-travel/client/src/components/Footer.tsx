import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Footer() {
  const { user } = useAuth();
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="max-w-6xl mx-auto px-4 py-8 grid sm:grid-cols-3 gap-6 text-sm">
        <div>
          <p className="font-bold text-lg text-lake">Kashmir Travel</p>
          <p className="mt-2 text-slate-600">Browse, book and pay for Kashmir trips online.</p>
        </div>
        <div>
          <p className="font-semibold">Explore</p>
          <ul className="mt-2 grid gap-1 text-slate-600">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/packages" className="hover:underline">All packages</Link></li>
            <li><Link to="/reviews" className="hover:underline">Traveller reviews</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Account</p>
          <ul className="mt-2 grid gap-1 text-slate-600">
            {user ? (
              <li><Link to="/bookings" className="hover:underline">My bookings</Link></li>
            ) : (
              <>
                <li><Link to="/login" className="hover:underline">Log in</Link></li>
                <li><Link to="/register" className="hover:underline">Sign up</Link></li>
              </>
            )}
            <li><a href="https://github.com/SnobbarJaffer-123" className="hover:underline">GitHub</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t py-4 text-center text-sm text-slate-600">
        © {new Date().getFullYear()} Kashmir Travel. A portfolio project by Snobbar Jaffer.
      </p>
    </footer>
  );
}