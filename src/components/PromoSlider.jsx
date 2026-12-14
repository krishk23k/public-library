import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Trophy, Headphones, CalendarCheck } from 'lucide-react';
import { promos } from '../data/library.js';
import { getBook } from '../state/LibraryContext.jsx';
import BookCover from './BookCover.jsx';

const chips = {
  challenge: { Icon: Trophy, label: '3 of 5 read', cls: 'text-amber-600' },
  digital: { Icon: Headphones, label: 'Borrow instantly', cls: 'text-teal-700' },
  room: { Icon: CalendarCheck, label: 'Room 2B · 2–4 PM', cls: 'text-coral-600' },
};

function CoverFan({ ids, art }) {
  const [left, center, right] = ids.map(getBook);
  const { Icon, label, cls } = chips[art];
  return (
    <div className="relative h-48 w-60" aria-hidden="true">
      <div className="absolute left-0 top-6 w-26 -rotate-12">
        <BookCover book={left} className="shadow-xl" />
      </div>
      <div className="absolute right-0 top-6 w-26 rotate-12">
        <BookCover book={right} className="shadow-xl" />
      </div>
      <div className="absolute left-1/2 top-0 z-10 w-30 -translate-x-1/2">
        <BookCover book={center} className="shadow-2xl" />
      </div>
      <div className="absolute -bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-950 shadow-lg ring-1 ring-slate-200">
        <Icon className={`size-4 ${cls}`} />
        {label}
      </div>
    </div>
  );
}

export default function PromoSlider({ onAction }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i) => setIndex((i + promos.length) % promos.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % promos.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Library highlights"
      className="relative h-full min-h-[300px] overflow-hidden rounded-2xl ring-1 ring-slate-200/70"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      <div className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${index * 100}%)` }}>
      {promos.map((p, i) => (
        <div
          key={p.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${promos.length}: ${p.title}`}
          aria-hidden={i !== index}
          inert={i !== index}
          className={`relative flex h-full w-full shrink-0 items-center overflow-hidden ${p.bg}`}
        >
          <div className={`pointer-events-none absolute -right-20 -top-20 size-80 rounded-full ${p.blob}`} />
          <div className={`pointer-events-none absolute -bottom-28 right-40 size-56 rounded-full ${p.blob} opacity-60`} />
          <div className="relative grid w-full items-center gap-6 px-6 pb-14 pt-7 sm:px-9 md:grid-cols-[1fr_auto]">
            <div className="max-w-md">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${p.eyebrowCls}`}>
                {p.eyebrow}
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight text-navy-950 sm:text-3xl">{p.title}</h2>
              <p className="mt-2 text-sm text-slate-700 sm:text-base">{p.body}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => onAction(p.action)}
                  className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
                >
                  {p.cta}
                </button>
                <button
                  onClick={() => onAction(p.action)}
                  className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 ring-1 ring-slate-300 transition hover:ring-navy-900 focus-visible:outline-2 focus-visible:outline-navy-900"
                >
                  {p.secondary}
                </button>
              </div>
            </div>
            <div className="hidden justify-self-center md:block">
              <CoverFan ids={p.covers} art={p.art} />
            </div>
          </div>
        </div>
      ))}
      </div>

      <div className="absolute bottom-5 left-6 flex items-center gap-2 sm:left-9">
        {promos.map((p, i) => (
          <button
            key={p.id}
            onClick={() => go(i)}
            aria-label={`Show slide ${i + 1}: ${p.title}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-navy-900' : 'w-2 bg-navy-900/25 hover:bg-navy-900/50'}`}
          />
        ))}
      </div>
      <div className="absolute bottom-3 right-4 flex gap-1.5">
        {[
          [() => setPaused((v) => !v), paused ? 'Play slideshow' : 'Pause slideshow', paused ? Play : Pause],
          [() => go(index - 1), 'Previous slide', ChevronLeft],
          [() => go(index + 1), 'Next slide', ChevronRight],
        ].map(([fn, label, Icon]) => (
          <button key={label} onClick={fn} aria-label={label} className="rounded-full bg-white p-1.5 text-navy-900 shadow-sm ring-1 ring-slate-200 hover:bg-navy-900 hover:text-white">
            <Icon className="size-4" />
          </button>
        ))}
      </div>
    </section>
  );
}
