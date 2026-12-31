import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import type { Category, SortOption } from '../types/store';

const CATEGORIES: Array<'All' | Category> = ['All', 'Women', 'Men', 'Kids'];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-2000', label: 'Under ₹2,000', min: 0, max: 1999 },
  { id: '2000-4000', label: '₹2,000 – ₹4,000', min: 2000, max: 4000 },
  { id: 'above-4000', label: 'Above ₹4,000', min: 4001, max: Infinity },
];

export function ShopPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const initialCategory = searchParams.get('category');
  const parsedCategory: 'All' | Category =
    initialCategory === 'Women' || initialCategory === 'Men' || initialCategory === 'Kids'
      ? initialCategory
      : 'All';

  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>(parsedCategory);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [selectedPriceId, setSelectedPriceId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat === 'Women' || paramCat === 'Men' || paramCat === 'Kids') {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }
    const q = searchParams.get('q');
    if (q !== null) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  const availableSizes = useMemo(() => {
    const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', '2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-12Y'];
    const set = new Set<string>();
    products.forEach((p) => {
      if (selectedCategory === 'All' || p.category === selectedCategory) {
        p.sizes.forEach((s) => set.add(s));
      }
    });
    return Array.from(set).sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }, [products, selectedCategory]);

  const updateCategory = (cat: 'All' | Category) => {
    setSelectedCategory(cat);
    setSelectedSize('All');
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSelectedSize('All');
    setSelectedPriceId('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const priceRange = PRICE_RANGES.find((r) => r.id === selectedPriceId) || PRICE_RANGES[0];

    const list = products.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedSize !== 'All' && !p.sizes.includes(selectedSize)) return false;
      if (p.price < priceRange.min || p.price > priceRange.max) return false;
      if (q) {
        const haystack = [
          p.name,
          p.category,
          p.shortDescription,
          p.fabric,
          ...p.colors.map((c) => c.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [products, searchQuery, selectedCategory, selectedSize, selectedPriceId, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    selectedSize !== 'All' ||
    selectedPriceId !== 'all';

  const FilterControls = (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-3">
          Category
        </h3>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => updateCategory(cat)}
              className={`w-full text-left py-1.5 text-sm flex items-center justify-between transition-colors ${
                selectedCategory === cat
                  ? 'text-charcoal font-medium'
                  : 'text-charcoal-soft hover:text-charcoal'
              }`}
            >
              <span>{cat === 'All' ? 'All Clothing' : cat}</span>
              {selectedCategory === cat && (
                <span className="w-1.5 h-1.5 bg-gold rounded-full" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="border-t border-linen pt-6">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-3">
          Price Range
        </h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => setSelectedPriceId(range.id)}
              className={`w-full text-left py-1.5 text-sm flex items-center justify-between transition-colors ${
                selectedPriceId === range.id
                  ? 'text-charcoal font-medium'
                  : 'text-charcoal-soft hover:text-charcoal'
              }`}
            >
              <span className="tabular-nums">{range.label}</span>
              {selectedPriceId === range.id && (
                <span className="w-1.5 h-1.5 bg-gold rounded-full" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="border-t border-linen pt-6">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted mb-3">
          Size
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSize('All')}
            className={`px-3 py-1.5 text-xs border transition-colors ${
              selectedSize === 'All'
                ? 'border-charcoal bg-charcoal text-ivory'
                : 'border-linen text-charcoal-soft hover:border-charcoal'
            }`}
          >
            All
          </button>
          {availableSizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`px-3 py-1.5 text-xs border transition-colors ${
                selectedSize === size
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-linen text-charcoal-soft hover:border-charcoal'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-linen pt-6">
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-medium text-gold-dark border-b border-gold-dark/40 hover:border-gold-dark pb-0.5 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      {/* Page Header */}
      <div className="border-b border-linen pb-8 mb-8">
        <p className="text-xs uppercase tracking-[0.16em] text-muted mb-2">Collection</p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-charcoal">
            {selectedCategory === 'All' ? 'All Clothing' : selectedCategory}
          </h1>
          <p className="text-sm text-muted tabular-nums">
            Showing {filteredProducts.length} of {products.length} pieces
          </p>
        </div>
      </div>

      {/* Search & Sort Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, fabric, or colour..."
            className="w-full pl-10 pr-4 py-2.5 bg-transparent border border-linen focus:border-charcoal text-sm text-charcoal placeholder:text-muted focus:outline-none transition-colors"
            aria-label="Search products"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-linen text-sm text-charcoal hover:border-charcoal transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <label className="flex items-center gap-2.5 text-sm text-muted">
            <span className="hidden sm:inline whitespace-nowrap">Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-ivory border border-linen focus:border-charcoal text-sm text-charcoal py-2.5 pl-3 pr-8 focus:outline-none transition-colors cursor-pointer"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-10 lg:gap-12">
        {/* Desktop Sidebar */}
        <aside aria-label="Product filters" className="hidden lg:block">
          <div className="sticky top-28">{FilterControls}</div>
        </aside>

        {/* Product Grid */}
        <div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-10">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border border-linen bg-ivory-deep/50 px-6">
              <h2 className="font-serif text-2xl text-charcoal">No matching pieces found</h2>
              <p className="mt-2 text-sm text-muted max-w-md mx-auto">
                Try adjusting your search or clearing the active filters to view our full collection.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 bg-charcoal text-ivory text-sm font-medium hover:bg-charcoal-soft transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div
            className="fixed inset-0 bg-charcoal/40"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 ml-auto w-full max-w-xs bg-ivory h-full overflow-y-auto p-6 shadow-xl flex flex-col">
            <div className="flex items-center justify-between border-b border-linen pb-4 mb-6">
              <h2 className="font-serif text-xl text-charcoal">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 text-muted hover:text-charcoal"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1">{FilterControls}</div>

            <div className="pt-6 mt-6 border-t border-linen">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full py-3 bg-charcoal text-ivory text-sm font-medium hover:bg-charcoal-soft transition-colors tabular-nums"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
