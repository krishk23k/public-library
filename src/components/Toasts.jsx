import { CheckCircle2, Info } from 'lucide-react';
import { useLibrary } from '../state/LibraryContext.jsx';

export default function Toasts() {
  const { toasts } = useLibrary();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto flex max-w-md items-start gap-2.5 rounded-xl bg-navy-950 px-4 py-3 text-sm text-white shadow-2xl animate-pop-in">
          {t.tone === 'success' ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 size-4 shrink-0 text-sky-300" aria-hidden="true" />
          )}
          {t.message}
        </div>
      ))}
    </div>
  );
}
