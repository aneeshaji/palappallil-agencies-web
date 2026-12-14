import { useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const GLOW_SIZE = 560;

/**
 * Cursor-follow radial glow. A fixed, screen-wide overlay that trails the
 * pointer. Rendered once per Home page.
 */
export default function CursorGlow() {
  const x = useMotionValue(-GLOW_SIZE / 2);
  const y = useMotionValue(-GLOW_SIZE / 2);

  useEffect(() => {
    const handleMove = (e) => {
      x.set(e.clientX - GLOW_SIZE / 2);
      y.set(e.clientY - GLOW_SIZE / 2);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [x, y]);

  return (
    <motion.div
      className="cursor-glow"
      style={{ x, y }}
      aria-hidden="true"
    />
  );
}
