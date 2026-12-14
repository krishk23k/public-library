import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { books, isDigital } from '../data/books.js';
import { demoPatron } from '../data/library.js';

const LibraryContext = createContext(null);

const bookById = Object.fromEntries(books.map((b) => [b.id, b]));
export const getBook = (id) => bookById[id];

function addDays(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function LibraryProvider({ children }) {
  const [patron, setPatron] = useState(null);
  const [modal, setModal] = useState(null); // 'login' | 'signup' | 'account' | null
  const [activeBook, setActiveBook] = useState(null);
  const [toasts, setToasts] = useState([]);
  const pendingAction = useRef(null);

  const notify = useCallback((message, tone = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const signIn = useCallback(
    (overrides = {}) => {
      const next = { ...structuredClone(demoPatron), ...overrides };
      setPatron(next);
      setModal(null);
      notify(`Welcome, ${next.name.split(' ')[0]}!`);
      const action = pendingAction.current;
      pendingAction.current = null;
      if (action) setTimeout(() => action(next), 0);
    },
    [notify]
  );

  const signOut = useCallback(() => {
    setPatron(null);
    setModal(null);
    notify('You have been signed out.', 'info');
  }, [notify]);

  // Runs `fn(patron)` now if signed in, otherwise after the user signs in.
  const requireAccount = useCallback(
    (fn) => {
      if (patron) return fn(patron);
      pendingAction.current = fn;
      setActiveBook(null);
      setModal('login');
    },
    [patron]
  );

  const itemState = useCallback(
    (bookId) => {
      if (!patron) return null;
      if (patron.borrowed.some((x) => x.bookId === bookId)) return 'borrowed';
      if (patron.holds.some((x) => x.bookId === bookId)) return 'hold';
      return null;
    },
    [patron]
  );

  const checkout = useCallback(
    (book) =>
      requireAccount((p) => {
        if (p.borrowed.some((x) => x.bookId === book.id) || p.holds.some((x) => x.bookId === book.id)) return;
        const canBorrowNow = isDigital(book) && book.status === 'Available';
        if (canBorrowNow) {
          setPatron((cur) => ({ ...cur, borrowed: [...cur.borrowed, { bookId: book.id, due: addDays(21) }] }));
          notify(`“${book.title}” is ready to ${book.format === 'Audiobook' ? 'listen to' : 'read'}. Due in 21 days.`);
        } else {
          const hold =
            book.status === 'Waitlist'
              ? { bookId: book.id, position: (book.holds ?? 0) + 1, pickup: p.homeBranch }
              : { bookId: book.id, position: 0, pickup: p.homeBranch };
          setPatron((cur) => ({ ...cur, holds: [...cur.holds, hold] }));
          notify(
            hold.position
              ? `Hold placed on “${book.title}”. You are #${hold.position} in line.`
              : `Hold placed. “${book.title}” will be ready at ${p.homeBranch} in 1–2 days.`
          );
        }
      }),
    [requireAccount, notify]
  );

  const returnItem = useCallback(
    (bookId) => {
      setPatron((cur) => ({ ...cur, borrowed: cur.borrowed.filter((x) => x.bookId !== bookId) }));
      notify(`Returned “${getBook(bookId).title}”.`, 'info');
    },
    [notify]
  );

  const renewItem = useCallback(
    (bookId) => {
      setPatron((cur) => ({
        ...cur,
        borrowed: cur.borrowed.map((x) => (x.bookId === bookId ? { ...x, due: addDays(42), renewed: true } : x)),
      }));
      notify(`Renewed “${getBook(bookId).title}” for 3 more weeks.`);
    },
    [notify]
  );

  const cancelHold = useCallback(
    (bookId) => {
      setPatron((cur) => ({ ...cur, holds: cur.holds.filter((x) => x.bookId !== bookId) }));
      notify(`Hold on “${getBook(bookId).title}” cancelled.`, 'info');
    },
    [notify]
  );

  const isSaved = useCallback(
    (bookId) => !!patron?.lists[0].bookIds.includes(bookId),
    [patron]
  );

  const toggleSaved = useCallback(
    (book) =>
      requireAccount((p) => {
        const saved = p.lists[0].bookIds.includes(book.id);
        setPatron((cur) => ({
          ...cur,
          lists: cur.lists.map((l, i) =>
            i === 0
              ? { ...l, bookIds: saved ? l.bookIds.filter((id) => id !== book.id) : [...l.bookIds, book.id] }
              : l
          ),
        }));
        notify(saved ? `Removed from ${p.lists[0].name}.` : `Saved to ${p.lists[0].name}.`, saved ? 'info' : 'success');
      }),
    [requireAccount, notify]
  );

  const openAccount = useCallback(() => setModal(patron ? 'account' : 'login'), [patron]);

  const value = useMemo(
    () => ({
      patron,
      modal,
      setModal,
      activeBook,
      openBook: setActiveBook,
      closeBook: () => setActiveBook(null),
      toasts,
      notify,
      requireAccount,
      signIn,
      signOut,
      openAccount,
      itemState,
      checkout,
      returnItem,
      renewItem,
      cancelHold,
      isSaved,
      toggleSaved,
    }),
    [patron, modal, activeBook, toasts, notify, requireAccount, signIn, signOut, openAccount, itemState, checkout, returnItem, renewItem, cancelHold, isSaved, toggleSaved]
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used inside LibraryProvider');
  return ctx;
}
