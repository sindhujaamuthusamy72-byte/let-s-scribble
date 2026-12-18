import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { formatINR } from '@/data/productsCatalog';
import { useShop } from '@/hooks/useShop';
import './ProductCard.css';

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [quantity, setQuantity] = useState(1);

  const saved = isInWishlist(product.id);
  const outOfStock = product.stock <= 0;
  const lineTotal = product.price * quantity;

  const handleDecrement = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleIncrement = () => {
    setQuantity((q) => Math.min(product.stock, q + 1));
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link
          to={`/products/${product.slug}`}
          className="product-card__media-link"
          aria-label={product.name}
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-card__img"
            loading="lazy"
          />
        </Link>

        <button
          type="button"
          className={`product-card__wishlist ${saved ? 'is-saved' : ''}`.trim()}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product)}
        >
          <Heart size={14} strokeWidth={1.65} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">
          <Link to={`/products/${product.slug}`} className="product-card__title-link">
            {product.name}
          </Link>
        </h3>

        <div className="product-card__price-row">
          <span className="product-card__price">{formatINR(product.price)}</span>
          <span className={`product-card__stock ${outOfStock ? 'is-out' : ''}`.trim()}>
            {outOfStock ? 'Out of stock' : `In stock · ${product.stock}`}
          </span>
        </div>

        <p className="product-card__pack">{product.packSize}</p>

        <div className="product-card__controls">
          <div className="product-card__qty" aria-label={`Quantity for ${product.name}`}>
            <button
              type="button"
              className="product-card__qty-btn"
              aria-label="Decrease quantity"
              disabled={outOfStock || quantity <= 1}
              onClick={handleDecrement}
            >
              <Minus size={12} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span className="product-card__qty-val" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className="product-card__qty-btn"
              aria-label="Increase quantity"
              disabled={outOfStock || quantity >= product.stock}
              onClick={handleIncrement}
            >
              <Plus size={12} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="product-card__add-btn"
            disabled={outOfStock}
            onClick={() =>
              addToCart(product, {
                color: product.colors?.[0],
                size: product.sizes?.[0],
                quantity,
              })
            }
          >
            <ShoppingBag size={13} strokeWidth={1.65} aria-hidden="true" />
            <span>
              {outOfStock
                ? 'Out of stock'
                : quantity > 1
                  ? `Add · ${formatINR(lineTotal)}`
                  : 'Add to Cart'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

