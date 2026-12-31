import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 lg:py-32 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-gold-dark mb-4">Error 404</p>
      <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-tight">
        This page has wandered off the rack
      </h1>
      <p className="mt-4 text-base text-charcoal-soft leading-relaxed max-w-md mx-auto">
        The link you followed may be outdated or mistyped. Let us guide you back to our latest collection.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="px-7 py-3 bg-charcoal text-ivory text-sm font-medium hover:bg-charcoal-soft transition-colors"
        >
          Back to Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-7 py-3 border border-charcoal text-charcoal text-sm font-medium hover:bg-ivory-deep transition-colors"
        >
          <span>Shop Collection</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
