import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { getBooks } from '../api/books.api';
import { getCategories } from '../api/categories.api';
import BookCard from '../components/books/BookCard';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';
import Pagination from '../components/ui/Pagination';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'title_asc', label: 'Title: A–Z' },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const search = searchParams.get('search') || '';
  const categoryId = searchParams.get('categoryId') || '';
  const sort = searchParams.get('sort') || 'newest';
  const featured = searchParams.get('featured') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data.data));
  }, []);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBooks({ search, categoryId, sort, featured, page, limit: 12 });
      setBooks(res.data.data);
      setMeta(res.data.meta);
    } finally {
      setLoading(false);
    }
  }, [search, categoryId, sort, featured, page]);

  useEffect(() => {
    fetchBooks();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [fetchBooks]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete('page');
    setSearchParams(next);
  };

  return (
    <div className="container-page py-14">
      <Helmet>
        <title>Shop All Books — Aldine & Co.</title>
        <meta name="description" content="Browse our full curated collection of fiction, non-fiction, and philosophy titles." />
      </Helmet>

      <div className="mb-10">
        <p className="eyebrow mb-2">The Full Collection</p>
        <h1 className="font-display text-4xl">Shop</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-12">
        {/* Filters */}
        <aside className="space-y-8">
          <div>
            <h4 className="eyebrow mb-3">Section</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => updateParam('categoryId', '')}
                  className={`hover:text-brass ${!categoryId ? 'text-ink font-medium' : 'text-stone'}`}
                >
                  All
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => updateParam('categoryId', String(cat.id))}
                    className={`hover:text-brass ${categoryId === String(cat.id) ? 'text-ink font-medium' : 'text-stone'}`}
                  >
                    {cat.name} <span className="text-stone/60">({cat.bookCount || 0})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="eyebrow mb-3">Sort By</h4>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="input-field text-sm"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Results */}
        <div>
          {search && (
            <p className="text-sm text-stone mb-6">
              Showing results for <span className="text-ink font-medium">"{search}"</span>
            </p>
          )}

          {loading ? (
            <Spinner />
          ) : books.length === 0 ? (
            <EmptyState title="No books found" description="Try adjusting your filters or search terms." />
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {books.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
              <Pagination page={meta.page} totalPages={meta.totalPages} onChange={(p) => updateParam('page', String(p))} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
