export function Container({
  children,
  narrow = false,
  as: Component = 'div',
  className = '',
  ...rest
}) {
  const classes = `container ${narrow ? 'container--narrow' : ''} ${className}`.trim();

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
