import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Minus, Plus, RotateCcw, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { CURATED_KITS } from '@/data/curatedKits';
import { PRODUCT_CATEGORIES } from '@/data/productCategories';
import { formatINR, getProductBySlugOrId, PRODUCTS_CATALOG } from '@/data/productsCatalog';
import { useAuth } from '@/hooks/useAuth';
import { useShop } from '@/hooks/useShop';
import './WhyChooseUsPage.css';

function DaintyBow({ className = '' }) {
  return (
    <svg
      className={className}
      width="74"
      height="30"
      viewBox="0 0 92 36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M46 15.5C38.5 7 25 3.5 23 11.2C21.3 17.6 35 19.2 46 15.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 15.5C53.5 7 67 3.5 69 11.2C70.7 17.6 57 19.2 46 15.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44.5 16.5C34 22.5 22 28.5 6 31.5M47.5 16.5C58 22.5 70 28.5 86 31.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <circle cx="46" cy="15.5" r="2.2" fill="var(--color-bg-primary)" stroke="currentColor" strokeWidth="1.15" />
    </svg>
  );
}

function FlourishWave() {
  return (
    <svg
      className="wcu-birthday__wave"
      width="156"
      height="14"
      viewBox="0 0 156 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 7.5C34 12.5 60 1.5 92 7C118 11.5 137 6 152 4.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

function buildInitialKitsState() {
  return CURATED_KITS.reduce((acc, kit) => {
    acc[kit.id] = kit.defaultItems.map((entry) => ({ ...entry }));
    return acc;
  }, {});
}

export function WhyChooseUsPage() {
  const customiserRef = useRef(null);

  const { user, birthdayInfo, isAuthenticated, openSignInModal } = useAuth();
  const { activateBirthdayPrivilege, addKitToCart } = useShop();

  const [birthdayModalOpen, setBirthdayModalOpen] = useState(false);
  const [birthdayModalState, setBirthdayModalState] = useState(null);

  const [kitsState, setKitsState] = useState(buildInitialKitsState);
  const [selectedKitId, setSelectedKitId] = useState(null);
  const [extraProductId, setExtraProductId] = useState(() => PRODUCTS_CATALOG[0]?.id || '');
  const [addedKitTitle, setAddedKitTitle] = useState('');

  const groupedCatalogueOptions = useMemo(() => {
    return PRODUCT_CATEGORIES.filter((cat) => cat.id !== 'all-stationery').map((cat) => ({
      slug: cat.id,
      label: cat.label,
      items: PRODUCTS_CATALOG.filter((p) => p.category === cat.id && p.stock > 0),
    }));
  }, []);

  useEffect(() => {
    if (!birthdayModalOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setBirthdayModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [birthdayModalOpen]);

  const handleClaimBirthday = () => {
    if (!isAuthenticated) {
      setBirthdayModalState({ status: 'auth-required' });
      setBirthdayModalOpen(true);
      return;
    }
    const result = activateBirthdayPrivilege();
    setBirthdayModalState(result);
    setBirthdayModalOpen(true);
  };

  const selectedKit = useMemo(
    () => CURATED_KITS.find((kit) => kit.id === selectedKitId) || null,
    [selectedKitId]
  );

  const selectedKitRows = useMemo(() => {
    if (!selectedKit) return [];
    const rawItems = kitsState[selectedKit.id] || [];
    return rawItems
      .map((entry, idx) => {
        const product = getProductBySlugOrId(entry.productId);
        if (!product) return null;
        return {
          slotIndex: idx,
          product,
          quantity: Math.max(1, Math.min(product.stock || 1, entry.quantity)),
        };
      })
      .filter(Boolean);
  }, [selectedKit, kitsState]);

  const selectedKitTotal = useMemo(
    () => selectedKitRows.reduce((sum, row) => sum + row.product.price * row.quantity, 0),
    [selectedKitRows]
  );

  const selectedKitCount = useMemo(
    () => selectedKitRows.reduce((sum, row) => sum + row.quantity, 0),
    [selectedKitRows]
  );

  const handleSelectKit = (kitId) => {
    setSelectedKitId(kitId);
    setAddedKitTitle('');
    window.setTimeout(() => {
      customiserRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const handleSwapProduct = (slotIndex, nextProductId) => {
    if (!selectedKit) return;
    const nextProduct = getProductBySlugOrId(nextProductId);
    if (!nextProduct) return;

    setAddedKitTitle('');
    setKitsState((prev) => {
      const currentList = [...(prev[selectedKit.id] || [])];
      const currentRow = currentList[slotIndex];
      if (!currentRow) return prev;
      currentList[slotIndex] = {
        productId: nextProduct.id,
        quantity: Math.min(Math.max(1, currentRow.quantity), nextProduct.stock || 1),
      };
      return { ...prev, [selectedKit.id]: currentList };
    });
  };

  const handleAdjustQuantity = (slotIndex, delta) => {
    if (!selectedKit) return;
    setAddedKitTitle('');
    setKitsState((prev) => {
      const currentList = [...(prev[selectedKit.id] || [])];
      const row = currentList[slotIndex];
      if (!row) return prev;
      const product = getProductBySlugOrId(row.productId);
      const maxStock = product?.stock || 1;
      const nextQty = Math.max(1, Math.min(maxStock, row.quantity + delta));
      currentList[slotIndex] = { ...row, quantity: nextQty };
      return { ...prev, [selectedKit.id]: currentList };
    });
  };

  const handleRemoveSlot = (slotIndex) => {
    if (!selectedKit) return;
    setAddedKitTitle('');
    setKitsState((prev) => {
      const currentList = prev[selectedKit.id] || [];
      if (currentList.length <= 1) return prev;
      return {
        ...prev,
        [selectedKit.id]: currentList.filter((_, i) => i !== slotIndex),
      };
    });
  };

  const handleAddExtraProduct = () => {
    if (!selectedKit || !extraProductId) return;
    const product = getProductBySlugOrId(extraProductId);
    if (!product) return;

    setAddedKitTitle('');
    setKitsState((prev) => {
      const currentList = [...(prev[selectedKit.id] || [])];
      const existingIndex = currentList.findIndex((item) => item.productId === product.id);
      if (existingIndex >= 0) {
        const existing = currentList[existingIndex];
        currentList[existingIndex] = {
          ...existing,
          quantity: Math.min(product.stock || 1, existing.quantity + 1),
        };
      } else {
        currentList.push({ productId: product.id, quantity: 1 });
      }
      return { ...prev, [selectedKit.id]: currentList };
    });
  };

  const handleResetKit = () => {
    if (!selectedKit) return;
    setAddedKitTitle('');
    setKitsState((prev) => ({
      ...prev,
      [selectedKit.id]: selectedKit.defaultItems.map((entry) => ({ ...entry })),
    }));
  };

  const handleAddKitToCart = () => {
    if (!selectedKit || selectedKitRows.length === 0) return;
    addKitToCart(
      selectedKit.title,
      selectedKitRows.map(({ product, quantity }) => ({
        product,
        quantity,
      }))
    );
    if (isAuthenticated) {
      setAddedKitTitle(selectedKit.title);
    }
  };

  const closeBirthdayModal = () => setBirthdayModalOpen(false);

  const renderBirthdayModalContent = () => {
    if (!birthdayModalOpen || !birthdayModalState) return null;

    let heading = 'Birthday Club Privilege';
    let body = null;
    let actionButton = null;

    if (!isAuthenticated || birthdayModalState.status === 'auth-required') {
      heading = 'Sign in to claim your birthday gift';
      body = (
        <p className="wcu-bday-modal__text">
          Sign in or create an account with your date of birth to unlock your monthly Birthday
          Club discount (1% for January through 12% for December) and a complimentary birthday gift.
        </p>
      );
      actionButton = (
        <button
          type="button"
          className="wcu-bday-modal__primary"
          onClick={() => {
            setBirthdayModalOpen(false);
            openSignInModal({ type: 'CLAIM_BIRTHDAY', payload: {} });
          }}
        >
          Sign in or Create Account
        </button>
      );
    } else if (!birthdayInfo || birthdayModalState.status === 'missing-birthdate') {
      heading = 'No birthday recorded yet';
      body = (
        <p className="wcu-bday-modal__text">
          Signed in as <strong>{user?.email}</strong>. Create a new account with your birth date to
          register for Birthday Club privileges.
        </p>
      );
    } else if (birthdayInfo.isBirthdayMonth) {
      heading = `${birthdayInfo.monthName} Birthday Privilege Active`;
      body = (
        <>
          <p className="wcu-bday-modal__text">
            Your <strong>{birthdayInfo.discountPercent}% Birthday Club discount</strong> is active
            and applied automatically in your shopping bag.
          </p>
          {birthdayInfo.isActualBirthday && (
            <p className="wcu-bday-modal__gift">
              <Sparkles size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>
                Happy Birthday! A complimentary keepsake gift is included free with your orders
                today.
              </span>
            </p>
          )}
        </>
      );
      actionButton = (
        <Link to="/cart" className="wcu-bday-modal__primary" onClick={closeBirthdayModal}>
          View Shopping Bag →
        </Link>
      );
    } else {
      heading = `${birthdayInfo.monthName} Birthday Club`;
      body = (
        <p className="wcu-bday-modal__text">
          Your eligible birthday month is <strong>{birthdayInfo.monthName}</strong> — enjoy{' '}
          <strong>{birthdayInfo.discountPercent}% off</strong> all month long, plus a complimentary
          keepsake gift on {birthdayInfo.monthName} {birthdayInfo.day}.
        </p>
      );
      actionButton = (
        <Link to="/products" className="wcu-bday-modal__primary" onClick={closeBirthdayModal}>
          Explore Stationery →
        </Link>
      );
    }

    return (
      <div
        className="wcu-bday-modal-backdrop"
        role="presentation"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeBirthdayModal();
        }}
      >
        <div
          className="wcu-bday-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wcu-bday-modal-title"
        >
          <button
            type="button"
            className="wcu-bday-modal__close"
            aria-label="Close birthday notice"
            onClick={closeBirthdayModal}
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <DaintyBow className="wcu-bday-modal__bow" />
          <h2 id="wcu-bday-modal-title" className="wcu-bday-modal__title">
            {heading}
          </h2>
          {body}

          <div className="wcu-bday-modal__actions">
            {actionButton}
            <button type="button" className="wcu-bday-modal__secondary" onClick={closeBirthdayModal}>
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <article className="wcu-page">
      {/* Section 1: Birthday Privileges */}
      <section className="wcu-birthday" aria-labelledby="wcu-birthday-heading">
        <div className="wcu-birthday__backdrop">
          <img
            src="/images/why-choose-us/birthday-cake.jpg"
            alt="Frosted cream birthday cake with a single pastel pink striped candle lit in morning sunlight"
            className="wcu-birthday__image"
          />
          <div className="wcu-birthday__veil" aria-hidden="true" />
        </div>

        <Container className="wcu-birthday__container">
          <div className="wcu-birthday__copy">
            <DaintyBow className="wcu-birthday__bow" />
            <h1 id="wcu-birthday-heading" className="wcu-birthday__heading">
              A little older,
              <br />a little luckier.
            </h1>
            <FlourishWave />
            <p className="wcu-birthday__eyebrow">
              Exclusive birthday discount
              <br />
              just for you
            </p>

            <button
              type="button"
              className="wcu-birthday__cta"
              onClick={handleClaimBirthday}
            >
              <Gift size={16} strokeWidth={1.65} aria-hidden="true" />
              <span>Claim your birthday discount</span>
              <span className="cta-arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </Container>

        <svg
          className="wcu-birthday__arch"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,44 C240,4 500,6 750,44 C990,80 1230,78 1440,50 L1440,86 L0,86 Z"
            fill="var(--color-bg-primary)"
          />
        </svg>
      </section>

      {renderBirthdayModalContent()}

      {/* Section 2: Curated Kits at ₹200 */}
      <section id="build-your-kit" className="wcu-kits" aria-labelledby="wcu-kits-heading">
        <Container className="wcu-kits__container">
          <header className="wcu-kits__header">
            <DaintyBow className="wcu-kits__bow" />
            <h2 id="wcu-kits-heading" className="wcu-kits__heading">
              Your favourites, beautifully boxed.
            </h2>
            <p className="wcu-kits__sub">
              <span className="wcu-kits__rule" aria-hidden="true" />
              <span>Curated kits at ₹200 · Swap, customise, make it yours</span>
              <span className="wcu-kits__rule" aria-hidden="true" />
            </p>
          </header>

          <div className="wcu-kits__grid">
            {CURATED_KITS.map((kit) => {
              const isSelected = selectedKitId === kit.id;
              return (
                <button
                  key={kit.id}
                  type="button"
                  className={`wcu-kit-card${isSelected ? ' is-selected' : ''}`}
                  aria-expanded={isSelected}
                  onClick={() => handleSelectKit(kit.id)}
                >
                  <div className="wcu-kit-card__media-wrap">
                    <img
                      src={kit.image}
                      alt={kit.alt}
                      className="wcu-kit-card__image"
                      loading="eager"
                    />
                  </div>
                  <span className="wcu-kit-card__ribbon-title">{kit.title}</span>
                  <span className="wcu-kit-card__meta">
                    {kit.audience} · {formatINR(kit.targetPrice)}
                  </span>
                  <span className="wcu-kit-card__action-hint">
                    {isSelected ? 'Customising below' : 'Swap & customise →'}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedKit && (
            <div
              ref={customiserRef}
              className="wcu-customiser"
              role="region"
              aria-label={`Customise ${selectedKit.title}`}
            >
              <div className="wcu-customiser__head">
                <div className="wcu-customiser__identity">
                  <img
                    src={selectedKit.image}
                    alt=""
                    className="wcu-customiser__thumb"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="wcu-customiser__eyebrow">
                      {selectedKit.audience} · Curated Base {formatINR(selectedKit.targetPrice)}
                    </p>
                    <h3 className="wcu-customiser__title">{selectedKit.title}</h3>
                  </div>
                </div>

                <div className="wcu-customiser__head-actions">
                  <button
                    type="button"
                    className="wcu-customiser__reset-btn"
                    onClick={handleResetKit}
                  >
                    <RotateCcw size={14} strokeWidth={1.7} aria-hidden="true" />
                    <span>Reset kit</span>
                  </button>
                  <button
                    type="button"
                    className="wcu-customiser__close-btn"
                    aria-label="Close kit customiser"
                    onClick={() => setSelectedKitId(null)}
                  >
                    <X size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="wcu-customiser__list">
                {selectedKitRows.map(({ slotIndex, product, quantity }) => (
                  <div key={`${selectedKit.id}-${slotIndex}-${product.id}`} className="wcu-customiser__row">
                    <div className="wcu-customiser__product">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="wcu-customiser__item-img"
                      />
                      <div className="wcu-customiser__item-info">
                        <span className="wcu-customiser__item-name">{product.name}</span>
                        <span className="wcu-customiser__item-price">
                          {formatINR(product.price)} each · {product.stock} in stock
                        </span>
                      </div>
                    </div>

                    <div className="wcu-customiser__swap">
                      <label
                        className="wcu-customiser__sr-label"
                        htmlFor={`swap-slot-${slotIndex}`}
                      >
                        Swap {product.name}
                      </label>
                      <select
                        id={`swap-slot-${slotIndex}`}
                        className="wcu-customiser__select"
                        value={product.id}
                        onChange={(e) => handleSwapProduct(slotIndex, e.target.value)}
                      >
                        {groupedCatalogueOptions.map((group) => (
                          <optgroup key={group.slug} label={group.label}>
                            {group.items.map((option) => (
                              <option key={option.id} value={option.id}>
                                {option.name} — {formatINR(option.price)}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div className="wcu-customiser__qty" aria-label={`Quantity for ${product.name}`}>
                      <button
                        type="button"
                        className="wcu-customiser__qty-btn"
                        aria-label={`Decrease quantity for ${product.name}`}
                        disabled={quantity <= 1}
                        onClick={() => handleAdjustQuantity(slotIndex, -1)}
                      >
                        <Minus size={13} strokeWidth={1.8} aria-hidden="true" />
                      </button>
                      <span className="wcu-customiser__qty-value">{quantity}</span>
                      <button
                        type="button"
                        className="wcu-customiser__qty-btn"
                        aria-label={`Increase quantity for ${product.name}`}
                        disabled={quantity >= product.stock}
                        onClick={() => handleAdjustQuantity(slotIndex, 1)}
                      >
                        <Plus size={13} strokeWidth={1.8} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="wcu-customiser__row-right">
                      <span className="wcu-customiser__line-total">
                        {formatINR(product.price * quantity)}
                      </span>
                      <button
                        type="button"
                        className="wcu-customiser__remove-btn"
                        aria-label={`Remove ${product.name} from kit`}
                        disabled={selectedKitRows.length <= 1}
                        onClick={() => handleRemoveSlot(slotIndex)}
                      >
                        <Trash2 size={14} strokeWidth={1.65} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="wcu-customiser__add-extra">
                <label htmlFor="kit-extra-select" className="wcu-customiser__extra-label">
                  Add another stationery essential
                </label>
                <div className="wcu-customiser__extra-controls">
                  <select
                    id="kit-extra-select"
                    className="wcu-customiser__select"
                    value={extraProductId}
                    onChange={(e) => setExtraProductId(e.target.value)}
                  >
                    {groupedCatalogueOptions.map((group) => (
                      <optgroup key={group.slug} label={group.label}>
                        {group.items.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.name} — {formatINR(option.price)}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="wcu-customiser__add-item-btn"
                    onClick={handleAddExtraProduct}
                  >
                    <Plus size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>Add item</span>
                  </button>
                </div>
              </div>

              <div className="wcu-customiser__footer">
                <div className="wcu-customiser__summary">
                  <span className="wcu-customiser__total-label">
                    Kit Total ({selectedKitCount} {selectedKitCount === 1 ? 'item' : 'items'})
                  </span>
                  <strong className="wcu-customiser__total-value">
                    {formatINR(selectedKitTotal)}
                  </strong>
                  {selectedKitTotal === selectedKit.targetPrice && (
                    <span className="wcu-customiser__match-note">Matches ₹200 curated box</span>
                  )}
                </div>

                <div className="wcu-customiser__cta-group">
                  {addedKitTitle === selectedKit.title && (
                    <Link to="/cart" className="wcu-customiser__bag-link">
                      View Shopping Bag →
                    </Link>
                  )}
                  <button
                    type="button"
                    className="wcu-customiser__add-cart-btn"
                    onClick={handleAddKitToCart}
                  >
                    <ShoppingBag size={16} strokeWidth={1.7} aria-hidden="true" />
                    <span>Add Kit to Bag · {formatINR(selectedKitTotal)}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </Container>
      </section>
    </article>
  );
}
