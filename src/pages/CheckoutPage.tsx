import { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GarmentVisual } from '../components/GarmentVisual';
import { STORE_CONFIG } from '../config/store';
import { useStore } from '../context/StoreContext';
import type { CheckoutDetails } from '../types/store';
import { buildWhatsAppOrderMessage, buildWhatsAppUrl, formatINR } from '../utils/format';

interface OrderSnapshot {
  orderRef: string;
  message: string;
  whatsappUrl: string;
  total: number;
  customerName: string;
}

export function CheckoutPage() {
  const {
    cart,
    getProductById,
    cartSubtotal,
    shippingFee,
    cartTotal,
    clearCart,
    showToast,
  } = useStore();

  const [form, setForm] = useState<CheckoutDetails>({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutDetails, string>>>({});
  const [submittedOrder, setSubmittedOrder] = useState<OrderSnapshot | null>(null);
  const [copied, setCopied] = useState(false);

  const items = cart
    .map((entry) => {
      const product = getProductById(entry.productId);
      return product ? { ...entry, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const handleChange = (field: keyof CheckoutDetails, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof CheckoutDetails, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.address.trim() || form.address.trim().length < 6) {
      nextErrors.address = 'Please enter your street address and flat/house number.';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!form.state.trim()) {
      nextErrors.state = 'Please enter your state.';
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      nextErrors.pincode = 'Please enter a 6-digit pincode.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || items.length === 0) return;

    const orderRef = `SR-${String(Math.floor(100000 + Math.random() * 900000))}`;
    const message = buildWhatsAppOrderMessage(
      items,
      cartSubtotal,
      shippingFee,
      cartTotal,
      form,
      orderRef
    );
    const whatsappUrl = buildWhatsAppUrl(message);

    setSubmittedOrder({
      orderRef,
      message,
      whatsappUrl,
      total: cartTotal,
      customerName: form.fullName.trim(),
    });
  };

  const handleCopyMessage = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(submittedOrder.message);
      setCopied(true);
      showToast('Order message copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Unable to copy automatically — please use the WhatsApp button');
    }
  };

  if (submittedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-14 lg:py-20">
        <div className="border border-linen bg-ivory-deep/60 p-6 sm:p-10 space-y-6">
          <div className="space-y-2 border-b border-linen pb-6">
            <p className="text-xs uppercase tracking-[0.16em] text-gold-dark">Order Ready</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">
              Thank you, {submittedOrder.customerName}
            </h1>
            <p className="text-sm text-charcoal-soft leading-relaxed">
              Your order reference is <span className="font-medium text-charcoal tabular-nums">{submittedOrder.orderRef}</span> for a total of{' '}
              <span className="font-medium text-charcoal tabular-nums">{formatINR(submittedOrder.total)}</span>. Tap the button below to send your order directly to {STORE_CONFIG.name} on WhatsApp.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={submittedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-whatsapp text-ivory text-sm font-medium tracking-wide hover:opacity-95 transition-opacity flex items-center justify-center gap-2.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Order on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="w-full py-3 border border-linen bg-ivory text-charcoal text-sm font-medium hover:border-charcoal transition-colors flex items-center justify-center gap-2"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Order Summary' : 'Copy Order Message'}</span>
            </button>
          </div>

          <div className="bg-ivory border border-linen p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-muted mb-2">Message Preview</p>
            <pre className="text-xs text-charcoal-soft whitespace-pre-wrap font-sans leading-relaxed">
              {submittedOrder.message}
            </pre>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <button
              type="button"
              onClick={() => setSubmittedOrder(null)}
              className="text-charcoal-soft border-b border-linen hover:border-charcoal pb-0.5 transition-colors"
            >
              Edit delivery details
            </button>
            <Link
              to="/shop"
              onClick={() => clearCart()}
              className="text-gold-dark font-medium hover:underline"
            >
              Clear bag &amp; continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-3">Checkout</p>
        <h1 className="font-serif text-3xl text-charcoal">Your bag is empty</h1>
        <p className="mt-3 text-sm text-charcoal-soft">
          Add at least one garment before heading to WhatsApp checkout.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-block px-7 py-3 bg-charcoal text-ivory text-sm font-medium hover:bg-charcoal-soft transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <div className="border-b border-linen pb-8 mb-10">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">WhatsApp Checkout</p>
        <h1 className="font-serif text-3xl sm:text-4xl text-charcoal">Delivery Details</h1>
        <p className="mt-2 text-sm text-charcoal-soft max-w-xl">
          No online payments are collected here. Enter your delivery details and we will prepare a pre-filled WhatsApp message so our team can confirm availability, delivery timeline, and payment mode (UPI / COD).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-start">
        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="fullName" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                Full Name *
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                placeholder="Ananya Sharma"
                className="w-full px-3.5 py-3 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted/70 focus:outline-none"
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                Mobile Number *
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-3.5 py-3 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted/70 focus:outline-none tabular-nums"
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="address" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
              Street Address *
            </label>
            <textarea
              id="address"
              rows={3}
              autoComplete="street-address"
              value={form.address}
              onChange={(e) => handleChange('address', e.target.value)}
              placeholder="House / Flat number, Building name, Street, Landmark"
              className="w-full px-3.5 py-3 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted/70 focus:outline-none resize-y"
            />
            {errors.address && (
              <p className="mt-1.5 text-xs text-red-700">{errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="city" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                City *
              </label>
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                value={form.city}
                onChange={(e) => handleChange('city', e.target.value)}
                placeholder="Jaipur"
                className="w-full px-3.5 py-3 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted/70 focus:outline-none"
              />
              {errors.city && (
                <p className="mt-1.5 text-xs text-red-700">{errors.city}</p>
              )}
            </div>

            <div>
              <label htmlFor="state" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                State *
              </label>
              <input
                id="state"
                type="text"
                autoComplete="address-level1"
                value={form.state}
                onChange={(e) => handleChange('state', e.target.value)}
                placeholder="Rajasthan"
                className="w-full px-3.5 py-3 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted/70 focus:outline-none"
              />
              {errors.state && (
                <p className="mt-1.5 text-xs text-red-700">{errors.state}</p>
              )}
            </div>

            <div>
              <label htmlFor="pincode" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
                Pincode *
              </label>
              <input
                id="pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                autoComplete="postal-code"
                value={form.pincode}
                onChange={(e) => handleChange('pincode', e.target.value.replace(/\D/g, ''))}
                placeholder="302001"
                className="w-full px-3.5 py-3 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted/70 focus:outline-none tabular-nums"
              />
              {errors.pincode && (
                <p className="mt-1.5 text-xs text-red-700">{errors.pincode}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="block text-xs uppercase tracking-[0.12em] text-muted mb-2">
              Order Notes (Optional)
            </label>
            <input
              id="notes"
              type="text"
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              placeholder="Gift wrapping, sleeve alteration, or preferred delivery time"
              className="w-full px-3.5 py-3 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted/70 focus:outline-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="submit"
              className="px-8 py-4 bg-charcoal text-ivory text-sm font-medium tracking-wide hover:bg-charcoal-soft transition-colors inline-flex items-center justify-center gap-2.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Prepare WhatsApp Order</span>
            </button>
            <Link
              to="/cart"
              className="text-sm text-charcoal-soft hover:text-charcoal text-center sm:text-left"
            >
              Back to Bag
            </Link>
          </div>
        </form>

        {/* Order Summary */}
        <aside className="lg:sticky lg:top-24 bg-ivory-deep border border-linen p-6 sm:p-7 space-y-5">
          <h2 className="font-serif text-2xl text-charcoal">Order Summary</h2>

          <ul className="divide-y divide-linen max-h-[340px] overflow-y-auto pr-1">
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.size}-${item.color}`}
                className="py-3.5 first:pt-0 flex items-start gap-3.5"
              >
                <div className="w-14 aspect-[3/4] bg-ivory overflow-hidden shrink-0">
                  <GarmentVisual
                    image={item.product.images[0]}
                    title={item.product.name}
                    className="w-full h-full !p-1"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm text-charcoal leading-snug truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {item.color} · {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium text-charcoal tabular-nums shrink-0">
                  {formatINR(item.product.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <dl className="space-y-2.5 text-sm border-t border-linen pt-4">
            <div className="flex justify-between">
              <dt className="text-charcoal-soft">Subtotal</dt>
              <dd className="text-charcoal font-medium tabular-nums">{formatINR(cartSubtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-charcoal-soft">Shipping</dt>
              <dd className="text-charcoal font-medium tabular-nums">
                {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
              </dd>
            </div>
            <div className="pt-3 border-t border-linen flex justify-between text-base">
              <dt className="font-serif text-lg text-charcoal">Total</dt>
              <dd className="font-semibold text-charcoal tabular-nums">{formatINR(cartTotal)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
