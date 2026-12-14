import { CalendarDays, Clock, MapPin, ArrowRight } from 'lucide-react';
import { events } from '../data/library.js';
import { useLibrary } from '../state/LibraryContext.jsx';

const badgeTone = {
  coral: 'bg-coral-50 text-coral-700 ring-coral-100',
  teal: 'bg-teal-50 text-teal-800 ring-teal-100',
  amber: 'bg-amber-50 text-amber-800 ring-amber-100',
  navy: 'bg-navy-50 text-navy-800 ring-navy-100',
};

export default function EventsWidget() {
  const { notify } = useLibrary();
  return (
    <section id="events" aria-labelledby="events-title" className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-sm sm:p-5 ring-1 ring-slate-200">
      <div className="flex items-center justify-between">
        <h2 id="events-title" className="flex items-center gap-2 font-display text-lg font-bold text-navy-950">
          <CalendarDays className="size-5 text-coral-600" aria-hidden="true" />
          Upcoming Events
        </h2>
        <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-800">This week</span>
      </div>
      <ul className="mt-3 flex-1 divide-y divide-slate-100">
        {events.map((e) => (
          <li key={e.id}>
            <button
              onClick={() => notify(`You’re registered for “${e.title}”. A reminder will be sent the day before.`)}
              className="group flex w-full items-center gap-3 rounded-lg px-1 py-2.5 text-left transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-teal-600"
              aria-label={`Register for ${e.title}, ${e.weekday} ${e.month} ${e.day} at ${e.time}, ${e.branch}`}
            >
              <div className={`flex w-12 shrink-0 flex-col items-center justify-center rounded-lg py-1.5 ring-1 ${badgeTone[e.color]}`}>
                <span className="text-[10px] font-bold tracking-wider">{e.month}</span>
                <span className="font-display text-lg font-extrabold leading-none">{e.day}</span>
              </div>
              <div className="min-w-0">
                <p className="line-clamp-1 text-sm font-semibold leading-snug text-navy-950 group-hover:text-teal-800">{e.title}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" aria-hidden="true" /> {e.weekday} {e.time}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3" aria-hidden="true" /> {e.branch}
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">{e.audience}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
      <a href="#events" onClick={(ev) => { ev.preventDefault(); notify('The full calendar opens in the live site. 42 events this month.', 'info'); }} className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-50 px-4 py-2 text-sm font-semibold text-navy-900 transition hover:bg-navy-100">
        View Full Calendar <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </section>
  );
}
