export const STORE_CONFIG = {
  name: 'Siara Store',
  tagline: 'Timeless silhouettes in handwoven linen, silk, and organic cotton.',
  /**
   * WhatsApp number in international format without "+" or spaces.
   * Example for India: "919876543210"
   */
  whatsappNumber: '919876543210',
  currencySymbol: '₹',
  freeShippingThreshold: 2999,
  shippingFee: 149,
  email: 'hello@siarastore.com',
  phoneDisplay: '+91 98765 43210',
  address: '14, Connaught Place Inner Circle, New Delhi 110001, India',
  hours: 'Monday – Saturday, 10:30 AM – 8:00 PM IST',
  heroImage: 'src/assets/images/siara_hero_banner_1798706510698.jpg',
  categoryImages: {
    Women: 'src/assets/images/siara_women_chanderi_1798706510861.jpg',
    Men: 'src/assets/images/siara_men_bandhgala_1798706510502.jpg',
    Kids: 'src/assets/images/siara_kids_festive_1798706512345.jpg',
  },
  social: {
    instagram: 'https://instagram.com/siarastore',
    pinterest: 'https://pinterest.com/siarastore',
  },
} as const;
