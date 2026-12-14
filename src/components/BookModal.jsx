import { Heart, MapPin, Users, CheckCircle2 } from 'lucide-react';
import Modal from './Modal.jsx';
import BookCover from './BookCover.jsx';
import { FormatBadge, StatusPill } from './Badges.jsx';
import { useLibrary } from '../state/LibraryContext.jsx';
import { primaryAction } from '../lib/bookActions.js';

export default function BookModal() {
  const { activeBook: book, closeBook, checkout, itemState, isSaved, toggleSaved, patron } = useLibrary();
  if (!book) return null;
  const state = itemState(book.id);
  const action = primaryAction(book, state, { long: true });
  const saved = isSaved(book.id);
  const hold = patron?.holds.find((h) => h.bookId === book.id);
  const loan = patron?.borrowed.find((h) => h.bookId === book.id);

  return (
    <Modal open onClose={closeBook} labelledBy="book-title" size="max-w-3xl">
      <div className="grid gap-6 p-6 sm:grid-cols-[200px_1fr] sm:p-8">
        <div>
          <BookCover book={book} size="lg" className="mx-auto w-44 sm:w-full" />
          <button
            onClick={() => toggleSaved(book)}
            aria-pressed={saved}
            className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
              saved ? 'border-coral-200 bg-coral-50 text-coral-700' : 'border-slate-300 text-navy-900 hover:border-navy-900'
            }`}
          >
            <Heart className={`size-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
            {saved ? 'Saved to list' : 'Save to Want to Read'}
          </button>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap gap-2 pr-8">
            <FormatBadge format={book.format} />
            <StatusPill status={book.status} />
            <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-700">{book.genre}</span>
          </div>
          <h2 id="book-title" className="mt-3 font-display text-2xl font-extrabold leading-tight text-navy-950 sm:text-3xl">
            {book.title}
          </h2>
          <p className="mt-1 text-slate-700">
            by <span className="font-semibold">{book.author}</span> · {book.year}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">{book.summary}</p>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            {[
              ['ISBN', book.isbn],
              [book.format === 'Audiobook' ? 'Length' : 'Pages', book.length],
              ['Holds', book.status === 'Waitlist' ? `${book.holds} in line` : 'None'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs font-medium text-slate-600">{k}</dt>
                <dd className="mt-0.5 font-semibold text-navy-950">{v}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-6 text-sm font-bold text-navy-950">Availability</h3>
          <ul className="mt-2 divide-y divide-slate-100 rounded-lg ring-1 ring-slate-200">
            {book.branches.map((br) => (
              <li key={br.name} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
                <span className="flex items-center gap-2 text-slate-700">
                  <MapPin className="size-4 text-teal-700" aria-hidden="true" /> {br.name}
                </span>
                <span className={`font-semibold ${br.available ? 'text-emerald-700' : 'text-amber-800'}`}>
                  {br.available ? `${br.available} of ${br.copies} available` : `All ${br.copies} checked out`}
                </span>
              </li>
            ))}
          </ul>

          {(hold || loan) && (
            <p className="mt-4 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {loan
                ? `On your account, due ${loan.due}.`
                : hold.position
                  ? `Your hold is #${hold.position} in line. Pickup at ${hold.pickup}.`
                  : `Your hold will be ready at ${hold.pickup} in 1–2 days.`}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => checkout(book)}
              disabled={action.disabled}
              className="rounded-xl bg-coral-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600 disabled:shadow-none"
            >
              {action.label}
            </button>
            {!patron && <span className="text-xs text-slate-600">You’ll be asked to sign in with your library card.</span>}
            {book.status === 'Waitlist' && !state && (
              <span className="inline-flex items-center gap-1 text-xs text-slate-600">
                <Users className="size-3.5" aria-hidden="true" /> Estimated wait: {Math.max(1, Math.ceil(book.holds / 4))} weeks
              </span>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
