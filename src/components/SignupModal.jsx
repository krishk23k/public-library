import { useState } from 'react';
import { Check, ChevronLeft, PartyPopper, Library } from 'lucide-react';
import Modal from './Modal.jsx';
import { useLibrary } from '../state/LibraryContext.jsx';
import { branches } from '../data/library.js';

const steps = ['About you', 'Address', 'Account'];
const empty = { first: '', last: '', email: '', dob: '', street: '', city: '', zip: '', branch: 'Central Library', pin: '', pin2: '', newsletter: true, agree: false };

function validate(step, f) {
  const e = {};
  if (step === 0) {
    if (!f.first.trim()) e.first = 'Enter your first name.';
    if (!f.last.trim()) e.last = 'Enter your last name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.';
    if (!f.dob) e.dob = 'Enter your date of birth.';
  }
  if (step === 1) {
    if (!f.street.trim()) e.street = 'Enter your street address.';
    if (!f.city.trim()) e.city = 'Enter your city.';
    if (!/^\d{5}$/.test(f.zip)) e.zip = 'Enter a 5-digit ZIP code.';
  }
  if (step === 2) {
    if (!/^\d{4}$/.test(f.pin)) e.pin = 'Choose a 4-digit PIN.';
    if (f.pin2 !== f.pin) e.pin2 = 'PINs do not match.';
    if (!f.agree) e.agree = 'Please accept the card agreement.';
  }
  return e;
}

function Field({ id, label, error, className = '', ...props }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-950">{label}</label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`mt-1.5 w-full rounded-lg border px-3 py-2.5 focus:outline-none focus:ring-2 ${error ? 'border-coral-600 focus:ring-coral-600/30' : 'border-slate-300 focus:border-teal-600 focus:ring-teal-600/30'}`}
        {...props}
      />
      {error && <p id={`${id}-err`} className="mt-1 text-xs font-medium text-coral-700">{error}</p>}
    </div>
  );
}

