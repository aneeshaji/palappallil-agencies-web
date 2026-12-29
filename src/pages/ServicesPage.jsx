import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BedDouble,
  Box,
  Building2,
  Columns3,
  Eye,
  Home,
  Layers,
  Palette,
  Sparkles,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { ABOUT_IMAGE, SECTORS_SERVED } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { AnimatedNumber, AuroraInnerHero, TiltCard } from '../components/MotionPrimitives';
import BulkSupplySection from '../components/BulkSupplySection';

const SERVICES_LIST = [
  {
    icon: UtensilsCrossed,
    tone: 'electric',
    tag: 'Core Service 01',
    title: 'Modular Kitchen Planning & Installation',
    desc: 'Tailored L-shape, parallel, and island kitchens built on IS:710 marine BWP cores with soft-close hardware and seamless appliance bays.',
    points: ['Moisture-proof BWP carcasses & PUR edges', 'Ergonomic work-triangle & pantry zoning', 'On-site laser measurement & clean fitting'],
  },
  {
    icon: BedDouble,
    tone: 'coral',
    tag: 'Core Service 02',
    title: 'Bedroom & Wardrobe Systems',
    desc: 'Floor-to-ceiling wardrobes, sliding closets, platform beds, and study bays crafted to maximize storage while keeping bedrooms calm and airy.',
    points: ['Custom internal trays, drawers & loft bays', 'Fluted veneer, glass & matte laminate shutters', 'Soft-close hinges & concealed LED profiles'],
  },
  {
    icon: Box,
    tone: 'mint',
    tag: 'Core Service 03',
    title: 'Under-Stair Storage Solutions',
    desc: 'Turn unused space beneath staircases into precision-fitted pull-out drawers, concealed pantry cabinets, inverter racks, or compact study nooks.',
    points: ['Slope-matched CNC tapered modules', '50 kg heavy-duty tandem drawer channels', 'Ventilated utility & shoe-bay options'],
  },
  {
    icon: Columns3,
    tone: 'coral',
    tag: 'Core Service 04',
    title: 'Custom Partitions & Space Dividers',
    desc: 'Architectural timber louvers, slimline reeded glass frames, and privacy screens that define living and dining zones without blocking light.',
    points: ['Fixed, pivot & sliding track configurations', 'Acoustic slat & frosted/reeded glass options', 'Clean floor-to-ceiling dry installation'],
  },
  {
    icon: Eye,
    tone: 'mint',
    tag: 'Design Support',
    title: '3D Layout & Elevation Previews',
    desc: 'Preview room proportions, shutter alignments, lighting moods, and storage layouts digitally before a single board enters fabrication.',
    points: ['Detailed cabinet & elevation drawings', 'Clear spatial planning for kitchens & stairs', 'Easy revision loop prior to production'],
  },
  {
    icon: Palette,
    tone: 'electric',
    tag: 'Material Guidance',
    title: 'Material & Finish Consultation',
    desc: 'Hands-on guidance for selecting coastal-tested plywood grades, timber tones, matte laminates, glass textures, and brushed metal hardware.',
    points: ['Curated finishes built for Kerala humidity', 'Budget-aligned material & hardware pairing', 'Unified color flow across every room'],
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
                Browse 12 Models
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
                <strong>4 Core Lines</strong>
                <span>Kitchen · Bedroom · Stair · Partition</span>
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
    </motion.div>
  );
}
