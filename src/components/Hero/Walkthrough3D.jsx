import { useCallback, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { NavLink } from '../../context/RouterContext';
import villaEntranceImg from '../../assets/villa-entrance.jpg';
import heroLivingImg from '../../assets/hero-living.webp';
import modularKitchenImg from '../../assets/modular-kitchen.jpg';
import stairUnderstorageImg from '../../assets/stair-understorage.jpg';
import partitionDividerImg from '../../assets/partition-divider.webp';
import bedroomSuiteImg from '../../assets/bedroom-suite.webp';
import './Walkthrough3D.css';

const SCENES = [
  {
    id: 'entrance',
    num: '01',
    label: 'Home Entrance',
    title: 'Welcome Inside Palappallil Homes',
    spec: 'Travertine Portal · Sunlit Architectural Entryway',
    image: villaEntranceImg,
    to: '/collections',
    scaleRange: [1.0, 1.72],
    origin: '50% 56%',
  },
  {
    id: 'hall',
    num: '02',
    label: 'Living & Hall',
    title: 'Sculpted Living Halls & Consoles',
    spec: 'Travertine Feature Walls · Acoustic Timber Slats',
    image: heroLivingImg,
    to: '/collections/hall',
    scaleRange: [1.0, 1.18],
    origin: '50% 50%',
  },
  {
    id: 'kitchen',
    num: '03',
    label: 'Modular Kitchen',
    spec: 'IS:710 Marine BWP · 20mm Waterfall Quartz Island',
    title: 'Waterproof BWP Modular Kitchens',
    image: modularKitchenImg,
    to: '/collections/kitchen',
    scaleRange: [1.0, 1.22],
    origin: '54% 52%',
  },
  {
    id: 'stair',
    num: '04',
    label: 'Stair & Understorage',
    spec: '50mm Burma Teak · Pull-Out Under-Stair Drawers & Cabinets',
    title: 'Stairs & Custom Under-Stair Storage',
    image: stairUnderstorageImg,
    to: '/collections/stair',
    scaleRange: [1.0, 1.24],
    origin: '48% 66%',
  },
  {
    id: 'partition',
    num: '05',
    label: 'Partitions',
    spec: '22mm Slim Framing · 360° Solid Brass Pivots',
    title: 'Fluted Louver & Reeded Partitions',
    image: partitionDividerImg,
    to: '/collections/partition',
    scaleRange: [1.0, 1.18],
    origin: '50% 50%',
  },
  {
    id: 'bedroom',
    num: '06',
    label: 'Bedroom Suite',
    spec: 'Floor-to-Ceiling BWP Wardrobes · Cove Headboards',
    title: 'Coastal BWP Bedroom Suites',
    image: bedroomSuiteImg,
    to: '/collections/bedroom',
    scaleRange: [1.0, 1.16],
    origin: '50% 52%',
  },
];

function RoomLayer({ scene, index, total, smoothProgress }) {
  const step = 1 / (total - 1);
  const center = index * step;
  const start = Math.max(0, center - step * 0.58);
  const end = Math.min(1, center + step * 0.58);

  let opacityInput;
  let opacityOutput;
  if (index === 0) {
    opacityInput = [0, center + step * 0.35, end];
    opacityOutput = [1, 1, 0];
  } else if (index === total - 1) {
    opacityInput = [start, center - step * 0.35, 1];
    opacityOutput = [0, 1, 1];
  } else {
    opacityInput = [start, center - step * 0.22, center + step * 0.22, end];
    opacityOutput = [0, 1, 1, 0];
  }

  const opacity = useTransform(smoothProgress, opacityInput, opacityOutput);
  const scale = useTransform(
    smoothProgress,
    [index === 0 ? 0 : start, end],
    scene.scaleRange
  );

  return (
    <motion.div
      className="wt-portal-layer"
      style={{
        opacity,
        scale,
        transformOrigin: scene.origin,
        zIndex: total - index,
      }}
      aria-hidden="true"
    >
      <img
        src={scene.image}
        alt=""
        className="wt-portal-img"
        loading={index <= 1 ? 'eager' : 'lazy'}
      />
    </motion.div>
  );
}

export default function Walkthrough3D() {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 62,
    damping: 25,
    mass: 1.05,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const idx = Math.min(SCENES.length - 1, Math.round(clamped * (SCENES.length - 1)));
    setActive(idx);
  });

  const jumpToRoom = useCallback((idx) => {
    const el = rootRef.current;
    if (!el) return;
    const top = el.offsetTop;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = top + (idx / (SCENES.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  const current = SCENES[active];

  return (
    <section
      className="wt-root"
      ref={rootRef}
      aria-label="Palappallil Interior Systems Showcase"
    >
      <div className="wt-pin">
        <div className="wt-stage">
          {SCENES.map((scene, idx) => (
            <RoomLayer
              key={scene.id}
              scene={scene}
              index={idx}
              total={SCENES.length}
              smoothProgress={smoothProgress}
            />
          ))}
        </div>

        <div className="wt-scrim" aria-hidden="true" />

        <div className="wt-hud-wrap">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="wt-editorial"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="wt-eyebrow">
                Palappallil Agencies · {current.num} / {String(SCENES.length).padStart(2, '0')}
              </span>
              <h1 className="wt-title">{current.title}</h1>
              <p className="wt-spec">{current.spec}</p>
              <NavLink to={current.to} className="wt-cta">
                Explore {current.label} <ArrowUpRight size={16} />
              </NavLink>
            </motion.div>
          </AnimatePresence>

          <div className="wt-room-strip" role="tablist" aria-label="Select room focus">
            {SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                className={`wt-room-tab ${idx === active ? 'active' : ''}`}
                onClick={() => jumpToRoom(idx)}
              >
                <span className="wt-room-num">{scene.num}</span>
                <span className="wt-room-name">{scene.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
