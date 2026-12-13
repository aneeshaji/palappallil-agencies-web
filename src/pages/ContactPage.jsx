import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, FAQS } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { AuroraInnerHero, TiltCard } from '../components/MotionPrimitives';
import InquirySection from '../components/InquirySection';

const CHANNELS = [
  {
    id: 'call',
    label: 'Call the Sales Desk',
    value: COMPANY_INFO.primaryPhoneDisplay,
    hint: 'Mon – Sat · 09:30 AM – 07:30 PM',
    href: COMPANY_INFO.primaryPhoneHref,
    icon: Phone,
    accent: 'electric',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Trade Chat',
    value: 'Message the team',
    hint: 'Fastest for catalogs & finish photos',
    href: COMPANY_INFO.whatsappHref,
    icon: MessageCircle,
    accent: 'mint',
    external: true,
  },
  {
    id: 'email',
    label: 'Email Your Enquiry',
    value: COMPANY_INFO.email,
    hint: 'Detailed quotes within one business day',
    href: `mailto:${COMPANY_INFO.email}`,
    icon: Mail,
    accent: 'coral',
  },
  {
    id: 'visit',
    label: 'Visit the Showroom',
    value: 'Karunagappally, Kollam',
    hint: 'Walk through full-size displays',
    href: '#visit',
    icon: MapPin,
    accent: 'amber',
  },
];

const HERO_CHIPS = [
  { icon: Clock, label: 'Same-day callback' },
  { icon: ShieldCheck, label: 'Finish swatch kits' },
  { icon: MapPin, label: 'Pan-Kerala dispatch' },
];

