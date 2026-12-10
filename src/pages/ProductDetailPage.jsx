import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Plus } from 'lucide-react';
import { PRODUCTS } from '../data/palappallilData';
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

  const isShortlisted = shortlistIds.includes(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="page-enter">
      {/* Top Breadcrumb Bar */}
      <div className="product-crumb-bar">
        <div className="inner-breadcrumb" style={{ marginBottom: 0 }}>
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
            <img src={product.image} alt={product.title} />
            <div className="swatch-preview-chip">
              <span
                className="swatch-preview-dot"
                style={{ backgroundColor: selectedSwatch.hex }}
              />
              <span>Selected Finish: {selectedSwatch.name}</span>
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

          {/* Elevation Diagram + Technical Table */}
          <div className="detail-blueprint-block">
            <ProductDiagram type={product.diagramType} dimensions={product.dimensions} />

            <div className="bulk-note-box">
              <h4>Bulk &amp; Trade Advantage</h4>
              <p>{product.bulkAdvantage}</p>
            </div>
          </div>

          <div className="specs-table">
            {product.specsTable.map((row) => (
              <div key={row.label} className="specs-table-row">
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products Band */}
      <section className="related-full">
        <div className="full-header-bar">
          <div>
            <span className="eyebrow">Continue Exploring</span>
            <h2 className="section-title" style={{ marginTop: '0.6rem' }}>
              Companion <span className="highlight-coral">Pieces</span>
            </h2>
          </div>
          <NavLink to="/collections" className="btn btn-outline">
            All Collections <ArrowUpRight size={15} />
          </NavLink>
        </div>

        <div className="bright-catalog-grid">
          {related.map((item) => (
            <article
              key={item.id}
              className="bright-product-tile"
              onClick={() => navigate(`/product/${item.id}`)}
              tabIndex={0}
              role="button"
            >
              <div className="bright-tile-media">
                <img src={item.image} alt={item.title} />
                <span className={`product-badge tone-${item.badgeTone}`}>{item.category}</span>
                <span className="bright-dim-pill">{item.dimensions}</span>
              </div>
              <div className="bright-tile-body">
                <h3 className="bright-title">{item.title}</h3>
                <span className="bright-cta">
                  Open Product Page <ArrowUpRight size={15} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
