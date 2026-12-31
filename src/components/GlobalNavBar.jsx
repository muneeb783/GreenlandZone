import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Download, Menu, X } from 'lucide-react';
import logo from '../assets/logo.webp';
import cataloguePdf from '../assets/catalogue.pdf';
import mechanizationImage from '../assets/web/nav-mechanization.webp';
import feedImage from '../assets/web/nav-feed.webp';
import cowComfortImage from '../assets/web/nav-cowcomfort.webp';
import poultryImage from '../assets/web/nav-poultry.webp';
import { useDialog } from './glz/useDialog';

const PRODUCT_LINKS = [
  {
    to: '/products/mechanization',
    title: 'Mechanization',
    description: 'Complete range of dairy farming equipment, milking systems, and forage solutions',
    image: mechanizationImage,
  },
  {
    to: '/products/feed',
    title: 'Feed Additives',
    description: 'High-quality feed supplements for optimal nutrition',
    image: feedImage,
  },
  {
    to: '/products/cowcomfort',
    title: 'Cow Comfort & Udder Health',
    description: 'Complete solutions for dairy parts, hygiene, teat health, and cow monitoring',
    image: cowComfortImage,
  },
  {
    to: '/products/poultry',
    title: 'Poultry',
    description: 'Feed premixes and additives for gut health, toxin control and flock performance',
    image: poultryImage,
  },
];

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/team', label: 'Our Team' },
  { to: '/products', label: 'Products', dropdown: true },
  { to: '/contact', label: 'Contact Us' },
];

function downloadCatalogue() {
  const link = document.createElement('a');
  link.href = cataloguePdf;
  link.download = 'Greenland-Zone-Product-Catalogue.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/* The theme of whatever is behind the bar: "dark" gets white text ("dark-photos"
   also dims what is behind), "light" gets dark text, and "mixed" (Contact on desktop: dark and white side by side)
   gets dark text on a more opaque bar. Sections say which they are with
   data-navbar-theme. */
function themeBehind(bar) {
  const rect = bar.getBoundingClientRect();
  const y = rect.top + rect.height / 2;
  const themes = new Set();
  document.querySelectorAll('[data-navbar-theme]').forEach((section) => {
    const { top, bottom } = section.getBoundingClientRect();
    if (top <= y && bottom > y) themes.add(section.dataset.navbarTheme);
  });
  if (themes.size > 1) return 'mixed';
  return themes.values().next().value;
}

/* Floating glass header: a see-through, blurred bar that keeps clear of the
   screen edges and swaps its text colour to suit the section behind it. */
export default function GlobalNavBar() {
  const location = useLocation();
  const [theme, setTheme] = useState('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimer = useRef(null);
  const openedByHover = useRef(false);
  const navRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    // Between sections nothing matches: keep the last theme.
    const check = () => setTheme((current) => themeBehind(barRef.current) ?? current);
    check();
    // The new page renders after the route changes, so check again next frame.
    const raf = requestAnimationFrame(check);
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  // The open phone menu dims the page, so the bar sits on dark.
  const shownTheme = menuOpen ? 'dark' : theme;
  const productsActive = location.pathname.startsWith('/products');

  useDialog(menuOpen, () => setMenuOpen(false), { ref: navRef, returnFocusId: 'glz-burger' });

  useEffect(() => {
    if (!dropdownOpen) return undefined;
    const onKeyDown = (e) => e.key === 'Escape' && setDropdownOpen(false);
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [dropdownOpen]);

  const openDropdown = () => {
    clearTimeout(closeTimer.current);
    if (!dropdownOpen) openedByHover.current = true;
    setDropdownOpen(true);
  };
  // Hovering already opened it, so the first click keeps it open instead of closing it.
  const toggleDropdown = () => {
    if (dropdownOpen && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    openedByHover.current = false;
    setDropdownOpen((v) => !v);
  };
  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 200);
  };

  return (
    <nav ref={navRef} className={`glz-nav glz-nav--${shownTheme}`} aria-label="Main">
      <div ref={barRef} className="glz-nav__bar">
        <Link to="/" className="glz-nav__logo">
          <img src={logo} alt="Greenland Zone" />
        </Link>
        <ul className="glz-nav__links">
          {LINKS.map((link) =>
            link.dropdown ? (
              <li
                key={link.to}
                className={`glz-nav__item glz-nav__item--products${productsActive ? ' is-active' : ''}${dropdownOpen ? ' is-open' : ''}`}
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleClose}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && setDropdownOpen(false)}
                onClick={(e) => e.target.closest('a') && setDropdownOpen(false)}
              >
                <NavLink to={link.to} className={`glz-nav__link${productsActive ? ' is-active' : ''}`}>
                  {link.label}
                </NavLink>
                <button
                  type="button"
                  className="glz-nav__link glz-nav__chev"
                  aria-label="Show product ranges"
                  aria-expanded={dropdownOpen}
                  onClick={toggleDropdown}
                >
                  <ChevronDown size={16} />
                </button>
                <div className="glz-dropdown">
                  <div className="glz-dropdown__grid">
                    {PRODUCT_LINKS.map(({ to, title, description, image }) => (
                      <Link key={to} to={to} className="glz-dropdown__item">
                        <img src={image} alt="" loading="lazy" />
                        <span className="glz-dropdown__title">
                          {title}
                          <ArrowRight size={16} aria-hidden="true" />
                        </span>
                        <span className="glz-dropdown__desc">{description}</span>
                      </Link>
                    ))}
                  </div>
                  <button type="button" className="glz-dropdown__cta" onClick={downloadCatalogue}>
                    <Download size={18} />
                    Download Product Catalogue
                  </button>
                </div>
              </li>
            ) : (
              <li key={link.to} className="glz-nav__item">
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => `glz-nav__link${isActive ? ' is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            )
          )}
        </ul>
        <Link to="/contact" className="glz-btn glz-btn--primary glz-nav__cta">
          Get a Quote
          <ArrowRight size={18} />
        </Link>
        <button
          type="button"
          id="glz-burger"
          data-autofocus
          className="glz-nav__burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <>
        <div className="glz-mobile-scrim" onClick={() => setMenuOpen(false)} />
        <div className="glz-mobile-menu" onClick={(e) => e.target.closest('a') && setMenuOpen(false)}>
          {LINKS.map((link) => (
            <div key={link.to}>
              <NavLink to={link.to} end={link.end} className={({ isActive }) => (isActive ? 'is-active' : '')}>
                {link.label}
              </NavLink>
              {link.dropdown &&
                PRODUCT_LINKS.map(({ to, title }) => (
                  <NavLink key={to} to={to} className={({ isActive }) => `glz-mobile-sub${isActive ? ' is-active' : ''}`}>
                    {title}
                  </NavLink>
                ))}
            </div>
          ))}
          <button type="button" className="glz-dropdown__cta" onClick={downloadCatalogue}>
            <Download size={18} />
            Download Product Catalogue
          </button>
          <Link to="/contact" className="glz-btn glz-btn--primary glz-btn--block">
            Get a Quote
          </Link>
        </div>
        </>
      )}
    </nav>
  );
}
