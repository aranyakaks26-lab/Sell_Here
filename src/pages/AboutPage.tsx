import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STORE_CONFIG } from '../config/store';
import { resolveAssetUrl } from '../utils/assets';

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-20">
      {/* Intro Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
        <div className="flex flex-col justify-center space-y-6">
          <p className="text-xs uppercase tracking-[0.18em] text-muted">Our Story</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.1]">
            Made slowly, worn for seasons
          </h1>
          <p className="text-base text-charcoal-soft leading-relaxed max-w-lg">
            {STORE_CONFIG.name} began with a simple idea: clothing for the whole family should feel effortless, breathable, and quietly refined. Working alongside small weaving clusters in Chanderi, Bhagalpur, Varanasi, and Jaipur, we release small seasonal edits in natural linen, silk-cotton, and organic mulmul.
          </p>
          <p className="text-base text-charcoal-soft leading-relaxed max-w-lg">
            Rather than chasing fleeting trends, every piece is cut in honest proportions and muted ivory, sand, charcoal, and antique gold tones designed to pair seamlessly across years.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2.5 bg-charcoal text-ivory px-7 py-3.5 text-sm font-medium hover:bg-charcoal-soft transition-colors"
            >
              <span>View the Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="aspect-[4/5] lg:aspect-auto lg:min-h-[520px] bg-ivory-deep overflow-hidden">
          <img
            src={resolveAssetUrl(STORE_CONFIG.categoryImages.Women)}
            alt="Handwoven Chanderi silk garment detail at Siara Store"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_20%]"
          />
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-linen pt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-gold-dark mb-3">01. Honest Fibres</p>
          <h2 className="font-serif text-2xl text-charcoal">Natural from yarn to hem</h2>
          <p className="mt-3 text-sm text-charcoal-soft leading-relaxed">
            Every garment prioritizes breathable natural weaves lined in soft cotton mulmul so it feels cool and gentle through warm days and long evenings.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-gold-dark mb-3">02. Small-Batch Craft</p>
          <h2 className="font-serif text-2xl text-charcoal">Thoughtful production</h2>
          <p className="mt-3 text-sm text-charcoal-soft leading-relaxed">
            We produce limited quantities per colourway to honour artisan pacing and eliminate excess inventory—each piece is finished and inspected by hand.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-gold-dark mb-3">03. Human Care</p>
          <h2 className="font-serif text-2xl text-charcoal">Personal WhatsApp service</h2>
          <p className="mt-3 text-sm text-charcoal-soft leading-relaxed">
            Have a question on sleeve length or festive pairing? Message our New Delhi boutique directly on WhatsApp for real styling advice before dispatch.
          </p>
        </div>
      </section>
    </div>
  );
}
