import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Home,
  Layers,
  PackageCheck,
  Palette,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
} from 'lucide-react';
import { ABOUT_IMAGE, SECTORS_SERVED } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { AnimatedNumber, AuroraInnerHero, TiltCard } from '../components/MotionPrimitives';
import BulkSupplySection from '../components/BulkSupplySection';
import Process from '../components/Process';

const SERVICES_LIST = [
  {
    icon: PackageCheck,
    tone: 'electric',
    tag: 'Wholesale & Trade',
    title: 'Bulk Furniture Supply',
    desc: 'High-volume supply of bedroom systems, architectural staircase components, and designer partitions with tiered wholesale pricing and uniform batch quality.',
    points: ['MOQ from 5+ stairs/partitions or 10+ bedroom units', 'Consistent Burma teak & BWP matching', 'Factory-direct Kerala trade rates'],
  },
  {
    icon: Building2,
    tone: 'coral',
    tag: 'Developers',
    title: 'Builder & Villa Packages',
    desc: 'Turnkey bedroom wardrobe, stair tread, and foyer partition packages for apartment complexes, gated villas, and residential townships across Kerala.',
    points: ['Floor-by-floor scheduled dispatch', 'Standardized room dimensions', 'Dedicated project coordinator'],
  },
  {
    icon: Store,
    tone: 'mint',
    tag: 'B2B Partners',
    title: 'Showroom & Dealer Supply',
    desc: 'Fast-moving designer SKUs stocked at our Karunagappally hub to keep regional furniture showrooms supplied year-round.',
    points: ['Attractive dealer margins', 'Rapid replenishment cycles', 'Display finish sample kits'],
  },
  {
    icon: Palette,
    tone: 'coral',
    tag: 'Customization',
    title: 'Finish & Dimension Tailoring',
    desc: 'Choose from Burma teak, smoked walnut, matte cashmere BWP laminates, 12mm toughened glass, and brushed brass hardware.',
    points: ['20+ humidity-tested finishes', 'Cantilever, stringer & spiral stairs', 'Fixed, pivot & sliding partitions'],
  },
  {
    icon: ShieldCheck,
    tone: 'mint',
    tag: 'Engineering',
    title: 'Coastal-Climate Treatment',
    desc: 'Every product is crafted using seasoned timber, BWP-grade substrates, and sealed edges engineered for Kerala’s tropical climate.',
    points: ['Anti-warp core boards', '3-layer matte PU stain shield', 'Copper-free HD vanity mirrors'],
  },
  {
    icon: Truck,
    tone: 'electric',
    tag: 'Logistics',
    title: 'Protected Crating & Delivery',
    desc: 'Multi-layer foam & corner-guarded packaging with dependable logistics from Karunagappally to every district in Kerala and South India.',
    points: ['Transit-safe knockdown options', 'On-schedule site unloading', 'Responsive after-sales support'],
  },
];

export default function ServicesPage({ onSelectTier }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <AuroraInnerHero image={ABOUT_IMAGE} imageAlt="Palappallil Agencies Supply & Craftsmanship">
        <div className="inner-hero-container inner-hero-split">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inner-breadcrumb">
              <NavLink to="/">Home</NavLink>
              <span>/</span>
              <span>Services</span>
            </div>
            <h1 className="inner-hero-title">
              Supply, Trading &amp; <span className="gradient-span">Bulk Services</span>
            </h1>
            <p className="inner-hero-sub">
              From single-residence furniture orders to large-scale builder and showroom bulk
              contracts—Palappallil Agencies delivers quality and service since 2018.
            </p>
            <div className="cta-row">
              <NavLink to="/contact" className="btn btn-electric">
                Request Service Quote <ArrowUpRight size={16} />
              </NavLink>
              <NavLink to="/collections" className="btn btn-glass-light">
                Browse 15 Models
              </NavLink>
            </div>
          </motion.div>

          <TiltCard className="inner-hero-card" intensity={5}>
            <div className="inner-hero-card-head">
              <span className="inner-hero-card-title">Trade &amp; Supply Snapshot</span>
              <span className="eyebrow eyebrow-mint">Direct Hub</span>
            </div>
            <div className="inner-hero-metrics">
              <div className="inner-hero-metric">
                <strong>5+ / 10+</strong>
                <span>Bulk Stair / Bedroom MOQ</span>
              </div>
              <div className="inner-hero-metric">
                <strong>
                  <AnimatedNumber value="24" />
                </strong>
                Hours
                <span>Itemized Quote Turnaround</span>
              </div>
              <div className="inner-hero-metric">
                <strong>
                  <AnimatedNumber value="4" />
                </strong>
                Tiers
                <span>Home to 40+ Unit Wholesale</span>
              </div>
              <div className="inner-hero-metric">
                <strong>
                  <AnimatedNumber value="14" />
                </strong>
                Districts
                <span>Kerala &amp; South India Reach</span>
              </div>
            </div>
          </TiltCard>
        </div>
      </AuroraInnerHero>

      {/* 6 Core Services Animated Grid */}
      <section className="services-full-band">
        <div className="services-cards-grid">
          {SERVICES_LIST.map((srv, idx) => {
            const Icon = srv.icon;
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={srv.title}
                className={`service-modern-card accent-${srv.tone} ${isHovered ? 'hovered' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div className="service-card-head">
                  <span className="service-icon-pill">
                    <Icon size={20} />
                  </span>
                  <span className="service-tag-chip">{srv.tag}</span>
                </div>

                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>

                <ul className="service-points">
                  {srv.points.map((pt) => (
                    <li key={pt}>
                      <Layers size={13} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <NavLink to="/contact" className="service-card-link">
                  Inquire about {srv.tag} <ArrowUpRight size={14} />
                </NavLink>
              </motion.div>
            );
          })}
        </div>
      </section>

      <BulkSupplySection onSelectTier={onSelectTier} />

      {/* Sectors Served Band */}
      <section className="sectors-band">
        <div className="container-1460">
          <span className="eyebrow">Clientele &amp; Trade Segments</span>
          <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
            Tailored fulfillment for <span className="gradient-span">every buyer profile</span>
          </h2>
        </div>

        <div className="sectors-grid">
          {SECTORS_SERVED.map((sector, idx) => {
            const SectorIcon = [Home, Building2, Store, Sparkles][idx % 4];
            return (
              <motion.div
                key={sector.title}
                className="sector-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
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

      <Process />
    </motion.div>
  );
}
