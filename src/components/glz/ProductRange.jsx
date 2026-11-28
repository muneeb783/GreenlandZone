import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, MessageCircle, X } from 'lucide-react';
import { FeatureCard, PageHero, SectionHeader } from './ui';
import { useDialog } from './useDialog';
import { whatsappLink } from '../../config/site';

function CheckItem({ children }) {
  return (
    <li className="glz-check">
      <span className="glz-check__dot" aria-hidden="true">
        <Check size={13} strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );
}

function ProductCard({ product, onOpen }) {
  return (
    <article
      className="glz-card glz-product"
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      onClick={() => onOpen(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(product);
        }
      }}
    >
      <div className="glz-product__media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="glz-tag">{product.tag}</span>
      </div>
      <div className="glz-product__body">
        <span className="glz-label">{product.category}</span>
        <h3 className="glz-title-card glz-product__name">{product.name}</h3>
        <p className="glz-small">{product.shortDesc}</p>
        <ul className="glz-check-list">
          {product.features.slice(0, 3).map((feature) => (
            <CheckItem key={feature}>{feature}</CheckItem>
          ))}
        </ul>
        <span className="glz-product__cta">
          <span>View Details</span>
          <ArrowRight size={16} />
        </span>
      </div>
    </article>
  );
}

export function ProductModal({ product, onClose }) {
  const closeRef = useRef(null);
  useDialog(Boolean(product), onClose);
  useEffect(() => {
    if (product) closeRef.current?.focus();
  }, [product]);
  if (!product) return null;

  return createPortal(
    <div className="glz-modal-root" onClick={onClose}>
      <div
        className="glz-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="glz-product-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glz-modal__media">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="glz-modal__content">
          <div className="glz-modal__header">
            <div>
              <div className="glz-modal__meta">
                <span className="glz-label">{product.category}</span>
                <span className="glz-tag glz-tag--inline">{product.tag}</span>
              </div>
              <h2 id="glz-product-title" className="glz-h2">{product.name}</h2>
            </div>
            <button ref={closeRef} type="button" className="glz-modal__close" onClick={onClose} aria-label="Close">
              <X size={20} />
            </button>
          </div>
          <div className="glz-modal__body">
            <p className="glz-body">{product.fullDesc}</p>
            <h3 className="glz-h4">Key Features</h3>
            <ul className="glz-modal__features">
              {product.features.map((feature) => (
                <CheckItem key={feature}>{feature}</CheckItem>
              ))}
            </ul>
            {product.brochure && (
              <a href={product.brochure} download className="glz-btn glz-btn--text" style={{ alignSelf: 'flex-start' }}>
                <Download size={18} />
                Download Product Brochure
              </a>
            )}
          </div>
          <div className="glz-modal__footer">
            <Link
              to={`/contact?subject=${encodeURIComponent(product.name)}`}
              className="glz-btn glz-btn--primary"
              onClick={onClose}
            >
              Enquire about this product
              <ArrowRight size={18} />
            </Link>
            <a href={whatsappLink(product.name)} target="_blank" rel="noreferrer" className="glz-btn glz-btn--secondary">
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* Shared layout for Mechanization, Cow Comfort and Feed Additives.
   Page files keep their own data arrays and copy; this renders them. */
export default function ProductRangePage({ hero, stats, whyTitle, features, rangeTitle, rangeSubtitle, products }) {
  const [selected, setSelected] = useState(null);
  const [category, setCategory] = useState('All');
  const close = useCallback(() => setSelected(null), []);

  const categories = useMemo(() => {
    const counts = new Map();
    products.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
    return [...counts.entries()];
  }, [products]);

  const visible = category === 'All' ? products : products.filter((p) => p.category === category);

  return (
    <div className="glz-page">
      <PageHero {...hero} stats={stats} />

      <section className="glz-section glz-section--surface" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader title={whyTitle} />
          <div className="glz-feature-grid" style={{ marginTop: 48 }}>
            {features.map((f) => (
              <FeatureCard key={f.title} icon={f.icon} title={f.title} description={f.description} />
            ))}
          </div>
        </div>
      </section>

      <section className="glz-section" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader title={rangeTitle} subtitle={rangeSubtitle} />
          <div className="glz-chips" role="toolbar" aria-label="Filter by category" style={{ margin: '40px 0' }}>
            {[['All', products.length], ...categories].map(([name, count]) => (
              <button
                key={name}
                type="button"
                className={`glz-chip${category === name ? ' is-active' : ''}`}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
                <span className="glz-chip__count">{count}</span>
              </button>
            ))}
          </div>
          <div className="glz-product-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} onOpen={setSelected} />
            ))}
          </div>
        </div>
      </section>

      <ProductModal product={selected} onClose={close} />
    </div>
  );
}
