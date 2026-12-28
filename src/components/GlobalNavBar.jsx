import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Download, Leaf, Menu, Wrench, X } from 'lucide-react';
import logo from '../assets/logo.png';
import cataloguePdf from '../assets/catalogue.pdf';
import { CowIcon } from './glz/icons';
import { useDialog } from './glz/useDialog';

const PRODUCT_LINKS = [
  {
    to: '/products/mechanization',
    title: 'Mechanization',
    description: 'Complete range of dairy farming equipment, milking systems, and forage solutions',
    icon: Wrench,
  },
  {
    to: '/products/feed',
    title: 'Feed Additives',
    description: 'High-quality feed supplements for optimal nutrition',
    icon: Leaf,
  },
  {
    to: '/products/cowcomfort',
    title: 'Cow Comfort & Udder Health',
    description: 'Complete solutions for dairy parts, hygiene, teat health, and cow monitoring',
    icon: CowIcon,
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

/* Sticky header. Transparent (white links) while it sits over a section
   marked data-navbar-theme="dark" at the top of the page; solid white with a
   shadow once scrolled, over light sections, or while the mobile menu is open. */
export default function GlobalNavBar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [topIsDark, setTopIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimer = useRef(null);
  const openedByHover = useRef(false);
  const navRef = useRef(null);

  useEffect(() => {
    const check = () => {
      setScrolled(window.scrollY > 50);
      const first = document.querySelector('[data-navbar-theme]');
      setTopIsDark(!first || first.dataset.navbarTheme === 'dark');
    };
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

  const solid = scrolled || !topIsDark || menuOpen;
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
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 150);
  };

  return (
    <nav ref={navRef} className={`glz-nav${solid ? ' glz-nav--solid' : ''}`} aria-label="Main">
      <div className="glz-container glz-nav__bar">
        <Link to="/" className="glz-nav__logo">
          <img src={logo} alt="Greenland Zone" />
        </Link>

        <div className="glz-nav__right">
          <ul className="glz-nav__links">
            {LINKS.map((link) =>
              link.dropdown ? (
                <li
                  key={link.to}
                  className={`glz-nav__item${dropdownOpen ? ' is-open' : ''}`}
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
                    {PRODUCT_LINKS.map((item) => {
                      const IconComponent = item.icon;
                      const { to, title, description } = item;
                      return (
                      <Link key={to} to={to} className="glz-dropdown__item">
                        <span className="glz-icon-tile glz-icon-tile--sm">
                          <IconComponent size={20} />
                        </span>
                        <span>
                          <span className="glz-dropdown__title">{title}</span>
                          <span className="glz-dropdown__desc">{description}</span>
                        </span>
                      </Link>
                      );
                    })}
                    <div className="glz-dropdown__divider" />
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
