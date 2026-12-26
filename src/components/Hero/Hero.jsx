import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Ruler } from 'lucide-react';
import { HERO_SHOWCASE } from '../../data/palappallilData';
import { NavLink } from '../../context/RouterContext';
import './Hero.css';

const SLIDE_MS = 6200;

const wordVariants = {
  hidden: { y: '110%', rotate: 2 },
  visible: (i) => ({
    y: '0%',
    rotate: 0,
    transition: { duration: 0.9, delay: 0.12 + i * 0.055, ease: [0.16, 1, 0.3, 1] },
  }),
  exit: { y: '-110%', transition: { duration: 0.5, ease: [0.7, 0, 0.84, 0] } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
  }),
  exit: { opacity: 0, y: -14, transition: { duration: 0.35, ease: 'easeIn' } },
};

const wipeVariants = {
  enter: (dir) => ({ x: dir > 0 ? '101%' : '-101%' }),
  center: {
    x: '0%',
    transition: { duration: 1.05, ease: [0.83, 0, 0.17, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? '-101%' : '101%',
    transition: { duration: 1.05, ease: [0.83, 0, 0.17, 1] },
  }),
};

export default function Hero({ onOpenQuote = () => {} }) {
  const [[index, direction], setSlide] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const reduceMotion = useReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const total = HERO_SHOWCASE.length;
  const slide = HERO_SHOWCASE[index];
  const running = !paused && !hovered && !reduceMotion;

  const go = useCallback(
    (next, dir) => {
      setSlide(([prev]) => {
        const target = ((next % total) + total) % total;
        return [target, dir ?? (target >= prev ? 1 : -1)];
      });
      setProgressKey((k) => k + 1);
    },
    [total]
  );

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => {
      setSlide(([prev]) => [(prev + 1) % total, 1]);
      setProgressKey((k) => k + 1);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [running, index, total, progressKey]);

  const handleMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    };
    setParallax({ x: pointer.current.x * -26, y: pointer.current.y * -16 });
  };

  const handleLeave = () => {
    setHovered(false);
    setParallax({ x: 0, y: 0 });
  };

  const words = slide.category.split(' ');

  return (
    <section
      className="hz-hero"
      aria-roledescription="carousel"
      aria-label="Featured interior systems"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="hz-hero-stage">
        <AnimatePresence initial={false} custom={direction} mode="sync">
          <motion.div
            key={slide.id}
            className="hz-hero-slide"
            custom={direction}
            variants={wipeVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <motion.img
              src={slide.image}
              alt={`${slide.title} — ${slide.category}`}
              className="hz-hero-img"
              style={{ x: parallax.x, y: parallax.y }}
              initial={{ scale: 1.14 }}
              animate={{ scale: 1.04 }}
              transition={{ duration: 6.6, ease: 'easeOut' }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="hz-hero-scrim" aria-hidden="true" />
        <div className="hz-hero-vignette" aria-hidden="true" />

        <div className="hz-hero-inner">
          <div className="hz-hero-copy">
            <AnimatePresence mode="wait">
              <motion.div key={`copy-${slide.id}`} className="hz-copy-block">
                <motion.p
                  className="hz-hero-eyebrow"
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={0}
                >
                  <span className="hz-eyebrow-idx">
                    {String(index + 1).padStart(2, '0')}
                    <i>/</i>
                    {String(total).padStart(2, '0')}
                  </span>
                  <span className="hz-eyebrow-line" />
                  Kerala Architectural Interiors
                </motion.p>

                <h1 className="hz-hero-title">
                  {words.map((word, i) => (
                    <span className="hz-word-clip" key={`${word}-${i}`}>
                      <motion.span
                        className="hz-word"
                        custom={i}
                        variants={wordVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <motion.h2
                  className="hz-hero-sub"
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={0.3}
                >
                  {slide.title}
                </motion.h2>

                <motion.p
                  className="hz-hero-desc"
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={0.4}
                >
                  {slide.subtitle}
                </motion.p>

                <motion.div
                  className="hz-hero-actions"
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={0.5}
                >
                  <NavLink to={`/collections/${slide.slug}`} className="hz-btn hz-btn-light">
                    Explore Collection <ArrowUpRight size={16} />
                  </NavLink>
                  <button
                    type="button"
                    className="hz-btn hz-btn-ghost"
                    onClick={() =>
                      onOpenQuote(
                        {
                          productLine: slide.category,
                          orderType: 'Retail / Home Purchase',
                          notes: `Quote request for ${slide.title} (${slide.category}).`,
                        },
                        'hero_slider_cta'
                      )
                    }
                  >
                    <Ruler size={15} /> Get a Quote
                  </button>
                </motion.div>

                <motion.p
                  className="hz-hero-spec"
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  custom={0.58}
                >
                  {slide.specs}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hz-hero-side">
            <div className="hz-side-index" aria-hidden="true">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={index}
                  initial={{ y: 26, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -26, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="hz-hero-controls">
              <button
                type="button"
                className="hz-ctrl"
                onClick={() => go(index - 1, -1)}
                aria-label="Previous slide"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="hz-ctrl"
                onClick={() => go(index + 1, 1)}
                aria-label="Next slide"
              >
                <ChevronRight size={18} />
              </button>
              <button
                type="button"
                className="hz-ctrl hz-ctrl-play"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              >
                {paused ? <Play size={13} /> : <Pause size={13} />}
              </button>
            </div>
          </div>
        </div>

        <div className="hz-hero-rail" role="tablist" aria-label="Choose a category">
          {HERO_SHOWCASE.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`hz-rail-item ${i === index ? 'is-active' : ''}`}
              onClick={() => go(i, i > index ? 1 : -1)}
            >
              <span className="hz-rail-num">{item.num}</span>
              <span className="hz-rail-label">{item.category}</span>
              <span className="hz-rail-track" aria-hidden="true">
                {i === index && running && (
                  <motion.span
                    key={progressKey}
                    className="hz-rail-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: SLIDE_MS / 1000, ease: 'linear' }}
                  />
                )}
                {i === index && !running && <span className="hz-rail-fill is-static" />}
              </span>
            </button>
          ))}
        </div>

        <div className="hz-hero-scroll" aria-hidden="true">
          <span className="hz-scroll-mouse">
            <span className="hz-scroll-dot" />
          </span>
          Scroll
        </div>
      </div>
    </section>
  );
}
