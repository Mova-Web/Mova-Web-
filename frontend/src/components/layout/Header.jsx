import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { user } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-hairline">
      {/* Utility bar */}
      <div className="hidden md:block border-b border-hairline">
        <div className="container-page flex justify-between items-center py-2 text-[11px] font-mono uppercase tracking-widest2 text-stone">
          <span>Complimentary shipping over $60</span>
          <span>Est. Editions, Curated Weekly</span>
        </div>
      </div>

      <div className="container-page flex items-center justify-between h-20">
        <button className="md:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu size={22} />
        </button>

        <Link to="/" className="flex flex-col items-center leading-none group">
          <span className="font-display text-2xl md:text-3xl tracking-wide">Aldine&nbsp;&amp;&nbsp;Co.</span>
          <span className="spine-tab mt-1 border-none text-stone group-hover:text-brass transition-colors">
            Est. Bookshop
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} to={link.to} className="hover:text-brass transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button onClick={() => setSearchOpen((s) => !s)} aria-label="Search">
            <Search size={20} />
          </button>
          <Link to={user ? '/account' : '/login'} aria-label="Account">
            <User size={20} />
          </Link>
          <Link to="/cart" className="relative" aria-label="Cart">
            <ShoppingBag size={20} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-ink text-paper text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-hairline bg-paper">
          <form onSubmit={handleSearch} className="container-page py-4 flex gap-3">
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or author…"
              className="input-field"
            />
            <button type="submit" className="btn-primary">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-paper md:hidden">
          <div className="container-page flex justify-between items-center h-20">
            <span className="font-display text-2xl">Aldine &amp; Co.</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          <nav className="container-page flex flex-col gap-6 mt-8 text-xl font-display">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} to={link.to} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
