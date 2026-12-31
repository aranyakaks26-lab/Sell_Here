import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/store';
import { buildWhatsAppUrl } from '../utils/format';

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappLink = buildWhatsAppUrl(`Hello ${STORE_CONFIG.name}, I have a question about your collection.`);

  return (
    <footer className="bg-ivory-deep border-t border-linen mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <Link to="/" className="font-serif text-2xl text-charcoal inline-block">
              {STORE_CONFIG.name}
            </Link>
            <p className="text-sm text-charcoal-soft leading-relaxed max-w-xs">
              {STORE_CONFIG.tagline} Order directly with our stylists over WhatsApp with personal sizing guidance.
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-whatsapp hover:underline"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.7} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-charcoal-soft">
              <li>
                <Link to="/shop" className="hover:text-charcoal transition-colors">
                  All Clothing
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Women" className="hover:text-charcoal transition-colors">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Men" className="hover:text-charcoal transition-colors">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Kids" className="hover:text-charcoal transition-colors">
                  Kids
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-4">
              Store
            </h3>
            <ul className="space-y-2.5 text-sm text-charcoal-soft">
              <li>
                <Link to="/about" className="hover:text-charcoal transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-charcoal transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-charcoal transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-charcoal transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-4">
              Visit
            </h3>
            <address className="not-italic text-sm text-charcoal-soft space-y-2 leading-relaxed">
              <p>{STORE_CONFIG.address}</p>
              <p>{STORE_CONFIG.hours}</p>
              <p>
                <a href={`mailto:${STORE_CONFIG.email}`} className="hover:text-charcoal transition-colors">
                  {STORE_CONFIG.email}
                </a>
              </p>
              <p className="tabular-nums">{STORE_CONFIG.phoneDisplay}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-linen flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© {year} {STORE_CONFIG.name}. All rights reserved.</p>
          <p>Complimentary shipping on orders above ₹{STORE_CONFIG.freeShippingThreshold.toLocaleString('en-IN')}</p>
        </div>
      </div>
    </footer>
  );
}