export default function SignupModal() {
  const { modal, setModal, signIn } = useLibrary();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [cardNumber, setCardNumber] = useState('');

  const close = () => {
    setModal(null);
    setTimeout(() => {
      setStep(0);
      setForm(empty);
      setErrors({});
    }, 300);
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const next = (e) => {
    e.preventDefault();
    const errs = validate(step, form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (step === 2) {
      const digits = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join('');
      setCardNumber(`2 1094 ${digits.slice(0, 5)} ${digits.slice(5, 9)}`);
    }
    setStep((s) => s + 1);
  };

  const finish = () => {
    signIn({
      name: `${form.first.trim()} ${form.last.trim()}`,
      cardNumber,
      homeBranch: form.branch,
      borrowed: [],
      holds: [],
      lists: [{ id: 'want', name: 'Want to Read', bookIds: [] }],
    });
    setTimeout(() => {
      setStep(0);
      setForm(empty);
    }, 300);
  };

  return (
    <Modal open={modal === 'signup'} onClose={close} labelledBy="signup-title" size="max-w-xl">
      <div className="p-6 sm:p-8">
        {step < 3 ? (
          <form onSubmit={next} noValidate>
            <p className="text-xs font-bold uppercase tracking-wider text-coral-700">Free • Takes 2 minutes</p>
            <h2 id="signup-title" className="mt-1 font-display text-2xl font-extrabold text-navy-950">Get your Digital Library Pass</h2>
            <p className="mt-1 text-sm text-slate-600">Instant access to eBooks, audiobooks and holds. Visit any branch to upgrade to a full card.</p>

            <ol className="mt-6 flex items-center gap-2" aria-label="Progress">
              {steps.map((label, i) => (
                <li key={label} className="flex flex-1 items-center gap-2" aria-current={i === step ? 'step' : undefined}>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${i < step ? 'bg-teal-700 text-white' : i === step ? 'bg-navy-900 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    {i < step ? <Check className="size-4" aria-hidden="true" /> : i + 1}
                  </span>
                  <span className={`hidden text-sm font-semibold sm:inline ${i === step ? 'text-navy-950' : 'text-slate-600'}`}>{label}</span>
                  {i < steps.length - 1 && <span className={`h-0.5 flex-1 rounded ${i < step ? 'bg-teal-700' : 'bg-slate-200'}`} aria-hidden="true" />}
                </li>
              ))}
            </ol>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {step === 0 && (
                <>
                  <Field id="first" label="First name" value={form.first} onChange={set('first')} error={errors.first} autoComplete="given-name" />
                  <Field id="last" label="Last name" value={form.last} onChange={set('last')} error={errors.last} autoComplete="family-name" />
                  <Field id="email" label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} autoComplete="email" className="sm:col-span-2" />
                  <Field id="dob" label="Date of birth" type="date" value={form.dob} onChange={set('dob')} error={errors.dob} className="sm:col-span-2" />
                </>
              )}
              {step === 1 && (
                <>
                  <Field id="street" label="Street address" value={form.street} onChange={set('street')} error={errors.street} autoComplete="street-address" className="sm:col-span-2" />
                  <Field id="city" label="City" value={form.city} onChange={set('city')} error={errors.city} autoComplete="address-level2" />
                  <Field id="zip" label="ZIP code" inputMode="numeric" maxLength={5} value={form.zip} onChange={set('zip')} error={errors.zip} autoComplete="postal-code" />
                  <div className="sm:col-span-2">
                    <label htmlFor="branch" className="block text-sm font-semibold text-navy-950">Home branch</label>
                    <select id="branch" value={form.branch} onChange={set('branch')} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/30">
                      {branches.map((b) => <option key={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <Field id="pin" label="Create a 4-digit PIN" type="password" inputMode="numeric" maxLength={4} value={form.pin} onChange={set('pin')} error={errors.pin} />
                  <Field id="pin2" label="Confirm PIN" type="password" inputMode="numeric" maxLength={4} value={form.pin2} onChange={set('pin2')} error={errors.pin2} />
                  <label className="flex items-start gap-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700 sm:col-span-2">
                    <input type="checkbox" checked={form.newsletter} onChange={set('newsletter')} className="mt-0.5 size-4 accent-teal-700" />
                    Email me about new arrivals, events and the Winter Reading Challenge.
                  </label>
                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-3 text-sm text-slate-700">
                      <input type="checkbox" checked={form.agree} onChange={set('agree')} aria-invalid={!!errors.agree} className="mt-0.5 size-4 accent-teal-700" />
                      I agree to the library card agreement and privacy policy, and confirm I live, work or study in Cedar Valley.
                    </label>
                    {errors.agree && <p className="mt-1 text-xs font-medium text-coral-700">{errors.agree}</p>}
                  </div>
                </>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              {step > 0 ? (
                <button type="button" onClick={() => { setErrors({}); setStep((s) => s - 1); }} className="inline-flex items-center gap-1 rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-100">
                  <ChevronLeft className="size-4" aria-hidden="true" /> Back
                </button>
              ) : <span />}
              <button type="submit" className="rounded-xl bg-coral-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-coral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral-600">
                {step === 2 ? 'Create my pass' : 'Continue'}
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center">
            <PartyPopper className="mx-auto size-10 text-coral-600" aria-hidden="true" />
            <h2 id="signup-title" className="mt-3 font-display text-2xl font-extrabold text-navy-950">Welcome to the library, {form.first}!</h2>
            <p className="mt-1 text-sm text-slate-600">Your Digital Library Pass is active. A copy has been sent to {form.email}.</p>

            <div className="mx-auto mt-6 max-w-sm overflow-hidden rounded-2xl bg-linear-to-br from-navy-900 via-navy-800 to-teal-700 p-5 text-left text-white shadow-xl">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-display text-sm font-bold">
                  <Library className="size-5" aria-hidden="true" /> Cedar Valley Public Library
                </span>
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-navy-950">DIGITAL</span>
              </div>
              <p className="mt-6 text-xs uppercase tracking-wider text-white/70">Cardholder</p>
              <p className="font-display text-lg font-bold">{form.first} {form.last}</p>
              <div className="mt-4 rounded-lg bg-white p-2">
                <div className="flex h-10 items-stretch gap-px" aria-hidden="true">
                  {cardNumber.replace(/\s/g, '').split('').flatMap((d, i) => [
                    <span key={`a${i}`} className="bg-navy-950" style={{ flex: (Number(d) % 3) + 1 }} />,
                    <span key={`b${i}`} style={{ flex: (Number(d) % 2) + 1 }} />,
                  ])}
                </div>
                <p className="mt-1 text-center font-mono text-xs tracking-widest text-navy-950">{cardNumber}</p>
              </div>
              <p className="mt-3 text-xs text-white/80">Home branch: {form.branch}</p>
            </div>

            <button onClick={finish} className="mt-6 rounded-xl bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-800">
              Start borrowing
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
