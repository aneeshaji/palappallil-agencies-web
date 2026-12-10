import { motion } from 'framer-motion';
import { ArrowUpRight, Droplets, Package, Sliders, Trees } from 'lucide-react';
import { MILESTONES, QUALITY_PILLARS } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { AuroraInnerHero, TiltCard } from '../components/MotionPrimitives';
import AboutSection from '../components/AboutSection';
import StatsStrip from '../components/StatsStrip';
import MaterialExplorer from '../components/MaterialExplorer';
import Testimonials from '../components/Testimonials';

const PILLAR_ICONS = [Trees, Droplets, Sliders, Package];

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <AuroraInnerHero>
        <div className="inner-hero-container inner-hero-split">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inner-breadcrumb">
              <NavLink to="/">Home</NavLink>
              <span>/</span>
              <span>About Us</span>
            </div>
            <h1 className="inner-hero-title">
              Our Story Since <span className="gradient-span">2018</span>
            </h1>
            <p className="inner-hero-sub">
              From our trading hub in Karunagappally, Kerala, Palappallil Agencies has become a
              trusted regional leader in supplying designer wardrobes, dining room tables, and
              designer dressing tables.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
              <NavLink to="/collections" className="btn btn-electric">
                Explore Collections <ArrowUpRight size={16} />
              </NavLink>
              <NavLink to="/contact" className="btn btn-glass-light">
                Partner With Us
              </NavLink>
            </div>
          </motion.div>

          <TiltCard className="inner-hero-card" intensity={5}>
            <div className="inner-hero-card-head">
              <span className="inner-hero-card-title">Karunagappally Hub</span>
              <span className="eyebrow" style={{ fontSize: '0.68rem', padding: '0.26rem 0.7rem' }}>
                Est. 2018
              </span>
            </div>
            <div className="inner-hero-metrics">
              <div className="inner-hero-metric">
                <strong>1,200+</strong>
                <span>Bulk &amp; Home Deliveries</span>
              </div>
              <div className="inner-hero-metric">
                <strong>3 Core Lines</strong>
                <span>Wardrobes, Dining &amp; Vanities</span>
              </div>
              <div className="inner-hero-metric">
                <strong>100% BWP</strong>
                <span>Moisture-Tested Cores</span>
              </div>
              <div className="inner-hero-metric">
                <strong>Retail &amp; B2B</strong>
                <span>Showrooms &amp; Builders</span>
              </div>
            </div>
          </TiltCard>
        </div>
      </AuroraInnerHero>

      <AboutSection />
      <StatsStrip />

      {/* Quality & Material Engineering Pillars */}
      <section className="pillars-band">
        <div className="full-header-bar" style={{ paddingInline: 0 }}>
          <div>
            <span className="eyebrow">Engineering Standards</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Why Kerala homes &amp; builders <span className="gradient-span">choose our build</span>
            </h2>
          </div>
          <NavLink to="/collections" className="btn btn-outline">
            Inspect Product Specs <ArrowUpRight size={15} />
          </NavLink>
        </div>

        <div className="pillars-grid">
          {QUALITY_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={pillar.code}
                className="pillar-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className={`pillar-code tone-${pillar.tone}`}>{pillar.code}</span>
                  <Icon size={18} style={{ color: 'var(--text-muted)' }} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Connected Milestone Timeline */}
      <section className="process-full">
        <div className="full-header-bar">
          <div>
            <span className="eyebrow">Growth &amp; Milestones</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Building Kerala’s <span className="gradient-span">Trade Hub</span>
            </h2>
          </div>
          <NavLink to="/contact" className="btn btn-electric">
            Partner With Us <ArrowUpRight size={15} />
          </NavLink>
        </div>

        <div className="milestone-timeline-wrap">
          <div className="milestone-timeline-grid">
            <motion.div
              className="milestone-timeline-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            />
            {MILESTONES.map((item, idx) => (
              <motion.div
                key={item.year}
                className="milestone-card"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: 'spring', stiffness: 240, damping: 22, delay: idx * 0.1 }}
              >
                <div className="milestone-node-row">
                  <span className="milestone-year-pill">{item.year}</span>
                  {item.tag && <span className="milestone-tag">{item.tag}</span>}
                </div>
                <h3 className="process-title">{item.title}</h3>
                <p className="process-text">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MaterialExplorer />
      <Testimonials />
    </motion.div>
  );
}
