import { ArrowUpRight } from 'lucide-react';
import { MILESTONES } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import AboutSection from '../components/AboutSection';
import StatsStrip from '../components/StatsStrip';
import MaterialExplorer from '../components/MaterialExplorer';
import Testimonials from '../components/Testimonials';

export default function AboutPage() {
  return (
    <div className="page-enter">
      <section className="inner-hero">
        <div className="inner-breadcrumb">
          <NavLink to="/">Home</NavLink>
          <span>/</span>
          <span>About Us</span>
        </div>
        <h1 className="inner-hero-title">
          Our Story Since <span className="gradient-span">2018</span>
        </h1>
        <p className="inner-hero-sub">
          From our trading hub in Karunagappally, Kerala, Palappallil Agencies has become a
          trusted regional leader in supplying designer wardrobes, dining room tables, and
          designer dressing tables.
        </p>
      </section>

      <AboutSection />
      <StatsStrip />

      {/* Full-Width 4-Column Milestone Timeline */}
      <section className="process-full">
        <div className="full-header-bar">
          <div>
            <span className="eyebrow">Growth &amp; Milestones</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Building Kerala’s <em className="serif-italic">Trade Hub</em>
            </h2>
          </div>
          <NavLink to="/contact" className="btn btn-electric">
            Partner With Us <ArrowUpRight size={15} />
          </NavLink>
        </div>

        <div className="process-grid-full">
          {MILESTONES.map((item) => (
            <div key={item.year} className="process-cell">
              <div className="process-cell-top">
                <span className="process-num-pill">{item.year}</span>
              </div>
              <h3 className="process-title">{item.title}</h3>
              <p className="process-text">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <MaterialExplorer />
      <Testimonials />
    </div>
  );
}
