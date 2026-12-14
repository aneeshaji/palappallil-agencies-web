import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Home,
  Layers,
  Plus,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import {
  CATEGORY_DOORS,
  FEATURED_PRODUCT_IDS,
  HERO_SHOWCASE,
  PRODUCTS,
  SECTORS_SERVED,
} from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';
import { TiltCard, AnimatedNumber } from '../components/MotionPrimitives';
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
  const [activeSlide, setActiveSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 40 });
  const current = HERO_SHOWCASE[activeSlide];

  // Scroll parallax for the hero's right showcase stage.
  const { scrollYProgress } = useScroll();
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  const featuredModels = FEATURED_PRODUCT_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  useEffect(() => {
    if (heroPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [heroPaused]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Dynamic Interactive Aurora Hero */}
      <section
        className="hero-dynamic"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div
          className="hero-spotlight"
          style={{
            background: `radial-gradient(650px circle at ${pointer.x}% ${pointer.y}%, rgba(79, 70, 229, 0.12), transparent 60%)`,
          }}
          aria-hidden="true"
        />

        {/* Animated Drifting Mesh Blobs */}
        <motion.div
          className="aurora-blob blob-indigo"
          animate={{ x: [0, 45, -20, 0], y: [0, -30, 25, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <motion.div
          className="aurora-blob blob-coral"
          animate={{ x: [0, -35, 30, 0], y: [0, 35, -20, 0], scale: [1, 0.94, 1.1, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />
        <motion.div
          className="aurora-blob blob-mint"
          animate={{ x: [0, 25, -35, 0], y: [0, 20, -35, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />

        <div className="hero-dynamic-grid">
          <div className="hero-dynamic-left">
            <motion.div
              className="hero-badge-live"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="pulse-orb" />
              <span>Karunagappally, Kerala · Est. 2018</span>
            </motion.div>

            <motion.h1
              className="hero-dynamic-title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              Sculpted <span className="animated-gradient-text">Wardrobes,</span> Dining &amp;
              Dressing Tables.
            </motion.h1>

            <motion.p
              className="hero-dynamic-desc"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              Palappallil Agencies supplies and trades contemporary home and bulk furniture across
              Kerala—engineered for coastal durability, vibrant living, and rapid wholesale
              fulfillment.
            </motion.p>

            <motion.div
              className="hero-trust-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
            >
              <span className="hero-trust-pill">
                <CheckCircle2 size={14} /> Retail &amp; Bulk Ready
              </span>
              <span className="hero-trust-pill">
                <CheckCircle2 size={14} /> BWP Coastal Cores
              </span>
              <span className="hero-trust-pill">
                <CheckCircle2 size={14} /> 7–21 Day Dispatch
              </span>
            </motion.div>

            <motion.div
              className="hero-dynamic-ctas"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
            >
              <NavLink to="/collections" className="btn btn-electric">
                Explore Collections <ArrowUpRight size={16} />
              </NavLink>
              <NavLink to="/services" className="btn btn-glass-light">
                <Sparkles size={15} />
                Services &amp; Bulk Supply
              </NavLink>
            </motion.div>

            <motion.div
              className="hero-proof-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
            >
              <div className="hero-avatar-stack" aria-hidden="true">
                {['RN', 'FM', 'AM', 'SK'].map((initials) => (
                  <span key={initials} className="hero-avatar">
                    {initials}
                  </span>
                ))}
              </div>
              <div className="hero-proof-copy">
                <span className="hero-proof-stars" aria-label="Rated 4.9 out of 5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={12} fill="currentColor" />
                  ))}
                  <strong>4.9</strong>
                </span>
                <span>
                  <AnimatedNumber value="1,200" />+ deliveries across Kerala
                </span>
              </div>
              <span className="hero-proof-divider" aria-hidden="true" />
              <span className="hero-proof-chip">
                <Clock size={13} /> 24-hour quotes
              </span>
            </motion.div>

            {/* Morphing layoutId Category Tabs */}
            <div className="hero-morph-tabs" role="tablist" aria-label="Featured collections">
              {HERO_SHOWCASE.map((item, idx) => {
                const isSelected = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`morph-tab-btn ${isSelected ? 'active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="heroTabIndicator"
                        className="morph-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span className="morph-tab-content">
                      <small>{item.num}</small>
                      <strong>{item.category}</strong>
                    </span>
                    {isSelected && !heroPaused && (
                      <motion.span
                        key={`progress-${activeSlide}`}
                        className="morph-tab-progress"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 5.2, ease: 'linear' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Interactive Tilt Showcase Stage */}
          <motion.div className="hero-dynamic-right" style={{ y: stageY }}>
            <TiltCard className="tilt-stage-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="tilt-stage-inner"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={current.image} alt={`${current.title} — ${current.category}`} />
                  <div className="stage-scrim" aria-hidden="true" />

                  <div className="stage-glass-top">
                    <span className="stage-chip-live">
                      <Layers size={14} /> {current.category}
                    </span>
                    <span className="stage-chip-specs">{current.specs}</span>
                  </div>

                  <div className="stage-glass-bottom">
                    <div>
                      <h3>{current.title}</h3>
                      <p>{current.subtitle}</p>
                    </div>
                    <motion.button
                      type="button"
                      className="btn btn-coral"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => navigate(`/collections/${current.slug}`)}
                    >
                      View <ArrowUpRight size={15} />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Floating Spring Micro-Badges */}
              <motion.div
                className="floating-micro-card top-right"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ShieldCheck size={18} />
                <div>
                  <strong>Coastal-Grade BWP</strong>
                  <span>Moisture-sealed finishes</span>
                </div>
              </motion.div>

              <motion.div
                className="floating-micro-card bottom-left"
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              >
                <Truck size={18} />
                <div>
                  <strong>Bulk &amp; Home Dispatch</strong>
                  <span>Karunagappally, Kerala</span>
                </div>
              </motion.div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      <MarqueeStrip />
      <StatsStrip />
      <ValueProps />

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
            Full Catalog (9 Models) <ArrowUpRight size={15} />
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
            View All 9 Models <ArrowUpRight size={15} />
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

      <RoomInspiration />

      <AboutSection compact />

      <MaterialExplorer />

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
              className="btn btn-white-outline"
              onClick={() =>
                onOpenQuote(
                  {
                    orderType: 'Builder / Apartment Project',
                    quantity: '15 – 40 Units',
                    productLine: 'Mixed / Full Bedroom & Dining Package',
                    notes: 'Interested in Builders & Apartment Projects (16 – 40 units).',
                  },
                  'home_bulk'
                )
              }
            >
              Get Instant Trade Quote
            </button>
          </div>
        </div>
      </motion.section>

      <TrustStrip />
      <ConsultCta />
      <Process />
      <Testimonials />
      <MobileCtaBar onOpenQuote={onOpenQuote} />
    </motion.div>
  );
}
