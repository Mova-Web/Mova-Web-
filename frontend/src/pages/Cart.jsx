import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatCurrency';
import EmptyState from '../components/ui/EmptyState';

const Cart = () => {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate(user ? '/checkout' : '/login', { state: { from: '/checkout' } });
  };

  if (items.length === 0) {
    return (
      <div className="container-page py-20">
        <EmptyState
          title="Your bag is empty"
          description="Browse the shelf and find something worth staying up for."
          action={<Link to="/shop" className="btn-primary">Browse the Shelf</Link>}
        />
      </div>
    );
  }

  return (
    <div className="container-page py-14">
      <Helmet><title>Your Bag — Aldine & Co.</title></Helmet>
      <h1 className="font-display text-4xl mb-10">Your Bag</h1>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-14">
        <div className="divide-y divide-hairline">
          {items.map((item) => (
            <div key={item.bookId} className="flex gap-5 py-6">
              <div className="w-20 aspect-[2/3] bg-hairline/40 overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg">{item.title}</h3>
                <p className="text-sm text-stone">{item.author}</p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-hairline">
                    <button className="p-2" onClick={() => updateQuantity(item.bookId, item.quantity - 1)}>
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center font-mono text-sm">{item.quantity}</span>
                    <button className="p-2" onClick={() => updateQuantity(item.bookId, item.quantity + 1)}>
                      <Plus size={12} />
                    </button>
                  </div>
                  <span className="font-mono text-sm">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              </div>
              <button onClick={() => removeItem(item.bookId)} aria-label="Remove item" className="text-stone hover:text-red-700 self-start">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>

        <div className="border border-hairline p-8 h-fit">
          <h3 className="eyebrow mb-6">Order Summary</h3>
          <div className="flex justify-between text-sm mb-3">
            <span className="text-stone">Subtotal</span>
            <span className="font-mono">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm mb-6">
            <span className="text-stone">Shipping</span>
            <span className="font-mono">{subtotal >= 60 ? 'Complimentary' : formatCurrency(5)}</span>
          </div>
          <div className="flex justify-between text-base border-t border-hairline pt-4 mb-8">
            <span>Total</span>
            <span className="font-mono">{formatCurrency(subtotal >= 60 ? subtotal : subtotal + 5)}</span>
          </div>
          <button onClick={handleCheckout} className="btn-primary w-full">
            Proceed to Checkout <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
