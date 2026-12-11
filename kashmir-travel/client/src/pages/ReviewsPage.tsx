import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useTitle } from '../useTitle';

type Item = { id: number; rating: number; comment: string | null; name: string; title: string; slug: string; created_at: string };

export default function ReviewsPage() {
  useTitle('Traveller reviews');
  const [data, setData] = useState<{ average: number; count: number; reviews: Item[] } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api<typeof data>('/reviews').then(setData).catch(() => setError('Could not load reviews.'));
  }, []);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!data) return <p>Loading…</p>;

  return (
    <section>
      <h1 className="text-3xl font-bold">Traveller reviews</h1>
      {data.count > 0 ? (
        <p className="mt-2 text-lg font-semibold"><span className="text-saffron">★</span> {data.average}{' '}
          <span className="font-normal text-slate-500">from {data.count} reviews</span></p>
      ) : (
        <p className="mt-2 text-slate-600">No reviews yet.</p>
      )}
      <p className="mt-2 text-slate-600">Reviews come from travellers with a confirmed booking. To write one, open your trip from
        <Link to="/bookings" className="underline text-lake"> My bookings</Link>.</p>

      <ul className="mt-6 grid md:grid-cols-2 gap-4">
        {data.reviews.map((r) => (
          <li key={r.id} className="bg-white border rounded-2xl p-5">
            <p className="text-saffron" aria-label={`${r.rating} out of 5 stars`}>{'★'.repeat(r.rating)}</p>
            {r.comment && <p className="mt-2 text-slate-700">{r.comment}</p>}
            <p className="mt-3 text-sm text-slate-600">{r.name} · <Link to={`/packages/${r.slug}`} className="underline">{r.title}</Link></p>
          </li>
        ))}
      </ul>
    </section>
  );
}