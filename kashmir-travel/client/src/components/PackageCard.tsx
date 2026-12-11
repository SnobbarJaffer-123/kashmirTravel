import { Link } from 'react-router-dom';
import { Pkg } from '../api';

export default function PackageCard({ p }: { p: Pkg }) {
  return (
    <article className="group bg-white rounded-2xl border overflow-hidden hover:shadow-lg transition">
      <Link to={`/packages/${p.slug}`} className="block">
        <div className="relative h-44 bg-gradient-to-br from-ink to-lake">
          {p.image_url && (
            <img src={p.image_url} alt="" loading="lazy"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
              onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          )}
          <span className="absolute top-3 left-3 bg-white/90 text-ink text-xs font-semibold px-2 py-1 rounded-full">
            {p.duration_days} {p.duration_days === 1 ? 'day' : 'days'}
          </span>
        </div>
        <div className="p-4">
          <p className="text-sm text-slate-500">{p.destination}</p>
          <h2 className="font-bold text-lg leading-snug">{p.title}</h2>
          {!!p.review_count && (
  <p className="text-sm"><span className="text-saffron">★</span> {Number(p.avg_rating)} <span className="text-slate-500">({p.review_count})</span></p>
)}
          <p className="mt-2 font-semibold text-lake">
            ₹{p.price_inr.toLocaleString('en-IN')} <span className="text-sm font-normal text-slate-500">per person</span>
          </p>
          <p className="mt-3 text-lake font-semibold group-hover:underline">View details and book →</p>
        </div>
      </Link>
    </article>
  );
}