import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import BookCard from './BookCard.jsx';

export default function BookCarousel({ id, title, subtitle, books }) {
  const trackRef = useRef(null);
  const scroll = (dir) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-6">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2 id={`${id}-title`} className="font-display text-xl font-bold text-navy-950 sm:text-2xl">
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          {[
            [-1, ChevronLeft, 'Scroll left'],
            [1, ChevronRight, 'Scroll right'],
          ].map(([dir, Icon, label]) => (
            <button
              key={label}
              onClick={() => scroll(dir)}
              aria-label={`${label}: ${title}`}
              className="rounded-full bg-white p-2 text-navy-900 shadow-sm ring-1 ring-slate-200 transition hover:bg-navy-900 hover:text-white focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <Icon className="size-5" />
            </button>
          ))}
        </div>
      </div>
      <div
        ref={trackRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 pt-1"
      >
        {books.map((book) => (
          <BookCard key={book.id} book={book} className="w-40 shrink-0 snap-start sm:w-44" />
        ))}
      </div>
    </section>
  );
}
