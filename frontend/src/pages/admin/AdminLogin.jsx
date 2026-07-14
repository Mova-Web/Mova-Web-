import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { adminLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await adminLogin(form);
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink text-paper">
      <Helmet><title>Admin Sign In — Aldine & Co.</title></Helmet>
      <div className="w-full max-w-sm">
        <p className="eyebrow mb-2 text-brass-light">Aldine CMS</p>
        <h1 className="font-display text-3xl mb-8">Admin Sign In</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            type="email"
            placeholder="Admin email"
            className="w-full bg-transparent border border-paper/30 px-4 py-3 text-sm focus:border-brass-light outline-none"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="Password"
            className="w-full bg-transparent border border-paper/30 px-4 py-3 text-sm focus:border-brass-light outline-none"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button disabled={loading} className="w-full bg-brass text-ink py-3 text-sm font-medium hover:bg-brass-light transition-colors disabled:opacity-50">
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
