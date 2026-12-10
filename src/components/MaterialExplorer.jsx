import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MATERIAL_PALETTES } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';

export default function MaterialExplorer() {
  const [selectedId, setSelectedId] = useState(MATERIAL_PALETTES[0].id);
  const activePalette =
    MATERIAL_PALETTES.find((p) => p.id === selectedId) || MATERIAL_PALETTES[0];

  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);

  const handlePaletteSelect = (id) => {
    setSelectedId(id);
    setActiveSwatchIdx(0);
  };

  return (
    <section id="materials" className="materials-vibrant-full">
      <motion.div
        className="materials-top-band"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <span className="eyebrow eyebrow-light">Finish &amp; Color Studio</span>
          <h2 className="section-title" style={{ color: '#ffffff', marginTop: '0.75rem' }}>
            Explore <span className="text-mint">Material Palettes</span>
          </h2>
        </div>

        <div className="palette-pill-row" role="tablist" aria-label="Finish Palettes">
          {MATERIAL_PALETTES.map((palette, idx) => {
            const isSelected = palette.id === activePalette.id;
            return (
              <button
                key={palette.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`palette-pill-btn ${isSelected ? 'active' : ''}`}
                onClick={() => handlePaletteSelect(palette.id)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="paletteActivePill"
                    className="palette-pill-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="palette-pill-text">
                  <small>0{idx + 1}</small> {palette.name}
                </span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="swatch-accordion-full" role="tabpanel">
        {activePalette.swatches.map((swatch, idx) => {
          const isExpanded = idx === activeSwatchIdx;
          const isLight = ['#EBE4D8', '#EAE3D6', '#F0EAE0', '#DCD2C3', '#E7C582', '#6EB39D'].includes(
            swatch.color
          );
          return (
            <motion.button
              layout
              key={swatch.name}
              type="button"
              className={`swatch-column ${isExpanded ? 'expanded' : ''} ${
                isLight ? 'light-bg' : ''
              }`}
              style={{ backgroundColor: swatch.color }}
              onClick={() => setActiveSwatchIdx(idx)}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            >
              <div className="swatch-col-top">
                <span className="swatch-col-num">0{idx + 1}</span>
                <span className="swatch-hex-chip">{swatch.color}</span>
              </div>
              <div className="swatch-col-info">
                <strong>{swatch.name}</strong>
                <span>{swatch.origin}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="materials-bottom-bar">
        <p className="palette-notes-full">“{activePalette.notes}”</p>
        <div className="palette-meta-full">
          <span>Ideal For: {activePalette.idealFor}</span>
          {activePalette.pairedProductId && (
            <NavLink
              to={`/product/${activePalette.pairedProductId}`}
              className="btn btn-white-outline"
              style={{ padding: '0.52rem 1.05rem', fontSize: '0.78rem' }}
            >
              View {activePalette.pairedProduct} <ArrowUpRight size={14} />
            </NavLink>
          )}
        </div>
      </div>
    </section>
  );
}
