import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Home,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Store,
  Waves,
} from 'lucide-react';
import { NavLink } from '../context/RouterContext';
import { AnimatedNumber, AuroraInnerHero, TiltCard } from '../components/MotionPrimitives';
import TrustStrip from '../components/TrustStrip';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import { COMPANY_STATS, DELIVERY_DISTRICTS, PRODUCTS, TESTIMONIALS } from '../data/palappallilData';

const imageFor = (id, fallbackIndex = 0) =>
  PRODUCTS.find((product) => product.id === id)?.image || PRODUCTS[fallbackIndex].image;

const PROJECT_PROFILES = [
  {
    id: 'builders',
    sector: 'Builders & Developers',
    badge: '16 – 40+ Units',
    icon: Building2,
    tone: 'electric',
    image: imageFor('vembanad-fluted-wardrobe', 0),
    title: 'Apartment towers & gated villa packages',
    desc: 'Standardised bedroom wardrobe, stair tread and foyer partition packages for multi-floor residential projects, with matched wood-grain batches and staggered dispatch.',
    metrics: [
      { label: 'Largest contract', value: '28 units' },
      { label: 'Dispatch model', value: 'Floor-by-floor' },
    ],
    bullets: [
      'Dedicated trade account manager per project',
      'Uniform soft-close & brass hardware kits',
      'Moisture-resistant BWP cores for coastal sites',
    ],
    quoteIndex: 0,
    quotePrefill: {
      orderType: 'Builder / Apartment Project',
      quantity: '15 – 40 Units',
      productLine: 'Mixed / Full Interior Package',
      notes: 'Interested in an apartment / builder bedroom, stair & partition package (16–40 systems).',
    },
  },
  {
    id: 'hospitality',
    sector: 'Resorts & Homestays',
    badge: '5 – 20 Suites',
    icon: Waves,
    tone: 'mint',
    image: imageFor('ashtamudi-floating-stair', 3),
    title: 'Boutique resort and villa staircases & rooms',
    desc: 'Coastal-grade bedroom wardrobes, cantilevered teak stairs and acoustic room partitions finished for Kerala’s humidity, so every suite photographs identically.',
    metrics: [
      { label: 'Typical scope', value: '8 – 18 suites' },
      { label: 'Finish standard', value: 'Coastal PU seal' },
    ],
    bullets: [
      '50mm Burma teak & 12mm toughened glass specs',
      'Matched grain and laminate batches per floor',
      'Transit-safe crating for island and backwater access',
    ],
    quoteIndex: 1,
    quotePrefill: {
      orderType: 'Bulk / Wholesale Order',
      quantity: '5 – 15 Units',
      productLine: 'Mixed / Full Interior Package',
      notes: 'Interested in a resort / villa bedroom, stair & partition programme (5–20 suites).',
    },
  },
  {
    id: 'showrooms',
    sector: 'Furniture Showrooms',
    badge: 'Wholesale Partner',
    icon: Store,
    tone: 'coral',
    image: imageFor('kayal-reeded-glass-partition', 7),
    title: 'Architect & showroom trade supply',
    desc: 'Custom bedroom profiles, steel-glass partitions and stair treads held at the Karunagappally hub, backed by physical swatch kits and predictable fabrication lead times.',
    metrics: [
      { label: 'Partner since', value: '2019' },
      { label: 'Replenishment', value: '10 – 15 days' },
    ],
    bullets: [
      'Dealer & architect trade pricing on every model',
      'Physical teak, brass and reeded glass swatch kits',
      'Priority fabrication slots for repeat partners',
    ],
    quoteIndex: 1,
    quotePrefill: {
      orderType: 'Showroom / Dealer Partnership',
      quantity: '40+ Units (Wholesale / Trade)',
      productLine: 'Mixed / Full Interior Package',
      notes: 'Interested in an architect / showroom trade partnership.',
    },
  },
  {
    id: 'residences',
    sector: 'Private Residences',
    badge: '1 – 4 Units',
    icon: Home,
    tone: 'electric',
    image: imageFor('kollam-fluted-partition', 6),
    title: 'Homeowner and single-room systems',
    desc: 'One fluted bedroom suite, one floating stair or one living-dining partition — sized, finished and delivered with the same material standard used on our largest contracts.',
    metrics: [
      { label: 'Minimum order', value: '1 system' },
      { label: 'Dispatch', value: '7 – 14 days' },
    ],
    bullets: [
      '1-on-1 dimension and elevation guidance',
      'Doorstep delivery across Kerala',
      'Ready-to-fit or installed handover',
    ],
    quoteIndex: 2,
    quotePrefill: {
      orderType: 'Retail / Home Purchase',
      quantity: '1 – 4 Units (Home / Single Set)',
      productLine: 'Bedroom Systems',
      notes: 'Planning a home bedroom, stair or partition order.',
    },
  },
];

