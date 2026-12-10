import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { NavLink, useRouter } from '../context/RouterContext';
import BrandLogo from './BrandLogo';
import { ScrollProgressBar } from './MotionPrimitives';

const PRODUCT_DROPDOWN = [
  { label: 'All Products', to: '/collections' },
  { label: 'Designer Wardrobes', to: '/collections/wardrobes' },
  { label: 'Dining Room Tables', to: '/collections/dining' },
  { label: 'Designer Dressing Tables', to: '/collections/dressing' },
];

export default function Navbar({ shortlistCount = 0 }) {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  const handleNavClick = () => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
  };

  const isProductsActive = path.startsWith('/collections') || path.startsWith('/product');

  const STANDARD_LINKS = [
    { label: 'Home', to: '/', active: path === '/' },
    { label: 'About', to: '/about', active: path === '/about' },
    { label: 'Services', to: '/services', active: path === '/services' || path === '/bulk-supply' },
    { label: 'Contact', to: '/contact', active: path === '/contact' },
  ];

  return (
    <header className={`navbar-modern ${scrolled || mobileOpen ? 'scrolled' : ''}`}>
      <ScrollProgressBar />

      <div className="navbar-inner-modern">
        <NavLink to="/" className="brand-mark" aria-label="Palappallil Agencies Home">
          <BrandLogo />
        </NavLink>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links-standard">
            <li>
              <NavLink to="/" className={`std-nav-link ${path === '/' ? 'active' : ''}`}>
                Home
                {path === '/' && (
                  <motion.span layoutId="stdNavUnderline" className="std-nav-underline" />
                )}
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" className={`std-nav-link ${path === '/about' ? 'active' : ''}`}>
                About
                {path === '/about' && (
                  <motion.span layoutId="stdNavUnderline" className="std-nav-underline" />
                )}
              </NavLink>
            </li>

            <li
              className="nav-dropdown-wrap"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <NavLink
                to="/collections"
                className={`std-nav-link ${isProductsActive ? 'active' : ''}`}
              >
                Products <ChevronDown size={14} />
                {isProductsActive && (
                  <motion.span layoutId="stdNavUnderline" className="std-nav-underline" />
                )}
              </NavLink>

              <AnimatePresence>
                {productsMenuOpen && (
                  <motion.div
                    className="nav-dropdown-menu"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {PRODUCT_DROPDOWN.map((sub) => (
                      <NavLink
                        key={sub.to}
                        to={sub.to}
                        className="nav-dropdown-item"
                        onClick={handleNavClick}
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li>
              <NavLink
                to="/services"
                className={`std-nav-link ${
                  path === '/services' || path === '/bulk-supply' ? 'active' : ''
                }`}
              >
                Services
                {(path === '/services' || path === '/bulk-supply') && (
                  <motion.span layoutId="stdNavUnderline" className="std-nav-underline" />
                )}
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/contact"
                className={`std-nav-link ${path === '/contact' ? 'active' : ''}`}
              >
                Contact
                {path === '/contact' && (
                  <motion.span layoutId="stdNavUnderline" className="std-nav-underline" />
                )}
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="nav-actions">
          <NavLink to="/contact" className="btn btn-electric nav-cta">
            Get Quote
            {shortlistCount > 0 && (
              <motion.span
                key={shortlistCount}
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                className="quote-count-badge"
              >
                {shortlistCount}
              </motion.span>
            )}
            <ArrowUpRight size={15} />
          </NavLink>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer-full"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {STANDARD_LINKS.slice(0, 2).map((item) => (
              <NavLink key={item.to} to={item.to} onClick={handleNavClick}>
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/collections" onClick={handleNavClick}>
              Products
            </NavLink>
            <div className="mobile-sub-links">
              {PRODUCT_DROPDOWN.slice(1).map((sub) => (
                <NavLink key={sub.to} to={sub.to} onClick={handleNavClick}>
                  — {sub.label}
                </NavLink>
              ))}
            </div>
            {STANDARD_LINKS.slice(2).map((item) => (
              <NavLink key={item.to} to={item.to} onClick={handleNavClick}>
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/contact" className="btn btn-electric" onClick={handleNavClick}>
              Get Quote{shortlistCount > 0 ? ` (${shortlistCount})` : ''}
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
