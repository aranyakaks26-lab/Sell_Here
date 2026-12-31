import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { formatINR } from '../utils/format';
import { GarmentVisual } from './GarmentVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useStore();
  const saved = isInWishlist(product.id);
  const primaryImage = product.images[0];

  const metaParts: string[] = [product.category];
  if (product.newArrival) metaParts.push('New Arrival');
  else if (product.featured) metaParts.push('Featured');

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] bg-ivory-deep overflow-hidden">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <GarmentVisual
            image={primaryImage}
            title={product.name}
            className="w-full h-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center transition-colors ${
            saved
              ? 'bg-ivory/95 text-gold-dark'
              : 'bg-ivory/85 text-charcoal-soft hover:text-charcoal hover:bg-ivory'
          }`}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
        >
          <Heart className="w-4 h-4" strokeWidth={1.6} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="pt-3.5 flex flex-col flex-1">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted">
          {metaParts.join(' · ')}
        </p>

        <h3 className="mt-1 font-serif text-[17px] leading-snug text-charcoal">
          <Link
            to={`/product/${product.slug}`}
            className="hover:text-gold-dark transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto pt-1.5 flex items-baseline gap-2.5">
          <span className="text-[15px] font-medium text-charcoal tabular-nums">
            {formatINR(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted line-through tabular-nums">
              {formatINR(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
