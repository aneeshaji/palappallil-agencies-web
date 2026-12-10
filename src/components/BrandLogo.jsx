import { motion } from 'framer-motion';

export default function BrandLogo({ inverted = false }) {
  return (
    <motion.span
      className={`brand-lockup ${inverted ? 'inverted' : ''}`}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
    >
      <motion.svg
        width="42"
        height="42"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-svg"
        aria-hidden="true"
        whileHover={{ rotate: [0, -6, 4, 0] }}
        transition={{ duration: 0.5 }}
      >
        <defs>
          <linearGradient id="logoGrad1" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5B4BFF" />
            <stop offset="55%" stopColor="#7C4DFF" />
            <stop offset="100%" stopColor="#FF5A5F" />
          </linearGradient>
          <linearGradient id="logoGrad2" x1="12" y1="10" x2="32" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D9B8" />
            <stop offset="100%" stopColor="#FFB020" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="40" height="40" rx="13" fill="url(#logoGrad1)" />
        {/* Modular Furniture Geometric Monogram */}
        <rect x="11" y="11" width="9" height="22" rx="2.5" fill="#FFFFFF" />
        <rect x="23" y="11" width="10" height="10" rx="2.5" fill="url(#logoGrad2)" />
        <rect x="23" y="24" width="10" height="9" rx="2.5" fill="#FFFFFF" fillOpacity="0.88" />
      </motion.svg>
      <span className="brand-text-group">
        <span className="brand-title-main">
          Palappallil <span className="brand-title-accent">Agencies</span>
        </span>
        <span className="brand-sub-line">Karunagappally · Est. 2018</span>
      </span>
    </motion.span>
  );
}
