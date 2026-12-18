import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { BudgetShortcut } from '@/components/products/BudgetShortcut';
import { CategoryCard } from '@/components/products/CategoryCard';
import { KitBuilderBanner } from '@/components/products/KitBuilderBanner';
import { ProductCard } from '@/components/products/ProductCard';
import { Container } from '@/components/ui/Container';
import { PRODUCT_CATEGORIES } from '@/data/productCategories';
import { searchCatalog } from '@/data/productsCatalog';
import './ProductsPage.css';

const SEARCH_SUGGESTIONS = ['gel pen', 'pastel', 'notebook', 'fountain pen', 'watercolour', 'memo pad'];

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const trimmedQuery = query.trim();

  const matchingProducts = useMemo(() => {
    if (!trimmedQuery) return [];
    return searchCatalog(trimmedQuery);
  }, [trimmedQuery]);

  const handleSearchChange = (event) => {
    const nextVal = event.target.value;
    setQuery(nextVal);
    if (!nextVal.trim() && urlQuery) {
      const next = new URLSearchParams(searchParams);
      next.delete('q');
      setSearchParams(next, { replace: true });
    }
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (trimmedQuery) {
      next.set('q', trimmedQuery);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleClearSearch = () => {
    setQuery('');
    if (urlQuery) {
      const next = new URLSearchParams(searchParams);
      next.delete('q');
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <div className="products-page">
      <Container className="products-page__container">
        {/* Compact Editorial Introduction */}
        <header className="products-intro">
          <h1 className="products-intro__heading">
            <span className="products-intro__serif">Little things for</span>{' '}
            <span className="products-intro__script">big ideas.</span>
          </h1>
          <p className="products-intro__subtitle">
            Find a little something for every kind of creative mind.
          </p>
        </header>

        {/* Search Bar + Category Heading + Budget Shortcut */}
        <section className="products-categories" aria-labelledby="shop-by-category">
          <div className="products-categories__bar">
            <h2 id="shop-by-category" className="products-categories__heading">
              Shop by category
            </h2>

            <div className="products-controls">
              <form className="products-search" role="search" onSubmit={handleSearchSubmit}>
                <Search
                  size={15}
                  strokeWidth={1.6}
                  className="products-search__icon"
                  aria-hidden="true"
                />
                <label htmlFor="products-catalogue-search" className="sr-only">
                  Search stationery essentials
                </label>
                <input
                  id="products-catalogue-search"
                  type="text"
                  className="products-search__input"
                  placeholder="Find your little essentials..."
                  value={query}
                  onChange={handleSearchChange}
                />
                {query && (
                  <button
                    type="button"
                    className="products-search__clear"
                    aria-label="Clear search"
                    onClick={handleClearSearch}
                  >
                    <X size={14} strokeWidth={1.7} aria-hidden="true" />
                  </button>
                )}
              </form>

              <BudgetShortcut />
            </div>
          </div>

          {trimmedQuery ? (
            <div className="products-search-results">
              <div className="products-search-results__bar">
                <p className="products-search-results__count">
                  {matchingProducts.length === 0
                    ? `No stationery matched "${trimmedQuery}".`
                    : `${matchingProducts.length} ${matchingProducts.length === 1 ? 'essential' : 'essentials'} matching "${trimmedQuery}"`}
                </p>
                <button
                  type="button"
                  className="products-search-results__reset"
                  onClick={handleClearSearch}
                >
                  Show all categories
                </button>
              </div>

              {matchingProducts.length > 0 ? (
                <div className="products-shelf-grid">
                  {matchingProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="products-search-empty">
                  <p className="products-search-empty__title">
                    Nothing matched &ldquo;{trimmedQuery}&rdquo; in our stationery studio.
                  </p>
                  <p className="products-search-empty__hint">
                    Try searching by name, colour, or stationery category:
                  </p>
                  <div className="products-search-empty__chips">
                    {SEARCH_SUGGESTIONS.map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="products-search-empty__chip"
                        onClick={() => setQuery(term)}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="products-categories__grid">
              {PRODUCT_CATEGORIES.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          )}
        </section>

        {/* Build Your Own Kit Promotional Banner */}
        <KitBuilderBanner />
      </Container>
    </div>
  );
}
