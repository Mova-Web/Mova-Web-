import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getDashboardStats, getSalesTrend } from '../../api/dashboard.api';
import { formatCurrency, formatDate } from '../../utils/formatCurrency';
import Spinner from '../../components/ui/Spinner';

const StatCard = ({ label, value }) => (
  <div className="border border-hairline p-6">
    <p className="eyebrow mb-2">{label}</p>
    <p className="font-display text-3xl">{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [trend, setTrend] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getSalesTrend(14)])
      .then(([statsRes, trendRes]) => {
        setStats(statsRes.data.data);
        setTrend(trendRes.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner full />;

  return (
    <div className="p-8 max-w-6xl">
      <p className="eyebrow mb-2">Overview</p>
      <h1 className="font-display text-4xl mb-8">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total Sales" value={formatCurrency(stats.totalSales)} />
        <StatCard label="Total Orders" value={stats.totalOrders} />
        <StatCard label="Customers" value={stats.totalUsers} />
        <StatCard label="Products" value={stats.totalProducts} />
      </div>

      <div className="border border-hairline p-6 mb-10">
        <p className="eyebrow mb-4">Sales — Last 14 Days</p>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={trend}>
            <CartesianGrid stroke="#E4E1D8" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => formatCurrency(v)} />
            <Line type="monotone" dataKey="total" stroke="#9C7A3C" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <p className="eyebrow mb-4">Recent Orders</p>
          <div className="border border-hairline divide-y divide-hairline">
            {stats.recentOrders.map((order) => (
              <div key={order.id} className="flex justify-between p-4 text-sm">
                <div>
                  <p className="font-mono">{order.orderNumber}</p>
                  <p className="text-stone text-xs">{order.user?.firstName} {order.user?.lastName}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono">{formatCurrency(order.totalAmount)}</p>
                  <p className="text-xs text-stone">{formatDate(order.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/admin/orders" className="text-sm hover:text-brass mt-3 inline-block">View all orders →</Link>
        </div>

        <div>
          <p className="eyebrow mb-4">Low Stock Alert</p>
          <div className="border border-hairline divide-y divide-hairline">
            {stats.lowStockBooks.length === 0 && <p className="p-4 text-sm text-stone">All titles well stocked.</p>}
            {stats.lowStockBooks.map((book) => (
              <div key={book.id} className="flex justify-between p-4 text-sm">
                <span>{book.title}</span>
                <span className="font-mono text-red-700">{book.stockQuantity} left</span>
              </div>
            ))}
          </div>
          <Link to="/admin/books" className="text-sm hover:text-brass mt-3 inline-block">Manage inventory →</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
