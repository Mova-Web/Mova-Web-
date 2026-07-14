import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { getMyOrders } from '../api/orders.api';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import Spinner from '../components/ui/Spinner';
import EmptyState from '../components/ui/EmptyState';

const STATUS_STYLES = {
  pending: 'text-stone',
  paid: 'text-blue-700',
  preparing: 'text-amber-700',
  shipped: 'text-purple-700',
  delivered: 'text-green-700',
  cancelled: 'text-red-700',
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders()
      .then((res) => setOrders(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full />;

  return (
    <div className="container-page py-14 max-w-3xl">
      <Helmet><title>Order History — Aldine & Co.</title></Helmet>
      <p className="eyebrow mb-2">Account</p>
      <h1 className="font-display text-4xl mb-10">Order History</h1>

      {orders.length === 0 ? (
        <EmptyState title="No orders yet" description="Once you place an order, it will appear here." />
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="border border-hairline p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-mono text-sm text-stone">{order.orderNumber}</p>
                  <p className="text-sm text-stone">{formatDate(order.createdAt)}</p>
                </div>
                <span className={`font-mono text-xs uppercase tracking-widest2 ${STATUS_STYLES[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <div className="mt-4 divide-y divide-hairline">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between py-2 text-sm">
                    <span>{item.bookTitle} × {item.quantity}</span>
                    <span className="font-mono">{formatCurrency(item.subtotal)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-medium mt-4 pt-4 border-t border-hairline">
                <span>Total</span>
                <span className="font-mono">{formatCurrency(order.totalAmount)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
