import { BookOpen, Headphones, Tablet } from 'lucide-react';

const formatIcon = { Physical: BookOpen, eBook: Tablet, Audiobook: Headphones };

// Generated cover art so the prototype needs no external images.
const sizes = {
  xs: { pad: 'p-1.5', icon: 'hidden', title: 'text-[8px]', author: 'hidden' },
  md: { pad: 'p-3', icon: 'size-4', title: 'text-sm', author: 'text-[10px]' },
  lg: { pad: 'p-4', icon: 'size-6', title: 'text-2xl', author: 'text-xs' },
};

export default function BookCover({ book, className = '', size = 'md' }) {
  const s = sizes[size];
  const [from, to] = book.cover;
  const Icon = formatIcon[book.format];
  return (
    <div
      className={`relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-lg ${s.pad} text-white shadow-md ${className}`}
      style={{ backgroundImage: `linear-gradient(155deg, ${from} 0%, ${to} 100%)` }}
      aria-hidden="true"
    >
      <div className="absolute inset-y-0 left-0 w-2 bg-black/20" />
      <div className="absolute -right-8 -top-8 size-28 rounded-full bg-white/10" />
      <div className="absolute -bottom-10 -left-6 size-32 rounded-full bg-black/10" />
      <Icon className={`relative self-end opacity-80 ${s.icon}`} />
      <div className="relative pl-1">
        <p className={`font-display font-extrabold leading-tight drop-shadow ${s.title} line-clamp-4`}>
          {book.title}
        </p>
        <p className={`mt-1 font-medium uppercase tracking-wide text-white/85 ${s.author} line-clamp-1`}>
          {book.author}
        </p>
      </div>
    </div>
  );
}
