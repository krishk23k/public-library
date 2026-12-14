import { isDigital } from '../data/books.js';

// Label and disabled state for a book's primary button, given the patron's relationship to it.
export function primaryAction(book, state, { long = false } = {}) {
  if (state === 'borrowed') return { label: isDigital(book) ? 'Borrowed' : 'Checked out', disabled: true };
  if (state === 'hold') return { label: 'On hold', disabled: true };
  if (isDigital(book) && book.status === 'Available') {
    if (long) return { label: book.format === 'Audiobook' ? 'Borrow Audiobook' : 'Borrow eBook', disabled: false };
    return { label: book.format === 'Audiobook' ? 'Listen Now' : 'Read Now', disabled: false };
  }
  return { label: 'Place Hold', disabled: false };
}
