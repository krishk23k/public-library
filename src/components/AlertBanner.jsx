import { useState } from 'react';
import { TriangleAlert, X } from 'lucide-react';
import { alert } from '../data/library.js';

export default function AlertBanner() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div role="region" aria-label="Service alert" className="border-b border-amber-200 bg-amber-50">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <TriangleAlert className="size-4 shrink-0 text-amber-700" aria-hidden="true" />
        <p className="min-w-0 flex-1 text-sm text-amber-950 lg:truncate">
          <strong className="font-semibold">{alert.title}: </strong>
          {alert.body}{' '}
          <a href="#locations" className="font-semibold text-amber-900 underline underline-offset-2 hover:text-navy-900">
            See all hours
          </a>
        </p>
        <button onClick={() => setOpen(false)} aria-label="Dismiss alert" className="rounded-md p-1 text-amber-900 hover:bg-amber-100">
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
