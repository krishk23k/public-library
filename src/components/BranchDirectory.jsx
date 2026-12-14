import { useState } from 'react';
import { MapPin, Phone, Clock, ChevronDown, Navigation } from 'lucide-react';
import { branches } from '../data/library.js';

const statusStyle = {
  open: ['Open now', 'bg-emerald-100 text-emerald-800', 'bg-emerald-600'],
  limited: ['Limited hours', 'bg-amber-100 text-amber-800', 'bg-amber-600'],
  closed: ['Closed', 'bg-rose-100 text-rose-800', 'bg-rose-600'],
};

export default function BranchDirectory() {
  const [expanded, setExpanded] = useState('central');
  return (
    <section id="locations" aria-labelledby="locations-title" className="py-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="locations-title" className="font-display text-xl font-bold text-navy-950 sm:text-2xl">Branch Hours & Locations</h2>
          <p className="mt-1 text-sm text-slate-600">Today’s status for every Cedar Valley branch. Book drops are open 24/7.</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {branches.map((b) => {
          const [label, pill, dot] = statusStyle[b.status];
          const isOpen = expanded === b.id;
          return (
            <article key={b.id} className="flex flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-bold text-navy-950">{b.name}</h3>
                <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${pill}`}>
                  <span className={`size-1.5 rounded-full ${dot}`} aria-hidden="true" />
                  {label}
                </span>
              </div>
              <p className="mt-3 flex items-start gap-2 text-sm text-slate-700">
                <Clock className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
                <span>
                  <span className="font-semibold">Today:</span> {b.today}
                  {b.note && <span className="block text-xs text-slate-600">{b.note}</span>}
                </span>
              </p>
              <p className="mt-2 flex items-start gap-2 text-sm text-slate-700">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
                {b.address}
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                <Phone className="size-4 shrink-0 text-teal-700" aria-hidden="true" />
                <a href={`tel:${b.phone.replace(/\D/g, '')}`} className="hover:text-teal-800 hover:underline">{b.phone}</a>
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {b.amenities.map((a) => (
                  <span key={a} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">{a}</span>
                ))}
              </div>
              <button
                onClick={() => setExpanded(isOpen ? null : b.id)}
                aria-expanded={isOpen}
                className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-teal-800 hover:underline"
              >
                Weekly hours <ChevronDown className={`size-4 transition ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {isOpen && (
                <dl className="mt-2 space-y-1 rounded-lg bg-slate-50 p-3 text-sm">
                  {b.hours.map(([d, h]) => (
                    <div key={d} className="flex justify-between">
                      <dt className="text-slate-600">{d}</dt>
                      <dd className="font-medium text-navy-950">{h}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="mt-auto pt-4">
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(b.address)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-navy-50"
              >
                <Navigation className="size-4" aria-hidden="true" /> Directions
              </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
