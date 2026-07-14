import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../api/orders.api';
import { createPaymentIntent, verifyPayment } from '../api/payments.api';
import { formatCurrency } from '../utils/formatCurrency';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');

const emptyForm = {
  shippingFullName: '',
  shippingPhone: '',
  shippingAddress: '',
  shippingCity: '',
  shippingCountry: '',
  shippingPostalCode: '',
};

/** Renders inside <Elements> once a PaymentIntent's clientSecret is available. */
const PaymentStep = ({ orderId, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    setError('');

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (confirmError) {
      setError(confirmError.message || 'Payment failed. Please try again.');
      setSubmitting(false);
      return;
    }

    try {
      await verifyPayment(orderId);
      onSuccess();
    } catch (err) {
      setError('Payment succeeded but we could not confirm your order. Please contact support.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button type="submit" disabled={!stripe || submitting} className="btn-primary w-full disabled:opacity-50">
        {submitting ? 'Processing…' : 'Pay Now'}
      </button>
      <p className="text-xs text-stone text-center">
        Sandbox mode — use test card 4242 4242 4242 4242, any future date, any CVC.
      </p>
    </form>
  );
};

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...emptyForm, shippingFullName: user ? `${user.firstName} ${user.lastName}` : '' });
  const [orderId, setOrderId] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        items: items.map((i) => ({ bookId: i.bookId, quantity: i.quantity })),
        ...form,
      };
      const orderRes = await createOrder(payload);
      const newOrderId = orderRes.data.data.id;
      setOrderId(newOrderId);

      const intentRes = await createPaymentIntent(newOrderId);
      setClientSecret(intentRes.data.data.clientSecret);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    clearCart();
    toast.success('Payment successful — thank you!');
    navigate('/account/orders', { state: { justOrdered: orderId } });
  };

  if (items.length === 0 && !orderId) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container-page py-14 max-w-3xl mx-auto">
      <Helmet><title>Checkout — Aldine & Co.</title></Helmet>
      <h1 className="font-display text-4xl mb-10">Checkout</h1>

      {!clientSecret ? (
        <form onSubmit={handlePlaceOrder} className="space-y-5">
          <p className="eyebrow mb-2">Shipping Details</p>
          <input required name="shippingFullName" value={form.shippingFullName} onChange={handleChange} placeholder="Full name" className="input-field" />
          <input required name="shippingPhone" value={form.shippingPhone} onChange={handleChange} placeholder="Phone number" className="input-field" />
          <input required name="shippingAddress" value={form.shippingAddress} onChange={handleChange} placeholder="Street address" className="input-field" />
          <div className="grid grid-cols-2 gap-4">
            <input required name="shippingCity" value={form.shippingCity} onChange={handleChange} placeholder="City" className="input-field" />
            <input name="shippingPostalCode" value={form.shippingPostalCode} onChange={handleChange} placeholder="Postal code" className="input-field" />
          </div>
          <input required name="shippingCountry" value={form.shippingCountry} onChange={handleChange} placeholder="Country" className="input-field" />

          <div className="flex justify-between text-base border-t border-hairline pt-4 mt-6">
            <span>Total</span>
            <span className="font-mono">{formatCurrency(subtotal >= 60 ? subtotal : subtotal + 5)}</span>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? 'Placing Order…' : 'Continue to Payment'}
          </button>
        </form>
      ) : (
        <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe' } }}>
          <PaymentStep orderId={orderId} onSuccess={handlePaymentSuccess} />
        </Elements>
      )}
    </div>
  );
};

export default Checkout;
