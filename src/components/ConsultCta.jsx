import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ABOUT_IMAGE, COMPANY_INFO } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';

const PERKS = [
  'Free 3D layout sketch',
  'Finish swatch kit included',
  'Bulk rate guidance',
  'Delivery timeline in writing',
];

export default function ConsultCta() {
  return (
    <section className="consult-band" aria-labelledby="consult-title">
      <div className="consult-inner">
        <motion.div
          className="consult-copy"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow eyebrow-light">Free Design Consultation</span>
          <h2 id="consult-title" className="consult-title">
            Bring your floor plan. <span className="text-mint">We&apos;ll bring the finishes.</span>
          </h2>
          <p className="consult-lead">
            Book a free 20-minute session at our Karunagappally showroom or over video. Our team will
            sketch layouts, match wood tones and price your full requirement — retail or bulk.
          </p>

          <ul className="consult-perks">
            {PERKS.map((perk) => (
              <li key={perk}>
                <CheckCircle2 size={15} /> {perk}
              </li>
            ))}
          </ul>

          <div className="consult-actions">
            <NavLink to="/contact" className="btn btn-mint">
              Book Free Consultation <ArrowUpRight size={15} />
            </NavLink>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white-outline"
            >
              <MessageCircle size={15} /> WhatsApp the Desk
            </a>
          </div>

          <div className="consult-meta">
            <span>
              <MapPin size={14} /> Main Road, Karunagappally
            </span>
            <span>
              <Clock size={14} /> Mon – Sat · 09:30 – 19:30
            </span>
          </div>
        </motion.div>

        <motion.div
          className="consult-media"
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={ABOUT_IMAGE} alt="Timber, marble and brass finish samples at the Palappallil studio" />
          <span className="consult-media-scrim" aria-hidden="true" />

          <span className="consult-media-tag top-left">
            <Sparkles size={14} /> Swatch kit on request
          </span>
          <span className="consult-media-tag top-right">
            <ShieldCheck size={14} /> 5-year warranty
          </span>

          <div className="consult-media-card">
            <span className="consult-media-eyebrow">This month at the studio</span>
            <strong>Free finish swatch kit with every quote</strong>
            <span className="consult-media-note">
              Walk out with real timber, laminate and brass samples to compare at home.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
