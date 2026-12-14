import { Search, IdCard, Headphones, MapPin, DoorOpen, MessagesSquare } from 'lucide-react';
import { services } from '../data/library.js';

const icons = { Search, IdCard, Headphones, MapPin, DoorOpen, MessagesSquare };
const tones = {
  teal: 'bg-teal-50 text-teal-700 group-hover:bg-teal-700 group-hover:text-white',
  coral: 'bg-coral-50 text-coral-600 group-hover:bg-coral-600 group-hover:text-white',
  navy: 'bg-navy-50 text-navy-800 group-hover:bg-navy-900 group-hover:text-white',
  amber: 'bg-amber-50 text-amber-700 group-hover:bg-amber-400 group-hover:text-navy-950',
};

export default function ServiceGrid({ onAction }) {
  return (
    <section id="services" aria-labelledby="services-title" className="py-6">
      <h2 id="services-title" className="sr-only">Quick access services</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {services.map((s) => {
          const Icon = icons[s.icon];
          return (
            <button
              key={s.id}
              onClick={() => onAction(s.action)}
              className="group flex items-center gap-3 rounded-xl bg-white p-3 text-left shadow-sm ring-1 ring-slate-200/70 transition hover:shadow-md hover:ring-navy-900/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
            >
              <span className={`grid size-10 shrink-0 place-items-center rounded-lg transition ${tones[s.tone]}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block font-display text-sm font-bold text-navy-950">{s.title}</span>
                <span className="mt-0.5 block text-xs text-slate-600">{s.desc}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
