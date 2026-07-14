import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { getBook } from '../api/books.api';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';
import Spinner from '../components/ui/Spinner';

const BookDetail = () => {
  const { slug } = useParams();
  const [book, setBook] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    setLoading(true);
    getBook(slug)
      .then((res) => setBook(res.data.data))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <Spinner full />;
  if (!book) return null;

  const hasDiscount = book.discountPrice && parseFloat(book.discountPrice) < parseFloat(book.price);
  const outOfStock = book.stockQuantity <= 0;

  const handleAddToCart = () => {
    addItem(book, quantity);
    toast.success(`Added "${book.title}" to your bag`);
  };

  return (
    <div className="container-page py-14">
      <Helmet>
        <title>{book.title} — Aldine & Co.</title>
        <meta name="description" content={book.description?.slice(0, 155)} />
      </Helmet>

      <div className="text-xs font-mono text-stone mb-8">
        <Link to="/shop" className="hover:text-brass">Shop</Link> / <span className="text-ink">{book.title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
        <div className="flex justify-center">
          <div className="w-full max-w-sm aspect-[2/3] book-cover-shadow overflow-hidden sticky top-28">
            <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
          </div>
        </div>

        <div>
          <p className="eyebrow mb-2">{book.category?.name}</p>
          <h1 className="font-display text-4xl leading-tight">{book.title}</h1>
          <p className="text-stone mt-2">by {book.author}</p>

          <div className="flex items-baseline gap-3 mt-6">
            <span className="font-mono text-2xl">{formatCurrency(hasDiscount ? book.discountPrice : book.price)}</span>
            {hasDiscount && <span className="font-mono text-stone line-through">{formatCurrency(book.price)}</span>}
          </div>

          <p className="text-stone leading-relaxed mt-6 max-w-lg">{book.description}</p>

          <dl className="grid grid-cols-2 gap-y-2 mt-8 text-sm max-w-sm">
            <dt className="text-stone">Pages</dt>
            <dd>{book.pages || '—'}</dd>
            <dt className="text-stone">Language</dt>
            <dd>{book.language || '—'}</dd>
            <dt className="text-stone">Published</dt>
            <dd>{book.publishedYear || '—'}</dd>
            <dt className="text-stone">ISBN</dt>
            <dd>{book.isbn || '—'}</dd>
            <dt className="text-stone">Availability</dt>
            <dd className={outOfStock ? 'text-red-700' : 'text-green-700'}>
              {outOfStock ? 'Out of stock' : `${book.stockQuantity} in stock`}
            </dd>
          </dl>

          {!outOfStock && (
            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center border border-hairline">
                <button className="p-3" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center font-mono">{quantity}</span>
                <button
                  className="p-3"
                  onClick={() => setQuantity((q) => Math.min(book.stockQuantity, q + 1))}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
              <button onClick={handleAddToCart} className="btn-primary flex-1 md:flex-none">
                <ShoppingBag size={16} /> Add to Bag
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
