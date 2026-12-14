// Static mock catalog. ISBNs and branch copy counts are illustrative only.
// shelf: which homepage carousel the title appears in (null = search-only).
// tags drive the quick filter chips: format chips match `format`, the rest match `tags`.

export const books = [
  {
    id: 'b1',
    title: 'The Women',
    author: 'Kristin Hannah',
    year: 2024,
    format: 'Physical',
    status: 'Available',
    genre: 'Historical Fiction',
    tags: ['Books'],
    shelf: 'trending',
    isbn: '978-1-250-17863-1',
    length: '480 pages',
    cover: ['#7c2d12', '#ea580c'],
    summary:
      'A young nursing student follows her brother to Vietnam in 1965 and returns home to a country that refuses to acknowledge the women who served. A sweeping story of friendship, courage and the cost of war.',
    branches: [
      { name: 'Central Library', copies: 4, available: 2 },
      { name: 'Westside Branch', copies: 2, available: 1 },
      { name: 'Riverside Branch', copies: 2, available: 0 },
    ],
  },
  {
    id: 'b2',
    title: 'James',
    author: 'Percival Everett',
    year: 2024,
    format: 'Physical',
    status: 'Waitlist',
    holds: 23,
    genre: 'Literary Fiction',
    tags: ['Books'],
    shelf: 'trending',
    isbn: '978-0-385-55036-9',
    length: '320 pages',
    cover: ['#1e293b', '#475569'],
    summary:
      'A brilliant reimagining of Adventures of Huckleberry Finn told from the point of view of Jim, the enslaved man who joins Huck on the Mississippi. Winner of the Pulitzer Prize for Fiction.',
    branches: [
      { name: 'Central Library', copies: 5, available: 0 },
      { name: 'Westside Branch', copies: 3, available: 0 },
      { name: 'Northgate Branch', copies: 2, available: 0 },
    ],
  },
  {
    id: 'b3',
    title: 'Intermezzo',
    author: 'Sally Rooney',
    year: 2024,
    format: 'Physical',
    status: 'Waitlist',
    holds: 11,
    genre: 'Literary Fiction',
    tags: ['Books'],
    shelf: 'trending',
    isbn: '978-0-374-60263-1',
    length: '448 pages',
    cover: ['#065f46', '#10b981'],
    summary:
      'Two brothers, grieving their father in very different ways, navigate love, chess and the difficulty of connection in contemporary Dublin.',
    branches: [
      { name: 'Central Library', copies: 3, available: 0 },
      { name: 'Riverside Branch', copies: 1, available: 0 },
    ],
  },
  {
    id: 'b4',
    title: 'The Anxious Generation',
    author: 'Jonathan Haidt',
    year: 2024,
    format: 'Physical',
    status: 'Available',
    genre: 'Social Science',
    tags: ['Books', 'Academic'],
    shelf: 'trending',
    isbn: '978-0-593-65503-0',
    length: '400 pages',
    cover: ['#0f766e', '#2dd4bf'],
    summary:
      'A social psychologist examines how the shift from play-based to phone-based childhood has reshaped adolescent mental health, and proposes practical reforms for families and schools.',
    branches: [
      { name: 'Central Library', copies: 3, available: 1 },
      { name: 'Westside Branch', copies: 2, available: 2 },
    ],
  },
  {
    id: 'b5',
    title: 'Fourth Wing',
    author: 'Rebecca Yarros',
    year: 2023,
    format: 'eBook',
    status: 'Waitlist',
    holds: 41,
    genre: 'Fantasy',
    tags: [],
    shelf: 'trending',
    isbn: '978-1-649-37404-2',
    length: '528 pages',
    cover: ['#450a0a', '#b91c1c'],
    summary:
      'Twenty-year-old Violet Sorrengail is forced into the brutal war college for dragon riders, where the only way out is to graduate or die.',
    branches: [{ name: 'Digital Collection', copies: 12, available: 0 }],
  },
  {
    id: 'b6',
    title: 'Lessons in Chemistry',
    author: 'Bonnie Garmus',
    year: 2022,
    format: 'Physical',
    status: 'Available',
    genre: 'Fiction',
    tags: ['Books'],
    shelf: 'trending',
    isbn: '978-0-385-54734-5',
    length: '400 pages',
    cover: ['#9d174d', '#f472b6'],
    summary:
      'In 1960s California, chemist Elizabeth Zott becomes the unlikely star of a TV cooking show and teaches a nation of housewives to question the status quo.',
    branches: [
      { name: 'Central Library', copies: 2, available: 1 },
      { name: 'Northgate Branch', copies: 2, available: 1 },
    ],
  },
  {
    id: 'b7',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    year: 2021,
    format: 'Audiobook',
    status: 'Available',
    genre: 'Science Fiction',
    tags: [],
    shelf: 'digital',
    isbn: '978-0-593-39515-8',
    length: '16 hr 10 min',
    cover: ['#1e3a8a', '#3b82f6'],
    summary:
      'A lone astronaut wakes up on a spaceship with no memory of how he got there and slowly realizes the fate of humanity depends on him. Narrated by Ray Porter.',
    branches: [{ name: 'Digital Collection', copies: 8, available: 3 }],
  },
  {
    id: 'b8',
    title: 'Atomic Habits',
    author: 'James Clear',
    year: 2018,
    format: 'eBook',
    status: 'Available',
    genre: 'Self-Help',
    tags: [],
    shelf: 'digital',
    isbn: '978-0-735-21130-0',
    length: '320 pages',
    cover: ['#854d0e', '#facc15'],
    summary:
      'A practical framework for building good habits and breaking bad ones, built on the idea that small, consistent changes compound into remarkable results.',
    branches: [{ name: 'Digital Collection', copies: 15, available: 4 }],
  },
  {
    id: 'b9',
    title: 'Tomorrow, and Tomorrow, and Tomorrow',
    author: 'Gabrielle Zevin',
    year: 2022,
    format: 'eBook',
    status: 'Waitlist',
    holds: 9,
    genre: 'Literary Fiction',
    tags: [],
    shelf: 'digital',
    isbn: '978-0-593-32120-1',
    length: '416 pages',
    cover: ['#4c1d95', '#a78bfa'],
    summary:
      'Two friends become creative partners in the world of video game design, and over thirty years their collaboration tests the limits of love, ambition and identity.',
    branches: [{ name: 'Digital Collection', copies: 6, available: 0 }],
  },
  {
    id: 'b10',
    title: 'Educated',
    author: 'Tara Westover',
    year: 2018,
    format: 'Audiobook',
    status: 'Available',
    genre: 'Memoir',
    tags: [],
    shelf: 'digital',
    isbn: '978-0-399-59050-4',
    length: '12 hr 10 min',
    cover: ['#3f6212', '#a3e635'],
    summary:
      'Raised by survivalists in the mountains of Idaho with no formal schooling, Tara Westover taught herself enough to enter college and eventually earned a PhD from Cambridge.',
    branches: [{ name: 'Digital Collection', copies: 5, available: 2 }],
  },
  {
    id: 'b11',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    year: 2015,
    format: 'eBook',
    status: 'Available',
    genre: 'History',
    tags: ['Academic'],
    shelf: 'digital',
    isbn: '978-0-062-31609-7',
    length: '464 pages',
    cover: ['#78350f', '#d97706'],
    summary:
      'A brief history of humankind, from the Stone Age to the twenty-first century, exploring how biology and history have defined who we are.',
    branches: [{ name: 'Digital Collection', copies: 10, available: 6 }],
  },
  {
    id: 'b12',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    year: 2020,
    format: 'Audiobook',
    status: 'Waitlist',
    holds: 7,
    genre: 'Fiction',
    tags: [],
    shelf: 'digital',
    isbn: '978-0-525-55948-1',
    length: '8 hr 50 min',
    cover: ['#0c4a6e', '#38bdf8'],
    summary:
      'Between life and death there is a library, and every book offers the chance to try a life you could have lived. What would you do differently?',
    branches: [{ name: 'Digital Collection', copies: 4, available: 0 }],
  },
  {
    id: 'b13',
    title: 'The Wild Robot',
    author: 'Peter Brown',
    year: 2016,
    format: 'Physical',
    status: 'Available',
    genre: 'Children’s Fiction',
    tags: ['Books', 'Kids'],
    shelf: 'kids',
    isbn: '978-0-316-38199-4',
    length: '288 pages',
    cover: ['#166534', '#4ade80'],
    summary:
      'When robot Roz opens her eyes for the first time, she discovers she is alone on a remote, wild island. She must learn to survive and win the trust of the island’s animals. Ages 8–12.',
    branches: [
      { name: 'Central Library', copies: 4, available: 3 },
      { name: 'Riverside Branch', copies: 3, available: 2 },
      { name: 'Northgate Branch', copies: 2, available: 1 },
    ],
  },
  {
    id: 'b14',
    title: 'Dog Man: Big Jim Begins',
    author: 'Dav Pilkey',
    year: 2024,
    format: 'Physical',
    status: 'Waitlist',
    holds: 15,
    genre: 'Graphic Novel',
    tags: ['Books', 'Kids'],
    shelf: 'kids',
    isbn: '978-1-338-89609-0',
    length: '240 pages',
    cover: ['#1d4ed8', '#fbbf24'],
    summary:
      'The thirteenth Dog Man adventure dives into the backstory of Big Jim, with Pilkey’s trademark humor, flip-o-ramas and heart. Ages 7–10.',
    branches: [
      { name: 'Central Library', copies: 6, available: 0 },
      { name: 'Riverside Branch', copies: 4, available: 0 },
    ],
  },
  {
    id: 'b15',
    title: 'Wonder',
    author: 'R. J. Palacio',
    year: 2012,
    format: 'eBook',
    status: 'Available',
    genre: 'Children’s Fiction',
    tags: ['Kids'],
    shelf: 'kids',
    isbn: '978-0-375-89988-1',
    length: '320 pages',
    cover: ['#0369a1', '#7dd3fc'],
    summary:
      'August Pullman was born with a facial difference that kept him out of mainstream school, until now. A story about kindness, courage and seeing beyond appearances. Ages 8–12.',
    branches: [{ name: 'Digital Collection', copies: 8, available: 5 }],
  },
  {
    id: 'b16',
    title: 'Harry Potter and the Sorcerer’s Stone',
    author: 'J. K. Rowling',
    year: 1998,
    format: 'Audiobook',
    status: 'Available',
    genre: 'Fantasy',
    tags: ['Kids'],
    shelf: 'kids',
    isbn: '978-0-807-28195-1',
    length: '8 hr 18 min',
    cover: ['#7f1d1d', '#f59e0b'],
    summary:
      'Harry Potter learns on his eleventh birthday that he is a wizard and is invited to attend Hogwarts School of Witchcraft and Wizardry. Narrated by Jim Dale.',
    branches: [{ name: 'Digital Collection', copies: 10, available: 1 }],
  },
  {
    id: 'b17',
    title: 'The Very Hungry Caterpillar',
    author: 'Eric Carle',
    year: 1969,
    format: 'Physical',
    status: 'Available',
    genre: 'Picture Book',
    tags: ['Books', 'Kids'],
    shelf: 'kids',
    isbn: '978-0-399-22690-8',
    length: '26 pages',
    cover: ['#15803d', '#f87171'],
    summary:
      'A beloved picture book that follows a tiny caterpillar as it eats its way through a week of food before becoming a beautiful butterfly. Ages 1–5.',
    branches: [
      { name: 'Central Library', copies: 5, available: 4 },
      { name: 'Westside Branch', copies: 3, available: 3 },
      { name: 'Riverside Branch', copies: 3, available: 2 },
    ],
  },
  {
    id: 'b18',
    title: 'The Lightning Thief',
    author: 'Rick Riordan',
    year: 2005,
    format: 'eBook',
    status: 'Waitlist',
    holds: 4,
    genre: 'Fantasy',
    tags: ['Kids'],
    shelf: 'kids',
    isbn: '978-1-423-10368-9',
    length: '384 pages',
    cover: ['#164e63', '#22d3ee'],
    summary:
      'Twelve-year-old Percy Jackson discovers he is the son of a Greek god and sets out on a quest across the United States to prevent a war among the gods. Ages 9–12.',
    branches: [{ name: 'Digital Collection', copies: 5, available: 0 }],
  },
  {
    id: 'b19',
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    year: 1988,
    format: 'Physical',
    status: 'Available',
    genre: 'Science',
    tags: ['Books', 'Academic'],
    shelf: null,
    isbn: '978-0-553-38016-3',
    length: '212 pages',
    cover: ['#020617', '#6366f1'],
    summary:
      'A landmark exploration of the universe, from the Big Bang to black holes, written for readers with no background in physics.',
    branches: [
      { name: 'Central Library', copies: 2, available: 2 },
      { name: 'Northgate Branch', copies: 1, available: 1 },
    ],
  },
  {
    id: 'b20',
    title: 'Introduction to Algorithms',
    author: 'Cormen, Leiserson, Rivest & Stein',
    year: 2022,
    format: 'Physical',
    status: 'Available',
    genre: 'Computer Science',
    tags: ['Books', 'Academic'],
    shelf: null,
    isbn: '978-0-262-04630-5',
    length: '1312 pages',
    cover: ['#334155', '#94a3b8'],
    summary:
      'The standard reference on algorithms used in university courses worldwide, covering sorting, graph algorithms, dynamic programming and more. Fourth edition. Reference copy available for in-library use.',
    branches: [{ name: 'Central Library', copies: 2, available: 1 }],
  },
];

export const shelves = [
  { id: 'trending', title: 'Trending & New Arrivals', subtitle: 'What your neighbors are reading this month' },
  { id: 'digital', title: 'Popular eBooks & Audiobooks', subtitle: 'Borrow instantly, 24/7, on any device' },
  { id: 'kids', title: 'Kids & Young Readers', subtitle: 'Picture books, chapter books and family read-alouds' },
];

export const filterChips = ['All', 'Books', 'eBooks', 'Audiobooks', 'Kids', 'Academic'];

export function matchesChip(book, chip) {
  switch (chip) {
    case 'All':
      return true;
    case 'Books':
      return book.format === 'Physical';
    case 'eBooks':
      return book.format === 'eBook';
    case 'Audiobooks':
      return book.format === 'Audiobook';
    default:
      return book.tags.includes(chip);
  }
}

export function matchesQuery(book, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [book.title, book.author, book.genre, book.isbn, book.format]
    .join(' ')
    .toLowerCase()
    .includes(q);
}

export const isDigital = (book) => book.format !== 'Physical';
