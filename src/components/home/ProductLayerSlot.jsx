import './ProductLayerSlot.css';

export function ProductLayerSlot({ asset, className = '' }) {
  return (
    <div className={`product-layer ${className}`.trim()}>
      <img
        src={asset.src}
        alt={asset.alt}
        className="product-layer__image"
        loading="eager"
        decoding="async"
      />
      <div className="product-layer__contact-shadow" aria-hidden="true" />
    </div>
  );
}
