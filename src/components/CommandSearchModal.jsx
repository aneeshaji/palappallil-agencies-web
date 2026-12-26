import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, Search, Sparkles, X } from 'lucide-react';
import { CATEGORY_DOORS, PRODUCTS } from '../data/palappallilData';
import { useRouter } from '../context/RouterContext';
import { useFocusTrap } from '../lib/useFocusTrap';

const QUICK_ACTIONS = [
  { label: 'Explore All 15 Systems', sub: 'Kitchen, Hall, Bedroom, Stair & Partition', to: '/collections', badge: 'Catalog' },
  { label: 'Interactive Bulk Tier Estimator', sub: 'Calculate 1 to 60+ unit wholesale tiers', to: '/services', badge: 'Bulk Supply' },
  { label: 'Projects & Trade Programmes', sub: 'Builders, architects, resorts & homes', to: '/projects', badge: 'Projects' },
  { label: 'Direct Trade & Retail Quote Desk', sub: 'Karunagappally · Same-day callback', to: '/contact', badge: 'Quote' },
];

export default function CommandSearchModal({ open, onClose }) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const cardRef = useRef(null);

  useFocusTrap(cardRef, open);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => clearTimeout(t);
  }, [open]);

  const matchingProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.series.toLowerCase().includes(q) ||
        p.dimensions.toLowerCase().includes(q) ||
        p.finishes.some((f) => f.toLowerCase().includes(q))
    );
  }, [query]);

  const matchingCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORY_DOORS;
    return CATEGORY_DOORS.filter(
      (c) =>
        c.category.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  const handleGo = (to) => {
    onClose();
    navigate(to);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmd-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick Furniture & Page Finder"
        >
          <motion.div
            ref={cardRef}
            tabIndex={-1}
            className="cmd-modal-card"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-input-row">
              <Search size={18} />
              <input
                ref={inputRef}
                type="search"
                placeholder="Search kitchens, hall consoles, bedrooms, stairs, partitions, BWP..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search models and pages"
              />
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Close quick finder"
                onClick={onClose}
              >
                <X size={14} />
              </button>
            </div>

            <div className="cmd-results-body">
              {matchingProducts.length > 0 && (
                <div>
                  <div className="cmd-group-label">
                    {query.trim() ? 'Matching Models' : 'Popular Furniture Models'}
                  </div>
                  {matchingProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      className="cmd-result-item"
                      onClick={() => handleGo(`/product/${product.id}`)}
                    >
                      <div className="cmd-result-left">
                        <img src={product.image} alt="" className="cmd-thumb" />
                        <div>
                          <span className="cmd-result-title">{product.title}</span>
                          <span className="cmd-result-sub">
                            {product.category} · {product.dimensions}
                          </span>
                        </div>
                      </div>
                      <span className="cmd-result-pill">{product.leadTime}</span>
                    </button>
                  ))}
                </div>
              )}

              {matchingCategories.length > 0 && (
                <div>
                  <div className="cmd-group-label">Collections</div>
                  {matchingCategories.map((cat) => (
                    <button
                      key={cat.slug}
                      type="button"
                      className="cmd-result-item"
                      onClick={() => handleGo(`/collections/${cat.slug}`)}
                    >
                      <div className="cmd-result-left">
                        <Layers size={16} style={{ color: 'var(--electric)' }} />
                        <div>
                          <span className="cmd-result-title">{cat.category}</span>
                          <span className="cmd-result-sub">{cat.tagline}</span>
                        </div>
                      </div>
                      <ArrowUpRight size={15} style={{ color: 'var(--text-muted)' }} />
                    </button>
                  ))}
                </div>
              )}

              {!query.trim() && (
                <div>
                  <div className="cmd-group-label">Quick Actions</div>
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action.to}
                      type="button"
                      className="cmd-result-item"
                      onClick={() => handleGo(action.to)}
                    >
                      <div className="cmd-result-left">
                        <Sparkles size={16} style={{ color: 'var(--coral)' }} />
                        <div>
                          <span className="cmd-result-title">{action.label}</span>
                          <span className="cmd-result-sub">{action.sub}</span>
                        </div>
                      </div>
                      <span className="cmd-result-pill">{action.badge}</span>
                    </button>
                  ))}
                </div>
              )}

              {query.trim() && matchingProducts.length === 0 && matchingCategories.length === 0 && (
                <div style={{ padding: '1.75rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  No models matched “{query}”. Try “Kitchen”, “Hall”, “Bedroom”, “Stair”, or “Partition”.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
