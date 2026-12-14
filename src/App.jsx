import { useMemo, useRef, useState } from 'react';
import { books, shelves, matchesChip, matchesQuery } from './data/books.js';
import { sitePages } from './data/library.js';
import { useLibrary } from './state/LibraryContext.jsx';
import Header from './components/Header.jsx';
import AlertBanner from './components/AlertBanner.jsx';
import CategoryStrip from './components/CategoryStrip.jsx';
import SearchResults from './components/SearchResults.jsx';
import PromoSlider from './components/PromoSlider.jsx';
import EventsWidget from './components/EventsWidget.jsx';
import ServiceGrid from './components/ServiceGrid.jsx';
import BookCarousel from './components/BookCarousel.jsx';
import BranchDirectory from './components/BranchDirectory.jsx';
import Footer from './components/Footer.jsx';
import BookModal from './components/BookModal.jsx';
import LoginModal from './components/LoginModal.jsx';
import SignupModal from './components/SignupModal.jsx';
import AccountDrawer from './components/AccountDrawer.jsx';
import Toasts from './components/Toasts.jsx';

const scrollTo = (selector) => document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export default function App() {
  const { setModal, notify, requireAccount } = useLibrary();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('catalog');
  const [chip, setChip] = useState('All');
  const searchRef = useRef(null);

  const searchActive = query.trim() !== '' || (scope === 'catalog' && chip !== 'All');

  const results = useMemo(() => {
    if (scope === 'website') {
      const q = query.trim().toLowerCase();
      return sitePages.filter((p) => `${p.title} ${p.desc}`.toLowerCase().includes(q));
    }
    return books.filter((b) => matchesChip(b, chip) && matchesQuery(b, query));
  }, [scope, query, chip]);

  const submitSearch = (e) => {
    e.preventDefault();
    setTimeout(() => scrollTo('#search-results'), 0);
  };

  const pickChip = (c) => {
    setScope('catalog');
    setChip(c);
  };

  const clearSearch = () => {
    setQuery('');
    setChip('All');
  };

  const handleAction = (action) => {
    switch (action) {
      case 'signup':
        return setModal('signup');
      case 'search':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setScope('catalog');
        return setTimeout(() => searchRef.current?.focus({ preventScroll: true }), 300);
      case 'digital':
        return scrollTo('#shelf-digital');
      case 'locations':
        return scrollTo('#locations');
      case 'services':
      case 'room':
        return requireAccount((p) =>
          notify(`Study Room 2B at Central Library is reserved for ${p.name.split(' ')[0]}, tomorrow 2–4 PM.`)
        );
      case 'ask':
        return notify('A librarian will reply within one business hour. For immediate help call (509) 555-0140.', 'info');
      default:
        return undefined;
    }
  };

  const openSitePage = (page) => {
    if (page.target === 'signup') return setModal('signup');
    clearSearch();
    setTimeout(() => scrollTo(page.target), 50);
  };

  return (
    <div id="top" className="min-h-screen">
      <Header query={query} setQuery={setQuery} scope={scope} setScope={setScope} inputRef={searchRef} onSubmit={submitSearch} />
      <AlertBanner />

      <main id="main">
        <CategoryStrip chip={scope === 'catalog' ? chip : null} setChip={pickChip} />

        {searchActive && (
          <SearchResults scope={scope} query={query.trim()} chip={scope === 'catalog' ? chip : 'All'} results={results} onClear={clearSearch} onSitePage={openSitePage} />
        )}

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 pt-6 lg:grid-cols-[65fr_35fr]">
            <PromoSlider onAction={handleAction} />
            <EventsWidget />
          </div>

          <ServiceGrid onAction={handleAction} />

          <div id="catalog" className="border-t border-slate-200 pt-4">
            {shelves.map((s) => (
              <BookCarousel key={s.id} id={`shelf-${s.id}`} title={s.title} subtitle={s.subtitle} books={books.filter((b) => b.shelf === s.id)} />
            ))}
          </div>

          <BranchDirectory />
        </div>
      </main>

      <Footer />

      <BookModal />
      <LoginModal />
      <SignupModal />
      <AccountDrawer />
      <Toasts />
    </div>
  );
}
