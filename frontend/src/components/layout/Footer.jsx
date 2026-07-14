import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="border-t border-hairline bg-ink text-paper mt-24">
    <div className="container-page py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
      <div>
        <span className="font-display text-2xl">Aldine &amp; Co.</span>
        <p className="text-sm text-paper/60 mt-3 leading-relaxed max-w-xs">
          A curated bookstore for readers who take their shelves seriously. Every title selected, never mass-stocked.
        </p>
      </div>

      <div>
        <h4 className="eyebrow mb-4">Shop</h4>
        <ul className="space-y-2 text-sm text-paper/75">
          <li><Link to="/shop" className="hover:text-brass-light">All Books</Link></li>
          <li><Link to="/shop?sort=newest" className="hover:text-brass-light">New Arrivals</Link></li>
          <li><Link to="/shop?featured=true" className="hover:text-brass-light">Featured</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="eyebrow mb-4">Support</h4>
        <ul className="space-y-2 text-sm text-paper/75">
          <li><Link to="/contact" className="hover:text-brass-light">Contact Us</Link></li>
          <li><Link to="/account/orders" className="hover:text-brass-light">Track an Order</Link></li>
          <li><Link to="/about" className="hover:text-brass-light">About the Shop</Link></li>
        </ul>
      </div>

      <div>
        <h4 className="eyebrow mb-4">Visit</h4>
        <p className="text-sm text-paper/75 leading-relaxed">
          12 Ledger Lane<br />London, EC1 4AB<br />Mon–Sat · 9:00–19:00
        </p>
      </div>
    </div>

    <div className="border-t border-paper/10">
      <div className="container-page py-5 flex flex-col md:flex-row justify-between text-[11px] font-mono uppercase tracking-widest2 text-paper/50 gap-2">
        <span>© {new Date().getFullYear()} Aldine &amp; Co. All rights reserved.</span>
        <span>Payments secured by Stripe</span>
      </div>
    </div>
  </footer>
);

export default Footer;
