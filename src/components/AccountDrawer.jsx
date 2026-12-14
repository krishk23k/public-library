import { useState } from 'react';
import { LogOut, BookOpen, Clock, ListChecks, RotateCcw, Undo2, XCircle } from 'lucide-react';
import Modal from './Modal.jsx';
import BookCover from './BookCover.jsx';
import { FormatBadge } from './Badges.jsx';
import { useLibrary, getBook } from '../state/LibraryContext.jsx';

const tabs = [
  { id: 'borrowed', label: 'Checked Out', Icon: BookOpen },
  { id: 'holds', label: 'Holds', Icon: Clock },
  { id: 'lists', label: 'Lists', Icon: ListChecks },
];

function Row({ book, children, onOpen }) {
  return (
    <li className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-slate-200">
      <button onClick={onOpen} className="w-14 shrink-0 rounded" aria-label={`Open ${book.title}`}>
        <BookCover book={book} size="xs" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-navy-950">{book.title}</p>
        <p className="truncate text-xs text-slate-600">{book.author}</p>
        <div className="mt-1.5"><FormatBadge format={book.format} /></div>
        {children}
      </div>
    </li>
  );
}

function Empty({ children }) {
  return <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-600">{children}</p>;
}

export default function AccountDrawer() {
  const { modal, setModal, patron, signOut, returnItem, renewItem, cancelHold, openBook } = useLibrary();
  const [tab, setTab] = useState('borrowed');
  if (!patron) return null;
  const open = (book) => {
    setModal(null);
    openBook(book);
  };

  const counts = { borrowed: patron.borrowed.length, holds: patron.holds.length, lists: patron.lists.reduce((n, l) => n + l.bookIds.length, 0) };

  return (
    <Modal open={modal === 'account'} onClose={() => setModal(null)} labelledBy="account-title" variant="drawer">
      <div className="bg-linear-to-br from-navy-900 to-teal-700 px-6 pb-6 pt-8 text-white">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/75">My Account</p>
        <h2 id="account-title" className="mt-1 font-display text-2xl font-extrabold">{patron.name}</h2>
        <p className="mt-1 font-mono text-xs text-white/80">Card {patron.cardNumber}</p>
        <p className="text-xs text-white/80">Home branch: {patron.homeBranch}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {tabs.map(({ id, label }) => (
            <div key={id} className="rounded-lg bg-white/10 py-2">
              <p className="font-display text-xl font-extrabold">{counts[id]}</p>
              <p className="text-[11px] text-white/80">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div role="tablist" aria-label="Account sections" className="flex border-b border-slate-200 px-4">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            onClick={() => setTab(id)}
            className={`flex flex-1 items-center justify-center gap-1.5 border-b-2 px-2 py-3 text-sm font-semibold transition ${tab === id ? 'border-coral-600 text-navy-950' : 'border-transparent text-slate-600 hover:text-navy-900'}`}
          >
            <Icon className="size-4" aria-hidden="true" /> {label}
          </button>
        ))}
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="flex-1 overflow-y-auto bg-slate-50 p-4">
        {tab === 'borrowed' && (
          patron.borrowed.length ? (
            <ul className="space-y-3">
              {patron.borrowed.map(({ bookId, due, renewed }) => {
                const b = getBook(bookId);
                return (
                  <Row key={bookId} book={b} onOpen={() => open(b)}>
                    <p className="mt-1.5 text-xs text-slate-700">Due <span className="font-semibold">{due}</span>{renewed && ' · Renewed'}</p>
                    <div className="mt-2 flex gap-2">
                      <button onClick={() => renewItem(bookId)} disabled={renewed} className="inline-flex items-center gap-1 rounded-md bg-navy-50 px-2 py-1 text-xs font-semibold text-navy-900 hover:bg-navy-100 disabled:opacity-50">
                        <RotateCcw className="size-3" aria-hidden="true" /> Renew
                      </button>
                      <button onClick={() => returnItem(bookId)} className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200">
                        <Undo2 className="size-3" aria-hidden="true" /> Return
                      </button>
                    </div>
                  </Row>
                );
              })}
            </ul>
          ) : <Empty>Nothing checked out. Borrow an eBook and start reading in seconds.</Empty>
        )}

        {tab === 'holds' && (
          patron.holds.length ? (
            <ul className="space-y-3">
              {patron.holds.map(({ bookId, position, pickup }) => {
                const b = getBook(bookId);
                return (
                  <Row key={bookId} book={b} onOpen={() => open(b)}>
                    <p className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${position ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                      {position ? `#${position} in line` : 'In transit, ready in 1–2 days'}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">Pickup: {b.format === 'Physical' ? pickup : 'Digital, auto-borrow when ready'}</p>
                    <button onClick={() => cancelHold(bookId)} className="mt-2 inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-coral-50 hover:text-coral-700">
                      <XCircle className="size-3" aria-hidden="true" /> Cancel hold
                    </button>
                  </Row>
                );
              })}
            </ul>
          ) : <Empty>No active holds. Place a hold on any title and we’ll let you know when it’s ready.</Empty>
        )}

        {tab === 'lists' && (
          <div className="space-y-5">
            {patron.lists.map((l) => (
              <section key={l.id}>
                <h3 className="mb-2 flex items-center justify-between text-sm font-bold text-navy-950">
                  {l.name} <span className="font-medium text-slate-600">{l.bookIds.length} titles</span>
                </h3>
                {l.bookIds.length ? (
                  <div className="grid grid-cols-4 gap-2">
                    {l.bookIds.map((id) => {
                      const b = getBook(id);
                      return (
                        <button key={id} onClick={() => open(b)} aria-label={`Open ${b.title}`} className="rounded transition hover:-translate-y-0.5">
                          <BookCover book={b} size="xs" />
                        </button>
                      );
                    })}
                  </div>
                ) : <Empty>Tap the heart on any book to save it here.</Empty>}
              </section>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 p-4">
        <button onClick={signOut} className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50">
          <LogOut className="size-4" aria-hidden="true" /> Sign out
        </button>
      </div>
    </Modal>
  );
}
