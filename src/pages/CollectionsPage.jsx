import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Search } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';

const SLUG_TO_CATEGORY = {
  wardrobes: 'Designer Wardrobes',
  dining: 'Dining Room Tables',
  dressing: 'Designer Dressing Tables',
};

const CATEGORY_TO_SLUG = {
  All: '/collections',
  'Designer Wardrobes': '/collections/wardrobes',
  'Dining Room Tables': '/collections/dining',
  'Designer Dressing Tables': '/collections/dressing',
};

export default function CollectionsPage({
  categorySlug,
  shortlistIds,
  onToggleShortlist,
}) {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = SLUG_TO_CATEGORY[categorySlug] || 'All';

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'All' || product.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.excerpt.toLowerCase().includes(q) ||
        product.finishes.some((f) => f.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <section className="inner-hero">
        <div className="inner-breadcrumb">
          <NavLink to="/">Home</NavLink>
          <span>/</span>
          <span>Collections</span>
          {activeCategory !== 'All' && (
            <>
              <span>/</span>
              <span>{activeCategory}</span>
            </>
          )}
        </div>
        <div className="inner-hero-row">
          <div>
            <h1 className="inner-hero-title">
              {activeCategory === 'All' ? (
                <>
                  Signature <span className="gradient-span">Furniture</span> Catalog
                </>
              ) : (
                <>
                  {activeCategory.split(' ').slice(0, -1).join(' ')}{' '}
                  <span className="gradient-span">{activeCategory.split(' ').slice(-1)}</span>
                </>
              )}
            </h1>
            <p className="inner-hero-sub">
              Click any model to customize dimensions, preview architectural blueprints, and
              request retail or bulk trade pricing.
            </p>
          </div>

          <div className="search-box-full">
            <Search size={16} />
            <input
              type="search"
              placeholder="Search models or finishes (e.g. Walnut, Teak)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search furniture catalog"
            />
          </div>
        </div>

        <div className="inner-filter-bar" role="tablist" aria-label="Collection categories">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`filter-btn-morph ${isSelected ? 'active' : ''}`}
                onClick={() => navigate(CATEGORY_TO_SLUG[cat])}
              >
                {isSelected && (
                  <motion.span
                    layoutId="catalogFilterPill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="filter-pill-text">{cat}</span>
              </button>
            );
          })}
        </div>
      </section>

      <motion.section layout className="bright-catalog-grid">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product, idx) => {
            const isShortlisted = shortlistIds.includes(product.id);
            return (
              <motion.article
                layout
                key={product.id}
                className="bright-product-tile"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                whileHover={{ y: -6 }}
                onClick={() => navigate(`/product/${product.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/product/${product.id}`);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${product.title} details`}
              >
                <div className="bright-tile-media">
                  <img src={product.image} alt={`${product.title} — ${product.category}`} />
                  <span className={`product-badge tone-${product.badgeTone}`}>
                    {product.category}
                  </span>
                  <span className="bright-dim-pill">{product.dimensions}</span>
                </div>

                <div className="bright-tile-body">
                  <div className="bright-meta-row">
                    <span>{product.series}</span>
                    <span className="moq-tag">{product.moq}</span>
                  </div>

                  <h2 className="bright-title">{product.title}</h2>
                  <p className="bright-excerpt">{product.excerpt}</p>

                  <div className="bright-swatch-strip">
                    {product.swatches.map((s) => (
                      <span
                        key={s.name}
                        className="bright-swatch-dot"
                        style={{ backgroundColor: s.hex }}
                        title={s.name}
                      />
                    ))}
                    <small>{product.leadTime} dispatch</small>
                  </div>

                  <div className="bright-actions">
                    <span className="bright-cta">
                      Customize &amp; Specs <ArrowUpRight size={15} />
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      className={`shortlist-pill ${isShortlisted ? 'added' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleShortlist(product.id);
                      }}
                    >
                      {isShortlisted ? <Check size={14} /> : <Plus size={14} />}
                      {isShortlisted ? 'Shortlisted' : 'Add to Quote'}
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.section>

      {filteredProducts.length === 0 && (
        <div className="empty-catalog-state">
          <p>No furniture models matched “{searchQuery}”.</p>
          <button type="button" className="btn btn-outline" onClick={() => setSearchQuery('')}>
            Clear Search
          </button>
        </div>
      )}
    </motion.div>
  );
}
