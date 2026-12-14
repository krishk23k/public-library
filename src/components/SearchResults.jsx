import { ArrowRight, SearchX, X } from 'lucide-react';
import BookCard from './BookCard.jsx';

export default function SearchResults({ scope, query, chip, results, onClear, onSitePage }) {
  const describe = [query && `“${query}”`, chip !== 'All' && chip].filter(Boolean).join(' in ');
  return (
    <section id="search-results" aria-live="polite" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-navy-950 sm:text-xl">
            {results.length} {scope === 'catalog' ? (results.length === 1 ? 'title' : 'titles') : results.length === 1 ? 'page' : 'pages'} found
            {describe && <span className="font-medium text-slate-600"> for {describe}</span>}
          </h2>
          <button onClick={onClear} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200">
            <X className="size-4" aria-hidden="true" /> Clear search
          </button>
        </div>

        {results.length === 0 ? (
          <div className="flex flex-col items-center py-10 text-center">
            <SearchX className="size-10 text-slate-400" aria-hidden="true" />
            <p className="mt-3 font-semibold text-navy-900">No matches yet</p>
            <p className="mt-1 max-w-sm text-sm text-slate-600">Try a different keyword or filter, or ask a librarian to request this title through interlibrary loan.</p>
          </div>
        ) : scope === 'catalog' ? (
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {results.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100">
            {results.map((p) => (
              <li key={p.title}>
                <button onClick={() => onSitePage(p)} className="group flex w-full items-center justify-between gap-4 rounded-lg px-2 py-3 text-left hover:bg-navy-50">
                  <span>
                    <span className="block font-semibold text-teal-800 group-hover:underline">{p.title}</span>
                    <span className="block text-sm text-slate-600">{p.desc}</span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-slate-400 group-hover:text-teal-700" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
