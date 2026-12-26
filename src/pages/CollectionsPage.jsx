import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Search, X } from 'lucide-react';
import { CATEGORY_INTROS, HERO_SHOWCASE, PRODUCT_CATEGORIES, PRODUCTS } from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';
import { AuroraInnerHero } from '../components/MotionPrimitives';

const SLUG_TO_CATEGORY = {
  kitchen: 'Modular Kitchens',
  hall: 'Living & Hall',
  bedroom: 'Bedroom Systems',
  stair: 'Architectural Stairs',
  partition: 'Designer Partitions',
};

const CATEGORY_TO_SLUG = {
  All: '/collections',
  'Modular Kitchens': '/collections/kitchen',
  'Living & Hall': '/collections/hall',
  'Bedroom Systems': '/collections/bedroom',
  'Architectural Stairs': '/collections/stair',
  'Designer Partitions': '/collections/partition',
};

export default function CollectionsPage({
  categorySlug,
  shortlistIds,
  onToggleShortlist,
}) {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [seriesFilter, setSeriesFilter] = useState('all');

  const activeCategory = SLUG_TO_CATEGORY[categorySlug] || 'All';
  const categoryIntro = CATEGORY_INTROS[activeCategory] || CATEGORY_INTROS.All;
  const heroBackdrop =
    HERO_SHOWCASE.find((item) => item.slug === categorySlug)?.image || HERO_SHOWCASE[0].image;

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'All' || product.category === activeCategory;
      const matchesSeries =
        seriesFilter === 'all' ||
        (seriesFilter === 'signature' &&
          (product.series.includes('Signature') || product.series.includes('Atelier'))) ||
        (seriesFilter === 'compact' &&
          (product.series.includes('Compact') || product.series.includes('Contemporary')));

      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.excerpt.toLowerCase().includes(q) ||
        product.series.toLowerCase().includes(q) ||
        product.finishes.some((f) => f.toLowerCase().includes(q));

      return matchesCat && matchesSeries && matchesQuery;
    });
  }, [activeCategory, searchQuery, seriesFilter]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <AuroraInnerHero image={heroBackdrop} imageAlt={activeCategory}>
        <div className="inner-hero-container">
          <motion.div
            className="inner-breadcrumb"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
          >
            <NavLink to="/">Home</NavLink>
            <span>/</span>
            <span>Collections</span>
            {activeCategory !== 'All' && (
              <>
                <span>/</span>
                <span>{activeCategory}</span>
              </>
            )}
          </motion.div>

          <div className="inner-hero-row">
            <motion.div
              key={`hero-title-${activeCategory}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="inner-hero-title">
                {activeCategory === 'All' ? (
                  <>
                    Signature <span className="gradient-span">Interior</span> Catalog
                  </>
                ) : (
                  <>
                    {activeCategory.split(' ').slice(0, -1).join(' ')}{' '}
                    <span className="gradient-span">{activeCategory.split(' ').slice(-1)}</span>
                  </>
                )}
              </h1>
              <p className="inner-hero-sub">
                Select any model to configure dimensions, inspect architectural blueprints, and
                request direct retail or bulk trade pricing from Karunagappally.
              </p>
            </motion.div>

            <div className="search-box-full">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search models or finishes (e.g. Teak, Stair, Reeded)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search furniture catalog"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  aria-label="Clear search query"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          <div className="inner-filter-bar">
            <div className="filter-pills-group" role="tablist" aria-label="Collection categories">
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

            <div className="catalog-toolbar-right">
              <select
                className="catalog-sort-select"
                aria-label="Filter by product series"
                value={seriesFilter}
                onChange={(e) => setSeriesFilter(e.target.value)}
              >
                <option value="all">All Series</option>
                <option value="signature">Signature &amp; Atelier</option>
                <option value="compact">Contemporary &amp; Compact</option>
              </select>
              <span className="catalog-count-label">
                Showing {filteredProducts.length} of {PRODUCTS.length} models
              </span>
            </div>
          </div>
        </div>
      </AuroraInnerHero>

      {/* Category Engineering Highlight Strip */}
      <div className="category-intro-wrap">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="category-intro-strip"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div>
              <span className="eyebrow">{categoryIntro.eyebrow}</span>
              <p>{categoryIntro.note}</p>
            </div>
            <span className="category-intro-badge">{categoryIntro.highlight}</span>
          </motion.div>
        </AnimatePresence>
      </div>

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
                    <span>
                      {product.series} · {product.variants.length} Sizes
                    </span>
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
          <p>No furniture models matched your current search or series filter.</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setSearchQuery('');
              setSeriesFilter('all');
            }}
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Custom Sizing & Wholesale Callout */}
      <section className="catalog-bottom-cta">
        <div className="catalog-bottom-card">
          <div>
            <span className="eyebrow eyebrow-light">Custom Sizes &amp; Trade Rates</span>
            <h2 className="section-title dark-section-title">
              Need custom dimensions or <span className="text-mint">10+ unit bulk pricing?</span>
            </h2>
            <p className="dark-section-lede">
              Share your architectural room dimensions or showroom order list with our Karunagappally
              supply desk for itemized wholesale pricing within 24 hours.
            </p>
          </div>

          <div className="cta-row">
            <NavLink to="/services" className="btn btn-white-outline">
              Bulk Tier Estimator
            </NavLink>
            <NavLink to="/contact" className="btn btn-mint">
              Request Custom Quote <ArrowUpRight size={15} />
            </NavLink>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {shortlistIds.length > 0 && (
          <motion.div
            className="floating-shortlist-bar"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.28 }}
          >
            <div className="floating-shortlist-info">
              <span className="floating-shortlist-count">{shortlistIds.length}</span>
              <span>
                {shortlistIds.length === 1 ? 'Model' : 'Models'} added to your quote shortlist
              </span>
            </div>
            <NavLink to="/contact" className="btn btn-mint btn-sm">
              Request Bulk / Retail Quote <ArrowUpRight size={15} />
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
