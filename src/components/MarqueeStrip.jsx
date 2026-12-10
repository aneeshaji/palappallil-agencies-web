import { MARQUEE_ITEMS } from '../data/palappallilData';

export default function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
