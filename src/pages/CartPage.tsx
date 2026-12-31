import { ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GarmentVisual } from '../components/GarmentVisual';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function CartPage() {
  const {
    cart,
    getProductById,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    shippingFee,
    cartTotal,
  } = useStore();

  const items = cart
    .map((entry) => {
      const product = getProductById(entry.productId);
      return product ? { ...entry, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const amountForFreeShipping = Math.max(0, STORE_CONFIG.freeShippingThreshold - cartSubtotal);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <div className="border-b border-linen pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">Shopping Bag</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">Your Selection</h1>
        </div>
        <Link
          to="/shop"
          className="text-sm text-charcoal-soft border-b border-linen hover:border-charcoal pb-0.5 self-start sm:self-auto transition-colors"
        >
          Continue Shopping
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="py-20 text-center border border-linen bg-ivory-deep/50 px-6">
          <h2 className="font-serif text-2xl text-charcoal">Your bag is currently empty</h2>
          <p className="mt-2 text-sm text-muted max-w-md mx-auto">
            Explore our latest linen, silk, and organic cotton garments for Women, Men, and Kids.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block px-7 py-3 bg-charcoal text-ivory text-sm font-medium hover:bg-charcoal-soft transition-colors"
          >
            Shop the Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">
          {/* Item List */}
          <div className="divide-y divide-linen border-b border-linen">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="py-6 first:pt-0 grid grid-cols-[96px_1fr] sm:grid-cols-[120px_1fr] gap-5 sm:gap-7"
              >
                <Link
                  to={`/product/${item.product.slug}`}
                  className="aspect-[3/4] bg-ivory-deep overflow-hidden block"
                >
                  <GarmentVisual
                    image={item.product.images[0]}
                    title={item.product.name}
                    className="w-full h-full !p-1.5"
                  />
                </Link>

                <div className="flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
                        {item.product.category}
                      </p>
                      <h2 className="mt-1 font-serif text-lg sm:text-xl text-charcoal truncate">
                        <Link
                          to={`/product/${item.product.slug}`}
                          className="hover:text-gold-dark transition-colors"
                        >
                          {item.product.name}
                        </Link>
                      </h2>
                      <p className="mt-1.5 text-sm text-charcoal-soft">
                        Colour: {item.color} <span className="mx-1.5 text-linen">·</span> Size: {item.size}
                      </p>
                    </div>
                    <p className="text-base font-medium text-charcoal tabular-nums shrink-0">
                      {formatINR(item.product.price * item.quantity)}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div className="inline-flex items-center border border-linen">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.size, item.color, item.quantity - 1)
                        }
                        className="w-9 h-9 flex items-center justify-center text-charcoal-soft hover:text-charcoal"
                        aria-label={`Decrease quantity of ${item.product.name}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.size, item.color, item.quantity + 1)
                        }
                        className="w-9 h-9 flex items-center justify-center text-charcoal-soft hover:text-charcoal"
                        aria-label={`Increase quantity of ${item.product.name}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.size, item.color)}
                      className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-charcoal transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-24 bg-ivory-deep border border-linen p-6 sm:p-7 space-y-5">
            <h2 className="font-serif text-2xl text-charcoal">Order Summary</h2>

            <div className="text-xs text-charcoal-soft border-b border-linen pb-4">
              {amountForFreeShipping === 0 ? (
                <p>Your order qualifies for complimentary pan-India shipping.</p>
              ) : (
                <p>
                  Add <span className="font-medium text-charcoal tabular-nums">{formatINR(amountForFreeShipping)}</span> more for complimentary shipping.
                </p>
              )}
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-charcoal-soft">Subtotal</dt>
                <dd className="text-charcoal font-medium tabular-nums">{formatINR(cartSubtotal)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-charcoal-soft">Shipping</dt>
                <dd className="text-charcoal font-medium tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                </dd>
              </div>
              <div className="pt-3 border-t border-linen flex items-center justify-between text-base">
                <dt className="font-serif text-lg text-charcoal">Total</dt>
                <dd className="font-semibold text-charcoal tabular-nums">{formatINR(cartTotal)}</dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="w-full py-3.5 bg-charcoal text-ivory text-sm font-medium tracking-wide hover:bg-charcoal-soft transition-colors flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-xs text-muted leading-relaxed text-center">
              No online payment required. Complete your order securely with our team on WhatsApp.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
