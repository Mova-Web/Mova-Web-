import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      navigate('/account');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create your account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page py-20 max-w-md mx-auto">
      <Helmet><title>Create Account — Aldine & Co.</title></Helmet>
      <p className="eyebrow mb-2">Join the Shop</p>
      <h1 className="font-display text-4xl mb-10">Create Account</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <input required name="firstName" placeholder="First name" className="input-field" value={form.firstName} onChange={handleChange} />
          <input required name="lastName" placeholder="Last name" className="input-field" value={form.lastName} onChange={handleChange} />
        </div>
        <input required type="email" name="email" placeholder="Email" className="input-field" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone (optional)" className="input-field" value={form.phone} onChange={handleChange} />
        <input required type="password" name="password" placeholder="Password (min. 8 characters)" className="input-field" value={form.password} onChange={handleChange} />
        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
          {loading ? 'Creating account…' : 'Create Account'}
        </button>
      </form>

      <p className="text-sm text-stone mt-8">
        Already have an account?{' '}
        <Link to="/login" className="text-ink underline hover:text-brass">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default Register;
