import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, FAQS } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { AuroraInnerHero, TiltCard } from '../components/MotionPrimitives';
import InquirySection from '../components/InquirySection';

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
      <AuroraInnerHero>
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
            </div>
          </TiltCard>
        </div>
      </AuroraInnerHero>

      <InquirySection
        prefillProduct={prefillProduct}
        prefillTier={prefillTier}
        shortlistIds={shortlistIds}
        onRemoveShortlist={onRemoveShortlist}
      />

      {/* Full-Width FAQ Accordion Band */}
      <section className="faq-full">
        <div className="faq-split">
          <div>
            <span className="eyebrow">Frequently Asked</span>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Bulk &amp; Delivery <span className="gradient-span">Answers</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.85rem', maxWidth: '38ch' }}>
              Everything builders, showroom partners, and homeowners ask before placing an order.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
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
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
