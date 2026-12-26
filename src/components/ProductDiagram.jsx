import { motion } from 'framer-motion';

export default function ProductDiagram({ type, dimensions }) {
  const drawProps = {
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
    transition: { duration: 1.05, ease: 'easeInOut' },
  };

  const renderDrawing = () => {
    switch (type) {
      case 'kitchen-island':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            {/* Tall fluted cabinetry wall */}
            <motion.rect x="26" y="18" width="188" height="72" rx="2" {...drawProps} />
            <motion.line x1="66" y1="18" x2="66" y2="90" {...drawProps} />
            <motion.line x1="174" y1="18" x2="174" y2="90" {...drawProps} />
            <motion.line x1="66" y1="54" x2="174" y2="54" {...drawProps} />
            <motion.line x1="66" y1="68" x2="174" y2="68" opacity="0.5" {...drawProps} />
            {[36, 46, 56, 184, 194, 204].map((x) => (
              <motion.line key={x} x1={x} y1="22" x2={x} y2="86" opacity="0.3" {...drawProps} />
            ))}
            {/* Waterfall stone island */}
            <motion.path d="M46,102 L194,102 L194,136 L186,136 L186,110 L54,110 L54,136 L46,136 Z" {...drawProps} />
            <motion.line x1="20" y1="138" x2="220" y2="138" opacity="0.35" {...drawProps} />
          </g>
        );
      case 'kitchen-lshape':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            {/* Upper cabinets */}
            <motion.rect x="30" y="20" width="146" height="32" rx="2" {...drawProps} />
            <motion.line x1="78" y1="20" x2="78" y2="52" {...drawProps} />
            <motion.line x1="128" y1="20" x2="128" y2="52" {...drawProps} />
            {/* Counter & base drawers */}
            <motion.rect x="30" y="82" width="180" height="8" rx="1.5" {...drawProps} />
            <motion.rect x="30" y="90" width="180" height="46" rx="2" {...drawProps} />
            <motion.line x1="90" y1="90" x2="90" y2="136" {...drawProps} />
            <motion.line x1="150" y1="90" x2="150" y2="136" {...drawProps} />
            <motion.line x1="90" y1="112" x2="150" y2="112" opacity="0.55" {...drawProps} />
            {/* Tall corner return */}
            <motion.rect x="176" y="20" width="34" height="62" rx="2" opacity="0.65" {...drawProps} />
          </g>
        );
      case 'kitchen-pantry':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="32" y="18" width="176" height="120" rx="2" {...drawProps} />
            <motion.line x1="88" y1="18" x2="88" y2="138" {...drawProps} />
            <motion.line x1="152" y1="18" x2="152" y2="138" {...drawProps} />
            {/* Built-in oven tower */}
            <motion.rect x="96" y="50" width="48" height="24" rx="2" {...drawProps} />
            <motion.rect x="96" y="82" width="48" height="30" rx="2" {...drawProps} />
            {/* Fluted glass pantry shelves */}
            {[42, 66, 90, 114].map((y) => (
              <motion.line key={y} x1="40" y1={y} x2="80" y2={y} strokeDasharray="3 3" opacity="0.55" {...drawProps} />
            ))}
            {[160, 168, 176, 184, 192, 200].map((x) => (
              <motion.line key={x} x1={x} y1="24" x2={x} y2="132" opacity="0.25" {...drawProps} />
            ))}
          </g>
        );
      case 'hall-living':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            {/* Acoustic & stone feature wall */}
            <motion.rect x="26" y="20" width="188" height="114" rx="2" opacity="0.45" {...drawProps} />
            <motion.rect x="64" y="34" width="112" height="54" rx="3" {...drawProps} />
            {/* Floating TV console */}
            <motion.rect x="36" y="102" width="168" height="22" rx="2" {...drawProps} />
            <motion.line x1="92" y1="102" x2="92" y2="124" {...drawProps} />
            <motion.line x1="148" y1="102" x2="148" y2="124" {...drawProps} />
            <motion.line x1="20" y1="138" x2="220" y2="138" opacity="0.35" {...drawProps} />
          </g>
        );
      case 'hall-foyer':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            {/* Twin arched wall niches */}
            <motion.path d="M40,94 L40,48 A26,26 0 0,1 92,48 L92,94" {...drawProps} />
            <motion.path d="M148,94 L148,48 A26,26 0 0,1 200,48 L200,94" {...drawProps} />
            <motion.line x1="48" y1="72" x2="84" y2="72" opacity="0.55" {...drawProps} />
            <motion.line x1="156" y1="72" x2="192" y2="72" opacity="0.55" {...drawProps} />
            {/* Credenza base */}
            <motion.rect x="28" y="94" width="184" height="40" rx="2" {...drawProps} />
            <motion.line x1="90" y1="94" x2="90" y2="134" {...drawProps} />
            <motion.line x1="150" y1="94" x2="150" y2="134" {...drawProps} />
          </g>
        );
      case 'hall-media':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="26" y="18" width="188" height="118" rx="2" opacity="0.4" {...drawProps} />
            {/* Fluted acoustic slats */}
            {[36, 46, 56, 66, 76, 86, 96, 106, 116, 126, 136, 146].map((x) => (
              <motion.line key={x} x1={x} y1="22" x2={x} y2="96" opacity="0.45" {...drawProps} />
            ))}
            {/* Reeded glass bar bay */}
            <motion.rect x="158" y="22" width="48" height="74" rx="2" {...drawProps} />
            <motion.line x1="158" y1="58" x2="206" y2="58" opacity="0.5" {...drawProps} />
            {/* Floating console */}
            <motion.rect x="34" y="102" width="172" height="22" rx="2" {...drawProps} />
            <motion.line x1="120" y1="102" x2="120" y2="124" {...drawProps} />
          </g>
        );
      case 'bedroom-wardrobe':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="28" y="18" width="184" height="120" rx="2" {...drawProps} />
            <motion.line x1="28" y1="38" x2="212" y2="38" opacity="0.65" {...drawProps} />
            <motion.line x1="90" y1="18" x2="90" y2="138" {...drawProps} />
            <motion.line x1="150" y1="18" x2="150" y2="138" {...drawProps} />
            {[40, 50, 60, 70, 80, 100, 110, 120, 130, 140, 160, 170, 180, 190, 200].map((x) => (
              <motion.line key={x} x1={x} y1="42" x2={x} y2="134" opacity="0.28" {...drawProps} />
            ))}
            <motion.line x1="85" y1="74" x2="85" y2="104" strokeWidth="2.4" {...drawProps} />
            <motion.line x1="145" y1="74" x2="145" y2="104" strokeWidth="2.4" {...drawProps} />
            <motion.line x1="206" y1="74" x2="206" y2="104" strokeWidth="2.4" {...drawProps} />
          </g>
        );
      case 'bedroom-platform':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.path d="M34,108 L34,54 Q34,42 46,42 L194,42 Q206,42 206,54 L206,108" {...drawProps} />
            <motion.rect x="38" y="88" width="28" height="14" rx="2" {...drawProps} />
            <motion.rect x="174" y="88" width="28" height="14" rx="2" {...drawProps} />
            <motion.rect x="72" y="78" width="96" height="46" rx="4" {...drawProps} />
            <motion.rect x="80" y="64" width="36" height="14" rx="3" opacity="0.65" {...drawProps} />
            <motion.rect x="124" y="64" width="36" height="14" rx="3" opacity="0.65" {...drawProps} />
            <motion.line x1="72" y1="112" x2="168" y2="112" opacity="0.55" {...drawProps} />
            <motion.line x1="24" y1="124" x2="216" y2="124" opacity="0.3" {...drawProps} />
          </g>
        );
      case 'bedroom-walkin':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="28" y="18" width="122" height="120" rx="2" {...drawProps} />
            <motion.line x1="28" y1="40" x2="150" y2="40" {...drawProps} />
            <motion.line x1="89" y1="18" x2="89" y2="138" {...drawProps} />
            <motion.line x1="40" y1="62" x2="78" y2="62" strokeDasharray="3 3" opacity="0.55" {...drawProps} />
            <motion.line x1="100" y1="62" x2="138" y2="62" strokeDasharray="3 3" opacity="0.55" {...drawProps} />
            <motion.line x1="100" y1="92" x2="138" y2="92" strokeDasharray="3 3" opacity="0.55" {...drawProps} />
            <motion.path d="M162,90 L162,50 A24,24 0 0,1 210,50 L210,90" {...drawProps} />
            <motion.rect x="156" y="90" width="60" height="18" rx="2" {...drawProps} />
            <motion.line x1="164" y1="108" x2="164" y2="138" {...drawProps} />
            <motion.line x1="208" y1="108" x2="208" y2="138" {...drawProps} />
          </g>
        );
      case 'stair-cantilever':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.line x1="22" y1="138" x2="218" y2="138" opacity="0.35" {...drawProps} />
            <motion.line x1="196" y1="16" x2="196" y2="138" strokeDasharray="4 3" opacity="0.4" {...drawProps} />
            {[0, 1, 2, 3, 4, 5, 6].map((step) => {
              const x = 36 + step * 21;
              const y = 122 - step * 15;
              return <motion.rect key={step} x={x} y={y} width="34" height="8" rx="1.5" {...drawProps} />;
            })}
            <motion.path d="M40,94 L188,16 L188,42 L40,122 Z" opacity="0.35" {...drawProps} />
            <motion.line x1="38" y1="92" x2="192" y2="14" strokeWidth="2.4" {...drawProps} />
          </g>
        );
      case 'stair-stringer':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.line x1="20" y1="138" x2="220" y2="138" opacity="0.35" {...drawProps} />
            <motion.polygon points="34,136 184,30 198,30 48,136" opacity="0.65" {...drawProps} />
            {[0, 1, 2, 3, 4, 5, 6].map((step) => {
              const x = 42 + step * 22;
              const y = 122 - step * 15;
              return <motion.rect key={step} x={x} y={y} width="30" height="6" rx="1" {...drawProps} />;
            })}
            {[50, 72, 94, 116, 138, 160, 182].map((x, idx) => (
              <motion.line key={x} x1={x} y1={122 - idx * 15} x2={x} y2={90 - idx * 15} opacity="0.5" {...drawProps} />
            ))}
            <motion.line x1="44" y1="96" x2="188" y2="5" strokeWidth="2.2" {...drawProps} />
          </g>
        );
      case 'stair-spiral':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.line x1="34" y1="138" x2="206" y2="138" opacity="0.35" {...drawProps} />
            <motion.rect x="115" y="18" width="10" height="120" rx="2" {...drawProps} />
            <motion.path d="M125,124 L172,120 L172,128 L125,131 Z" {...drawProps} />
            <motion.path d="M125,104 L164,98 L164,106 L125,111 Z" {...drawProps} />
            <motion.path d="M115,86 L72,82 L72,90 L115,93 Z" {...drawProps} />
            <motion.path d="M115,66 L68,60 L68,68 L115,73 Z" {...drawProps} />
            <motion.path d="M125,46 L168,42 L168,50 L125,53 Z" {...drawProps} />
            <motion.path d="M174,104 C194,84 150,70 68,54 C52,44 108,30 170,22" strokeWidth="2.1" {...drawProps} />
          </g>
        );
      case 'partition-louver':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="34" y="18" width="172" height="120" rx="2" {...drawProps} />
            {[46, 58, 70, 82, 94, 106, 118, 130, 142, 154, 166, 178, 190].map((x) => (
              <motion.rect key={x} x={x} y="22" width="6" height="112" rx="1" opacity="0.72" {...drawProps} />
            ))}
            <motion.line x1="20" y1="18" x2="220" y2="18" strokeWidth="2" opacity="0.45" {...drawProps} />
            <motion.line x1="20" y1="138" x2="220" y2="138" strokeWidth="2" opacity="0.45" {...drawProps} />
          </g>
        );
      case 'partition-glass':
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.line x1="22" y1="18" x2="218" y2="18" strokeWidth="2.4" {...drawProps} />
            <motion.rect x="36" y="22" width="84" height="116" {...drawProps} />
            <motion.rect x="120" y="22" width="84" height="116" {...drawProps} />
            <motion.line x1="36" y1="60" x2="204" y2="60" {...drawProps} />
            <motion.line x1="36" y1="100" x2="204" y2="100" {...drawProps} />
            {[46, 54, 62, 70, 78, 86, 94, 102, 110, 130, 138, 146, 154, 162, 170, 178, 186, 194].map((x) => (
              <motion.line key={x} x1={x} y1="25" x2={x} y2="135" opacity="0.22" {...drawProps} />
            ))}
            <motion.line x1="128" y1="68" x2="128" y2="94" strokeWidth="2.5" {...drawProps} />
          </g>
        );
      case 'partition-jaali':
      default:
        return (
          <g stroke="currentColor" strokeWidth="1.4" fill="none">
            <motion.rect x="46" y="18" width="148" height="120" rx="2" {...drawProps} />
            <motion.rect x="54" y="26" width="132" height="104" rx="1.5" opacity="0.6" {...drawProps} />
            {[66, 92, 118, 144].map((cx) =>
              [42, 68, 94].map((cy) => (
                <motion.polygon
                  key={`${cx}-${cy}`}
                  points={`${cx + 12},${cy} ${cx + 24},${cy + 12} ${cx + 12},${cy + 24} ${cx},${cy + 12}`}
                  opacity="0.65"
                  {...drawProps}
                />
              ))
            )}
            <motion.line x1="28" y1="138" x2="212" y2="138" opacity="0.35" {...drawProps} />
          </g>
        );
    }
  };

  return (
    <div className="diagram-card">
      <div className="diagram-header">
        <span>Architectural Elevation Blueprint</span>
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