export default function ContactPage({
  prefillProduct,
  prefillTier,
  shortlistIds,
  onRemoveShortlist,
}) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <AuroraInnerHero className="contact-hero">
        <div className="inner-hero-container inner-hero-split">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inner-breadcrumb">
              <NavLink to="/">Home</NavLink>
              <span>/</span>
              <span>Request Quote &amp; Contact</span>
            </div>
            <h1 className="inner-hero-title">
              Direct Trade &amp; <span className="gradient-span">Retail</span> Desk
            </h1>
            <p className="inner-hero-sub">
              Connect with our Karunagappally team for bulk pricing, single residence orders,
              finish samples, or showroom dealer partnerships.
            </p>

            <div className="contact-hero-chips">
              {HERO_CHIPS.map(({ icon: Icon, label }) => (
                <span key={label} className="contact-hero-chip">
                  <Icon size={14} />
                  {label}
                </span>
              ))}
            </div>
          </motion.div>

          <TiltCard className="inner-hero-card" intensity={5}>
            <div className="inner-hero-card-head">
              <span className="inner-hero-card-title">Instant Sales Desk</span>
              <span className="eyebrow eyebrow-mint" style={{ fontSize: '0.68rem', padding: '0.26rem 0.7rem' }}>
                Same-Day Callback
              </span>
            </div>
            <div className="inner-hero-metrics">
              <div className="inner-hero-metric">
                <strong>Mon – Sat</strong>
                <span>09:30 AM – 07:30 PM IST</span>
              </div>
              <div className="inner-hero-metric">
                <strong>Karunagappally</strong>
                <span>Kollam District, Kerala</span>
              </div>
            </div>
            <div className="inner-hero-quick-links">
              <a
                href={COMPANY_INFO.primaryPhoneHref}
                className="btn btn-electric"
                style={{ padding: '0.62rem 1.15rem', fontSize: '0.8rem' }}
              >
                <Phone size={14} /> Call Sales Desk
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-mint"
                style={{ padding: '0.62rem 1.15rem', fontSize: '0.8rem' }}
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
              <a
                href="#visit"
                className="btn btn-outline"
                style={{ padding: '0.62rem 1.15rem', fontSize: '0.8rem' }}
              >
                <MapPin size={14} /> Visit Showroom
              </a>
            </div>
            <div className="inner-hero-card-foot">
              <ShieldCheck size={14} />
              <span>24-hour quote turnaround · Finish swatches on request</span>
            </div>
          </TiltCard>
        </div>
      </AuroraInnerHero>

      <section className="contact-channels-band" aria-label="Contact channels">
        <div className="contact-channels-grid">
          {CHANNELS.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <motion.a
                key={channel.id}
                href={channel.href}
                className={`contact-channel-card accent-${channel.accent}`}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <span className="contact-channel-top">
                  <span className="contact-channel-icon">
                    <Icon size={19} />
                  </span>
                  <span className="contact-channel-arrow">
                    <ArrowUpRight size={16} />
                  </span>
                </span>
                <strong>{channel.label}</strong>
                <span className="contact-channel-value">{channel.value}</span>
                <span className="contact-channel-hint">{channel.hint}</span>
              </motion.a>
            );
          })}
        </div>
      </section>

      <InquirySection
        prefillProduct={prefillProduct}
        prefillTier={prefillTier}
        shortlistIds={shortlistIds}
        onRemoveShortlist={onRemoveShortlist}
      />

      {/* Showroom location & Google Maps */}
      <section id="visit" className="visit-map-band">
        <div className="visit-map-inner">
          <motion.div
            className="visit-map-copy"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <span className="eyebrow eyebrow-mint">Visit the Showroom</span>
            <h2 className="section-title" style={{ marginTop: '0.85rem' }}>
              Experience the finishes <span className="gradient-span">in person.</span>
            </h2>
            <p className="visit-map-sub">
              Walk through full-size wardrobes, dining sets, and dressing tables at our
              Karunagappally showroom. Bring your floor plan or a room photo — our team will sketch
              options on the spot.
            </p>

            <div className="visit-details">
              <div className="visit-detail">
                <span className="visit-detail-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <strong>Showroom Address</strong>
                  <span>{COMPANY_INFO.location}</span>
                </div>
              </div>
              <div className="visit-detail">
                <span className="visit-detail-icon">
                  <Clock size={18} />
                </span>
                <div>
                  <strong>Showroom Hours</strong>
                  <span>{COMPANY_INFO.hours}</span>
                </div>
              </div>
              <div className="visit-detail">
                <span className="visit-detail-icon">
                  <Phone size={18} />
                </span>
                <div>
                  <strong>Call Before Visiting</strong>
                  <a href={COMPANY_INFO.primaryPhoneHref}>{COMPANY_INFO.phone}</a>
                </div>
              </div>
            </div>

            <div className="visit-map-actions">
              <a
                href={COMPANY_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-electric"
              >
                <Navigation size={15} /> Get Directions
              </a>
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle size={15} /> Ask for a Location Pin
              </a>
            </div>

            <p className="visit-note">
              Can&apos;t find us? Send a WhatsApp message and our team will share a live location
              pin and parking guidance.
            </p>
          </motion.div>

          <motion.div
            className="visit-map-card"
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="visit-map-frame">
              <iframe
                title="Palappallil Agencies showroom location on Google Maps"
                src={COMPANY_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="visit-map-overlay">
              <span className="visit-map-pin">
                <MapPin size={17} />
              </span>
              <div className="visit-map-overlay-copy">
                <strong>Palappallil Agencies</strong>
                <span>Main Road, Karunagappally</span>
              </div>
              <a
                href={COMPANY_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="visit-map-open"
                aria-label="Open Palappallil Agencies in Google Maps"
              >
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Full-Width FAQ Accordion Band */}
      <section className="faq-full">
        <div className="faq-split">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <span className="eyebrow">Frequently Asked</span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Bulk &amp; Delivery <span className="gradient-span">Answers</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.85rem', maxWidth: '38ch' }}>
              Everything builders, showroom partners, and homeowners ask before placing an order.
            </p>

            <div className="faq-ask-card">
              <div className="faq-ask-head">
                <span className="faq-ask-icon">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <strong>Still have a question?</strong>
                  <span>Our desk replies fastest on WhatsApp.</span>
                </div>
              </div>
              <div className="faq-ask-actions">
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-mint"
                >
                  <MessageCircle size={14} /> WhatsApp Us
                </a>
                <a href={COMPANY_INFO.primaryPhoneHref} className="btn btn-outline">
                  <Phone size={14} /> Call Desk
                </a>
              </div>
            </div>
          </motion.div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={item.q}
                  className={`faq-item ${isOpen ? 'open' : ''}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span className="faq-trigger-left">
                      <span className="faq-num">0{idx + 1}</span>
                      <span>{item.q}</span>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                      {item.category && <span className="faq-cat-chip">{item.category}</span>}
                      <ChevronDown size={18} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="faq-answer">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
