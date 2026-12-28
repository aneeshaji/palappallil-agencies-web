import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { NavLink } from '../context/RouterContext';
import modularKitchenImg from '../assets/modular-kitchen.jpg';
import bedroomSuiteImg from '../assets/bedroom-suite.webp';
import stairUnderstorageImg from '../assets/stair-understorage.jpg';
import partitionDividerImg from '../assets/partition-divider.webp';

const TILES = [
  {
    num: '01',
    size: 'large',
    chip: 'Core Interior Focus',
    title: 'Modular Kitchens & Islands',
    desc: 'IS:710 waterproof BWP walnut cabinetry, waterfall quartz islands & tall pantry towers.',
    to: '/collections/kitchen',
    image: modularKitchenImg,
    motionPan: ['0%', '-2%'],
  },
  {
    num: '02',
    size: 'wide',
    chip: 'Bedroom Craft',
    title: 'Bedroom Suites',
    desc: 'Fluted Burma teak wardrobes & cove-lit headboards.',
    to: '/collections/bedroom',
    image: bedroomSuiteImg,
    motionPan: ['1%', '-1.5%'],
  },
  {
    num: '03',
    size: 'small',
    chip: 'Stair & Understorage',
    title: 'Stairs & Under-Stair Storage',
    desc: '50mm teak treads, glass rails & pull-out under-stair drawers — our stair under-storage solution maximizes every inch of Kerala homes.',
    to: '/collections/stair',
    image: stairUnderstorageImg,
    motionPan: ['-1%', '1.5%'],
  },
  {
    num: '04',
    size: 'small',
    chip: 'Partitions',
    title: 'Partitions & Divider Walls',
    desc: 'Framed timber, glass & seamless joinery dividers that keep light flowing.',
    to: '/collections/partition',
    image: partitionDividerImg,
    motionPan: ['1.5%', '-1%'],
  },
];

function MotionInspirationTile({ tile, idx }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), {
    stiffness: 220,
    damping: 22,
  });

  const sheenX = useTransform(mouseX, [0, 1], [0, 100]);
  const sheenY = useTransform(mouseY, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.24), transparent 62%)`;

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      className={`insp-cell insp-${tile.size}`}
      initial={{ opacity: 0, y: 36, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.62, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <NavLink to={tile.to} className="insp-tile">
        <motion.img
          src={tile.image}
          alt={`${tile.title} — Palappallil Agencies`}
          loading="lazy"
          animate={{
            scale: [1.02, 1.08, 1.02],
            x: [tile.motionPan[0], tile.motionPan[1], tile.motionPan[0]],
          }}
          transition={{
            duration: 14 + idx * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.span
          className="insp-glare"
          style={{ background: glareBg }}
          aria-hidden="true"
        />

        <span className="insp-scrim" aria-hidden="true" />

        <span className="insp-top">
          <motion.span
            className="insp-index"
            whileHover={{ scale: 1.1, rotate: -4 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            {tile.num}
          </motion.span>
          <span className="insp-chip">
            <span className="insp-chip-dot" aria-hidden="true" />
            {tile.chip}
          </span>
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
  );
}

export default function RoomInspiration() {
  return (
    <section className="inspiration-band" aria-labelledby="inspiration-title">
      <motion.div
        className="insp-ambient-orb orb-a"
        aria-hidden="true"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="insp-ambient-orb orb-b"
        aria-hidden="true"
        animate={{ x: [0, -26, 0], y: [0, 22, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="full-header-bar"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
      >
        <div>
          <span className="eyebrow">Architectural Spaces</span>
          <h2 id="inspiration-title" className="section-title" style={{ marginTop: '0.65rem' }}>
            See our craft <span className="gradient-span">in real Kerala homes.</span>
          </h2>
        </div>
        <NavLink to="/collections" className="btn btn-electric">
          <Sparkles size={15} /> Browse All 15 Systems
        </NavLink>
      </motion.div>

      <div className="inspiration-grid">
        {TILES.map((tile, idx) => (
          <MotionInspirationTile key={tile.title} tile={tile} idx={idx} />
        ))}
      </div>
    </section>
  );
}