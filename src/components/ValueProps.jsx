import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgePercent,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { NavLink } from '../context/RouterContext';
import { AnimatedNumber } from './MotionPrimitives';

const VALUES = [
  {
    code: '01',
    title: 'Factory-Direct Pricing',
    desc: 'No showroom markup. Retail and bulk rates come straight from our Karunagappally supply desk.',
    tag: 'Best-price promise',
    tone: 'electric',
    icon: BadgePercent,
  },
  {
    code: '02',
    title: 'Coastal-Grade Build',
    desc: 'BWP marine cores, zero-joint edge banding and moisture-sealed finishes made for Kerala humidity.',
    tag: '100% moisture-tested',
    tone: 'mint',
    icon: ShieldCheck,
  },
  {
    code: '03',
    title: '24-Hour Quotes',
    desc: 'Share room sizes or a floor plan and receive itemized pricing, finish swatches and dispatch dates.',
    tag: 'Same-day callback',
    tone: 'coral',
    icon: Clock,
  },
  {
    code: '04',
    title: 'Kerala-Wide Dispatch',
    desc: 'Crate-packed delivery to homes, builders and showrooms across all 14 districts of Kerala.',
    tag: '7–21 day turnaround',
    tone: 'amber',
    icon: Truck,
  },
];

const AVATARS = ['RN', 'FM', 'AM', 'SK', '+'];

export default function ValueProps() {
  return (
    <section className="value-band" aria-label="Why buy from Palappallil Agencies">
      <div className="value-band-inner">
        <motion.div
          className="full-header-bar"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="eyebrow eyebrow-mint">Why Buyers Choose Us</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Better furniture, <span className="gradient-span">direct from source.</span>
            </h2>
          </div>
          <NavLink to="/contact" className="btn btn-outline">
            Talk to a Furniture Advisor <ArrowUpRight size={15} />
          </NavLink>
        </motion.div>

        <div className="value-grid">
          {VALUES.map((value, idx) => {
            const Icon = value.icon;
            return (
              <motion.article
                key={value.title}
                className={`value-card tone-${value.tone}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -7 }}
              >
                <div className="value-card-top">
                  <span className="value-icon">
                    <Icon size={20} />
                  </span>
                  <span className="value-code">{value.code}</span>
                </div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
                <span className="value-tag">
                  <CheckCircle2 size={12} /> {value.tag}
                </span>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="value-proof-row"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="value-proof-left">
            <div className="value-avatars" aria-hidden="true">
              {AVATARS.map((initials) => (
                <span key={initials} className="value-avatar">
                  {initials}
                </span>
              ))}
            </div>
            <div className="value-proof-copy">
              <span className="value-stars" aria-label="Rated 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={13} fill="currentColor" />
                ))}
                <strong>4.9/5</strong>
              </span>
              <span>300+ verified builder, dealer &amp; homeowner reviews</span>
            </div>
          </div>

          <div className="value-proof-stats">
            <span>
              <strong>
                <AnimatedNumber value="1,200" />
              </strong>{' '}
              deliveries
            </span>
            <span>
              <strong>7–21</strong> day dispatch
            </span>
            <span>
              <strong>5-year</strong> joinery warranty
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
