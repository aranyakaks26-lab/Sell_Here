import { STORE_CONFIG } from '../config/store';
import type { CartItem, CheckoutDetails, Product } from '../types/store';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return `${STORE_CONFIG.currencySymbol}${inrFormatter.format(amount)}`;
}

export function buildWhatsAppOrderMessage(
  items: Array<CartItem & { product: Product }>,
  subtotal: number,
  shipping: number,
  total: number,
  details: CheckoutDetails,
  orderRef: string
): string {
  const lines: string[] = [
    `Hello ${STORE_CONFIG.name}, I would like to place an order.`,
    '',
    `Order Reference: ${orderRef}`,
    '',
    'Items:',
  ];

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.product.name} — Size: ${item.size}, Colour: ${item.color} × ${item.quantity} = ${formatINR(item.product.price * item.quantity)}`
    );
  });

  lines.push('');
  lines.push(`Subtotal: ${formatINR(subtotal)}`);
  lines.push(`Shipping: ${shipping === 0 ? 'Complimentary' : formatINR(shipping)}`);
  lines.push(`Total Payable: ${formatINR(total)}`);
  lines.push('');
  lines.push('Delivery Details:');
  lines.push(`Name: ${details.fullName.trim()}`);
  lines.push(`Phone: ${details.phone.trim()}`);
  lines.push(
    `Address: ${details.address.trim()}, ${details.city.trim()}, ${details.state.trim()} - ${details.pincode.trim()}`
  );

  if (details.notes?.trim()) {
    lines.push(`Notes: ${details.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const number = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
