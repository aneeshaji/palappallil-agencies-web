import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/palappallilData';

export default function Process() {
  return (
    <section id="process" className="process-full">
      <div className="full-header-bar">
        <div>
          <span className="eyebrow">How We Supply</span>
          <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
            Streamlined ordering from <span className="gradient-span">quote to dispatch.</span>
          </h2>
        </div>
      </div>

      <div className="process-progress-bar-wrap" aria-hidden="true">
        <motion.div
          className="process-progress-bar-fill"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="process-grid-full">
        {PROCESS_STEPS.map((step, idx) => (
          <motion.div
            key={step.phase}
            className="process-cell"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22, delay: idx * 0.09 }}
            whileHover={{ y: -4 }}
          >
            <div className="process-cell-top">
              <motion.span
                className="process-num-pill"
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 + 0.1 }}
              >
                {step.phase}
              </motion.span>
              <span className="process-duration">{step.duration}</span>
            </div>
            <h3 className="process-title">{step.title}</h3>
            <p className="process-text">{step.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
