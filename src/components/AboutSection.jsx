import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';

export default function AboutSection({ compact = false }) {
  return (
    <section id="about" className="split-full">
      <motion.div
        className="split-media-pane"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <img
          src={ABOUT_IMAGE}
          alt="Seasoned timber samples, marble slabs, brushed brass hardware, and architectural layouts at Palappallil Agencies"
        />
        <div className="split-media-tag">
          Karunagappally, Kerala · Est. 2018
        </div>
      </motion.div>

      <motion.div
        className="split-copy-pane"
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="eyebrow">About Palappallil Agencies</span>
        <h2 className="section-title" style={{ marginTop: '0.85rem', marginBottom: '1.25rem' }}>
          Contemporary craft meets <span className="gradient-span">dependable scale.</span>
        </h2>
        <p className="philosophy-lead">
          Established in 2018 in Karunagappally, Kerala, Palappallil Agencies has gained immense
          expertise in supplying and trading designer wardrobes, dining room tables, and
          designer dressing tables.
        </p>
        <p className="philosophy-body">
          Recognized as one of the leading sellers in the region, we unite contemporary styling
          with rock-solid bulk readiness—supporting individual homes, builders, interior
          contractors, and retail showrooms with consistent quality and responsive service.
        </p>

        <div className="split-feature-rows">
          <div className="split-feature-row">
            <CheckCircle2 size={20} className="icon-indigo" />
            <div>
              <h4>Coastal-Grade Durability</h4>
              <p>Seasoned wood, BWP-grade cores, and matte PU finishes made for Kerala humidity.</p>
            </div>
          </div>
          <div className="split-feature-row">
            <CheckCircle2 size={20} className="icon-coral" />
            <div>
              <h4>Seamless Bulk Fulfillment</h4>
              <p>Uniform batch finishes, protective trade crating, and responsive volume pricing.</p>
            </div>
          </div>
        </div>

        {compact && (
          <div style={{ marginTop: '1.75rem' }}>
            <NavLink to="/about" className="btn btn-outline">
              Read Our Story &amp; Standards <ArrowUpRight size={15} />
            </NavLink>
          </div>
        )}
      </motion.div>
    </section>
  );
}
