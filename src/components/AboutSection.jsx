import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_IMAGE } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { AnimatedNumber, ParallaxMedia } from './MotionPrimitives';

export default function AboutSection({ compact = false }) {
  return (
    <section id="about" className="split-full">
      <motion.div
        className="split-media-pane"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        <ParallaxMedia
          src={ABOUT_IMAGE}
          alt="Seasoned timber samples, marble slabs, brushed brass hardware, and architectural layouts at Palappallil Agencies"
          className="split-media-inner"
        >
          <motion.div
            className="split-media-tag"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Karunagappally, Kerala · Est. 2018
          </motion.div>
        </ParallaxMedia>
      </motion.div>

      <motion.div
        className="split-copy-pane"
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        <span className="eyebrow">About Palappallil Agencies</span>
        <h2 className="section-title" style={{ marginTop: '0.85rem', marginBottom: '1.25rem' }}>
          Contemporary craft meets <span className="gradient-span">dependable scale.</span>
        </h2>
        <p className="philosophy-lead">
          Established in 2018 in Karunagappally, Kerala, Palappallil Agencies crafts and supplies
          modular kitchens, living hall feature walls, bedroom suites, architectural staircases, and
          designer partitions.
        </p>
        <p className="philosophy-body">
          Recognized as one of the leading sellers in the region, we unite contemporary styling
          with rock-solid bulk readiness—supporting individual homes, builders, interior
          contractors, and retail showrooms with consistent quality and responsive service.
        </p>

        <div className="split-feature-rows">
          <motion.div
            className="split-feature-row"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <CheckCircle2 size={20} className="icon-indigo" />
            <div>
              <h4>Coastal-Grade Durability</h4>
              <p>Seasoned Burma teak, BWP-grade cores, and matte PU finishes made for Kerala humidity.</p>
            </div>
          </motion.div>
          <motion.div
            className="split-feature-row"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
          >
            <CheckCircle2 size={20} className="icon-coral" />
            <div>
              <h4>Seamless Bulk Fulfillment</h4>
              <p>Uniform batch finishes, protective trade crating, and responsive volume pricing.</p>
            </div>
          </motion.div>
          <motion.div
            className="split-feature-row"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.24 }}
          >
            <CheckCircle2 size={20} className="icon-mint" />
            <div>
              <h4>Retail &amp; Wholesale Ready</h4>
              <p>Order a single centerpiece for your home or 40+ matched units for multi-floor projects.</p>
            </div>
          </motion.div>
        </div>

        {!compact && (
          <motion.div
            className="about-promise-box"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div>
              <strong>
                <AnimatedNumber value="2018" />
              </strong>
              <span>Serving Kerala since</span>
            </div>
            <div>
              <strong>
                <AnimatedNumber value="20" />
              </strong>
              +
              <span>Humidity-tested finishes</span>
            </div>
            <div>
              <strong>
                <AnimatedNumber value="14" />
              </strong>{' '}
              Districts
              <span>Scheduled delivery reach</span>
            </div>
          </motion.div>
        )}

        {compact && (
          <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <NavLink to="/about" className="btn btn-outline">
              Read Our Story &amp; Standards <ArrowUpRight size={15} />
            </NavLink>
            <NavLink to="/contact" className="btn btn-electric">
              Visit or Contact Us <ArrowUpRight size={15} />
            </NavLink>
          </div>
        )}
      </motion.div>
    </section>
  );
}
