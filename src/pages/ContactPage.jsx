import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import InquirySection from '../components/InquirySection';

export default function ContactPage({
  prefillProduct,
  prefillTier,
  shortlistIds,
  onRemoveShortlist,
}) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="page-enter">
      <section className="inner-hero">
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
      </section>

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
                    <span>{item.q}</span>
                    <ChevronDown size={18} />
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
