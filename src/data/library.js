export const LIBRARY_NAME = 'Cedar Valley Public Library';

export const branches = [
  {
    id: 'central',
    name: 'Central Library',
    address: '102 N 3rd Street, Cedar Valley',
    phone: '(509) 555-0140',
    status: 'open',
    today: '9:00 AM – 8:00 PM',
    hours: [
      ['Mon–Thu', '9 AM – 8 PM'],
      ['Fri–Sat', '9 AM – 6 PM'],
      ['Sun', '12 PM – 5 PM'],
    ],
    amenities: ['Study rooms', 'Makerspace', 'Wi-Fi'],
  },
  {
    id: 'westside',
    name: 'Westside Branch',
    address: '4410 Summitview Avenue, Cedar Valley',
    phone: '(509) 555-0162',
    status: 'open',
    today: '10:00 AM – 6:00 PM',
    hours: [
      ['Mon–Fri', '10 AM – 6 PM'],
      ['Sat', '10 AM – 4 PM'],
      ['Sun', 'Closed'],
    ],
    amenities: ['Book club room', 'Wi-Fi'],
  },
  {
    id: 'riverside',
    name: 'Riverside Branch',
    address: '18 River Road, Union Gap',
    phone: '(509) 555-0177',
    status: 'limited',
    today: '12:00 PM – 5:00 PM',
    note: 'Reduced hours this week',
    hours: [
      ['Mon–Fri', '10 AM – 6 PM'],
      ['Sat', '10 AM – 2 PM'],
      ['Sun', 'Closed'],
    ],
    amenities: ['Children’s area', 'Wi-Fi'],
  },
  {
    id: 'northgate',
    name: 'Northgate Branch',
    address: '920 Fruitvale Boulevard, Selah',
    phone: '(509) 555-0189',
    status: 'closed',
    today: 'Closed for maintenance',
    note: 'Reopens Monday, Dec 21',
    hours: [
      ['Mon–Fri', '10 AM – 7 PM'],
      ['Sat', '10 AM – 5 PM'],
      ['Sun', 'Closed'],
    ],
    amenities: ['Computer lab', 'Wi-Fi'],
  },
];

export const events = [
  {
    id: 'e1',
    month: 'DEC',
    day: '17',
    weekday: 'Thu',
    time: '10:30 AM',
    title: 'Children’s Storytime: Winter Tales',
    branch: 'Riverside Branch',
    audience: 'Ages 2–5',
    color: 'coral',
  },
  {
    id: 'e2',
    month: 'DEC',
    day: '18',
    weekday: 'Fri',
    time: '4:00 PM',
    title: 'Intro to Python Coding Workshop',
    branch: 'Central Library',
    audience: 'Teens & Adults',
    color: 'teal',
  },
  {
    id: 'e3',
    month: 'DEC',
    day: '20',
    weekday: 'Sun',
    time: '2:00 PM',
    title: 'Winter Book Club: “James” by Percival Everett',
    branch: 'Westside Branch',
    audience: 'Adults',
    color: 'amber',
  },
  {
    id: 'e4',
    month: 'DEC',
    day: '22',
    weekday: 'Tue',
    time: '3:30 PM',
    title: 'Holiday Crafts & Cocoa for Teens',
    branch: 'Central Library',
    audience: 'Ages 12–18',
    color: 'navy',
  },
];

