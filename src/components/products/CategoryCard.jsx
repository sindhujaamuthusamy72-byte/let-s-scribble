import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './CategoryCard.css';

export function CategoryCard({ category }) {
  return (
    <Link to={category.to} className="category-card">
      <div className="category-card__frame">
        <img
          src={category.image}
          alt={category.alt}
          className="category-card__img"
          loading="lazy"
        />
      </div>

      <div className="category-card__footer">
        <span className="category-card__label">{category.label}</span>
        <ArrowUpRight
          size={15}
          strokeWidth={1.45}
          className="category-card__arrow"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
