import { Library, Mail, Phone } from 'lucide-react';

const cols = [
  ['Explore', ['Browse Catalog', 'eBooks & Audio', 'New Arrivals', 'Reading Lists']],
  ['Services', ['Get a Library Card', 'Book a Study Room', 'Printing & Wi-Fi', 'Interlibrary Loan']],
  ['About', ['Locations & Hours', 'Events Calendar', 'Careers', 'Support the Library']],
];

export default function Footer() {
  return (
    <footer className="mt-8 bg-navy-950 text-navy-100">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
            <Library className="size-5 text-amber-400" aria-hidden="true" /> Cedar Valley Public Library
          </p>
          <p className="mt-3 max-w-xs text-sm text-navy-100/80">Free and open to everyone. Four branches, one digital library, available 24/7.</p>
          <p className="mt-4 flex items-center gap-2 text-sm"><Phone className="size-4" aria-hidden="true" /> (509) 555-0140</p>
          <p className="mt-1 flex items-center gap-2 text-sm"><Mail className="size-4" aria-hidden="true" /> ask@cedarvalley.example</p>
        </div>
        {cols.map(([title, links]) => (
          <div key={title}>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">{title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {links.map((l) => (
                <li key={l}><a href="#top" className="text-navy-100/80 hover:text-white hover:underline">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-navy-100/70">
        © 2026 Cedar Valley Public Library · Prototype with sample data · Accessibility · Privacy
      </div>
    </footer>
  );
}
