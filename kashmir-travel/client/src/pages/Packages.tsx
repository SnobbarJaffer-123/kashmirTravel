import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, Pkg } from '../api';
import PackageCard from '../components/PackageCard';
import { useTitle } from '../useTitle';

export default function Packages() {
  useTitle('All packages');
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [sort, setSort] = useState('newest');
  const [items, setItems] = useState<Pkg[]>([]);
  const [state, setState] = useState<'loading' | 'error' | 'ok'>('loading');

  // Keep the box in sync when you arrive from a link like /packages?q=Gulmarg
  useEffect(() => { setQ(params.get('q') ?? ''); }, [params]);

  useEffect(() => {
    setState('loading');
    const t = setTimeout(() => {
      api<Pkg[]>(`/packages?q=${encodeURIComponent(q)}&sort=${sort}`)
        .then((d) => { setItems(d); setState('ok'); })
        .catch(() => setState('error'));
    }, 300);
    return () => clearTimeout(t);
  }, [q, sort]);

  return (
    <section>
      <h1 className="text-3xl font-bold">All packages</h1>
      <div className="mt-4 flex flex-wrap gap-3">
        <input value={q} aria-label="Search packages" placeholder="Search destination or package"
          onChange={(e) => { setQ(e.target.value); setParams(e.target.value ? { q: e.target.value } : {}, { replace: true }); }}
          className="border rounded-lg px-4 py-3 flex-1 min-w-[220px]" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort packages" className="border rounded-lg px-4 py-3">
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="duration">Shortest trip</option>
        </select>
      </div>

      <div className="mt-6" aria-live="polite">
        {state === 'error' && <p className="text-red-600">Could not load packages. Please try again in a moment.</p>}
        {state === 'ok' && items.length === 0 && <p>No packages match your search.</p>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {state === 'loading' && Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border overflow-hidden animate-pulse" aria-hidden="true">
              <div className="h-44 bg-slate-200" />
              <div className="p-4 grid gap-2"><div className="h-3 w-1/3 bg-slate-200 rounded" /><div className="h-5 w-3/4 bg-slate-200 rounded" /><div className="h-4 w-1/2 bg-slate-200 rounded" /></div>
            </div>
          ))}
          {state === 'ok' && items.map((p) => <PackageCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}