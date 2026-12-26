import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { NavLink } from '../../context/RouterContext';
import stairImg from '../../assets/stair-feature.webp';
import kitchenImg from '../../assets/kitchen.webp';
import livingImg from '../../assets/hero-living.webp';
import bedroomImg from '../../assets/bedroom-suite.webp';
import partitionImg from '../../assets/partition-divider.webp';
import materialsImg from '../../assets/studio-materials.webp';
import commercialImg from '../../assets/commercial.webp';
import hospitalityImg from '../../assets/hospitality.webp';
import './PerspectiveCarousel.css';

const CARDS = [
  {
    id: 'stair-storage',
    num: '01',
    tag: 'Stairs + Storage',
    title: 'Under-Stair Storage Flights',
    specs: 'Teak Treads · Concealed Bays',
    to: '/collections/stair',
    image: stairImg,
  },
  {
    id: 'kitchen',
    num: '02',
    tag: 'Modular Kitchen',
    title: 'Fluted Island Kitchen',
    specs: 'IS:710 BWP · Quartz Waterfall',
    to: '/collections/kitchen',
    image: kitchenImg,
  },
  {
    id: 'hall',
    num: '03',
    tag: 'Living & Hall',
    title: 'Travertine Hall Console',
    specs: 'Feature Wall · Zero-Wire Bay',
    to: '/collections/hall',
    image: livingImg,
  },
  {
    id: 'bedroom',
    num: '04',
    tag: 'Bedroom System',
    title: 'Fluted Teak Wardrobe Suite',
    specs: 'Silent Sliding · Cove Lit',
    to: '/collections/bedroom',
    image: bedroomImg,
  },
  {
    id: 'partition',
    num: '05',
    tag: 'Partition',
    title: 'Teak Louver Divider',
    specs: 'Brass Pivots · Reeded Glass',
    to: '/collections/partition',
    image: partitionImg,
  },
  {
    id: 'materials',
    num: '06',
    tag: 'Finish Studio',
    title: 'Teak, Quartz & Brass Palettes',
    specs: 'Matched Grains · Sample Kits',
    to: '/collections',
    image: materialsImg,
  },
  {
    id: 'pantry',
    num: '07',
    tag: 'Show Kitchen',
    title: 'Tall Pantry & Glass Tower',
    specs: 'Fluted Glass · Oven Tower',
    to: '/collections/kitchen',
    image: commercialImg,
  },
  {
    id: 'resort',
    num: '08',
    tag: 'Projects',
    title: 'Resort & Villa Interiors',
    specs: 'Bulk Supply · Trade Pricing',
    to: '/services',
    image: hospitalityImg,
  },
];

const CLONES = 3;
const SLIDE_MS = 4200;
const N = CARDS.length;

const deck = [
  ...CARDS.slice(N - CLONES),
  ...CARDS,
  ...CARDS.slice(0, CLONES),
];