export default function ProjectsPage({ onOpenQuote = () => {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
      className="projects-page"
    >
      <AuroraInnerHero image={imageFor('ashtamudi-floating-stair', 3)} imageAlt="Architectural Interior Installations">
        <div className="inner-hero-container inner-hero-split">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inner-breadcrumb">
              <NavLink to="/">Home</NavLink>
              <span>/</span>
              <span>Projects</span>
            </div>
            <h1 className="inner-hero-title">
              Furniture delivered at <span className="gradient-span">project scale.</span>
            </h1>
            <p className="inner-hero-sub">
              From a single wardrobe to 28-unit apartment contracts, every Palappallil programme
              runs on the same material standard, batch-matched finishes and crated dispatch from
              Karunagappally.
            </p>
            <div className="cta-row">
              <button
                type="button"
                className="btn btn-electric"
                onClick={() => onOpenQuote(null, 'projects_hero')}
              >
                Request a Project Quote <ArrowUpRight size={16} />
              </button>
              <NavLink to="/collections" className="btn btn-glass-light">
                Browse 15 Models
              </NavLink>
            </div>
          </motion.div>

          <TiltCard className="inner-hero-card" intensity={5}>
            <div className="inner-hero-card-head">
              <span className="inner-hero-card-title">Delivery Snapshot</span>
              <span className="eyebrow eyebrow-mint">Est. 2018</span>
            </div>
            <div className="inner-hero-metrics">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label} className="inner-hero-metric">
                  <strong>
                    <AnimatedNumber value={stat.value} noComma={stat.noComma} />
                  </strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>
      </AuroraInnerHero>

      <TrustStrip />

      <section className="project-profiles-band">
        <div className="container-1460">
          <span className="eyebrow">Project Profiles</span>
          <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
            Four ways buyers <span className="gradient-span">order from us.</span>
          </h2>
          <p className="project-profiles-lede">
            Each profile below reflects how we actually quote, batch and dispatch — not a
            marketing tier list.
          </p>
        </div>

        <div className="project-profiles-grid">
          {PROJECT_PROFILES.map((profile, index) => {
            const Icon = profile.icon;
            const testimonial = TESTIMONIALS[profile.quoteIndex % TESTIMONIALS.length];
            return (
              <motion.article
                key={profile.id}
                className={`project-profile-card tone-${profile.tone}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
              >
                <div className="project-profile-media">
                  <img
                    src={profile.image}
                    alt={`${profile.sector} furniture programme by Palappallil Agencies`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-profile-badge">
                    <Icon size={14} /> {profile.badge}
                  </span>
                </div>

                <div className="project-profile-body">
                  <span className="project-sector-label">{profile.sector}</span>
                  <h3>{profile.title}</h3>
                  <p>{profile.desc}</p>

                  <div className="project-metrics">
                    {profile.metrics.map((metric) => (
                      <div key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <ul className="project-bullets">
                    {profile.bullets.map((bullet) => (
                      <li key={bullet}>
                        <CheckCircle2 size={14} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <blockquote className="project-mini-quote">
                    <Quote size={16} aria-hidden="true" />
                    <p>{testimonial.quote}</p>
                    <footer>
                      {testimonial.author} · {testimonial.role}
                    </footer>
                  </blockquote>

                  <button
                    type="button"
                    className="project-quote-btn"
                    onClick={() => onOpenQuote(profile.quotePrefill, `projects_${profile.id}`)}
                  >
                    Request this programme <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="project-coverage-band">
        <div className="container-1460 project-coverage-inner">
          <div>
            <span className="eyebrow">Delivery Coverage</span>
            <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
              Crated dispatch across <span className="gradient-span">Kerala &amp; South India.</span>
            </h2>
            <p className="project-profiles-lede">
              Scheduled loads leave our Karunagappally hub weekly. Interstate bulk freight can be
              quoted on request.
            </p>
          </div>
          <div className="district-chip-row">
            {DELIVERY_DISTRICTS.map((district, idx) => (
              <motion.span
                key={district}
                className="district-chip"
                initial={{ opacity: 0, scale: 0.9, y: 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                whileHover={{ y: -2, scale: 1.04 }}
              >
                <MapPin size={12} /> {district}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className="project-assurance-band">
        <div className="container-1460">
          <span className="eyebrow">Built to Survive the Coast</span>
          <h2 className="section-title" style={{ marginTop: '0.65rem' }}>
            The same engineering on <span className="gradient-span">one unit or forty.</span>
          </h2>
          <div className="project-assurance-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4 }}
              whileHover={{ y: -4 }}
            >
              <ShieldCheck size={20} />
              <h3>5-year warranty cover</h3>
              <p>Track, hinge and core warranties documented on the quote.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              whileHover={{ y: -4 }}
            >
              <Sparkles size={20} />
              <h3>Matched batch finishes</h3>
              <p>One laminate or veneer batch per project to avoid shade drift.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: 0.16 }}
              whileHover={{ y: -4 }}
            >
              <Waves size={20} />
              <h3>Coastal-climate cores</h3>
              <p>BWP marine-grade substrates with sealed edges and anti-warp treatment.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <Process />
      <Testimonials />

      <section className="project-cta-band">
        <div className="container-1460 project-cta-inner">
          <div>
            <span className="eyebrow eyebrow-light">Next Step</span>
            <h2>
              Have a floor plan or a unit count? <span className="text-mint">We&apos;ll price it.</span>
            </h2>
            <p>
              Share quantities, finishes and a delivery city. You&apos;ll receive itemised retail or
              bulk pricing, dimension sheets and dispatch dates within one business day.
            </p>
          </div>
          <div className="project-cta-actions">
            <button
              type="button"
              className="btn btn-mint"
              onClick={() => onOpenQuote(null, 'projects_footer')}
            >
              Request Project Quote <ArrowUpRight size={16} />
            </button>
            <NavLink to="/contact" className="btn btn-white-outline">
              Contact the Sales Desk
            </NavLink>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
