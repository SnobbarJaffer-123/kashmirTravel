import { Link } from 'react-router-dom';
import { useTitle } from '../useTitle';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600">That address doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block px-5 py-2 rounded bg-lake text-white font-semibold">Back to packages</Link>
    </div>
  );
}