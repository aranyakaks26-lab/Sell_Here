import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { GarmentVisual } from '../components/GarmentVisual';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function WishlistPage() {
  const { products, wishlist, toggleWishlist, addToCart } = useStore();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <div className="border-b border-linen pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">Saved Edit</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">Your Wishlist</h1>
        </div>
        <p className="text-sm text-muted tabular-nums">
          {savedProducts.length} {savedProducts.length === 1 ? 'item' : 'items'} saved
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-20 text-center border border-linen bg-ivory-deep/50 px-6">
          <h2 className="font-serif text-2xl text-charcoal">Your wishlist is empty</h2>
          <p className="mt-2 text-sm text-muted max-w-md mx-auto">
            Save pieces you love while browsing and come back to them anytime.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-7 py-3 bg-charcoal text-ivory text-sm font-medium hover:bg-charcoal-soft transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-12">
          {savedProducts.map((product) => (
            <article key={product.id} className="flex flex-col">
              <Link to={`/product/${product.slug}`} className="aspect-[3/4] bg-ivory-deep overflow-hidden block">
                <GarmentVisual
                  image={product.images[0]}
                  title={product.name}
                  className="w-full h-full"
                  imgClassName="hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>
              <div className="pt-4 flex flex-col flex-1">
                <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
                  {product.category}
                </p>
                <h2 className="mt-1 font-serif text-lg text-charcoal">
                  <Link to={`/product/${product.slug}`} className="hover:text-gold-dark transition-colors">
                    {product.name}
                  </Link>
                </h2>
                <p className="mt-1 text-[15px] font-medium text-charcoal tabular-nums">
                  {formatINR(product.price)}
                </p>
                <div className="mt-4 pt-3 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(product.id, product.sizes[0], product.colors[0].name, 1)
                    }
                    className="flex-1 h-10 bg-charcoal text-ivory text-xs font-medium tracking-wide hover:bg-charcoal-soft transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className="w-10 h-10 border border-linen text-muted hover:text-charcoal hover:border-charcoal flex items-center justify-center transition-colors"
                    aria-label={`Remove ${product.name} from wishlist`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
