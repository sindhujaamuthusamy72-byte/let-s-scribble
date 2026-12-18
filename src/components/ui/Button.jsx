import { Link } from 'react-router-dom';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to = null,
  href = null,
  type = 'button',
  className = '',
  ...rest
}) {
  const sizeClass = size === 'md' ? '' : `btn--${size}`;
  const classes = `btn btn--${variant} ${sizeClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
