import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import { getBooks } from '../api/books.api';
import { getCategories } from '../api/categories.api';
import BookCard from '../components/books/BookCard';
import Spinner from '../components/ui/Spinner';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [booksRes, catRes] = await Promise.all([
          getBooks({ featured: 'true', limit: 4 }),
          getCategories(),
        ]);
        setFeatured(booksRes.data.data);
        setCategories(catRes.data.data.slice(0, 6));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <Helmet>
        <title>Aldine & Co. — A Curated Bookstore</title>
        <meta
          name="description"
          content="Discover a thoughtfully curated collection of fiction, philosophy, and rare editions at Aldine & Co."
        />
      </Helmet>

      {/* Hero */}
      <section className="border-b border-hairline">
        <div className="container-page grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-16 md:py-24">
          <div>
            <p className="eyebrow mb-4">Volume I — The New Season</p>
            <h1 className="font-display text-4xl md:text-6xl leading-[1.05]">
              Every shelf tells you who someone is becoming.
            </h1>
            <p className="text-stone mt-6 max-w-md leading-relaxed">
              Aldine &amp; Co. selects a small number of titles each season — fiction, philosophy, and the
              occasional rare find — chosen to be read, not just owned.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/shop" className="btn-primary">
                Browse the Shelf <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-outline">
                Our Story
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center">
            {featured[0] && (
              <div className="relative">
                <div className="w-56 md:w-72 aspect-[2/3] book-cover-shadow overflow-hidden">
                  <img src={featured[0].image} alt={featured[0].title} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -left-6 top-8 spine-tab bg-paper -rotate-90 origin-left">
                  New Arrival
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Category strip — styled like spine labels on a shelf */}
      {categories.length > 0 && (
        <section className="container-page py-14 border-b border-hairline">
          <p className="eyebrow mb-6">Browse by Section</p>
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/shop?categoryId=${cat.id}`} className="spine-tab hover:border-brass hover:text-brass transition-colors">
                {cat.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured books */}
      <section className="container-page py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="eyebrow mb-2">Curator's Picks</p>
            <h2 className="font-display text-3xl">Featured This Season</h2>
          </div>
          <Link to="/shop?featured=true" className="hidden md:inline text-sm hover:text-brass transition-colors">
            View all →
          </Link>
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
            {featured.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>

      {/* Editorial strip */}
      <section className="bg-ink text-paper py-20">
        <div className="container-page grid md:grid-cols-3 gap-10">
          <div>
            <p className="eyebrow mb-3">01 — Sourcing</p>
            <p className="text-paper/75 leading-relaxed">
              Each title is read in full by our small editorial team before it earns a place on the shelf.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-3">02 — Condition</p>
            <p className="text-paper/75 leading-relaxed">
              Every copy is inspected for print quality — no remainder marks, no water damage, ever.
            </p>
          </div>
          <div>
            <p className="eyebrow mb-3">03 — Delivery</p>
            <p className="text-paper/75 leading-relaxed">
              Wrapped in unbleached paper and shipped within one business day of your order.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
