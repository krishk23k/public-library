import { useState } from 'react';
import { Library, Menu, UserRound, X, IdCard, Search, Clock, Phone, MessagesSquare, TrendingUp } from 'lucide-react';
import { useLibrary } from '../state/LibraryContext.jsx';
import { LIBRARY_NAME } from '../data/library.js';

const navLinks = [
  ['Browse Catalog', '#catalog'],
  ['eBooks & Audio', '#shelf-digital'],
  ['Events', '#events'],
  ['Locations & Hours', '#locations'],
  ['Services', '#services'],
];

const scopes = [
  { id: 'catalog', short: 'Catalog', label: 'Book Catalog', placeholder: 'Search books, authors, ISBN…' },
  { id: 'website', short: 'Website', label: 'Library Website', placeholder: 'Search hours, events, services…' },
];

const trending = ['Fourth Wing', 'Atomic Habits', 'Dog Man', 'Sapiens'];

export default function Header({ query, setQuery, scope, setScope, inputRef, onSubmit }) {
  const { patron, openAccount, setModal } = useLibrary();
  const [menuOpen, setMenuOpen] = useState(false);
  const itemCount = patron ? patron.borrowed.length + patron.holds.length : 0;
  const current = scopes.find((s) => s.id === scope);

  return (
    <>
      <div className="bg-navy-950 text-xs text-navy-100">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy-900">
          Skip to content
        </a>
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-1.5">
            <Clock className="size-3.5 text-amber-400" aria-hidden="true" />
            <span>
              Central Library is <strong className="font-semibold text-white">open today</strong> 9 AM – 8 PM
            </span>
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <a href="tel:5095550140" className="flex items-center gap-1.5 hover:text-white">
              <Phone className="size-3.5" aria-hidden="true" /> (509) 555-0140
            </a>
            <a href="#services" className="flex items-center gap-1.5 hover:text-white">
              <MessagesSquare className="size-3.5" aria-hidden="true" /> Ask a Librarian
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-teal-600">
            <span className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-navy-900 to-teal-700 text-white shadow-md">
              <Library className="size-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold text-navy-950">Cedar Valley</span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-teal-700">Public Library</span>
            </span>
            <span className="sr-only">{LIBRARY_NAME} home</span>
          </a>

          <form
            role="search"
            onSubmit={onSubmit}
            className="order-3 flex w-full items-center rounded-full border-2 border-slate-200 bg-slate-50 p-1 transition focus-within:border-teal-600 focus-within:bg-white md:order-2 md:w-auto md:flex-1"
          >
            <div role="radiogroup" aria-label="Search scope" className="flex shrink-0 rounded-full bg-white p-0.5 ring-1 ring-slate-200">
              {scopes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="radio"
                  aria-checked={scope === s.id}
                  onClick={() => setScope(s.id)}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-teal-600 ${
                    scope === s.id ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  <span className="sm:hidden">{s.short}</span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              ))}
            </div>
            <label htmlFor="hero-search" className="sr-only">
              Search the {current.label.toLowerCase()}
            </label>
            <input
              id="hero-search"
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={current.placeholder}
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-coral-600 text-white transition hover:bg-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600"
            >
              <Search className="size-4" aria-hidden="true" />
            </button>
          </form>

          <div className="order-2 ml-auto flex shrink-0 items-center gap-2 md:order-3 md:ml-0">
            <button
              onClick={() => setModal('signup')}
              className="hidden items-center gap-2 rounded-full bg-coral-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600 lg:inline-flex"
            >
              <IdCard className="size-4" aria-hidden="true" />
              Get a Library Card
            </button>
            <button
              onClick={openAccount}
              className="relative inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy-900 transition hover:border-navy-900 focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              {patron ? (
                <span className="grid size-6 place-items-center rounded-full bg-teal-700 text-[11px] font-bold text-white" aria-hidden="true">
                  {patron.name.split(' ').map((n) => n[0]).join('')}
                </span>
              ) : (
                <UserRound className="size-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">My Account</span>
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-amber-400 text-[10px] font-bold text-navy-950" aria-label={`${itemCount} items`}>
                  {itemCount}
                </span>
              )}
            </button>
            <button
              className="rounded-lg p-2 text-navy-900 hover:bg-slate-100 lg:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        <nav aria-label="Main" className="hidden border-t border-slate-100 lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="-mb-px block border-b-2 border-transparent px-4 py-2.5 text-sm font-semibold text-slate-700 transition first:pl-0 hover:border-coral-600 hover:text-navy-950 focus-visible:outline-2 focus-visible:outline-teal-600"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="hidden items-center gap-3 text-xs text-slate-600 xl:flex">
              <span className="inline-flex items-center gap-1 font-semibold">
                <TrendingUp className="size-3.5 text-coral-600" aria-hidden="true" /> Trending:
              </span>
              {trending.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setScope('catalog');
                    setQuery(t);
                  }}
                  className="font-medium text-teal-800 hover:underline"
                >
                  {t}
                </button>
              ))}
            </p>
          </div>
        </nav>

        {menuOpen && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
            <ul className="space-y-1">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <a href={href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 font-medium text-slate-700 hover:bg-navy-50">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                setMenuOpen(false);
                setModal('signup');
              }}
              className="mt-3 w-full rounded-full bg-coral-600 px-4 py-2.5 font-semibold text-white"
            >
              Get a Library Card
            </button>
          </nav>
        )}
      </header>
    </>
  );
}
