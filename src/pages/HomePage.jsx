import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Home,
  Plus,
  Sparkles,
  Store,
} from 'lucide-react';
import {
  CATEGORY_DOORS,
  FEATURED_PRODUCT_IDS,
  PRODUCTS,
  SECTORS_SERVED,
} from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';
import Walkthrough3D from '../components/Hero/Walkthrough3D';
import { useHomeScrollMotion } from '../lib/scrollMotion';
import MarqueeStrip from '../components/MarqueeStrip';
import StatsStrip from '../components/StatsStrip';
import AboutSection from '../components/AboutSection';
import MaterialExplorer from '../components/MaterialExplorer';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import ValueProps from '../components/ValueProps';
import RoomInspiration from '../components/RoomInspiration';
import ConsultCta from '../components/ConsultCta';
import MobileCtaBar from '../components/MobileCtaBar';
import TrustStrip from '../components/TrustStrip';

export default function HomePage({
  onOpenQuote = () => {},
  shortlistIds = [],
  onToggleShortlist = () => {},
}) {
  const { navigate } = useRouter();
  useHomeScrollMotion();

  const featuredModels = FEATURED_PRODUCT_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  const sectionReveal = {
    initial: { opacity: 0, y: 28, scale: 0.985 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.58, ease: [0.16, 1, 0.3, 1] },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Walkthrough3D />

      <motion.div {...sectionReveal}>
        <MarqueeStrip />
      </motion.div>

      <motion.div {...sectionReveal}>
        <StatsStrip />
      </motion.div>

      <motion.div {...sectionReveal}>
        <ValueProps />
      </motion.div>

      {/* Animated Category Showcase Doors */}
      <section className="category-doors-section">
        <motion.div
          className="full-header-bar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="eyebrow">Signature Lines</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Crafted for Every <span className="gradient-span">Room &amp; Project</span>
            </h2>
          </div>
          <NavLink to="/collections" className="btn btn-outline">
            Full Catalog ({PRODUCTS.length} Models) <ArrowUpRight size={15} />
          </NavLink>
        </motion.div>

        <div className="category-doors-grid">
          {CATEGORY_DOORS.map((door, idx) => (
            <motion.button
              key={door.slug}
              type="button"
              className="door-motion-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => navigate(`/collections/${door.slug}`)}
            >
              <div className="door-img-wrap">
                <img src={door.image} alt={door.category} />
                <span className="door-num-badge">{door.num}</span>
                {door.highlight && <span className="door-highlight-pill">{door.highlight}</span>}
              </div>
              <div className={`door-gradient-footer tone-${door.tone}`}>
                <div>
                  <span className="door-count">{door.count}</span>
                  <h3>{door.category}</h3>
                  <p>{door.tagline}</p>
                </div>
                <span className="door-arrow-circle">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Flagship Bestseller Models Preview */}
      <section className="featured-models-band">
        <motion.div
          className="full-header-bar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="eyebrow eyebrow-coral">Flagship Models</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Most Requested in <span className="gradient-span">Kerala &amp; Trade</span>
            </h2>
          </div>
          <NavLink to="/collections" className="btn btn-electric">
            View All {PRODUCTS.length} Models <ArrowUpRight size={15} />
          </NavLink>
        </motion.div>

        <div className="bright-catalog-grid" style={{ paddingTop: '0.25rem' }}>
          {featuredModels.map((product, idx) => {
            const isShortlisted = shortlistIds.includes(product.id);
            return (
              <motion.article
                key={product.id}
                className="bright-product-tile"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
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
                  <h3 className="bright-title">{product.title}</h3>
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
                    <button
                      type="button"
                      className={`shortlist-pill ${isShortlisted ? 'added' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleShortlist(product.id);
                      }}
                    >
                      {isShortlisted ? <Check size={14} /> : <Plus size={14} />}
                      {isShortlisted ? 'Shortlisted' : 'Add to Quote'}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <motion.div {...sectionReveal}>
        <RoomInspiration />
      </motion.div>

      <motion.div {...sectionReveal}>
        <AboutSection compact />
      </motion.div>

      <motion.div {...sectionReveal}>
        <MaterialExplorer />
      </motion.div>

      {/* Who We Serve Bento Band */}
      <section className="sectors-band">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          style={{
            maxWidth: '1460px',
            marginInline: 'auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.25rem',
          }}
        >
          <div>
            <span className="eyebrow">Who We Supply</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Built for <span className="gradient-span">Homes &amp; Trade Partners</span>
            </h2>
          </div>
          <NavLink to="/services" className="btn btn-outline">
            Explore Bulk Tiers <ArrowUpRight size={15} />
          </NavLink>
        </motion.div>

        <div className="sectors-grid">
          {SECTORS_SERVED.map((sector, idx) => {
            const SectorIcon = [Home, Building2, Store, Sparkles][idx % 4];
            return (
              <motion.div
                key={sector.title}
                className="sector-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div className="sector-card-top">
                  <span className="sector-badge">{sector.badge}</span>
                  <span className="sector-icon-chip" aria-hidden="true">
                    <SectorIcon size={16} />
                  </span>
                </div>
                <h3>{sector.title}</h3>
                <p>{sector.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Dynamic Gradient Bulk Callout */}
      <motion.section
        className="bulk-banner-dynamic"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <span className="eyebrow eyebrow-light">Wholesale &amp; Builder Orders</span>
          <h2 className="section-title" style={{ color: '#ffffff', marginTop: '0.85rem' }}>
            Buying in bulk for apartments, resorts, or showrooms?
          </h2>
          <div className="bulk-banner-perks">
            <span className="bulk-banner-perk">
              <CheckCircle2 size={13} /> Tiered Wholesale Rates
            </span>
            <span className="bulk-banner-perk">
              <CheckCircle2 size={13} /> Matched Wood-Grain Batches
            </span>
            <span className="bulk-banner-perk">
              <CheckCircle2 size={13} /> Kerala-Wide Crate Dispatch
            </span>
          </div>
        </div>
        <div>
          <p className="bulk-banner-copy">
            Configure multi-unit quantities across designer wardrobes, dining room tables, and
            designer dressing tables with direct trade pricing from Karunagappally.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.5rem' }}>
            <NavLink to="/services" className="btn btn-mint">
              Explore Services &amp; Bulk <ArrowUpRight size={16} />
            </NavLink>
            <button
              type="button"
              className="btn btn-ghost-light"
              onClick={() => onOpenQuote({ source: 'Home Bulk Banner', mode: 'Bulk' })}
            >
              Request Bulk BOQ
            </button>
          </div>
        </div>
      </motion.section>

      <motion.div {...sectionReveal}>
        <TrustStrip />
      </motion.div>

      <motion.div {...sectionReveal}>
        <ConsultCta onOpenQuote={onOpenQuote} />
      </motion.div>

      <motion.div {...sectionReveal}>
        <Process />
      </motion.div>

      <motion.div {...sectionReveal}>
        <Testimonials />
      </motion.div>

      <MobileCtaBar onOpenQuote={onOpenQuote} />
    </motion.div>
  );
}
