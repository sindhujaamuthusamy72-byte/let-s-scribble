import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import {
  formatINR,
  getCategoryMeta,
  getProductBySlugOrId,
} from '@/data/productsCatalog';
import { useShop } from '@/hooks/useShop';
import './ProductDetailPage.css';

export function ProductDetailPage() {
  const { productId } = useParams();
  const product = getProductBySlugOrId(productId);

  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setSelectedColor(product.colors?.[0] || '');
    setSelectedSize(product.sizes?.[0] || '');
    setQuantity(1);
  }, [product]);

  if (!product) {
    return (
      <section className="product-detail-page">
        <Container className="product-detail-page__container">
          <div className="product-detail-missing">
            <h1>Stationery piece not found</h1>
            <p>We couldn&apos;t locate that stationery item in our studio shelves.</p>
            <Link to="/products" className="catalogue-return-btn">
              <ArrowLeft size={14} strokeWidth={1.65} aria-hidden="true" />
              <span>Return to all products</span>
            </Link>
          </div>
        </Container>
      </section>
    );
  }

  const categoryMeta = getCategoryMeta(product.category);
  const saved = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;
  const totalPrice = product.price * quantity;

  return (
    <section className="product-detail-page">
      <Container className="product-detail-page__container">
        <div className="product-detail__nav">
          <nav className="catalogue-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} strokeWidth={1.6} aria-hidden="true" />
            <Link to="/products">Products</Link>
            <ChevronRight size={13} strokeWidth={1.6} aria-hidden="true" />
            <Link to={categoryMeta.to}>{categoryMeta.label}</Link>
            <ChevronRight size={13} strokeWidth={1.6} aria-hidden="true" />
            <span aria-current="page">{product.name}</span>
          </nav>

          <Link to={categoryMeta.to} className="catalogue-return-btn">
            <ArrowLeft size={14} strokeWidth={1.65} aria-hidden="true" />
            <span>Back to {categoryMeta.label}</span>
          </Link>
        </div>

        <div className="product-detail__grid">
          <div className="product-detail__media">
            <img
              src={product.image}
              alt={product.name}
              className="product-detail__img"
            />
          </div>

          <div className="product-detail__info">
            <p className="product-detail__eyebrow">
              {product.brand} · {product.type}
            </p>
            <h1 className="product-detail__title">{product.name}</h1>

            <div className="product-detail__price-bar">
              <span className="product-detail__price">{formatINR(product.price)}</span>
              <span className="product-detail__pack">{product.packSize}</span>
              <span className={`product-detail__stock ${outOfStock ? 'is-out' : ''}`.trim()}>
                {outOfStock ? 'Out of stock' : `In stock (${product.stock} available)`}
              </span>
            </div>

            <p className="product-detail__description">{product.description}</p>

            {product.colors?.length > 0 && (
              <div className="product-detail__variants">
                <span className="product-detail__variant-label">Finish / Palette:</span>
                <div className="product-detail__chips">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`product-detail__chip ${selectedColor === color ? 'is-active' : ''}`.trim()}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="product-detail__variants">
                <span className="product-detail__variant-label">Size / Spec:</span>
                <div className="product-detail__chips">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`product-detail__chip ${selectedSize === size ? 'is-active' : ''}`.trim()}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="product-detail__purchase">
              <div className="product-detail__qty-wrap">
                <span className="product-detail__variant-label">Quantity</span>
                <div className="product-detail__qty">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={outOfStock || quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    <Minus size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <span aria-live="polite">{quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={outOfStock || quantity >= product.stock}
                    onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  >
                    <Plus size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="product-detail__total">
                <span className="product-detail__variant-label">Total</span>
                <strong className="product-detail__total-amount">
                  {formatINR(totalPrice)}
                </strong>
              </div>
            </div>

            <div className="product-detail__actions">
              <button
                type="button"
                className="product-detail__add-btn"
                disabled={outOfStock}
                onClick={() =>
                  addToCart(product, {
                    color: selectedColor || product.colors?.[0],
                    size: selectedSize || product.sizes?.[0],
                    quantity,
                  })
                }
              >
                <ShoppingBag size={16} strokeWidth={1.65} aria-hidden="true" />
                <span>{outOfStock ? 'Out of Stock' : `Add to Cart · ${formatINR(totalPrice)}`}</span>
              </button>

              <button
                type="button"
                className={`product-detail__wish-btn ${saved ? 'is-saved' : ''}`.trim()}
                aria-pressed={saved}
                onClick={() => toggleWishlist(product)}
              >
                <Heart size={16} strokeWidth={1.65} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
                <span>{saved ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
