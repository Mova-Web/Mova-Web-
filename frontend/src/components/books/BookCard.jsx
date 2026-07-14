import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';

const BookCard = ({ book }) => {
  const hasDiscount = book.discountPrice && parseFloat(book.discountPrice) < parseFloat(book.price);
  const outOfStock = book.stockQuantity <= 0;

  return (
    <Link to={`/books/${book.slug}`} className="group block">
      <div className="relative aspect-[2/3] overflow-hidden bg-hairline/40 book-cover-shadow">
        <img
          src={book.image}
          alt={book.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {book.isFeatured && <span className="absolute top-3 left-3 spine-tab bg-paper">Featured</span>}
        {outOfStock && (
          <div className="absolute inset-0 bg-ink/60 flex items-center justify-center">
            <span className="text-paper text-xs uppercase tracking-widest2 font-mono">Sold Out</span>
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="eyebrow">{book.category?.name}</p>
        <h3 className="font-display text-lg mt-1 leading-snug group-hover:text-brass transition-colors">
          {book.title}
        </h3>
        <p className="text-sm text-stone mt-0.5">{book.author}</p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="font-mono text-sm">{formatCurrency(hasDiscount ? book.discountPrice : book.price)}</span>
          {hasDiscount && <span className="font-mono text-xs text-stone line-through">{formatCurrency(book.price)}</span>}
        </div>
      </div>
    </Link>
  );
};

export default BookCard;
