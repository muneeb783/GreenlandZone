import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Download, MessageCircle, X } from 'lucide-react';
import { FeatureCard, PageHero, SectionHeader } from './ui';
import { useDialog } from './useDialog';
import { whatsappLink } from '../../config/site';

function CheckItem({ children }) {
  return (
    <li className="glz-check">
      <Check className="glz-check__icon" size={16} strokeWidth={2.5} aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

/* Every card shows the same 4:3 area. `fit` on the product says how its photo
   fills it: cut-outs are contained (default), landscape photos cover, and
   portrait photos sit whole over a blurred copy of themselves. */
function ProductMedia({ product }) {
  const { image, name, fit = 'contain' } = product;
  return (
    <div className={`glz-product__media glz-product__media--${fit}`}>
      {fit === 'backdrop' && <img className="glz-product__blur" src={image} alt="" aria-hidden="true" loading="lazy" />}
      <img className="glz-product__img" src={image} alt={name} loading="lazy" />
    </div>
  );
}

function ProductCard({ product, onOpen }) {
  return (
    <article className="glz-card glz-product">
      <ProductMedia product={product} />
      <div className="glz-product__body">
        <div className="glz-product__meta">
          <span className="glz-label">{product.category}</span>
          <span className="glz-tag">{product.tag}</span>
        </div>
        <h3 className="glz-title-card glz-product__name">
          {/* Stretched over the whole card, so anywhere on it opens the details */}
          <button
            type="button"
            id={`product-${product.id}`}
            className="glz-product__open"
            aria-haspopup="dialog"
            onClick={() => onOpen(product)}
          >
            {product.name}
          </button>
        </h3>
        <p className="glz-small">{product.shortDesc}</p>
        <ul className="glz-check-list">
          {product.features.slice(0, 3).map((feature) => (
            <CheckItem key={feature}>{feature}</CheckItem>
          ))}
        </ul>
        <span className="glz-product__cta" aria-hidden="true">
          <span>View Details</span>
          <ArrowRight size={16} />
        </span>
      </div>
    </article>
  );
}

/* Titled paragraphs in the details window (Composition, Dose...) */
function DetailSections({ sections }) {
  return sections?.map(({ title, text }) => (
    <section key={title} className="glz-modal__section">
      <h3 className="glz-h4">{title}</h3>
      {text.map((line) => (
        <p key={line} className="glz-body">{line}</p>
      ))}
    </section>
  ));
}

function ProductModal({ product, onClose }) {
  const ref = useRef(null);
  const enquiryName = product.enquiryName ?? product.name;
  useDialog(true, onClose, { ref, returnFocusId: `product-${product.id}` });

  return createPortal(
    <div className="glz-modal-root" onClick={onClose}>
      <div
        ref={ref}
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
                <span className="glz-tag">{product.tag}</span>
              </div>
              <h2 id="glz-product-title" className="glz-h2">{product.name}</h2>
            </div>
            <button type="button" data-autofocus className="glz-modal__close" onClick={onClose} aria-label="Close">
              <X size={20} />
            </button>
          </div>
          <div className="glz-modal__body" tabIndex={0}>
            <p className="glz-body">{product.fullDesc}</p>
            <DetailSections sections={product.details} />
            <h3 className="glz-h4">{product.featuresTitle ?? 'Key Features'}</h3>
            <ul className="glz-modal__features">
              {product.features.map((feature) => (
                <CheckItem key={feature}>{feature}</CheckItem>
              ))}
            </ul>
            <DetailSections sections={product.usage} />
            {product.note && <p className="glz-small glz-modal__note">{product.note}</p>}
            {product.brochure && (
              <a href={product.brochure} download className="glz-btn glz-btn--text" style={{ alignSelf: 'flex-start' }}>
                <Download size={18} />
                Download Product Brochure
              </a>
            )}
          </div>
          <div className="glz-modal__footer">
            <Link to={`/contact?subject=${encodeURIComponent(enquiryName)}`} className="glz-btn glz-btn--primary">
              Enquire about this product
              <ArrowRight size={18} />
            </Link>
            <a href={whatsappLink(enquiryName)} target="_blank" rel="noreferrer" className="glz-btn glz-btn--secondary">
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

/* Shared layout for Mechanization, Cow Comfort, Feed Additives and Poultry.
   Page files keep their own data arrays and copy; this renders them.
   The open product lives in the URL (?product=4), so the browser's Back button
   closes it, Back from Contact returns to it, and a product can be shared. */
export default function ProductRangePage({ hero, stats, whyTitle, features, rangeTitle, rangeSubtitle, products }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [category, setCategory] = useState('All');
  const rangeRef = useRef(null);

  const openId = searchParams.get('product');
  const selected = openId ? products.find((p) => String(p.id) === openId) : undefined;

  const open = (product) => setSearchParams({ product: product.id }, { state: { fromCard: true } });
  const close = () => {
    if (state?.fromCard) navigate(-1);
    else setSearchParams({}, { replace: true });
  };

  // Arriving with a product already open (shared link, Back from Contact):
  // put its card behind the dialog, so closing lands in the right place.
  const [arrivedAt] = useState(selected?.id);
  useEffect(() => {
    if (arrivedAt === undefined) return undefined;
    const raf = requestAnimationFrame(() => {
      document.getElementById(`product-${arrivedAt}`)?.closest('article').scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    return () => cancelAnimationFrame(raf);
  }, [arrivedAt]);

  const categories = useMemo(() => {
    const counts = new Map();
    products.forEach((p) => counts.set(p.category, (counts.get(p.category) || 0) + 1));
    return [...counts.entries()];
  }, [products]);

  const visible = category === 'All' ? products : products.filter((p) => p.category === category);

  const chooseCategory = (name, chip) => {
    setCategory(name);
    chip.scrollIntoView({ block: 'nearest', inline: 'center' });
    // The bar is sticky: if the grid's start is above it, bring it back into view.
    if (rangeRef.current.getBoundingClientRect().top < 0) rangeRef.current.scrollIntoView();
  };

  return (
    <div className="glz-page">
      <PageHero {...hero} stats={stats} />

      {features && (
        <section className="glz-section glz-section--surface" data-navbar-theme="light">
          <div className="glz-container">
            <SectionHeader title={whyTitle} />
            <div className="glz-feature-grid">
              {features.map((f) => (
                <FeatureCard key={f.title} icon={f.icon} title={f.title} description={f.description} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="glz-section" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader title={rangeTitle} subtitle={rangeSubtitle} />
          <div ref={rangeRef} className="glz-range">
            <div className="glz-filter">
              <div className="glz-chips" role="group" aria-label="Filter by category">
                {[['All', products.length], ...categories].map(([name, count]) => (
                  <button
                    key={name}
                    type="button"
                    className={`glz-chip${category === name ? ' is-active' : ''}`}
                    aria-pressed={category === name}
                    onClick={(e) => chooseCategory(name, e.currentTarget)}
                  >
                    {name}
                    <span className="glz-chip__count">{count}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="glz-product-grid">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} onOpen={open} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {selected && <ProductModal key={selected.id} product={selected} onClose={close} />}
    </div>
  );
}
