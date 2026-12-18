import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { formatINR } from '@/data/productsCatalog';
import { useAuth } from '@/hooks/useAuth';
import { useShop } from '@/hooks/useShop';
import './CartPage.css';

export function CheckoutPage() {
  const { user } = useAuth();
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    giftWrap,
    giftWrapCost,
    giftNote,
    isBirthdayDiscountActive,
    birthdayDiscountRate,
    birthdayDiscountAmount,
    hasComplimentaryBirthdayGift,
    cartTotal,
    clearCart,
  } = useShop();

  const [orderPlaced, setOrderPlaced] = useState(false);

  return (
    <section className="cart-page">
      <Container className="cart-page__container">
        <div className="catalogue-nav-row">
          <h1 className="catalogue-header__title">Checkout Summary</h1>
          <Link to="/cart" className="catalogue-return-btn">
            <ArrowLeft size={14} strokeWidth={1.65} aria-hidden="true" />
            <span>Back to Shopping Bag</span>
          </Link>
        </div>

        {orderPlaced ? (
          <div className="catalogue-empty" style={{ marginTop: '1.5rem' }}>
            <CheckCircle2
              size={34}
              strokeWidth={1.5}
              style={{ margin: '0 auto 0.75rem', color: '#65734E' }}
              aria-hidden="true"
            />
            <h2 className="catalogue-empty__title">Preview order confirmed</h2>
            <p className="catalogue-empty__text">
              Thank you{user?.email ? `, ${user.email}` : ''}. Live payment gateway integration is
              pending confirmation for a future release.
            </p>
            <Link to="/products" className="catalogue-return-btn">
              Return to all products
            </Link>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="catalogue-empty" style={{ marginTop: '1.5rem' }}>
            <h2 className="catalogue-empty__title">Nothing ready for checkout</h2>
            <p className="catalogue-empty__text">Add stationery items to your bag before checking out.</p>
            <Link to="/products" className="catalogue-return-btn">
              Browse stationery
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-list">
              {cartItems.map((entry) => (
                <div key={entry.key} className="cart-item">
                  <img src={entry.product.image} alt={entry.product.name} className="cart-item__media" />
                  <div className="cart-item__details">
                    <h2 className="cart-item__title">{entry.product.name}</h2>
                    <p className="cart-item__variant">
                      Qty {entry.quantity} × {formatINR(entry.product.price)} ({entry.variantColor})
                    </p>
                  </div>
                  <strong className="cart-item__total">{formatINR(entry.lineTotal)}</strong>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <h2 className="cart-summary__title">Payment &amp; Dispatch Note</h2>
              <p className="cart-item__variant" style={{ marginBottom: '1rem' }}>
                Customer: {user?.email || 'Guest'} · Live payment gateway pending final confirmation.
              </p>

              {giftWrap && giftNote && (
                <p className="cart-item__variant" style={{ marginBottom: '1rem' }}>
                  Gift note: &ldquo;{giftNote}&rdquo;
                </p>
              )}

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
                  <dt>Order Total</dt>
                  <dd>{formatINR(cartTotal)}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="cart-checkout-btn"
                onClick={() => {
                  clearCart();
                  setOrderPlaced(true);
                }}
              >
                Place Preview Order · {formatINR(cartTotal)}
              </button>
            </aside>
          </div>
        )}
      </Container>
    </section>
  );
}
