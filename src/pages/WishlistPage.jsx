import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { Container } from '@/components/ui/Container';
import { useShop } from '@/hooks/useShop';
import './ProductCataloguePage.css';

export function WishlistPage() {
  const { wishlistProducts } = useShop();

  return (
    <section className="catalogue-page">
      <Container className="catalogue-page__container">
        <div className="catalogue-nav-row">
          <h1 className="catalogue-header__title">Your Wishlist</h1>
          <Link to="/products" className="catalogue-return-btn">
            <ArrowLeft size={14} strokeWidth={1.65} aria-hidden="true" />
            <span>Explore products</span>
          </Link>
        </div>

        <p className="catalogue-header__count" style={{ marginBottom: '1.5rem' }}>
          {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'item' : 'items'}
        </p>

        {wishlistProducts.length > 0 ? (
          <div className="products-shelf-grid">
            {wishlistProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="catalogue-empty">
            <h2 className="catalogue-empty__title">Your wishlist is quietly waiting</h2>
            <p className="catalogue-empty__text">
              Tap the heart icon on any pen, notebook, or art tool to save your favourites here.
            </p>
            <Link to="/products" className="catalogue-return-btn">
              Browse stationery shelves
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