export default function PerspectiveCarousel() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [domIndex, setDomIndex] = useState(CLONES);
  const [offset, setOffset] = useState(0);
  const [noAnim, setNoAnim] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);
  const drag = useRef({ active: false, startX: 0, dx: 0, dragging: false });
  const teleporting = useRef(false);

  const realIndex = ((domIndex - CLONES) % N + N) % N;
  const running = autoPlay && !hovered && inView;

  /* Centre the active card in the stage. */
  const layout = useCallback(() => {
    const stage = stageRef.current;
    const card = cardRefs.current[domIndex];
    if (!stage || !card) return;
    const next = stage.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
    setOffset(next);
  }, [domIndex]);

  useEffect(() => {
    layout();
    const onResize = () => layout();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [layout]);

  /* Only auto-advance while the deck is on screen. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  /* Auto-slide ticker with a scrubbed progress fill. */
  useEffect(() => {
    if (!running) return undefined;
    let frame;
    let start = performance.now();

    const tick = (now) => {
      const pct = Math.min((now - start) / SLIDE_MS, 1);
      setProgress(pct);
      if (pct >= 1) {
        start = now;
        setDomIndex((i) => i + 1);
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      setProgress(0);
    };
  }, [running, domIndex]);

  /* Seamless wrap: silently jump by one deck length after the transition. */
  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
    if (teleporting.current) return;
    if (domIndex >= CLONES + N) {
      teleporting.current = true;
      setNoAnim(true);
      setDomIndex((i) => i - N);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setNoAnim(false);
          teleporting.current = false;
        });
      });
    } else if (domIndex < CLONES) {
      teleporting.current = true;
      setNoAnim(true);
      setDomIndex((i) => i + N);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setNoAnim(false);
          teleporting.current = false;
        });
      });
    }
  };

  const step = (dir) => {
    setProgress(0);
    setDomIndex((i) => i + dir);
  };

  const goTo = (targetReal) => {
    const current = realIndex;
    let diff = targetReal - current;
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;
    setProgress(0);
    setDomIndex((i) => i + diff);
  };

  /* Pointer drag */
  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag.current = { active: true, startX: e.clientX, dx: 0, dragging: false };
  };

  const onPointerMove = (e) => {
    if (!drag.current.active) return;
    drag.current.dx = e.clientX - drag.current.startX;
    if (Math.abs(drag.current.dx) > 6) drag.current.dragging = true;
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    const { dx, dragging } = drag.current;
    drag.current.active = false;
    if (!dragging) return;
    if (dx < -45) step(1);
    else if (dx > 45) step(-1);
  };

  return (
    <section className="pc-section" aria-label="Featured interior systems">
      <div className="pc-backdrop" aria-hidden="true">
        <span className="pc-glow pc-glow-a" />
        <span className="pc-glow pc-glow-b" />
        <span className="pc-grid" />
      </div>

      <div className="pc-head">
        <p className="pc-kicker">
          <span className="pc-kicker-dot" />
          Built in Karunagappally · Est. 2018
        </p>
        <h1 className="pc-title">
          Stairs, Kitchens &amp; Interiors
          <span className="pc-title-accent">engineered for Kerala homes.</span>
        </h1>
        <p className="pc-lede">
          Under-stair storage flights, waterproof BWP kitchens, living halls, bedroom suites and
          partitions. Drag the deck or step through with the arrows.
        </p>
      </div>

      <div
        className="pc-stage"
        ref={stageRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          drag.current.active = false;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        role="group"
        aria-roledescription="carousel"
      >
        <div
          className={`pc-track ${noAnim ? 'no-anim' : ''}`}
          ref={trackRef}
          style={{ transform: `translate3d(${offset}px, 0, 0)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {deck.map((card, i) => {
            const diff = i - domIndex;
            const depth =
              diff === 0
                ? 'is-center'
                : diff === -1
                  ? 'is-left'
                  : diff === 1
                    ? 'is-right'
                    : diff < -1
                      ? 'is-far-left'
                      : 'is-far-right';

            return (
              <article
                key={`${card.id}-${i}`}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={`pc-card ${depth}`}
                aria-hidden={diff !== 0}
              >
                <div className="pc-card-media">
                  <img src={card.image} alt={`${card.title} — ${card.tag}`} draggable="false" />
                  <span className="pc-card-tag">{card.tag}</span>
                  <span className="pc-card-num">{card.num}</span>
                </div>
                <div className="pc-card-body">
                  <h2 className="pc-card-title">{card.title}</h2>
                  <p className="pc-card-specs">{card.specs}</p>
                  <NavLink to={card.to} className="pc-card-link" tabIndex={diff === 0 ? 0 : -1}>
                    View system <ArrowUpRight size={14} />
                  </NavLink>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="pc-controls">
        <div className="pc-counter">
          <span className="pc-counter-now">{String(realIndex + 1).padStart(2, '0')}</span>
          <span className="pc-counter-total">/ {String(N).padStart(2, '0')}</span>
        </div>

        <div className="pc-progress" aria-hidden="true">
          <span className="pc-progress-fill" style={{ transform: `scaleX(${progress})` }} />
        </div>

        <div className="pc-dots">
          {CARDS.map((card, i) => (
            <button
              key={card.id}
              type="button"
              className={`pc-dot ${i === realIndex ? 'is-active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to ${card.title}`}
              aria-current={i === realIndex}
            />
          ))}
        </div>

        <div className="pc-arrows">
          <button type="button" className="pc-arrow" onClick={() => step(-1)} aria-label="Previous">
            <ChevronLeft size={17} />
          </button>
          <button type="button" className="pc-arrow" onClick={() => step(1)} aria-label="Next">
            <ChevronRight size={17} />
          </button>
          <button
            type="button"
            className="pc-arrow pc-arrow-play"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? 'Pause auto-slide' : 'Resume auto-slide'}
          >
            {autoPlay ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>
      </div>
    </section>
  );
}
