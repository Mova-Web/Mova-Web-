const cover = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

// categoryId mapping follows insertion order of the categories seeder:
// 1 Fiction, 2 Non-Fiction, 3 Science Fiction, 4 Biography, 5 Business, 6 History, 7 Poetry, 8 Philosophy
const books = [
  // Fiction
  { title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '9780141439518', categoryId: 1, price: 12.99, pages: 432, year: 1813, desc: 'A witty portrait of manners, marriage, and misjudgment in Regency-era England, following the spirited Elizabeth Bennet.' },
  { title: '1984', author: 'George Orwell', isbn: '9780451524935', categoryId: 1, price: 14.5, pages: 328, year: 1949, desc: 'A chilling vision of a totalitarian future where independent thought is the ultimate act of rebellion.' },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '9780061120084', categoryId: 1, price: 13.99, pages: 336, year: 1960, desc: 'A young girl in the American South comes of age as her father defends a Black man falsely accused of a crime.' },
  // Non-Fiction
  { title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', isbn: '9780062316097', categoryId: 2, price: 18.99, pages: 464, year: 2011, desc: 'A sweeping account of how Homo sapiens came to dominate the planet, from foraging bands to global empires.' },
  { title: 'Educated', author: 'Tara Westover', isbn: '9780399590504', categoryId: 2, price: 16.5, pages: 352, year: 2018, desc: 'A memoir of growing up in a survivalist family and the transformative power of education.' },
  { title: 'The Immortal Life of Henrietta Lacks', author: 'Rebecca Skloot', isbn: '9781400052189', categoryId: 2, price: 15.99, pages: 381, year: 2010, desc: 'The story of the cells that revolutionized medicine, and the woman behind them whose family was never told.' },
  // Science Fiction
  { title: 'Dune', author: 'Frank Herbert', isbn: '9780441172719', categoryId: 3, price: 19.99, pages: 688, year: 1965, desc: 'On the desert planet Arrakis, a young heir navigates prophecy, politics, and a precious resource that shapes the galaxy.' },
  { title: 'Neuromancer', author: 'William Gibson', isbn: '9780441569595', categoryId: 3, price: 14.99, pages: 271, year: 1984, desc: 'The novel that defined cyberpunk, following a washed-up hacker pulled into one final, dangerous job.' },
  { title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin', isbn: '9780441478125', categoryId: 3, price: 15.5, pages: 304, year: 1969, desc: 'An envoy from Earth navigates a world without fixed gender, questioning everything he thought he knew.' },
  // Biography
  { title: 'Steve Jobs', author: 'Walter Isaacson', isbn: '9781451648539', categoryId: 4, price: 21.99, pages: 656, year: 2011, desc: 'The definitive biography of Apple\u2019s co-founder, drawn from extensive interviews with Jobs and those who knew him.' },
  { title: 'Long Walk to Freedom', author: 'Nelson Mandela', isbn: '9780316548182', categoryId: 4, price: 17.99, pages: 656, year: 1994, desc: 'Nelson Mandela\u2019s own account of his journey from rural childhood to the presidency of South Africa.' },
  { title: 'The Diary of a Young Girl', author: 'Anne Frank', isbn: '9780553296983', categoryId: 4, price: 11.99, pages: 283, year: 1947, desc: 'The enduring diary of a teenage girl in hiding during the Nazi occupation of the Netherlands.' },
  // Business
  { title: 'The Lean Startup', author: 'Eric Ries', isbn: '9780307887894', categoryId: 5, price: 18.5, pages: 336, year: 2011, desc: 'A methodology for building startups through validated learning, rapid experimentation, and iterative product releases.' },
  { title: 'Zero to One', author: 'Peter Thiel', isbn: '9780804139298', categoryId: 5, price: 16.99, pages: 224, year: 2014, desc: 'Notes on startups and how to build the future by creating something genuinely new rather than copying what works.' },
  { title: 'Good to Great', author: 'Jim Collins', isbn: '9780066620992', categoryId: 5, price: 19.5, pages: 320, year: 2001, desc: 'Research-driven insights into why some companies make the leap from average performance to sustained excellence.' },
  // History
  { title: 'Guns, Germs, and Steel', author: 'Jared Diamond', isbn: '9780393354324', categoryId: 6, price: 17.5, pages: 528, year: 1997, desc: 'An examination of the geographic and environmental factors that shaped the modern distribution of global power.' },
  { title: 'A People\u2019s History of the United States', author: 'Howard Zinn', isbn: '9780062397348', categoryId: 6, price: 19.99, pages: 729, year: 1980, desc: 'American history retold through the experiences of workers, women, and marginalized communities.' },
  { title: 'The Silk Roads', author: 'Peter Frankopan', isbn: '9781101912379', categoryId: 6, price: 20.5, pages: 656, year: 2015, desc: 'A retelling of world history centered on the trade routes connecting East and West.' },
  // Poetry
  { title: 'Leaves of Grass', author: 'Walt Whitman', isbn: '9781420953106', categoryId: 7, price: 10.99, pages: 156, year: 1855, desc: 'A landmark collection celebrating the self, democracy, and the American landscape in free verse.' },
  { title: 'The Complete Poems', author: 'Emily Dickinson', isbn: '9780316184137', categoryId: 7, price: 22.99, pages: 770, year: 1955, desc: 'The complete body of work from one of America\u2019s most original and enigmatic poetic voices.' },
  { title: 'Ariel', author: 'Sylvia Plath', isbn: '9780061148518', categoryId: 7, price: 13.5, pages: 96, year: 1965, desc: 'A raw, intense poetry collection published shortly after Plath\u2019s death, considered her defining work.' },
  // Philosophy
  { title: 'Meditations', author: 'Marcus Aurelius', isbn: '9780140449334', categoryId: 8, price: 11.5, pages: 304, year: 180, desc: 'The private reflections of a Roman emperor on duty, mortality, and living virtuously.' },
  { title: 'Beyond Good and Evil', author: 'Friedrich Nietzsche', isbn: '9780486298689', categoryId: 8, price: 9.99, pages: 128, year: 1886, desc: 'A critique of past philosophers and a call to reexamine the foundations of morality itself.' },
  { title: 'The Republic', author: 'Plato', isbn: '9780140455113', categoryId: 8, price: 12.5, pages: 416, year: -375, desc: 'A foundational dialogue on justice, the ideal state, and the nature of a well-lived life.' },
];

const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

module.exports = {
  up: async (queryInterface) => {
    const now = new Date();
    const rows = books.map((b, i) => ({
      title: b.title,
      slug: `${slugify(b.title)}-${i + 1}`,
      author: b.author,
      description: b.desc,
      isbn: b.isbn,
      price: b.price,
      discount_price: i % 5 === 0 ? +(b.price * 0.85).toFixed(2) : null,
      image: cover(b.isbn),
      category_id: b.categoryId,
      stock_quantity: 15 + ((i * 7) % 40),
      is_featured: i % 4 === 0,
      is_active: true,
      language: 'English',
      pages: b.pages,
      published_year: b.year,
      created_at: now,
      updated_at: now,
    }));
    await queryInterface.bulkInsert('books', rows);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('books', null, {});
  },
};
