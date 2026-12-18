import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Search, X } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { Container } from '@/components/ui/Container';
import { BUDGET_FILTERS, PRODUCT_CATEGORIES } from '@/data/productCategories';
import { getCategoryMeta, getProductsByCategory, searchCatalog } from '@/data/productsCatalog';
import './ProductCataloguePage.css';

export function ProductCataloguePage() {
  const { categorySlug = 'all' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categoryQuery, setCategoryQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedShelf, setSelectedShelf] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setCategoryQuery('');
    setSelectedType('all');
    setSelectedShelf('all');
  }, [categorySlug]);

  const categoryMeta = getCategoryMeta(categorySlug);
  const categoryProducts = useMemo(() => getProductsByCategory(categorySlug), [categorySlug]);

  const maxPriceParam = searchParams.get('maxPrice');
  const activeMaxPrice = maxPriceParam ? Number(maxPriceParam) : null;

  const availableTypes = useMemo(() => {
    const set = new Set(categoryProducts.map((p) => p.type).filter(Boolean));
    return ['all', ...Array.from(set).sort()];
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    let list = categoryProducts;

    if (categorySlug === 'all' && selectedShelf !== 'all') {
      list = list.filter((p) => p.category === selectedShelf);
    }

    if (categoryQuery.trim()) {
      list = searchCatalog(categoryQuery, list);
    }

    if (activeMaxPrice !== null && !Number.isNaN(activeMaxPrice)) {
      list = list.filter((p) => p.price <= activeMaxPrice);
    }

    if (selectedType !== 'all') {
      list = list.filter((p) => p.type === selectedType);
    }

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [
    categoryProducts,
    categorySlug,
    selectedShelf,
    categoryQuery,
    activeMaxPrice,
    selectedType,
    sortBy,
  ]);

  const headingText = activeMaxPrice
    ? `${categoryMeta.label} — Under ₹${activeMaxPrice}`
    : categoryMeta.label;

  const hasActiveFilters =
    Boolean(categoryQuery.trim()) ||
    activeMaxPrice !== null ||
    selectedType !== 'all' ||
    (categorySlug === 'all' && selectedShelf !== 'all') ||
    sortBy !== 'featured';

  const handleSelectBudget = (maxPrice) => {
    const next = new URLSearchParams(searchParams);
    if (maxPrice === null || activeMaxPrice === maxPrice) {
      next.delete('maxPrice');
    } else {
      next.set('maxPrice', String(maxPrice));
    }
    setSearchParams(next, { replace: true });
  };

  const handleClearAll = () => {
    setCategoryQuery('');
    setSelectedType('all');
    setSelectedShelf('all');
    setSortBy('featured');
    if (searchParams.has('maxPrice')) {
      const next = new URLSearchParams(searchParams);
      next.delete('maxPrice');
      setSearchParams(next, { replace: true });
    }
  };

  const subCategories = PRODUCT_CATEGORIES.filter((c) => c.id !== 'all-stationery');

  return (
    <section className="catalogue-page">
      <Container className="catalogue-page__container">
        {/* Breadcrumb + Return CTA */}
        <div className="catalogue-nav-row">
          <nav className="catalogue-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} strokeWidth={1.6} aria-hidden="true" />
            <Link to="/products">Products</Link>
            <ChevronRight size={13} strokeWidth={1.6} aria-hidden="true" />
            <span aria-current="page">{categoryMeta.label}</span>
          </nav>

          <Link to="/products" className="catalogue-return-btn">
            <ArrowLeft size={14} strokeWidth={1.65} aria-hidden="true" />
            <span>Return to all products</span>
          </Link>
        </div>

        {/* Header & Category Search Bar */}
        <header className="catalogue-header">
          <div className="catalogue-header__copy">
            <h1 className="catalogue-header__title">{headingText}</h1>
            <p className="catalogue-header__count">
              {filteredProducts.length === categoryProducts.length
                ? `${categoryProducts.length} curated ${categoryProducts.length === 1 ? 'item' : 'items'}`
                : `Showing ${filteredProducts.length} of ${categoryProducts.length} items`}
            </p>
          </div>

          <form
            className="catalogue-search"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <Search size={15} strokeWidth={1.6} className="catalogue-search__icon" aria-hidden="true" />
            <label htmlFor="category-search-input" className="sr-only">
              Search in {categoryMeta.label}
            </label>
            <input
              id="category-search-input"
              type="text"
              className="catalogue-search__input"
              placeholder={`Search in ${categoryMeta.label.toLowerCase()}...`}
              value={categoryQuery}
              onChange={(event) => setCategoryQuery(event.target.value)}
            />
            {categoryQuery && (
              <button
                type="button"
                className="catalogue-search__clear"
                aria-label="Clear category search"
                onClick={() => setCategoryQuery('')}
              >
                <X size={13} strokeWidth={1.7} aria-hidden="true" />
              </button>
            )}
          </form>
        </header>

        {/* Compact Filter & Sort Toolbar (exact #F3E8D8 theme) */}
        <div className="catalogue-toolbar" role="region" aria-label="Filter and sort products">
          <div className="catalogue-toolbar__budgets">
            <span className="catalogue-toolbar__label">Price:</span>
            <button
              type="button"
              className={`catalogue-pill ${activeMaxPrice === null ? 'is-active' : ''}`.trim()}
              onClick={() => handleSelectBudget(null)}
            >
              All prices
            </button>
            {BUDGET_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`catalogue-pill ${activeMaxPrice === filter.maxPrice ? 'is-active' : ''}`.trim()}
                aria-pressed={activeMaxPrice === filter.maxPrice}
                onClick={() => handleSelectBudget(filter.maxPrice)}
              >
                Under ₹{filter.maxPrice}
              </button>
            ))}
          </div>

          <div className="catalogue-toolbar__selects">
            {categorySlug === 'all' && (
              <label className="catalogue-select-wrap">
                <span className="sr-only">Filter by category</span>
                <select
                  className="catalogue-select"
                  value={selectedShelf}
                  onChange={(event) => setSelectedShelf(event.target.value)}
                >
                  <option value="all">All categories</option>
                  {subCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="catalogue-select-wrap">
              <span className="sr-only">Filter by product type</span>
              <select
                className="catalogue-select"
                value={selectedType}
                onChange={(event) => setSelectedType(event.target.value)}
              >
                {availableTypes.map((typeOpt) => (
                  <option key={typeOpt} value={typeOpt}>
                    {typeOpt === 'all' ? 'All types' : typeOpt}
                  </option>
                ))}
              </select>
            </label>

            <label className="catalogue-select-wrap">
              <span className="sr-only">Sort products</span>
              <select
                className="catalogue-select"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort by price"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>

            {hasActiveFilters && (
              <button
                type="button"
                className="catalogue-clear-btn"
                onClick={handleClearAll}
              >
                <X size={13} strokeWidth={1.7} aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="products-shelf-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="catalogue-empty">
            <h2 className="catalogue-empty__title">No matching stationery found</h2>
            <p className="catalogue-empty__text">
              Try clearing your search or choosing a wider price filter inside{' '}
              {categoryMeta.label.toLowerCase()}.
            </p>
            <button type="button" className="catalogue-clear-btn" onClick={handleClearAll}>
              Clear filters
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
