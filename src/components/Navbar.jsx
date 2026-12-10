import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookmarkCheck,
  ChevronDown,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';
import BrandLogo from './BrandLogo';
import CommandSearchModal from './CommandSearchModal';
import { ScrollProgressBar } from './MotionPrimitives';

const PRODUCT_DROPDOWN = [
  { label: 'All Products', count: '9 Models', to: '/collections' },
  { label: 'Designer Wardrobes', count: '3 Models', to: '/collections/wardrobes' },
  { label: 'Dining Room Tables', count: '3 Models', to: '/collections/dining' },
  { label: 'Designer Dressing Tables', count: '3 Models', to: '/collections/dressing' },
];

export default function Navbar({
  shortlistIds = [],
  onToggleShortlist = () => {},
}) {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shortlistOpen, setShortlistOpen] = useState(false);

  const shortlistCount = shortlistIds.length;
  const shortlistedProducts = PRODUCTS.filter((p) => shortlistIds.includes(p.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
    setShortlistOpen(false);
  }, [path]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProductsMenuOpen(false);
        setSearchOpen(false);
        setShortlistOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
    setProductsMenuOpen(false);
  };

  const isProductsActive = path.startsWith('/collections') || path.startsWith('/product');
  const isServicesActive = path === '/services' || path === '/bulk-supply';

  const STANDARD_LINKS = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <>
      <header className={`navbar-modern ${scrolled || mobileOpen ? 'scrolled' : ''}`}>
        <ScrollProgressBar />

        <div className="navbar-inner-modern">
          <div className="navbar-left-cluster">
            <NavLink to="/" className="brand-mark" aria-label="Palappallil Agencies Home">
              <BrandLogo />
            </NavLink>
            <span className="nav-hub-pill" title="Supplying retail & bulk across Kerala">
              <span className="nav-hub-dot" />
              Retail &amp; Bulk Hub
            </span>
          </div>

          <nav className="nav-capsule" aria-label="Primary Navigation">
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
                          <span>{sub.label}</span>
                          <small>{sub.count}</small>
                        </NavLink>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className={`std-nav-link ${isServicesActive ? 'active' : ''}`}
                >
                  Services
                  {isServicesActive && (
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
            <button
              type="button"
              className="nav-search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Open quick model finder"
            >
              <Search size={15} />
              <span className="nav-search-label">Search models...</span>
              <span className="nav-search-kbd">Ctrl K</span>
            </button>

            <div className="nav-shortlist-wrap">
              <button
                type="button"
                className="nav-shortlist-btn"
                aria-label="View quote shortlist"
                aria-expanded={shortlistOpen}
                onClick={() => setShortlistOpen((prev) => !prev)}
              >
                <BookmarkCheck size={17} />
                {shortlistCount > 0 && (
                  <span className="nav-shortlist-dot">{shortlistCount}</span>
                )}
              </button>

              <AnimatePresence>
                {shortlistOpen && (
                  <motion.div
                    className="nav-shortlist-popover"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="nav-shortlist-popover-head">
                      <strong>Quote Shortlist ({shortlistCount})</strong>
                      <button
                        type="button"
                        className="search-clear-btn"
                        aria-label="Close shortlist"
                        onClick={() => setShortlistOpen(false)}
                      >
                        <X size={12} />
                      </button>
                    </div>

                    {shortlistedProducts.length === 0 ? (
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                        Add wardrobes, dining tables, or dressing vanities from the catalog to build a
                        multi-item quote.
                      </p>
                    ) : (
                      <div className="nav-shortlist-items">
                        {shortlistedProducts.map((item) => (
                          <div key={item.id} className="nav-shortlist-row">
                            <span
                              style={{ cursor: 'pointer' }}
                              onClick={() => {
                                setShortlistOpen(false);
                                navigate(`/product/${item.id}`);
                              }}
                            >
                              {item.title}
                            </span>
                            <button
                              type="button"
                              aria-label={`Remove ${item.title}`}
                              onClick={() => onToggleShortlist(item.id)}
                            >
                              <X size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <NavLink
                      to={shortlistCount > 0 ? '/contact' : '/collections'}
                      className="btn btn-electric"
                      style={{ width: '100%', padding: '0.58rem 1rem', fontSize: '0.8rem' }}
                      onClick={() => setShortlistOpen(false)}
                    >
                      {shortlistCount > 0 ? 'Request Shortlist Quote' : 'Browse Catalog'}{' '}
                      <ArrowUpRight size={14} />
                    </NavLink>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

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
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
              >
                <Search size={15} /> Search Furniture Models
              </button>
              <NavLink to="/contact" className="btn btn-electric" onClick={handleNavClick}>
                Get Quote{shortlistCount > 0 ? ` (${shortlistCount})` : ''}
              </NavLink>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