export const promos = [
  {
    id: 'p1',
    eyebrow: 'Dec 1 – Feb 28',
    title: 'Winter Reading Challenge',
    body: 'Read 5 books this winter and win prizes, from free coffee to a new e-reader. Every age can play.',
    cta: 'Join the Challenge',
    secondary: 'See prizes',
    action: 'signup',
    bg: 'bg-amber-50',
    blob: 'bg-amber-200/60',
    eyebrowCls: 'bg-amber-200 text-amber-900',
    covers: ['b13', 'b1', 'b7'],
    art: 'challenge',
  },
  {
    id: 'p2',
    eyebrow: 'Free with your library card',
    title: '24/7 Free Digital Library Access',
    body: 'Thousands of eBooks, audiobooks, magazines and movies. Borrow instantly on your phone, tablet or e-reader.',
    cta: 'Browse eBooks',
    secondary: 'How it works',
    action: 'digital',
    bg: 'bg-teal-50',
    blob: 'bg-teal-200/60',
    eyebrowCls: 'bg-teal-200 text-teal-900',
    covers: ['b11', 'b8', 'b16'],
    art: 'digital',
  },
  {
    id: 'p3',
    eyebrow: 'New at Central Library',
    title: 'Quiet Study Rooms, Now Bookable Online',
    body: 'Reserve a private room for up to 3 hours with whiteboards, screens and fast Wi-Fi. Perfect for finals week.',
    cta: 'Book a Room',
    secondary: 'Room details',
    action: 'services',
    bg: 'bg-coral-50',
    blob: 'bg-coral-100',
    eyebrowCls: 'bg-coral-100 text-coral-700',
    covers: ['b20', 'b19', 'b4'],
    art: 'room',
  },
];

export const services = [
  { id: 's1', title: 'Search Catalog', desc: 'Find books, movies & more', icon: 'Search', tone: 'teal', action: 'search' },
  { id: 's2', title: 'Get a Digital Pass', desc: 'Free card in 2 minutes', icon: 'IdCard', tone: 'coral', action: 'signup' },
  { id: 's3', title: 'eBooks & Audiobooks', desc: 'Borrow 24/7 from home', icon: 'Headphones', tone: 'navy', action: 'digital' },
  { id: 's4', title: 'Locations & Hours', desc: '4 branches near you', icon: 'MapPin', tone: 'amber', action: 'locations' },
  { id: 's5', title: 'Book a Study Room', desc: 'Quiet rooms, free Wi-Fi', icon: 'DoorOpen', tone: 'teal', action: 'room' },
  { id: 's6', title: 'Ask a Librarian', desc: 'Chat, call or email us', icon: 'MessagesSquare', tone: 'coral', action: 'ask' },
];

// Pages searched when the hero search is set to "Library Website".
export const sitePages = [
  { title: 'Get a Library Card', desc: 'Sign up for a free Digital Library Pass online.', target: 'signup' },
  { title: 'Locations & Hours', desc: 'Addresses, phone numbers and opening hours for every branch.', target: '#locations' },
  { title: 'Holiday Hours', desc: 'All branches close at 3 PM on Dec 24 and are closed Dec 25 and Jan 1.', target: '#locations' },
  { title: 'Events Calendar', desc: 'Storytimes, workshops, book clubs and more.', target: '#events' },
  { title: 'Book a Study Room', desc: 'Reserve a quiet study room at Central Library.', target: '#services' },
  { title: 'eBooks & Audiobooks', desc: 'Borrow digital titles 24/7 with your library card.', target: '#shelf-digital' },
  { title: 'Ask a Librarian', desc: 'Get research help by chat, phone or email.', target: '#services' },
  { title: 'Winter Reading Challenge', desc: 'Read 5 books by Feb 28 to win prizes.', target: '#top' },
  { title: 'Kids & Teens', desc: 'Storytimes, homework help and reading lists for young readers.', target: '#shelf-kids' },
  { title: 'Printing, Wi-Fi & Computers', desc: 'Free Wi-Fi at every branch; printing is 10¢ per page.', target: '#services' },
];

export const alert = {
  id: 'holiday-2026',
  title: 'Holiday hours',
  body: 'All branches close at 3 PM Dec 24 and are closed Dec 25 & Jan 1. Northgate Branch is closed for maintenance through Dec 20.',
};

// Signed-in demo patron. Book ids refer to src/data/books.js.
export const demoPatron = {
  name: 'Jordan Rivera',
  cardNumber: '2 1094 00381 7726',
  homeBranch: 'Central Library',
  borrowed: [
    { bookId: 'b8', due: 'Dec 29, 2026' },
    { bookId: 'b13', due: 'Jan 4, 2027' },
  ],
  holds: [{ bookId: 'b2', position: 6, pickup: 'Central Library' }],
  lists: [
    { id: 'want', name: 'Want to Read', bookIds: ['b1', 'b7', 'b11'] },
    { id: 'family', name: 'Family Read-Alouds', bookIds: ['b13', 'b15', 'b17'] },
  ],
};
