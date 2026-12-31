import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, Heart, Minus, Plus, Ruler, ShoppingBag, X } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { GarmentVisual } from '../components/GarmentVisual';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, getProductBySlug, addToCart, toggleWishlist, isInWishlist } = useStore();

  const product = slug ? getProductBySlug(slug) : undefined;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedImageIndex(0);
    setSelectedSize(product.sizes[0] || '');
    setSelectedColor(product.colors[0]?.name || '');
    setQuantity(1);
    setAddedFeedback(false);
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = products.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    return sameCategory.slice(0, 3);
  }, [products, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-3">Not Found</p>
        <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
          We couldn&rsquo;t find that garment
        </h1>
        <p className="mt-3 text-sm text-charcoal-soft">
          It may have been moved or is no longer part of the current edit.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block px-7 py-3 bg-charcoal text-ivory text-sm font-medium hover:bg-charcoal-soft transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const saved = isInWishlist(product.id);
  const currentImage = product.images[selectedImageIndex] || product.images[0];

  const handleAddToCart = () => {
    addToCart(product.id, selectedSize, selectedColor, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product.id, selectedSize, selectedColor, quantity);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted overflow-x-auto whitespace-nowrap">
        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link to="/shop" className="hover:text-charcoal transition-colors">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-charcoal transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-charcoal truncate">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-start">
        {/* Image Gallery */}
        <div className="lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[3/4] bg-ivory-deep overflow-hidden">
            <GarmentVisual
              image={currentImage}
              title={product.name}
              showCaption
              className="w-full h-full"
            />
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  aria-label={`View image ${idx + 1}: ${img.alt}`}
                  aria-current={idx === selectedImageIndex}
                  className={`aspect-[3/4] overflow-hidden border transition-colors ${
                    idx === selectedImageIndex
                      ? 'border-charcoal'
                      : 'border-transparent hover:border-linen'
                  }`}
                >
                  <GarmentVisual image={img} title={product.name} className="w-full h-full !p-1.5" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase Module */}
        <div className="lg:sticky lg:top-24 space-y-7">
          <div className="border-b border-linen pb-6">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">
              {product.category}
              {product.newArrival ? ' · New Arrival' : product.featured ? ' · Featured' : ''}
              {' · '}
              {product.inStock ? 'In Stock' : 'Sold Out'}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              {product.name}
            </h1>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-medium text-charcoal tabular-nums">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-base text-muted line-through tabular-nums">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
              <span className="text-xs text-muted">Inclusive of all taxes</span>
            </div>
            <p className="mt-4 text-sm text-charcoal-soft leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          {/* Colour Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Colour
              </span>
              <span className="text-sm text-charcoal">{selectedColor}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {product.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    aria-pressed={active}
                    className={`flex items-center gap-2.5 px-3.5 py-2 border text-sm transition-colors ${
                      active
                        ? 'border-charcoal bg-ivory-deep text-charcoal'
                        : 'border-linen text-charcoal-soft hover:border-charcoal'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-charcoal/20 shrink-0"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span className="whitespace-nowrap">{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Size
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs text-gold-dark hover:underline"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={`min-w-[56px] px-4 py-2.5 border text-sm transition-colors ${
                      active
                        ? 'border-charcoal bg-charcoal text-ivory'
                        : 'border-linen text-charcoal hover:border-charcoal'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & CTAs */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-linen">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-12 flex items-center justify-center text-charcoal-soft hover:text-charcoal"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-11 h-12 flex items-center justify-center text-charcoal-soft hover:text-charcoal"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAddToCart}
                className="flex-1 h-12 bg-charcoal text-ivory text-sm font-medium tracking-wide hover:bg-charcoal-soft transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                  saved
                    ? 'border-gold text-gold-dark bg-ivory-deep'
                    : 'border-linen text-charcoal-soft hover:border-charcoal hover:text-charcoal'
                }`}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={saved}
              >
                <Heart className="w-4 h-4" strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full h-11 border border-charcoal text-charcoal text-sm font-medium hover:bg-ivory-deep transition-colors"
            >
              Order via WhatsApp Checkout
            </button>
          </div>

          {/* Product Details */}
          <div className="border-t border-linen pt-6 space-y-5 text-sm text-charcoal-soft leading-relaxed">
            <p>{product.description}</p>

            <dl className="divide-y divide-linen border-t border-b border-linen">
              <div className="py-3 grid grid-cols-[100px_1fr] gap-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-muted pt-0.5">Fabric</dt>
                <dd className="text-charcoal">{product.fabric}</dd>
              </div>
              <div className="py-3 grid grid-cols-[100px_1fr] gap-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-muted pt-0.5">Fit</dt>
                <dd className="text-charcoal">{product.fit}</dd>
              </div>
              <div className="py-3 grid grid-cols-[100px_1fr] gap-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-muted pt-0.5">Care</dt>
                <dd className="text-charcoal">{product.care}</dd>
              </div>
              <div className="py-3 grid grid-cols-[100px_1fr] gap-4">
                <dt className="text-xs uppercase tracking-[0.12em] text-muted pt-0.5">Origin</dt>
                <dd className="text-charcoal">{product.origin}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-12 border-t border-linen">
          <div className="flex items-end justify-between gap-4 mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal">
              More in {product.category}
            </h2>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="text-sm text-charcoal-soft border-b border-linen hover:border-charcoal pb-0.5 transition-colors"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
        >
          <div
            className="fixed inset-0 bg-charcoal/45"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg bg-ivory border border-linen p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between border-b border-linen pb-4 mb-5">
              <h2 className="font-serif text-2xl text-charcoal">Size Guide (inches)</h2>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="p-1 text-muted hover:text-charcoal"
                aria-label="Close size guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left tabular-nums">
                <thead>
                  <tr className="border-b border-linen text-xs uppercase tracking-[0.12em] text-muted">
                    <th className="py-2.5 pr-4">Size</th>
                    <th className="py-2.5 pr-4">Chest / Bust</th>
                    <th className="py-2.5 pr-4">Waist</th>
                    <th className="py-2.5">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-linen text-charcoal">
                  <tr><td className="py-2.5 pr-4 font-medium">XS</td><td className="py-2.5 pr-4">32 – 34</td><td className="py-2.5 pr-4">26 – 28</td><td className="py-2.5">35 – 37</td></tr>
                  <tr><td className="py-2.5 pr-4 font-medium">S</td><td className="py-2.5 pr-4">34 – 36</td><td className="py-2.5 pr-4">28 – 30</td><td className="py-2.5">37 – 39</td></tr>
                  <tr><td className="py-2.5 pr-4 font-medium">M</td><td className="py-2.5 pr-4">36 – 39</td><td className="py-2.5 pr-4">30 – 33</td><td className="py-2.5">39 – 41</td></tr>
                  <tr><td className="py-2.5 pr-4 font-medium">L</td><td className="py-2.5 pr-4">39 – 42</td><td className="py-2.5 pr-4">33 – 36</td><td className="py-2.5">41 – 44</td></tr>
                  <tr><td className="py-2.5 pr-4 font-medium">XL</td><td className="py-2.5 pr-4">42 – 45</td><td className="py-2.5 pr-4">36 – 39</td><td className="py-2.5">44 – 47</td></tr>
                  <tr><td className="py-2.5 pr-4 font-medium">XXL</td><td className="py-2.5 pr-4">45 – 48</td><td className="py-2.5 pr-4">39 – 42</td><td className="py-2.5">47 – 50</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted leading-relaxed">
              Kids sizes correspond to standard age brackets (2–3Y through 10–12Y). For bespoke sleeve or length adjustments, mention it in your WhatsApp order note.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
