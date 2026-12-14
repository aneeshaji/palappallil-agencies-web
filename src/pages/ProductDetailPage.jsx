import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Check, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { CATEGORY_CARE_GUIDES, PRODUCTS } from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';
import ProductDiagram from '../components/ProductDiagram';

export default function ProductDetailPage({
  productId,
  shortlistIds,
  onToggleShortlist,
  onRequestProductQuote,
}) {
  const { navigate } = useRouter();
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [selectedSwatch, setSelectedSwatch] = useState(product.swatches[0]);
  const [orderMode, setOrderMode] = useState('Bulk Trade (10+ Units)');
  const [galleryMode, setGalleryMode] = useState('photo');

  const isShortlisted = shortlistIds.includes(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const careGuide = CATEGORY_CARE_GUIDES[product.categorySlug];
  const suiteProduct = careGuide ? PRODUCTS.find((p) => p.id === careGuide.suitePairId) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      {/* Top Breadcrumb Bar */}
      <div className="product-crumb-bar">
        <div className="inner-breadcrumb crumb-flush">
          <NavLink to="/">Home</NavLink>
          <span>/</span>
          <NavLink to={`/collections/${product.categorySlug}`}>{product.category}</NavLink>
          <span>/</span>
          <span>{product.title}</span>
        </div>
        <button
          type="button"
          className="back-link-btn"
          onClick={() => navigate(`/collections/${product.categorySlug}`)}
        >
          <ArrowLeft size={15} /> Back to {product.category}
        </button>
      </div>

      {/* Full-Width 50/50 Sticky Product Showcase */}
      <section className="product-detail-split">
        <div className="product-gallery-pane">
          <div className="sticky-photo-wrap">
            <div className="gallery-mode-switcher" role="tablist" aria-label="Preview mode">
              <button
                type="button"
                role="tab"
                aria-selected={galleryMode === 'photo'}
                className={`gallery-mode-btn ${galleryMode === 'photo' ? 'active' : ''}`}
                onClick={() => setGalleryMode('photo')}
              >
                Studio Photo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={galleryMode === 'blueprint'}
                className={`gallery-mode-btn ${galleryMode === 'blueprint' ? 'active' : ''}`}
                onClick={() => setGalleryMode('blueprint')}
              >
                Elevation Blueprint
              </button>
            </div>

            <AnimatePresence mode="wait">
              {galleryMode === 'photo' ? (
                <motion.img
                  key={`photo-${product.id}`}
                  src={product.image}
                  alt={product.title}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              ) : (
                <motion.div
                  key={`blueprint-${product.id}`}
                  className="gallery-blueprint-stage"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.32 }}
                >
                  <ProductDiagram type={product.diagramType} dimensions={product.dimensions} />
                </motion.div>
              )}
            </AnimatePresence>

            {product.warranty && (
              <div className="warranty-preview-chip">
                <ShieldCheck size={15} />
                <span>{product.warranty}</span>
              </div>
            )}

            <div className="swatch-preview-chip">
              <span
                className="swatch-preview-dot"
                style={{ backgroundColor: selectedSwatch.hex }}
              />
              <span>Selected Finish: {selectedSwatch.name}</span>
            </div>

            <div className="gallery-finish-strip" aria-label="Quick finish tone switch">
              {product.swatches.map((swatch) => (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  aria-label={`Select ${swatch.name} finish`}
                  className={`gallery-finish-dot ${
                    selectedSwatch.name === swatch.name ? 'active' : ''
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                  onClick={() => setSelectedSwatch(swatch)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="product-spec-pane">
          <span className={`product-badge inline tone-${product.badgeTone}`}>
            {product.category} · {product.series}
          </span>

          <h1 className="product-detail-title">{product.title}</h1>
          <p className="product-detail-lead">{product.overview}</p>

          {/* Key Metrics Band */}
          <div className="detail-metrics-row">
            <div>
              <span>Dimensions</span>
              <strong>{product.dimensions}</strong>
            </div>
            <div>
              <span>Availability</span>
              <strong>{product.moq}</strong>
            </div>
            <div>
              <span>Dispatch</span>
              <strong>{product.leadTime}</strong>
            </div>
          </div>

          {/* Interactive Size / Variant Selector */}
          <div className="config-group">
            <label>Select Configuration / Size</label>
            <div className="variant-pills">
              {product.variants.map((variant) => (
                <button
                  key={variant}
                  type="button"
                  className={`variant-pill ${selectedVariant === variant ? 'active' : ''}`}
                  onClick={() => setSelectedVariant(variant)}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Finish Swatch Selector */}
          <div className="config-group">
            <label>Select Finish Tone — {selectedSwatch.name}</label>
            <div className="detail-swatch-row">
              {product.swatches.map((swatch) => (
                <button
                  key={swatch.name}
                  type="button"
                  className={`detail-swatch-btn ${
                    selectedSwatch.name === swatch.name ? 'active' : ''
                  }`}
                  onClick={() => setSelectedSwatch(swatch)}
                >
                  <span style={{ backgroundColor: swatch.hex }} />
                  <small>{swatch.name}</small>
                </button>
              ))}
            </div>
          </div>

          {/* Order Tier Toggle */}
          <div className="config-group">
            <label>Order Type</label>
            <div className="variant-pills">
              {['Single Home Order', 'Bulk Trade (10+ Units)', 'Builder / Showroom (25+ Units)'].map(
                (mode) => (
                  <button
                    key={mode}
                    type="button"
                    className={`variant-pill ${orderMode === mode ? 'active' : ''}`}
                    onClick={() => setOrderMode(mode)}
                  >
                    {mode}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Key Material & Finish Highlights */}
          <div className="config-group">
            <label>Key Craftsmanship Highlights</label>
            <div className="detail-finishes-list">
              {product.finishes.map((fin) => (
                <span key={fin} className="detail-finish-tag">
                  <Sparkles size={12} /> {fin}
                </span>
              ))}
            </div>
          </div>

          {/* Live Configuration Summary */}
          <div className="order-summary-card">
            <div>
              <span>Configured Size</span>
              <motion.strong
                key={selectedVariant}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {selectedVariant}
              </motion.strong>
            </div>
            <div>
              <span>Finish Tone</span>
              <motion.strong
                key={selectedSwatch.name}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {selectedSwatch.name}
              </motion.strong>
            </div>
            <div>
              <span>Order Tier</span>
              <motion.strong
                key={orderMode}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {orderMode}
              </motion.strong>
            </div>
            <div>
              <span>Estimated Dispatch</span>
              <strong>{product.leadTime} from Karunagappally</strong>
            </div>
          </div>

          {/* Action CTA Row */}
          <div className="detail-cta-row">
            <button
              type="button"
              className="btn btn-electric"
              onClick={() =>
                onRequestProductQuote({
                  ...product,
                  selectedVariant,
                  selectedFinish: selectedSwatch.name,
                  orderMode,
                })
              }
            >
              Request Quote ({orderMode.split(' ')[0]}) <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onToggleShortlist(product.id)}
            >
              {isShortlisted ? <Check size={16} /> : <Plus size={16} />}
              {isShortlisted ? 'Shortlisted' : 'Add to Quote List'}
            </button>
          </div>

          <p className="product-pricing-hint">
            Pricing is quoted per finish, size and volume — usually within one business day.{' '}
            <NavLink to="/services">Estimate bulk tier pricing →</NavLink>
          </p>

          {/* Elevation Diagram + Technical Table */}
          <div className="detail-blueprint-block">
            <ProductDiagram type={product.diagramType} dimensions={product.dimensions} />

            <div className="bulk-note-box">
              <h4>Bulk &amp; Trade Advantage</h4>
              <p>{product.bulkAdvantage}</p>
            </div>
          </div>

          <div className="specs-table">
            {product.specsTable.map((row, idx) => (
              <motion.div
                key={row.label}
                className="specs-table-row"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
              >
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </motion.div>
            ))}
          </div>

          {/* Coastal Care & Suite Pairing */}
          {careGuide && (
            <div className="care-suite-grid">
              <div className="care-guide-card">
                <h4>{careGuide.careTitle}</h4>
                <p>{careGuide.careText}</p>
              </div>
              {suiteProduct && (
                <div className="suite-pair-card">
                  <div>
                    <span className="eyebrow">Suite Pairing</span>
                    <h4 style={{ marginTop: '0.5rem' }}>{careGuide.suitePairLabel}</h4>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-xs"
                    onClick={() => navigate(`/product/${suiteProduct.id}`)}
                  >
                    View {suiteProduct.title.split(' ')[0]} <ArrowUpRight size={14} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Related Products Band */}
      <section className="related-full">
        <div className="full-header-bar">
          <div>
            <span className="eyebrow">Continue Exploring</span>
            <h2 className="section-title" style={{ marginTop: '0.6rem' }}>
              Companion <span className="gradient-span">Pieces</span>
            </h2>
          </div>
          <NavLink to="/collections" className="btn btn-outline">
            All Collections <ArrowUpRight size={15} />
          </NavLink>
        </div>

        <div className="bright-catalog-grid">
          {related.map((item) => {
            const itemShortlisted = shortlistIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="bright-product-tile"
                onClick={() => navigate(`/product/${item.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/product/${item.id}`);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${item.title} details`}
              >
                <div className="bright-tile-media">
                  <img src={item.image} alt={item.title} />
                  <span className={`product-badge tone-${item.badgeTone}`}>{item.category}</span>
                  <span className="bright-dim-pill">{item.dimensions}</span>
                </div>
                <div className="bright-tile-body">
                  <div className="bright-meta-row">
                    <span>{item.series}</span>
                    <span className="moq-tag">{item.moq}</span>
                  </div>
                  <h3 className="bright-title">{item.title}</h3>
                  <p className="bright-excerpt">{item.excerpt}</p>
                  <div className="bright-actions">
                    <span className="bright-cta">
                      Open Product Page <ArrowUpRight size={15} />
                    </span>
                    <button
                      type="button"
                      className={`shortlist-pill ${itemShortlisted ? 'added' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleShortlist(item.id);
                      }}
                    >
                      {itemShortlisted ? <Check size={14} /> : <Plus size={14} />}
                      {itemShortlisted ? 'Shortlisted' : 'Add to Quote'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
