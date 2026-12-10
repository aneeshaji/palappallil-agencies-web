import { motion } from 'framer-motion';

export default function ProductDiagram({ type, dimensions }) {
  const drawProps = {
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
    transition: { duration: 1.1, ease: 'easeInOut' },
  };

  const renderDrawing = () => {
    switch (type) {
      case 'wardrobe-sliding':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="34" y="20" width="172" height="118" rx="2" {...drawProps} />
            <motion.line x1="34" y1="130" x2="206" y2="130" {...drawProps} />
            <motion.line x1="120" y1="20" x2="120" y2="130" {...drawProps} />
            <motion.line x1="48" y1="26" x2="48" y2="124" opacity="0.35" {...drawProps} />
            <motion.line x1="60" y1="26" x2="60" y2="124" opacity="0.35" {...drawProps} />
            <motion.line x1="72" y1="26" x2="72" y2="124" opacity="0.35" {...drawProps} />
            <motion.line x1="84" y1="26" x2="84" y2="124" opacity="0.35" {...drawProps} />
            <motion.line x1="96" y1="26" x2="96" y2="124" opacity="0.35" {...drawProps} />
            <motion.line x1="108" y1="26" x2="108" y2="124" opacity="0.35" {...drawProps} />
            <motion.line x1="130" y1="52" x2="196" y2="52" strokeDasharray="3 3" opacity="0.5" {...drawProps} />
            <motion.line x1="130" y1="84" x2="196" y2="84" strokeDasharray="3 3" opacity="0.5" {...drawProps} />
            <motion.line x1="115" y1="58" x2="115" y2="92" strokeWidth="2.4" {...drawProps} />
            <motion.line x1="125" y1="58" x2="125" y2="92" strokeWidth="2.4" {...drawProps} />
          </g>
        );
      case 'wardrobe-hinged':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="42" y="20" width="156" height="118" rx="2" {...drawProps} />
            <motion.line x1="42" y1="130" x2="198" y2="130" {...drawProps} />
            <motion.line x1="94" y1="20" x2="94" y2="130" {...drawProps} />
            <motion.line x1="146" y1="20" x2="146" y2="130" {...drawProps} />
            <motion.line x1="88" y1="62" x2="88" y2="88" strokeWidth="2.4" {...drawProps} />
            <motion.line x1="100" y1="62" x2="100" y2="88" strokeWidth="2.4" {...drawProps} />
            <motion.line x1="152" y1="62" x2="152" y2="88" strokeWidth="2.4" {...drawProps} />
            <motion.line x1="42" y1="104" x2="94" y2="104" opacity="0.55" {...drawProps} />
            <motion.line x1="146" y1="104" x2="198" y2="104" opacity="0.55" {...drawProps} />
          </g>
        );
      case 'dining-timber':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="26" y="64" width="188" height="10" rx="2" {...drawProps} />
            <motion.line x1="36" y1="74" x2="36" y2="82" {...drawProps} />
            <motion.line x1="204" y1="74" x2="204" y2="82" {...drawProps} />
            <motion.line x1="36" y1="82" x2="204" y2="82" opacity="0.6" {...drawProps} />
            <motion.polygon points="44,82 54,82 48,136 40,136" {...drawProps} />
            <motion.polygon points="186,82 196,82 200,136 192,136" {...drawProps} />
            <motion.path d="M68,64 L68,44 Q68,38 74,38 L92,38 Q98,38 98,44 L98,64" opacity="0.45" {...drawProps} />
            <motion.path d="M142,64 L142,44 Q142,38 148,38 L166,38 Q172,38 172,44 L172,64" opacity="0.45" {...drawProps} />
          </g>
        );
      case 'dining-stone':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.path d="M24,62 L216,62 L212,73 L28,73 Z" {...drawProps} />
            <motion.rect x="58" y="73" width="30" height="63" {...drawProps} />
            <motion.rect x="152" y="73" width="30" height="63" {...drawProps} />
            <motion.line x1="68" y1="76" x2="68" y2="133" opacity="0.4" {...drawProps} />
            <motion.line x1="78" y1="76" x2="78" y2="133" opacity="0.4" {...drawProps} />
            <motion.line x1="162" y1="76" x2="162" y2="133" opacity="0.4" {...drawProps} />
            <motion.line x1="172" y1="76" x2="172" y2="133" opacity="0.4" {...drawProps} />
            <motion.line x1="20" y1="136" x2="220" y2="136" opacity="0.35" {...drawProps} />
          </g>
        );
      case 'dressing-arched':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.path d="M78,86 L78,44 A42,42 0 0,1 162,44 L162,86" {...drawProps} />
            <motion.path d="M84,86 L84,46 A36,36 0 0,1 156,46 L156,86" opacity="0.35" {...drawProps} />
            <motion.rect x="52" y="86" width="136" height="22" rx="2" {...drawProps} />
            <motion.line x1="120" y1="86" x2="120" y2="108" {...drawProps} />
            <circle cx="86" cy="97" r="2.2" fill="currentColor" />
            <circle cx="154" cy="97" r="2.2" fill="currentColor" />
            <motion.line x1="62" y1="108" x2="62" y2="138" {...drawProps} />
            <motion.line x1="178" y1="108" x2="178" y2="138" {...drawProps} />
          </g>
        );
      case 'dressing-console':
      default:
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.circle cx="120" cy="48" r="28" {...drawProps} />
            <motion.circle cx="120" cy="48" r="23" opacity="0.3" {...drawProps} />
            <motion.rect x="54" y="86" width="132" height="18" rx="2" {...drawProps} />
            <motion.line x1="120" y1="86" x2="120" y2="104" {...drawProps} />
            <motion.line x1="64" y1="104" x2="60" y2="138" {...drawProps} />
            <motion.line x1="176" y1="104" x2="180" y2="138" {...drawProps} />
            <motion.rect x="150" y="104" width="22" height="34" opacity="0.45" {...drawProps} />
          </g>
        );
    }
  };

  return (
    <div className="diagram-card">
      <div className="diagram-header">
        <span>Animated Elevation Blueprint</span>
        <span>{dimensions}</span>
      </div>
      <svg
        viewBox="0 0 240 152"
        className="diagram-svg"
        role="img"
        aria-label={`Elevation diagram showing dimensions ${dimensions}`}
      >
        {renderDrawing()}
      </svg>
    </div>
  );
}
