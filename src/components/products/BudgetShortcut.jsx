import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Wallet } from 'lucide-react';
import { BUDGET_FILTERS } from '@/data/productCategories';
import './BudgetShortcut.css';

export function BudgetShortcut() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="budget-shortcut">
      <button
        ref={triggerRef}
        type="button"
        className="budget-shortcut__trigger"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-haspopup="menu"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <Wallet size={14} strokeWidth={1.6} className="budget-shortcut__icon" aria-hidden="true" />
        <span className="budget-shortcut__label">Shop by budget</span>
        <ChevronDown
          size={14}
          strokeWidth={1.6}
          className={`budget-shortcut__chevron ${isOpen ? 'is-open' : ''}`.trim()}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div id={menuId} className="budget-shortcut__menu" role="menu" aria-label="Shop by budget">
          <p className="budget-shortcut__heading">Little joys for every budget</p>
          <ul className="budget-shortcut__list">
            {BUDGET_FILTERS.map((item) => (
              <li key={item.id} role="none">
                <Link
                  to={item.to}
                  role="menuitem"
                  className="budget-shortcut__option"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
