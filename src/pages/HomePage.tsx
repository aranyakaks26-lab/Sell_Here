import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import type { Category } from '../types/store';
import { resolveAssetUrl } from '../utils/assets';

const CATEGORIES: Array<{ key: Category; subtitle: string; focus: string }> = [
  { key: 'Women', subtitle: 'Chanderi kurtas, sarees & co-ords', focus: '50% 18%' },
  { key: 'Men', subtitle: 'Raw silk jackets & linen shirts', focus: '50% 15%' },
  { key: 'Kids', subtitle: 'Soft cotton-silk festive wear', focus: '50% 25%' },
];

export function HomePage() {
  const { products } = useStore();
  const [activeTab, setActiveTab] = useState<'featured' | 'new'>('featured');

  const showcasedProducts = useMemo(() => {
    if (activeTab === 'featured') {
      return products.filter((p) => p.featured).slice(0, 6);
    }
    return products.filter((p) => p.newArrival).slice(0, 6);
  }, [products, activeTab]);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-charcoal text-ivory overflow-hidden">
        <div className="relative min-h-[70vh] sm:min-h-[76vh] lg:min-h-[82vh] flex items-end md:items-center">
          <img
            src={resolveAssetUrl(STORE_CONFIG.heroImage)}
            alt="Siara Store contemporary ivory handwoven silk-linen collection"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[72%_25%] md:object-[62%_25%]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/15"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-light mb-4">
                The Ivory &amp; Linen Edit
              </p>
              <h1 className="font-serif text-[clamp(2.4rem,5vw,4.1rem)] leading-[1.08] tracking-tight text-ivory">
                Quiet elegance, woven for every day
              </h1>
              <p className="mt-5 text-base sm:text-lg text-ivory/85 leading-relaxed max-w-md">
                Thoughtfully tailored clothing for Women, Men, and Kids in breathable Chanderi silk, pure linen, and organic cotton.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2.5 bg-ivory text-charcoal px-7 py-3.5 text-sm font-medium tracking-wide hover:bg-gold-light transition-colors whitespace-nowrap"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center px-2 py-3 text-sm text-ivory/90 border-b border-ivory/40 hover:border-ivory transition-colors whitespace-nowrap"
                >
                  Our Story
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 lg:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">Collections</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">Shop by Category</h2>
          </div>
          <Link
            to="/shop"
            className="text-sm text-charcoal-soft border-b border-linen hover:border-charcoal hover:text-charcoal pb-0.5 self-start sm:self-auto transition-colors whitespace-nowrap"
          >
            View all 12 pieces
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CATEGORIES.map((category) => (
            <Link
              key={category.key}
              to={`/shop?category=${encodeURIComponent(category.key)}`}
              className="group block"
            >
              <div className="aspect-[3/4] overflow-hidden bg-ivory-deep">
                <img
                  src={resolveAssetUrl(STORE_CONFIG.categoryImages[category.key])}
                  alt={`${category.key} collection at ${STORE_CONFIG.name}`}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: category.focus }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-4 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-charcoal group-hover:text-gold-dark transition-colors">
                    {category.key}
                  </h3>
                  <p className="text-sm text-muted mt-0.5">{category.subtitle}</p>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-muted group-hover:text-charcoal group-hover:translate-x-1 transition-all shrink-0"
                  strokeWidth={1.6}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured & New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 lg:pt-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 border-b border-linen pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">Curated Edit</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
              {activeTab === 'featured' ? 'Featured Pieces' : 'New Arrivals'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter showcased collection"
            className="inline-flex items-center gap-1 p-1 bg-ivory-deep self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'featured'}
              onClick={() => setActiveTab('featured')}
              className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap ${
                activeTab === 'featured'
                  ? 'bg-ivory text-charcoal shadow-xs'
                  : 'text-muted hover:text-charcoal'
              }`}
            >
              Featured
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'new'}
              onClick={() => setActiveTab('new')}
              className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap ${
                activeTab === 'new'
                  ? 'bg-ivory text-charcoal shadow-xs'
                  : 'text-muted hover:text-charcoal'
              }`}
            >
              New Arrivals
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10">
          {showcasedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2.5 border border-charcoal text-charcoal px-8 py-3.5 text-sm font-medium tracking-wide hover:bg-charcoal hover:text-ivory transition-colors"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>
      </section>

      {/* House Promise Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-20 lg:pt-28">
        <div className="border-t border-b border-linen py-12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-gold-dark mb-2">01. Natural Fibres</p>
            <h3 className="font-serif text-xl text-charcoal">Handwoven to last</h3>
            <p className="mt-2 text-sm text-charcoal-soft leading-relaxed">
              Small-batch pure linen, Chanderi silk-cotton, and organic mulmul chosen for breathability and soft drape.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-gold-dark mb-2">02. Personal Ordering</p>
            <h3 className="font-serif text-xl text-charcoal">Order on WhatsApp</h3>
            <p className="mt-2 text-sm text-charcoal-soft leading-relaxed">
              Build your bag online and send it straight to our boutique over WhatsApp for quick confirmation and sizing help.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-gold-dark mb-2">03. Pan-India Dispatch</p>
            <h3 className="font-serif text-xl text-charcoal">Complimentary over ₹2,999</h3>
            <p className="mt-2 text-sm text-charcoal-soft leading-relaxed">
              Carefully pressed and wrapped in reusable muslin bags. Ships within 2–3 business days across India.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
