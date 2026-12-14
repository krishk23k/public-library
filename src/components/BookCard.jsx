import { useLibrary } from '../state/LibraryContext.jsx';
import { primaryAction } from '../lib/bookActions.js';
import BookCover from './BookCover.jsx';
import { FormatBadge, StatusPill } from './Badges.jsx';

export default function BookCard({ book, className = '' }) {
  const { openBook, checkout, itemState } = useLibrary();
  const state = itemState(book.id);
  const action = primaryAction(book, state);
  const instant = action.label === 'Read Now' || action.label === 'Listen Now';

  return (
    <article className={`group flex flex-col rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200/70 transition hover:-translate-y-1 hover:shadow-lg ${className}`}>
      <button
        onClick={() => openBook(book)}
        className="rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        aria-label={`View details for ${book.title} by ${book.author}`}
      >
        <BookCover book={book} className="transition group-hover:shadow-xl" />
      </button>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <FormatBadge format={book.format} />
        <StatusPill status={book.status} />
      </div>
      <h3 className="mt-2 line-clamp-2 font-display text-sm font-bold leading-snug text-navy-950">
        <button onClick={() => openBook(book)} className="text-left hover:text-teal-700 hover:underline">
          {book.title}
        </button>
      </h3>
      <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">{book.author}</p>
      <div className="mt-auto pt-3">
      <button
        onClick={() => checkout(book)}
        disabled={action.disabled}
        className={`w-full rounded-lg px-3 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed ${
          action.disabled
            ? 'bg-slate-100 text-slate-600'
            : instant
              ? 'bg-teal-700 text-white hover:bg-teal-800'
              : 'bg-navy-900 text-white hover:bg-navy-800'
        }`}
      >
        {action.label}
      </button>
      </div>
    </article>
  );
}
