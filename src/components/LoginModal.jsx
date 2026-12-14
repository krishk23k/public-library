import { useState } from 'react';
import { Library, Info } from 'lucide-react';
import Modal from './Modal.jsx';
import { useLibrary } from '../state/LibraryContext.jsx';
import { demoPatron } from '../data/library.js';

export default function LoginModal() {
  const { modal, setModal, signIn } = useLibrary();
  const [card, setCard] = useState(demoPatron.cardNumber.replace(/\s/g, ''));
  const [pin, setPin] = useState('1234');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (card.replace(/\D/g, '').length < 10) return setError('Enter the 14-digit number on the back of your card.');
    if (!/^\d{4}$/.test(pin)) return setError('Your PIN is 4 digits.');
    setError('');
    signIn();
  };

  return (
    <Modal open={modal === 'login'} onClose={() => setModal(null)} labelledBy="login-title" size="max-w-md">
      <form onSubmit={submit} className="p-6 sm:p-8" noValidate>
        <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-navy-900 to-teal-700 text-white">
          <Library className="size-6" aria-hidden="true" />
        </span>
        <h2 id="login-title" className="mt-4 font-display text-2xl font-extrabold text-navy-950">Sign in to My Account</h2>
        <p className="mt-1 text-sm text-slate-600">Manage checkouts, holds and reading lists.</p>

        <div className="mt-4 flex gap-2 rounded-lg bg-teal-50 p-3 text-xs text-teal-900">
          <Info className="size-4 shrink-0" aria-hidden="true" />
          Demo mode: the fields are pre-filled. Just press Sign In.
        </div>

        <label htmlFor="card" className="mt-5 block text-sm font-semibold text-navy-950">Library card number</label>
        <input id="card" inputMode="numeric" value={card} onChange={(e) => setCard(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/30" />
        <label htmlFor="pin" className="mt-4 block text-sm font-semibold text-navy-950">PIN</label>
        <input id="pin" type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/30" />
        {error && <p role="alert" className="mt-3 text-sm font-medium text-coral-700">{error}</p>}

        <button type="submit" className="mt-6 w-full rounded-xl bg-navy-900 px-4 py-3 font-semibold text-white transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900">
          Sign In
        </button>
        <p className="mt-4 text-center text-sm text-slate-600">
          No card yet?{' '}
          <button type="button" onClick={() => setModal('signup')} className="font-semibold text-coral-700 hover:underline">
            Get a free Digital Library Pass
          </button>
        </p>
      </form>
    </Modal>
  );
}
