import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  Layers,
  PackageCheck,
  Palette,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { NavLink } from '../context/RouterContext';
import BulkSupplySection from '../components/BulkSupplySection';
import Process from '../components/Process';

const SERVICES_LIST = [
  {
    icon: PackageCheck,
    tag: 'Wholesale & Trade',
    title: 'Bulk Furniture Supply',
    desc: 'High-volume supply of designer wardrobes, dining room tables, and designer dressing tables with tiered wholesale pricing and uniform batch quality.',
    points: ['MOQ from 5+ dining sets or 10+ units', 'Consistent color & grain matching', 'Factory-direct Kerala trade rates'],
  },
  {
    icon: Building2,
    tag: 'Developers',
    title: 'Builder & Villa Packages',
    desc: 'Turnkey bedroom and dining furniture packages for apartment complexes, gated villas, and residential townships across Kerala.',
    points: ['Floor-by-floor scheduled dispatch', 'Standardized room dimensions', 'Dedicated project coordinator'],
  },
  {
    icon: Store,
    tag: 'B2B Partners',
    title: 'Showroom & Dealer Supply',
    desc: 'Fast-moving designer SKUs stocked at our Karunagappally hub to keep regional furniture showrooms supplied year-round.',
    points: ['Attractive dealer margins', 'Rapid replenishment cycles', 'Display finish sample kits'],
  },
  {
    icon: Palette,
    tag: 'Customization',
    title: 'Finish & Dimension Tailoring',
    desc: 'Choose from Burma teak, fluted walnut, matte cashmere laminates, honed travertine tops, and 4/6/8-seater configurations.',
    points: ['20+ humidity-tested finishes', '2-door, 3-door & sliding layouts', 'Custom upholstery fabric shades'],
  },
  {
    icon: ShieldCheck,
    tag: 'Engineering',
    title: 'Coastal-Climate Treatment',
    desc: 'Every product is crafted using seasoned timber, BWP-grade substrates, and sealed edges engineered for Kerala’s tropical climate.',
    points: ['Anti-warp core boards', '3-layer matte PU stain shield', 'Copper-free HD vanity mirrors'],
  },
  {
    icon: Truck,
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
      <section className="inner-hero">
        <div className="inner-breadcrumb">
          <NavLink to="/">Home</NavLink>
          <span>/</span>
          <span>Services</span>
        </div>
        <div className="inner-hero-row">
          <div>
            <h1 className="inner-hero-title">
              Supply, Trading &amp; <span className="gradient-span">Bulk Services</span>
            </h1>
            <p className="inner-hero-sub">
              From single-residence furniture orders to large-scale builder and showroom bulk
              contracts—Palappallil Agencies delivers quality and service since 2018.
            </p>
          </div>

          <NavLink to="/contact" className="btn btn-electric">
            Request Service Quote <ArrowUpRight size={16} />
          </NavLink>
        </div>
      </section>

      {/* 6 Core Services Animated Grid */}
      <section className="services-full-band">
        <div className="services-cards-grid">
          {SERVICES_LIST.map((srv, idx) => {
            const Icon = srv.icon;
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={srv.title}
                className={`service-modern-card ${isHovered ? 'hovered' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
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
              </motion.div>
            );
          })}
        </div>
      </section>

      <BulkSupplySection onSelectTier={onSelectTier} />
      <Process />
    </motion.div>
  );
}
