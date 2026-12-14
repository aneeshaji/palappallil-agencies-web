import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { NavLink } from '../context/RouterContext';
import heroLivingImg from '../assets/hero-living.webp';
import kitchenImg from '../assets/kitchen.webp';
import hospitalityImg from '../assets/hospitality.webp';
import commercialImg from '../assets/commercial.webp';

const TILES = [
  {
    num: '01',
    size: 'large',
    chip: 'Signature Living',
    title: 'Living & Dining',
    desc: 'Timber dining suites and statement seating styled for everyday hosting.',
    to: '/collections/dining',
    image: heroLivingImg,
  },
  {
    num: '02',
    size: 'wide',
    chip: 'Bestseller',
    title: 'Bedroom Wardrobes',
    desc: 'Floor-to-ceiling fluted storage with silent soft-close tracks.',
    to: '/collections/wardrobes',
    image: kitchenImg,
  },
  {
    num: '03',
    size: 'small',
    chip: 'New Season',
    title: 'Vanity Corners',
    desc: 'Arched mirrors and concealed LED glow.',
    to: '/collections/dressing',
    image: hospitalityImg,
  },
  {
    num: '04',
    size: 'small',
    chip: 'B2B Supply',
    title: 'Project Scale',
    desc: 'Matched batches for apartments and resorts.',
    to: '/services',
    image: commercialImg,
  },
];

export default function RoomInspiration() {
  return (
    <section className="inspiration-band" aria-labelledby="inspiration-title">
      <motion.div
        className="full-header-bar"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <span className="eyebrow">Room Inspiration</span>
          <h2 id="inspiration-title" className="section-title" style={{ marginTop: '0.65rem' }}>
            See the finishes <span className="gradient-span">in real Kerala homes.</span>
          </h2>
        </div>
        <NavLink to="/collections" className="btn btn-electric">
          <Sparkles size={15} /> Browse All Collections
        </NavLink>
      </motion.div>

      <div className="inspiration-grid">
        {TILES.map((tile, idx) => (
          <motion.div
            key={tile.title}
            className={`insp-cell insp-${tile.size}`}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.07 }}
          >
            <NavLink to={tile.to} className="insp-tile">
              <img src={tile.image} alt={`${tile.title} — Palappallil Agencies`} loading="lazy" />
              <span className="insp-scrim" aria-hidden="true" />

              <span className="insp-top">
                <span className="insp-index">{tile.num}</span>
                <span className="insp-chip">{tile.chip}</span>
              </span>

              <span className="insp-bottom">
                <span className="insp-copy">
                  <strong>{tile.title}</strong>
                  <span>{tile.desc}</span>
                </span>
                <span className="insp-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </span>
            </NavLink>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
