import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, SlidersHorizontal } from 'lucide-react';
import { BULK_TIERS } from '../data/palappallilData';

const MIX_OPTIONS = [
  'Mixed / Full Interior Package',
  'Modular Kitchens',
  'Living & Hall',
  'Bedroom Systems',
  'Architectural Stairs',
  'Designer Partitions',
];

export default function BulkSupplySection({ onSelectTier }) {
  const [unitCount, setUnitCount] = useState(18);
  const [productMix, setProductMix] = useState(MIX_OPTIONS[0]);

  const activeTier =
    BULK_TIERS.find((t) => unitCount >= t.min && unitCount <= t.max) ||
    BULK_TIERS[BULK_TIERS.length - 1];

  const sliderProgress = ((unitCount - 1) / (60 - 1)) * 100;

  return (
    <section id="trade" className="bulk-full-split">
      <div className="bulk-left-pane">
        <span className="eyebrow">Interactive Volume Estimator</span>
        <h2 className="section-title" style={{ marginTop: '0.85rem' }}>
          Scale from a <span className="gradient-span">single room</span> to full projects.
        </h2>
        <p className="trade-subcopy" style={{ marginTop: '0.9rem' }}>
          Slide to select your estimated order volume and preview batch pricing tiers and
          dispatch schedules from Karunagappally.
        </p>

        <div className="slider-controls-block">
          <div className="slider-top">
            <div className="slider-label-row">
              <SlidersHorizontal size={16} />
              <span>Estimated Order Volume</span>
            </div>
            <motion.div
              key={unitCount}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="slider-count"
            >
              {unitCount}
              <span>{unitCount === 1 ? ' Unit' : ' Units'}</span>
            </motion.div>
          </div>

          <input
            type="range"
            min={1}
            max={60}
            value={unitCount}
            aria-label="Estimated order volume in units"
            className="volume-range"
            style={{
              background: `linear-gradient(90deg, var(--electric) 0%, var(--coral) ${sliderProgress}%, rgba(14, 18, 32, 0.1) ${sliderProgress}%)`,
            }}
            onChange={(e) => setUnitCount(Number(e.target.value))}
          />

          <div className="slider-ticks" aria-hidden="true">
            <span>1</span>
            <span>15</span>
            <span>30</span>
            <span>45</span>
            <span>60+</span>
          </div>

          <div className="tier-quick-row">
            {BULK_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                className={`tier-chip ${tier.id === activeTier.id ? 'active' : ''}`}
                onClick={() => setUnitCount(tier.min === 41 ? 45 : tier.min)}
              >
                <span>{tier.label}</span>
                <small>{tier.badge}</small>
              </button>
            ))}
          </div>

          <div className="product-mix-block">
            <label>Select Furniture Mix</label>
            <div className="variant-pills">
              {MIX_OPTIONS.map((mix) => (
                <button
                  key={mix}
                  type="button"
                  className={`variant-pill ${productMix === mix ? 'active' : ''}`}
                  onClick={() => setProductMix(mix)}
                >
                  {mix === 'Mixed / Full Interior Package' ? 'Mixed Interior Package' : mix}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={`bulk-right-pane tone-${activeTier.accent}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTier.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            <div className="tier-result-head">
              <span className="tier-result-badge">{activeTier.badge}</span>
              <span className="tier-dispatch">Dispatch: {activeTier.dispatch}</span>
            </div>
            <h3 className="tier-panel-title">{activeTier.title}</h3>
            <p className="tier-panel-desc">{activeTier.description}</p>

            {activeTier.idealFor && (
              <div className="tier-ideal-banner">
                Selected Mix: {productMix} · Ideal for: {activeTier.idealFor}
              </div>
            )}

            <div className="tier-perks-grid">
              {activeTier.perks.map((perk, idx) => (
                <motion.div
                  key={perk}
                  className="tier-perk-item"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                >
                  <Check size={15} />
                  <span>{perk}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn btn-white-solid"
            onClick={() => onSelectTier(activeTier, unitCount, productMix)}
          >
            Request Quote for {unitCount} {unitCount === 1 ? 'Unit' : 'Units'} <ArrowUpRight size={16} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
