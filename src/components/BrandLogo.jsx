import { motion } from 'framer-motion';

export default function BrandLogo({ inverted = false }) {
  return (
    <motion.span
      className={`brand-lockup ${inverted ? 'inverted' : ''}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
    >
      <motion.svg
        width="38"
        height="38"
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-svg"
        aria-hidden="true"
        whileHover={{ rotate: [0, -3, 2, 0], scale: 1.04 }}
        transition={{ duration: 0.45 }}
      >
        <defs>
          <linearGradient id="paLogoBlue" x1="4" y1="4" x2="14" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="paLogoInk" x1="16" y1="4" x2="39" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={inverted ? '#FFFFFF' : '#0F172A'} />
            <stop offset="100%" stopColor={inverted ? '#E2E8F0' : '#334155'} />
          </linearGradient>
          <linearGradient id="paLogoCoral" x1="16" y1="27" x2="32" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF5E3A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Architectural Beveled Vertical Pillar */}
        <polygon points="4,4 13,4 13,38 4,33.5" fill="url(#paLogoBlue)" />

        {/* Cantilevered Geometric P Arch */}
        <path
          d="M16.5 4H28.5C34.8 4 38.5 8.2 38.5 13.8C38.5 19.4 34.8 23.6 28.5 23.6H16.5V17.4H27.6C30.2 17.4 31.8 15.9 31.8 13.8C31.8 11.7 30.2 10.2 27.6 10.2H16.5V4Z"
          fill="url(#paLogoInk)"
        />

        {/* Floating Stair Step Accent */}
        <polygon points="16.5,27 32,27 27.5,34.5 16.5,34.5" fill="url(#paLogoCoral)" />
      </motion.svg>

      <span className="brand-text-group">
        <span className="brand-title-main">
          Palappallil <span className="brand-title-accent">Agencies</span>
        </span>
      </span>
    </motion.span>
  );
}
