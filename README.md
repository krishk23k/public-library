# Cedar Valley Public Library

A responsive public library web app prototype built with React, Tailwind CSS and Lucide icons. It runs on static mock data, so it works as a demo with no backend.

## Features

- Header search that switches between the **Book Catalog** and the **Library Website**, plus format filters (Books, eBooks, Audiobooks, Kids, Academic)
- Promo banner slider and an Upcoming Events widget
- Quick-access service tiles
- Book carousels with format badges, availability pills, and Place Hold / Read Now actions
- Book detail modal with ISBN, branch availability and save-to-list
- Multi-step Digital Library Pass sign-up
- My Account drawer with checkouts (renew/return), holds (cancel) and reading lists
- Dismissible service alert and branch hours directory

## Run locally

```bash
npm install
npm run dev
```

Build for production with `npm run build` (output in `dist/`).

## Where things live

- `src/data/books.js`: mock catalog (20 titles)
- `src/data/library.js`: branches, events, promos, services, demo patron
- `src/state/LibraryContext.jsx`: account, holds and modal state
- `src/components/`: UI components

All data is sample data. ISBNs, copy counts and phone numbers are illustrative.
