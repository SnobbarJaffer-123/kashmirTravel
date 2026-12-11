import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, Pkg } from '../api';
import PackageCard from '../components/PackageCard';
import { useTitle } from '../useTitle';

type ReviewItem = { id: number; rating: number; comment: string | null; name: string; title: string; slug: string };
type ReviewData = { average: number; count: number; reviews: ReviewItem[] };

const steps = [
  ['1', 'Pick a trip', 'Browse packages by destination, price and duration.'],
  ['2', 'Choose date and guests', 'See live seat availability and your total before you book.'],
  ['3', 'Pay online', 'Complete your payment securely through Razorpay.'],
  ['4', 'Get your confirmation', 'Your booking is confirmed and an email confirmation is sent.'],
];

const faqs = [
  ['How do I book?', 'Open a package, choose a date and number of guests, book, then pay from My bookings.'],
  ['Do I need an account?', 'You can browse without one. A free account is needed to book and to write reviews.'],
  ['Can I cancel a booking?', 'Yes. Open My bookings and press Cancel next to the booking.'],
  ['Who can write a review?', 'Travellers with a confirmed booking for that package.'],
];

export default function Home() {
  useTitle();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [items, setItems] = useState<Pkg[]>([]);
  const [reviews, setReviews] = useState<ReviewData | null>(null);

  useEffect(() => {
    api<Pkg[]>('/packages').then(setItems).catch(() => {});
    api<ReviewData>('/reviews').then(setReviews).catch(() => {});
  }, []);

  const destinations = [...new Set(items.map((p) => p.destination))];

  function search(e: FormEvent) {
    e.preventDefault();
    nav(q.trim() ? `/packages?q=${encodeURIComponent(q.trim())}` : '/packages');
  }

  return (
    <div className="grid gap-16">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-ink to-lake text-white px-6 py-14 sm:py-20">
        <p className="font-semibold text-teal-200">Srinagar · Gulmarg · Pahalgam · Sonamarg</p>
        <h1 className="mt-2 text-4xl sm:text-6xl font-bold max-w-3xl leading-tight">Plan your trip to Kashmir</h1>
        <p className="mt-4 max-w-xl text-slate-200 text-lg">Browse trips, pick a date and book online with secure payment.</p>
        <form onSubmit={search} className="mt-8 flex flex-wrap gap-3 max-w-2xl" role="search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Where do you want to go?"
            aria-label="Search destination or package" className="rounded-lg px-4 py-3 flex-1 min-w-[220px] text-ink" />
          <button className="px-6 py-3 rounded-lg bg-saffron text-ink font-semibold hover:brightness-110">Search trips</button>
        </form>
        {destinations.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {destinations.map((d) => (
              <Link key={d} to={`/packages?q=${encodeURIComponent(d)}`}
                className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-sm font-semibold">{d}</Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-bold">Featured trips</h2>
          <Link to="/packages" className="text-lake font-semibold underline">See all packages →</Link>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.slice(0, 3).map((p) => <PackageCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* How it works */}
      <section>
        <h2 className="text-3xl font-bold">How it works</h2>
        <ol className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(([n, t, d]) => (
            <li key={n} className="bg-white border rounded-2xl p-5">
              <span className="grid place-items-center w-9 h-9 rounded-full bg-lake text-white font-bold">{n}</span>
              <h3 className="mt-3 font-bold text-lg">{t}</h3>
              <p className="mt-1 text-slate-600">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Reviews */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">What travellers say</h2>
            {reviews && reviews.count > 0 && (
              <p className="mt-1 font-semibold"><span className="text-saffron">★</span> {reviews.average} <span className="font-normal text-slate-500">from {reviews.count} reviews</span></p>
            )}
          </div>
          <Link to="/reviews" className="text-lake font-semibold underline">Read all reviews →</Link>
        </div>
        {reviews && reviews.count === 0 && <p className="mt-4 text-slate-600">No reviews yet. Book a trip and be the first to review it.</p>}
        <div className="mt-6 grid md:grid-cols-3 gap-5">
          {reviews?.reviews.slice(0, 3).map((r) => (
            <figure key={r.id} className="bg-white border rounded-2xl p-5">
              <p className="text-saffron" aria-label={`${r.rating} out of 5 stars`}>{'★'.repeat(r.rating)}</p>
              {r.comment && <blockquote className="mt-2 text-slate-700">{r.comment}</blockquote>}
              <figcaption className="mt-3 text-sm text-slate-600">
                {r.name} on <Link to={`/packages/${r.slug}`} className="underline">{r.title}</Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl">
        <h2 className="text-3xl font-bold">Frequently asked questions</h2>
        <div className="mt-6 grid gap-3">
          {faqs.map(([qn, a]) => (
            <details key={qn} className="bg-white border rounded-xl p-4">
              <summary className="font-semibold cursor-pointer">{qn}</summary>
              <p className="mt-2 text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing call to action */}
      <section className="rounded-2xl bg-mist text-center px-6 py-12 border">
        <h2 className="text-3xl font-bold">Ready for Kashmir?</h2>
        <Link to="/packages" className="mt-5 inline-block px-6 py-3 rounded-lg bg-lake text-white font-semibold">Browse all packages</Link>
      </section>
    </div>
  );
}