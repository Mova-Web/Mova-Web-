import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { submitContactMessage } from '../api/contact.api';

const emptyForm = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContactMessage(form);
      toast.success('Your message has been sent — we will reply within one business day.');
      setForm(emptyForm);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send your message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page py-16 max-w-2xl">
      <Helmet><title>Contact — Aldine & Co.</title></Helmet>
      <p className="eyebrow mb-2">Get in Touch</p>
      <h1 className="font-display text-4xl mb-4">Contact Us</h1>
      <p className="text-stone mb-10 max-w-md">
        Questions about an order, a bulk purchase, or a title you're hoping we'll carry — write to us below.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder="Your name" className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="email" placeholder="Email" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <input placeholder="Subject" className="input-field" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <textarea required rows={6} placeholder="Your message" className="input-field resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
          {loading ? 'Sending…' : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

export default Contact;
