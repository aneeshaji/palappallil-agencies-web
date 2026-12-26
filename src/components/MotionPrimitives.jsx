import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />;
}

export function TiltCard({ children, className = '', style = {}, intensity = 7 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        transformPerspective: 1100,
        rotateX,
        rotateY,
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedNumber({ value, noComma = false }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const numericMatch = String(value).match(/\d[\d,]*/);
  const target = numericMatch ? parseInt(numericMatch[0].replace(/,/g, ''), 10) : null;
  const [display, setDisplay] = useState(target ? '0' : value);

  useEffect(() => {
    if (!isInView || target === null) return undefined;

    let frame;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      const formatted = !noComma && target >= 1000 ? current.toLocaleString() : String(current);
      setDisplay(String(value).replace(/\d[\d,]*/, formatted));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target, value, noComma]);

  return <span ref={ref}>{target !== null ? display : value}</span>;
}

export function AuroraInnerHero({ children, className = '', image = '', imageAlt = '' }) {
  const [pointer, setPointer] = useState({ x: 60, y: 35 });
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      ref={heroRef}
      className={`inner-hero ${image ? 'has-backdrop' : ''} ${className}`.trim()}
      onMouseMove={handleMouseMove}
    >
      {image && (
        <motion.div className="inner-hero-backdrop" style={{ y: bgY }} aria-hidden="true">
          <motion.img
            key={image}
            src={image}
            alt={imageAlt}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.25, scale: [1.02, 1.07] }}
            transition={{
              opacity: { duration: 0.75, ease: 'easeOut' },
              scale: { duration: 9, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
            }}
          />
          <span className="inner-hero-backdrop-wash" />
        </motion.div>
      )}
      <div
        className="hero-spotlight"
        style={{
          background: `radial-gradient(620px circle at ${pointer.x}% ${pointer.y}%, rgba(37, 99, 235, 0.15), transparent 62%)`,
        }}
        aria-hidden="true"
      />
      <motion.div
        className="inner-aurora-blob left"
        animate={{ x: [0, 32, -16, 0], y: [0, -22, 18, 0], scale: [1, 1.12, 0.95, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="inner-aurora-blob right"
        animate={{ x: [0, -28, 22, 0], y: [0, 24, -18, 0], scale: [1, 0.94, 1.1, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      {children}
      <motion.span
        className="inner-hero-beam"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />
    </section>
  );
}

export function ParallaxMedia({ src, alt, className = '', children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.06, 1.12]);

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden' }}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale, width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {children}
    </div>
  );
}
