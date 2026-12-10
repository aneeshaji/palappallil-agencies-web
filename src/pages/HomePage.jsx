import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { CATEGORY_DOORS, HERO_SHOWCASE } from '../data/palappallilData';
import { NavLink, useRouter } from '../context/RouterContext';
import { TiltCard } from '../components/MotionPrimitives';
import MarqueeStrip from '../components/MarqueeStrip';
import StatsStrip from '../components/StatsStrip';
import AboutSection from '../components/AboutSection';
import MaterialExplorer from '../components/MaterialExplorer';
import Testimonials from '../components/Testimonials';

export default function HomePage({ onSelectTier }) {
  const { navigate } = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);
  const [pointer, setPointer] = useState({ x: 50, y: 40 });
  const current = HERO_SHOWCASE[activeSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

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
      <section className="hero-dynamic" onMouseMove={handleMouseMove}>
        <div
          className="hero-spotlight"
          style={{
            background: `radial-gradient(650px circle at ${pointer.x}% ${pointer.y}%, rgba(91, 75, 255, 0.14), transparent 60%)`,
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
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Interactive Tilt Showcase Stage */}
          <div className="hero-dynamic-right">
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
          </div>
        </div>
      </section>

      <MarqueeStrip />
      <StatsStrip />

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
            Full Catalog <ArrowUpRight size={15} />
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

      <AboutSection compact />

      <MaterialExplorer />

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
                onSelectTier(
                  { id: 'project', title: 'Builders & Apartment Projects', label: '16 – 40 Units' },
                  20
                )
              }
            >
              Get Instant Trade Quote
            </button>
          </div>
        </div>
      </motion.section>

      <Testimonials />
    </motion.div>
  );
}
