import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { cartCount, wishlistCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-linen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden -ml-2 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-charcoal hover:text-gold-dark transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl tracking-tight text-charcoal whitespace-nowrap shrink-0"
          >
            {STORE_CONFIG.name}
          </Link>
        </div>

        {/* Zone 2: Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm whitespace-nowrap shrink-0 transition-colors border-b pb-0.5 ${
                  isActive
                    ? 'text-charcoal border-gold font-medium'
                    : 'text-charcoal-soft border-transparent hover:text-charcoal hover:border-linen'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-charcoal-soft hover:text-charcoal transition-colors"
            aria-label="Search products"
            aria-expanded={searchOpen}
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <Link
            to="/wishlist"
            className="relative p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-charcoal-soft hover:text-charcoal transition-colors"
            aria-label={`Wishlist (${wishlistCount} items)`}
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 bg-gold text-ivory text-[10px] font-medium tabular-nums rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className="relative p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-charcoal-soft hover:text-charcoal transition-colors"
            aria-label={`Shopping bag (${cartCount} items)`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 bg-charcoal text-ivory text-[10px] font-medium tabular-nums rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-linen bg-ivory">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-muted shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search kurtas, linen sarees, Nehru jackets, kids..."
              autoFocus
              className="flex-1 bg-transparent text-sm text-charcoal placeholder:text-muted focus:outline-none py-1.5"
              aria-label="Search Siara Store catalog"
            />
            <button
              type="submit"
              className="px-4 py-1.5 bg-charcoal text-ivory text-xs font-medium tracking-wide hover:bg-charcoal-soft transition-colors whitespace-nowrap shrink-0"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="p-1.5 text-muted hover:text-charcoal"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-linen bg-ivory px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block py-3 px-2 text-base border-b border-linen/60 last:border-b-0 ${
                  isActive ? 'text-charcoal font-medium' : 'text-charcoal-soft'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 flex items-center gap-6 text-sm text-charcoal-soft">
            <Link to="/shop?category=Women" onClick={() => setMobileOpen(false)} className="hover:text-charcoal">
              Women
            </Link>
            <Link to="/shop?category=Men" onClick={() => setMobileOpen(false)} className="hover:text-charcoal">
              Men
            </Link>
            <Link to="/shop?category=Kids" onClick={() => setMobileOpen(false)} className="hover:text-charcoal">
              Kids
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
