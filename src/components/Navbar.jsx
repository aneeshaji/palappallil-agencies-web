import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  BookmarkCheck,
  ChevronDown,
  Columns3,
  LayoutGrid,
  Menu,
  Search,
  Sofa,
  TrendingUp,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';
import BrandLogo from './BrandLogo';
import CommandSearchModal from './CommandSearchModal';
import { ScrollProgressBar } from './MotionPrimitives';

const PRODUCT_DROPDOWN = [
  {
    label: 'All Systems',
    desc: 'Full catalog with filters',
    count: '15 Models',
    to: '/collections',
    icon: LayoutGrid,
  },
  {
    label: 'Modular Kitchens',
    desc: 'Islands, L-shape & BWP pantries',
    count: '3 Models',
    to: '/collections/kitchen',
    icon: UtensilsCrossed,
  },
  {
    label: 'Living & Hall',
    desc: 'TV walls, arches & consoles',
    count: '3 Models',
    to: '/collections/hall',
    icon: Sofa,
  },
  {
    label: 'Bedroom Systems',
    desc: 'Wardrobes, beds & walk-in bays',
    count: '3 Models',
    to: '/collections/bedroom',
    icon: BedDouble,
  },
  {
    label: 'Stair Under Storage',
    desc: 'Pull-out drawers, pantry & study bays',
    count: '3 Models',
    to: '/collections/stair',
    icon: TrendingUp,
  },
  {
    label: 'Designer Partitions',
    desc: 'Fluted louvers, reeded glass & jaali',
    count: '3 Models',
    to: '/collections/partition',
    icon: Columns3,
  },
];

const menuPanelVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.26,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.045,
      delayChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.985,
    transition: { duration: 0.16, ease: 'easeIn' },
  },
};

const menuItemVariants = {
  hidden: { opacity: 0, x: -10 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
  },
  exit: { opacity: 0, x: -6, transition: { duration: 0.1 } },
};

export default function Navbar({
  shortlistIds = [],
  onToggleShortlist = () => {},
  onOpenQuote = () => {},
}) {
  const { path, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const productsCloseTimer = useRef(null);

  const openProductsMenu = () => {
    if (productsCloseTimer.current) {
      clearTimeout(productsCloseTimer.current);
      productsCloseTimer.current = null;
    }
    setProductsMenuOpen(true);
  };

  const scheduleProductsClose = () => {
    if (productsCloseTimer.current) clearTimeout(productsCloseTimer.current);
    productsCloseTimer.current = setTimeout(() => {
      productsCloseTimer.current = null;
      setProductsMenuOpen(false);
    }, 180);
  };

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
    return () => {
      if (productsCloseTimer.current) clearTimeout(productsCloseTimer.current);
    };
  }, []);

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
    { label: 'Projects', to: '/projects' },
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
          </div>

          <nav className="nav-capsule" aria-label="Primary Navigation">
            <ul className="nav-links-standard">
              <li>
                <NavLink to="/" className={`std-nav-link ${path === '/' ? 'active' : ''}`}>
                  {path === '/' && (
                    <motion.span
                      layoutId="stdNavPill"
                      className="std-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="std-nav-text">Home</span>
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" className={`std-nav-link ${path === '/about' ? 'active' : ''}`}>
                  {path === '/about' && (
                    <motion.span
                      layoutId="stdNavPill"
                      className="std-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="std-nav-text">About</span>
                </NavLink>
              </li>

              <li
                className="nav-dropdown-wrap"
                onMouseEnter={openProductsMenu}
                onMouseLeave={scheduleProductsClose}
                onFocus={openProductsMenu}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) scheduleProductsClose();
                }}
              >
                <NavLink
                  to="/collections"
                  className={`std-nav-link ${isProductsActive ? 'active' : ''}`}
                  aria-haspopup="true"
                  aria-expanded={productsMenuOpen}
                >
                  {isProductsActive && (
                    <motion.span
                      layoutId="stdNavPill"
                      className="std-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="std-nav-text">
                    Products
                    <ChevronDown size={14} className={`nav-chevron ${productsMenuOpen ? 'is-open' : ''}`} />
                  </span>
                </NavLink>

                <AnimatePresence>
                  {productsMenuOpen && (
                    <motion.div
                      className="nav-dropdown-panel"
                      variants={menuPanelVariants}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                    >
                      <div className="nav-dropdown-menu">
                        <motion.div className="nav-dropdown-head" variants={menuItemVariants}>
                          <span>Browse Products</span>
                          <span className="nav-dropdown-head-tag">Retail &amp; Bulk</span>
                        </motion.div>

                        {PRODUCT_DROPDOWN.map((sub) => {
                          const Icon = sub.icon;
                          return (
                            <motion.div
                              key={sub.to}
                              className="nav-dropdown-row"
                              variants={menuItemVariants}
                            >
                              <NavLink
                                to={sub.to}
                                className="nav-dropdown-item"
                                onClick={handleNavClick}
                              >
                                <span className="nav-dropdown-icon">
                                  <Icon size={17} strokeWidth={1.9} />
                                </span>
                                <span className="nav-dropdown-text">
                                  <span className="nav-dropdown-label">{sub.label}</span>
                                  <span className="nav-dropdown-desc">{sub.desc}</span>
                                </span>
                                <span className="nav-dropdown-meta">
                                  <small>{sub.count}</small>
                                  <ArrowRight size={14} className="nav-dropdown-arrow" />
                                </span>
                              </NavLink>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <NavLink
                  to="/services"
                  className={`std-nav-link ${isServicesActive ? 'active' : ''}`}
                >
                  {isServicesActive && (
                    <motion.span
                      layoutId="stdNavPill"
                      className="std-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="std-nav-text">Services</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/projects"
                  className={`std-nav-link ${path === '/projects' ? 'active' : ''}`}
                >
                  {path === '/projects' && (
                    <motion.span
                      layoutId="stdNavPill"
                      className="std-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="std-nav-text">Projects</span>
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/contact"
                  className={`std-nav-link ${path === '/contact' ? 'active' : ''}`}
                >
                  {path === '/contact' && (
                    <motion.span
                      layoutId="stdNavPill"
                      className="std-nav-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="std-nav-text">Contact</span>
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
              title="Search models (Ctrl+K)"
            >
              <Search size={14} />
              <span className="nav-search-label">Search</span>
              <kbd className="nav-kbd">⌘K</kbd>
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
                        Add kitchens, hall consoles, bedrooms, stairs, or partitions from the catalog to
                        build a multi-item quote.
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

                    <button
                      type="button"
                      className="btn btn-electric"
                      style={{ width: '100%', padding: '0.58rem 1rem', fontSize: '0.8rem' }}
                      onClick={() => {
                        setShortlistOpen(false);
                        if (shortlistCount > 0) {
                          onOpenQuote(null, 'shortlist');
                        } else {
                          navigate('/collections');
                        }
                      }}
                    >
                      {shortlistCount > 0 ? 'Request Shortlist Quote' : 'Browse Catalog'}{' '}
                      <ArrowUpRight size={14} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              className="btn btn-electric nav-cta"
              onClick={() => onOpenQuote(null, 'header')}
            >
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
            </button>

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
              <button
                type="button"
                className="btn btn-electric"
                onClick={() => {
                  handleNavClick();
                  onOpenQuote(null, 'mobile_drawer');
                }}
              >
                Get Quote{shortlistCount > 0 ? ` (${shortlistCount})` : ''}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
