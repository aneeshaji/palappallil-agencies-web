import { PROCESS_STEPS } from '../data/palappallilData';

export default function Process() {
  return (
    <section id="process" className="process-full">
      <div className="full-header-bar">
        <div>
          <span className="eyebrow">How We Supply</span>
          <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
            Streamlined ordering from <span className="gradient-span">quote to dispatch.</span>
          </h2>
        </div>
      </div>

      <div className="process-grid-full">
        {PROCESS_STEPS.map((step) => (
          <div key={step.phase} className="process-cell">
            <div className="process-cell-top">
              <span className="process-num-pill">{step.phase}</span>
              <span className="process-duration">{step.duration}</span>
            </div>
            <h3 className="process-title">{step.title}</h3>
            <p className="process-text">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
