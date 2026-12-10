import { motion } from 'framer-motion';
import { COMPANY_STATS } from '../data/palappallilData';
import { AnimatedNumber } from './MotionPrimitives';

export default function StatsStrip() {
  return (
    <section className="stats-full" aria-label="Company Highlights">
      <div className="stats-grid-full">
        {COMPANY_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            className={`stat-cell tone-${stat.tone}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <div className="stat-value">
              <AnimatedNumber value={stat.value} />
            </div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
