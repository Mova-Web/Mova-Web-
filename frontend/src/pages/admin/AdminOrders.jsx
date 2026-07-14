import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { ChevronDown, ChevronUp, MapPin, Phone } from 'lucide-react';
import { getAllOrders, updateOrderStatus } from '../../api/orders.api';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';
import Spinner from '../../components/ui/Spinner';
import Pagination from '../../components/ui/Pagination';

const STATUS_OPTIONS = ['pending', 'paid', 'preparing', 'shipped', 'delivered', 'cancelled'];

const STATUS_STYLES = {
  pending: 'bg-stone/10 text-stone',
  paid: 'bg-blue-50 text-blue-700',
  preparing: 'bg-amber-50 text-amber-700',
  shipped: 'bg-purple-50 text-purple-700',
  delivered: 'bg-green-50 text-green-700',
  cancelled: 'bg-red-50 text-red-700',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAllOrders({ status: statusFilter || undefined, page, limit: 15 });
      setOrders(res.data.data);
      setMeta(res.data.meta);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, page]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success('Order status updated');
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update order status');
    }
  };

  const toggleExpand = (id) => setExpandedId((current) => (current === id ? null : id));

  return (
    <div className="p-8">
      <p className="eyebrow mb-2">Fulfillment</p>
      <h1 className="font-display text-4xl mb-8">Orders</h1>

      <select
        value={statusFilter}
        onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
        className="input-field max-w-xs mb-6"
      >
        <option value="">All statuses</option>
        {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      {loading ? <Spinner /> : (
        <div className="border border-hairline">
          <table className="w-full text-sm">
            <thead className="bg-hairline/30 text-left">
              <tr>
                <th className="p-4 font-medium"></th>
                <th className="p-4 font-medium">Order</th>
                <th className="p-4 font-medium">Customer</th>
                <th className="p-4 font-medium">Total</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {orders.map((order) => (
                <>
                  <tr
                    key={order.id}
                    onClick={() => toggleExpand(order.id)}
                    className="cursor-pointer hover:bg-hairline/10"
                  >
                    <td className="p-4 text-stone">
                      {expandedId === order.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </td>
                    <td className="p-4 font-mono">{order.orderNumber}</td>
                    <td className="p-4">
                      {order.user?.firstName} {order.user?.lastName}
                      <br /><span className="text-xs text-stone">{order.user?.email}</span>
                    </td>
                    <td className="p-4 font-mono">{formatCurrency(order.totalAmount)}</td>
                    <td className="p-4 text-stone">{formatDate(order.createdAt)}</td>
                    <td className="p-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`text-xs font-mono uppercase px-2 py-1 border-none rounded ${STATUS_STYLES[order.status]}`}
                      >
                        {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>

                  {expandedId === order.id && (
                    <tr className="bg-hairline/10">
                      <td colSpan={6} className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {/* Shipping address — this is what you need to fulfill the order */}
                          <div>
                            <p className="eyebrow mb-3 flex items-center gap-2"><MapPin size={12} /> Ship To</p>
                            <p className="font-medium">{order.shippingFullName}</p>
                            <p className="text-stone flex items-center gap-2 mt-1">
                              <Phone size={12} /> {order.shippingPhone}
                            </p>
                            <p className="text-stone mt-2 leading-relaxed">
                              {order.shippingAddress}<br />
                              {order.shippingCity}
                              {order.shippingPostalCode ? `, ${order.shippingPostalCode}` : ''}<br />
                              {order.shippingCountry}
                            </p>
                            {order.notes && (
                              <p className="text-stone mt-3 text-xs italic">Note: {order.notes}</p>
                            )}
                          </div>

                          {/* Items in this order */}
                          <div>
                            <p className="eyebrow mb-3">Items</p>
                            <div className="divide-y divide-hairline border border-hairline">
                              {order.items?.map((item) => (
                                <div key={item.id} className="flex justify-between p-3 text-sm">
                                  <span>{item.bookTitle} × {item.quantity}</span>
                                  <span className="font-mono">{formatCurrency(item.subtotal)}</span>
                                </div>
                              ))}
                            </div>
                            {order.payment && (
                              <p className="text-xs text-stone mt-3">
                                Payment: <span className="uppercase">{order.payment.status}</span>
                                {order.payment.providerPaymentId && ` — ${order.payment.providerPaymentId}`}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={meta.page} totalPages={meta.totalPages} onChange={setPage} />
    </div>
  );
};

export default AdminOrders;
