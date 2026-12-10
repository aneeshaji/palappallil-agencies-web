import { motion } from 'framer-motion';
import { Calendar, Layers, PackageCheck, ShieldCheck } from 'lucide-react';
import { COMPANY_STATS } from '../data/palappallilData';
import { AnimatedNumber } from './MotionPrimitives';

const STAT_ICONS = [Calendar, PackageCheck, Layers, ShieldCheck];

export default function StatsStrip() {
  return (
    <section className="stats-full" aria-label="Company Highlights">
      <div className="stats-grid-full">
        {COMPANY_STATS.map((stat, idx) => {
          const Icon = STAT_ICONS[idx % STAT_ICONS.length];
          return (
            <motion.div
              key={stat.label}
              className={`stat-cell tone-${stat.tone}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="stat-top-row">
                <div className="stat-value">
                  <AnimatedNumber value={stat.value} noComma={stat.noComma} />
                </div>
                <span className="stat-icon-badge" aria-hidden="true">
                  <Icon size={18} />
                </span>
              </div>
              <div>
                <div className="stat-label">{stat.label}</div>
                {stat.sublabel && <div className="stat-sublabel">{stat.sublabel}</div>}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
