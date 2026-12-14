import { BookOpen, Headphones, Tablet } from 'lucide-react';

const formatStyles = {
  Physical: { cls: 'bg-navy-50 text-navy-800 ring-navy-100', Icon: BookOpen },
  eBook: { cls: 'bg-teal-50 text-teal-800 ring-teal-100', Icon: Tablet },
  Audiobook: { cls: 'bg-violet-50 text-violet-800 ring-violet-100', Icon: Headphones },
};

export function FormatBadge({ format }) {
  const { cls, Icon } = formatStyles[format];
  return (
    <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold ring-1 ${cls}`}>
      <Icon className="size-3" aria-hidden="true" />
      {format}
    </span>
  );
}

export function StatusPill({ status }) {
  const available = status === 'Available';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
        available ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
      }`}
    >
      <span className={`size-1.5 rounded-full ${available ? 'bg-emerald-600' : 'bg-amber-600'}`} aria-hidden="true" />
      {status}
    </span>
  );
}
