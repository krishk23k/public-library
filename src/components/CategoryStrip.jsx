import { LayoutGrid, BookOpen, Tablet, Headphones, Smile, GraduationCap } from 'lucide-react';
import { books, filterChips, matchesChip } from '../data/books.js';

const style = {
  All: { Icon: LayoutGrid, cls: 'bg-navy-50 text-navy-800' },
  Books: { Icon: BookOpen, cls: 'bg-amber-100 text-amber-800' },
  eBooks: { Icon: Tablet, cls: 'bg-teal-100 text-teal-800' },
  Audiobooks: { Icon: Headphones, cls: 'bg-violet-100 text-violet-800' },
  Kids: { Icon: Smile, cls: 'bg-coral-100 text-coral-700' },
  Academic: { Icon: GraduationCap, cls: 'bg-sky-100 text-sky-800' },
};

export default function CategoryStrip({ chip, setChip }) {
  return (
    <section aria-labelledby="browse-title" className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <div className="hidden shrink-0 md:block">
          <h2 id="browse-title" className="font-display text-base font-bold text-navy-950">Explore the collection</h2>
          <p className="text-xs text-slate-600">Tap a format to filter the catalog</p>
        </div>
        <h2 className="sr-only md:hidden">Explore the collection</h2>
        <div className="no-scrollbar -mx-1 flex flex-1 gap-2 overflow-x-auto px-1 py-1 md:justify-end" role="group" aria-label="Filter by format or collection">
          {filterChips.map((c) => {
            const { Icon, cls } = style[c];
            const active = chip === c;
            const count = books.filter((b) => matchesChip(b, c)).length;
            return (
              <button
                key={c}
                onClick={() => setChip(c)}
                aria-pressed={active}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-4 text-left transition focus-visible:outline-2 focus-visible:outline-teal-600 ${
                  active ? 'bg-navy-900 text-white shadow-md' : 'bg-white ring-1 ring-slate-200 hover:ring-navy-900'
                }`}
              >
                <span className={`grid size-9 place-items-center rounded-lg ${active ? 'bg-white/15 text-white' : cls}`}>
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="leading-tight">
                  <span className={`block text-sm font-semibold ${active ? 'text-white' : 'text-navy-950'}`}>{c}</span>
                  <span className={`block text-[11px] ${active ? 'text-white/75' : 'text-slate-600'}`}>{count} titles</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
