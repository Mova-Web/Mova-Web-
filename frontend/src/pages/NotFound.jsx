import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => (
  <div className="container-page py-32 text-center">
    <Helmet><title>Page Not Found — Aldine & Co.</title></Helmet>
    <p className="eyebrow mb-4">404</p>
    <h1 className="font-display text-4xl mb-4">This page has been shelved elsewhere.</h1>
    <p className="text-stone mb-8">The page you're looking for doesn't exist or has moved.</p>
    <Link to="/" className="btn-primary inline-flex">Back to Home</Link>
  </div>
);

export default NotFound;
