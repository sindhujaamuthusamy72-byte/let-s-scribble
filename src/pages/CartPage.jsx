import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Gift, Minus, Plus, Trash2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GIFT_WRAP_FEE } from '@/context/ShopContext';
import { formatINR } from '@/data/productsCatalog';
import { useShop } from '@/hooks/useShop';
import './CartPage.css';

export function CartPage() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    giftWrap,
    setGiftWrap,
    giftWrapCost,
    giftNote,
    setGiftNote,
    isBirthdayDiscountActive,
    birthdayDiscountRate,
    birthdayDiscountAmount,
    hasComplimentaryBirthdayGift,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
  } = useShop();

  return (
    <section className="cart-page">
      <Container className="cart-page__container">
        <div className="catalogue-nav-row">
          <div>
            <h1 className="catalogue-header__title">Your Shopping Bag</h1>
            <p className="catalogue-header__count">
              {cartCount} {cartCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <Link to="/products" className="catalogue-return-btn">
            <ArrowLeft size={14} strokeWidth={1.65} aria-hidden="true" />
            <span>Continue shopping</span>
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="catalogue-empty">
            <h2 className="catalogue-empty__title">Your shopping bag is currently empty</h2>
            <p className="catalogue-empty__text">
              Explore our curated stationery shelves to add pens, notebooks, or art treasures.
            </p>
            <Link to="/products" className="catalogue-return-btn">
              Browse stationery
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-list">
              {cartItems.map((entry) => {
                const { key, product, variantColor, variantSize, quantity, lineTotal } = entry;
                return (
                  <article key={key} className="cart-item">
                    <Link to={`/products/${product.slug}`} className="cart-item__media">
                      <img src={product.image} alt={product.name} className="cart-item__img" />
                    </Link>

                    <div className="cart-item__details">
                      <h2 className="cart-item__title">
                        <Link to={`/products/${product.slug}`}>{product.name}</Link>
                      </h2>
                      <p className="cart-item__variant">
                        {variantColor} · {variantSize} · {product.packSize}
                      </p>
                      <p className="cart-item__unit">
                        {formatINR(product.price)} each · {product.stock} in stock
                      </p>
                    </div>

                    <div className="cart-item__actions">
                      <div className="product-card__qty" aria-label={`Quantity for ${product.name}`}>
                        <button
                          type="button"
                          className="product-card__qty-btn"
                          aria-label="Decrease quantity"
                          disabled={quantity <= 1}
                          onClick={() => updateCartQuantity(key, quantity - 1)}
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
                          disabled={quantity >= product.stock}
                          onClick={() => updateCartQuantity(key, quantity + 1)}
                        >
                          <Plus size={12} strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>

                      <strong className="cart-item__total">{formatINR(lineTotal)}</strong>

                      <button
                        type="button"
                        className="cart-item__remove"
                        aria-label={`Remove ${product.name}`}
                        onClick={() => removeFromCart(key)}
                      >
                        <Trash2 size={15} strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="cart-summary" aria-label="Order summary">
              <h2 className="cart-summary__title">Order Summary</h2>

              <label className="cart-gift-toggle">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                />
                <Gift size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>Add pastel satin gift wrapping (+ {formatINR(GIFT_WRAP_FEE)})</span>
              </label>

              <div className="cart-note-field">
                <label htmlFor="cart-gift-note">Personalised gift note (optional)</label>
                <textarea
                  id="cart-gift-note"
                  rows={3}
                  placeholder="Write a warm little note to tuck inside your parcel..."
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                />
              </div>

              <dl className="cart-totals">
                <div className="cart-totals__row">
                  <dt>Subtotal ({cartCount} items)</dt>
                  <dd>{formatINR(cartSubtotal)}</dd>
                </div>
                {giftWrapCost > 0 && (
                  <div className="cart-totals__row">
                    <dt>Gift wrapping</dt>
                    <dd>{formatINR(giftWrapCost)}</dd>
                  </div>
                )}
                {isBirthdayDiscountActive && birthdayDiscountAmount > 0 && (
                  <div className="cart-totals__row cart-totals__row--discount">
                    <dt>Birthday Club ({birthdayDiscountRate}% off)</dt>
                    <dd>- {formatINR(birthdayDiscountAmount)}</dd>
                  </div>
                )}
                {hasComplimentaryBirthdayGift && (
                  <div className="cart-totals__row cart-totals__row--gift">
                    <dt>Complimentary Birthday Keepsake Gift</dt>
                    <dd>Free</dd>
                  </div>
                )}
                <div className="cart-totals__row cart-totals__row--final">
                  <dt>Total</dt>
                  <dd>{formatINR(cartTotal)}</dd>
                </div>
              </dl>

              <Link to="/checkout" className="cart-checkout-btn">
                <span>Proceed to Checkout</span>
                <ArrowRight size={15} strokeWidth={1.65} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        )}
      </Container>
    </section>
  );
}
