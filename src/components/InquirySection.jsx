import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { COMPANY_INFO, DELIVERY_DISTRICTS, PRODUCTS } from '../data/palappallilData';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  orderType: 'Bulk / Wholesale Order',
  productLine: 'Designer Wardrobes',
  quantity: '5 – 15 Units',
  location: '',
  notes: '',
};

const QUICK_MODES = [
  {
    id: 'retail',
    label: 'Retail / Home',
    orderType: 'Retail / Home Purchase',
    quantity: '1 – 4 Units (Home / Single Set)',
  },
  {
    id: 'bulk',
    label: 'Bulk / Builder',
    orderType: 'Builder / Apartment Project',
    quantity: '15 – 40 Units',
  },
  {
    id: 'showroom',
    label: 'Showroom Partner',
    orderType: 'Showroom / Dealer Partnership',
    quantity: '40+ Units (Wholesale / Trade)',
  },
];

export default function InquirySection({
  prefillProduct,
  prefillTier,
  shortlistIds,
  onRemoveShortlist,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  const shortlistedProducts = PRODUCTS.filter((p) => shortlistIds.includes(p.id));

  useEffect(() => {
    if (!prefillProduct) return;
    setSubmittedRef(null);
    const details = [
      prefillProduct.selectedVariant,
      prefillProduct.selectedFinish,
      prefillProduct.orderMode,
    ]
      .filter(Boolean)
      .join(' · ');
    setForm((prev) => ({
      ...prev,
      productLine: prefillProduct.category,
      notes: `Requesting quotation for ${prefillProduct.title} (${details || prefillProduct.dimensions}).`,
    }));
  }, [prefillProduct]);

  useEffect(() => {
    if (!prefillTier) return;
    setSubmittedRef(null);
    const qtyMap = {
      home: '1 – 4 Units (Home / Single Set)',
      boutique: '5 – 15 Units',
      project: '15 – 40 Units',
      wholesale: '40+ Units (Wholesale / Trade)',
    };
    const typeMap = {
      home: 'Retail / Home Purchase',
      boutique: 'Bulk / Wholesale Order',
      project: 'Builder / Apartment Project',
      wholesale: 'Showroom / Dealer Partnership',
    };
    setForm((prev) => ({
      ...prev,
      quantity: qtyMap[prefillTier.id] || prev.quantity,
      orderType: typeMap[prefillTier.id] || prev.orderType,
      productLine: prefillTier.productMix || prev.productLine,
      notes: `Interested in ${prefillTier.title} (${prefillTier.unitCount || prefillTier.label} units${
        prefillTier.productMix ? ` · ${prefillTier.productMix}` : ''
      }).`,
    }));
  }, [prefillTier]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your name or business name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact / WhatsApp number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.location.trim()) nextErrors.location = 'Please enter your delivery city or district.';
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleQuickMode = (mode) => {
    setForm((prev) => ({
      ...prev,
      orderType: mode.orderType,
      quantity: mode.quantity,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`PA-2026-${randomCode}`);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <section id="inquiry" className="inquiry-full-split">
      <div className="inquiry-info-pane">
        <span className="eyebrow">Bulk &amp; Retail Inquiries</span>
        <h2 className="section-title" style={{ marginTop: '0.85rem' }}>
          Request a tailored <span className="gradient-span">quotation.</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '1.1rem', maxWidth: '44ch' }}>
          Buy designer wardrobes, dining room tables, and designer dressing tables in bulk or for
          your residence directly from our Karunagappally supply hub.
        </p>

        <div className="response-guarantee-pill">
          <ShieldCheck size={15} />
          <span>24-Hour Quote Turnaround · Finish Swatch Kits Available</span>
        </div>

        <div className="studio-details-full">
          <div className="studio-detail-line">
            <MapPin size={18} />
            <div>
              <strong>{COMPANY_INFO.name}</strong>
              <span>{COMPANY_INFO.location}</span>
            </div>
          </div>
          <div className="studio-detail-line">
            <Phone size={18} />
            <div>
              <strong>Phone &amp; WhatsApp</strong>
              <a href={COMPANY_INFO.primaryPhoneHref}>{COMPANY_INFO.phone}</a>
            </div>
          </div>
          <div className="studio-detail-line">
            <Mail size={18} />
            <div>
              <strong>Trade Desk Email</strong>
              <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
            </div>
          </div>
          <div className="studio-detail-line">
            <Clock size={18} />
            <div>
              <strong>Business Hours</strong>
              <span>{COMPANY_INFO.hours}</span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-mint"
            style={{ padding: '0.72rem 1.3rem', fontSize: '0.82rem' }}
          >
            <MessageCircle size={15} /> Chat on WhatsApp
          </a>
        </div>

        <div className="coverage-card">
          <h4>Dispatch Coverage Across Kerala &amp; South India</h4>
          <div className="coverage-chips">
            {DELIVERY_DISTRICTS.map((district) => (
              <span key={district} className="coverage-chip">
                {district}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="inquiry-form-pane">
        {submittedRef ? (
          <motion.div
            className="confirmation-box"
            role="status"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <span className="confirmation-ref">Quote Request Logged · {submittedRef}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
              <CheckCircle2 size={28} color="#00a890" />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', fontWeight: 700 }}>
                Thank you, {form.fullName}.
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Our sales desk in Karunagappally has received your{' '}
              <strong>{form.orderType}</strong> inquiry for{' '}
              <strong>{form.productLine}</strong> ({form.quantity}) to{' '}
              <strong>{form.location}</strong>. We will send an itemized estimate to{' '}
              <strong>{form.email}</strong> or reach you on <strong>{form.phone}</strong> within
              one business day.
            </p>
            {shortlistedProducts.length > 0 && (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Shortlisted models: {shortlistedProducts.map((p) => p.title).join(', ')}
              </p>
            )}
            <button type="button" className="btn btn-outline" onClick={handleReset}>
              Submit Another Quote Request
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="inquiry-mode-tabs" role="tablist" aria-label="Quick buyer type">
              {QUICK_MODES.map((mode) => {
                const isSelected = form.orderType === mode.orderType;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`inquiry-mode-btn ${isSelected ? 'active' : ''}`}
                    onClick={() => handleQuickMode(mode)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="inquiryModePillBg"
                        className="inquiry-mode-pill-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      />
                    )}
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>

            {shortlistedProducts.length > 0 && (
              <div className="shortlist-banner">
                <div className="shortlist-banner-title">
                  Shortlisted Models ({shortlistedProducts.length})
                </div>
                <div className="shortlist-chips">
                  <AnimatePresence mode="popLayout">
                    {shortlistedProducts.map((item) => (
                      <motion.span
                        layout
                        key={item.id}
                        className="shortlist-chip"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.title}
                        <button
                          type="button"
                          aria-label={`Remove ${item.title} from quote list`}
                          onClick={() => onRemoveShortlist(item.id)}
                        >
                          <X size={13} />
                        </button>
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="fullName">Name / Firm Name *</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Arjun Menon / Menon Interiors"
                  value={form.fullName}
                  onChange={handleChange}
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="phone">Phone / WhatsApp *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 98470 XXXXX"
                  value={form.phone}
                  onChange={handleChange}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="arjun@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="location">Delivery City / District *</label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="Karunagappally, Kollam, Kochi..."
                  value={form.location}
                  onChange={handleChange}
                />
                {errors.location && <span className="form-error">{errors.location}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="orderType">Order Category</label>
                <select
                  id="orderType"
                  name="orderType"
                  value={form.orderType}
                  onChange={handleChange}
                >
                  <option value="Bulk / Wholesale Order">Bulk / Wholesale Order</option>
                  <option value="Retail / Home Purchase">Retail / Home Purchase</option>
                  <option value="Builder / Apartment Project">Builder / Apartment Project</option>
                  <option value="Showroom / Dealer Partnership">Showroom / Dealer Partnership</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="productLine">Primary Product Line</label>
                <select
                  id="productLine"
                  name="productLine"
                  value={form.productLine}
                  onChange={handleChange}
                >
                  <option value="Designer Wardrobes">Designer Wardrobes</option>
                  <option value="Dining Room Tables">Dining Room Tables</option>
                  <option value="Designer Dressing Tables">Designer Dressing Tables</option>
                  <option value="Mixed / Full Bedroom & Dining Package">
                    Mixed / Full Bedroom &amp; Dining Package
                  </option>
                </select>
              </div>

              <div className="form-field full">
                <label htmlFor="quantity">Estimated Order Quantity</label>
                <select
                  id="quantity"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                >
                  <option value="1 – 4 Units (Home / Single Set)">1 – 4 Units (Home / Single Set)</option>
                  <option value="5 – 15 Units">5 – 15 Units</option>
                  <option value="15 – 40 Units">15 – 40 Units</option>
                  <option value="40+ Units (Wholesale / Trade)">40+ Units (Wholesale / Trade)</option>
                </select>
              </div>

              <div className="form-field full">
                <label htmlFor="notes">Dimensions, Finish Preferences &amp; Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  placeholder="Share preferred wood/laminate shades, seating count (4/6/8-seater), wardrobe door style, or target delivery timeline..."
                  value={form.notes}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Direct trade pricing · Same-day callback
              </span>
              <button type="submit" className="btn btn-electric">
                Request Trade / Retail Quote
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
