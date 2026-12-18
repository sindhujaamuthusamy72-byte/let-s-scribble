import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { SignInModal } from '@/components/auth/SignInModal';
import { BrandWordmark } from '@/components/ui/BrandWordmark';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useAuth } from '@/hooks/useAuth';
import { useShop } from '@/hooks/useShop';
import './Navbar.css';

const PRIMARY_NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'Contact', to: '/contact' },
];

const QUICK_CATEGORIES = [
  { label: 'Pens', to: '/products/category/pens' },
  { label: 'Notebooks', to: '/products/category/notebooks' },
  { label: 'Art Supplies', to: '/products/category/art-supplies' },
  { label: 'Pencil Cases', to: '/products/category/pencil-cases' },
];

export function Navbar() {
  const { signInOpen, openSignInModal, closeSignInModal, isAuthenticated } = useAuth();
  const { cartCount, wishlistCount } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const profileBtnRef = useRef(null);
  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!searchOpen) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 10);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`.trim()}>
        <Container>
          <div className="site-header__bar">
            <div className="site-header__brand">
              <BrandWordmark to="/" size="sm" />
            </div>

            <nav className="site-header__nav" aria-label="Main navigation">
              <ul className="site-header__nav-list">
                {PRIMARY_NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `site-header__nav-link ${isActive ? 'is-active' : ''}`.trim()
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="site-header__actions">
              <button
                type="button"
                className={`site-header__icon-btn ${searchOpen ? 'is-active' : ''}`.trim()}
                aria-label="Search stationery"
                aria-expanded={searchOpen}
                aria-controls="header-search-panel"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen((prev) => !prev);
                }}
              >
                <Search size={19} strokeWidth={1.5} aria-hidden="true" />
              </button>

              <button
                ref={profileBtnRef}
                type="button"
                className={`site-header__icon-btn ${isAuthenticated ? 'is-signed-in' : ''}`.trim()}
                aria-label="Account and sign in"
                aria-haspopup="dialog"
                aria-expanded={signInOpen}
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(false);
                  openSignInModal();
                }}
              >
                <User size={19} strokeWidth={1.5} aria-hidden="true" />
              </button>

              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `site-header__icon-btn site-header__wishlist-desktop ${isActive ? 'is-active' : ''}`.trim()
                }
                aria-label={`Wishlist (${wishlistCount})`}
              >
                <Heart size={19} strokeWidth={1.5} aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span className="site-header__badge">{wishlistCount}</span>
                )}
              </NavLink>

              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `site-header__icon-btn ${isActive ? 'is-active' : ''}`.trim()
                }
                aria-label={`Shopping bag (${cartCount})`}
              >
                <ShoppingBag size={19} strokeWidth={1.5} aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="site-header__badge">{cartCount}</span>
                )}
              </NavLink>

              <button
                type="button"
                className="site-header__icon-btn site-header__menu-btn"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-drawer"
                onClick={() => {
                  setSearchOpen(false);
                  setMobileOpen((prev) => !prev);
                }}
              >
                {mobileOpen ? (
                  <X size={20} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </Container>

        {searchOpen && (
          <div id="header-search-panel" className="site-search-panel" role="search">
            <Container narrow>
              <form className="site-search-panel__form" onSubmit={handleSearchSubmit}>
                <Search size={18} strokeWidth={1.5} aria-hidden="true" />
                <label htmlFor="header-search-input" className="sr-only">
                  Search stationery
                </label>
                <input
                  ref={searchInputRef}
                  id="header-search-input"
                  type="search"
                  className="site-search-panel__input"
                  placeholder="Search notebooks, fountain pens, watercolours…"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                <Button type="submit" variant="ghost" size="sm">
                  Search
                </Button>
                <button
                  type="button"
                  className="site-header__icon-btn"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                >
                  <X size={17} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </form>

              <div className="site-search-panel__hints">
                <span className="eyebrow">Explore by shelf:</span>
                {QUICK_CATEGORIES.map((category) => (
                  <Link
                    key={category.to}
                    to={category.to}
                    className="site-search-panel__quick-link"
                    onClick={() => setSearchOpen(false)}
                  >
                    {category.label}
                  </Link>
                ))}
              </div>
            </Container>
          </div>
        )}

        {mobileOpen && (
          <nav
            id="mobile-navigation-drawer"
            className="site-mobile-menu"
            aria-label="Mobile navigation"
          >
            <Container>
              <ul className="site-mobile-menu__list">
                {PRIMARY_NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `site-mobile-menu__link ${isActive ? 'is-active' : ''}`.trim()
                      }
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="site-mobile-menu__extras">
                <Link
                  to="/wishlist"
                  className="site-mobile-menu__extra-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <Heart size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Wishlist</span>
                </Link>
                <Link
                  to="/kit-builder"
                  className="site-mobile-menu__extra-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>Scribble Kit Builder</span>
                </Link>
                <Link
                  to="/account"
                  className="site-mobile-menu__extra-link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>My Account</span>
                </Link>
              </div>
            </Container>
          </nav>
        )}
      </header>

      <SignInModal
        isOpen={signInOpen}
        onClose={closeSignInModal}
        returnFocusRef={profileBtnRef}
      />
    </>
  );
}
