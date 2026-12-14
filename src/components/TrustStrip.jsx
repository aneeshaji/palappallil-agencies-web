import { motion } from 'framer-motion';
import { Layers, PackageCheck, Palette, ShieldCheck, Truck } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: '5-Year Warranty',
    sub: 'Track, hinge & core cover',
    tone: 'electric',
  },
  {
    icon: Layers,
    title: 'BWP Marine-Grade Cores',
    sub: 'Built for coastal humidity',
    tone: 'mint',
  },
  {
    icon: Palette,
    title: 'Physical Swatch Kits',
    sub: 'For verified trade buyers',
    tone: 'coral',
  },
  {
    icon: Truck,
    title: '7 – 21 Day Dispatch',
    sub: 'Crated, Kerala-wide delivery',
    tone: 'electric',
  },
  {
    icon: PackageCheck,
    title: 'Retail & Bulk Ready',
    sub: '1 to 40+ unit orders',
    tone: 'mint',
  },
];

export default function TrustStrip({ compact = false }) {
  return (
    <section
      className={`trust-strip ${compact ? 'trust-strip-compact' : ''}`}
      aria-label="Supply assurances"
    >
      <div className="trust-strip-inner">
        {TRUST_ITEMS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className={`trust-item tone-${item.tone}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <span className="trust-icon">
                <Icon size={17} strokeWidth={1.9} />
              </span>
              <span className="trust-copy">
                <strong>{item.title}</strong>
                <small>{item.sub}</small>
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
