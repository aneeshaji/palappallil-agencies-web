import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { COMPANY_INFO, DELIVERY_DISTRICTS, PRODUCTS } from '../data/palappallilData';
import { MailRequestError, sendMailRequest } from '../lib/mailApi';
import { NavLink } from '../context/RouterContext';
import { trackEvent } from '../lib/analytics';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  requestType: 'quote',
  orderType: 'Bulk / Wholesale Order',
  productLine: 'Modular Kitchens',
  quantity: '5 – 15 Units',
  location: '',
  notes: '',
  companyWebsite: '',
};

const REQUEST_TYPES = [
  { value: 'quote', label: 'Quote / Bulk Pricing' },
  { value: 'contact', label: 'General Contact Enquiry' },
  { value: 'service', label: 'Service / Warranty Request' },
  { value: 'catalog', label: 'Wholesale Catalog Request' },
];

const REQUEST_COPY = {
  quote: {
    logged: 'Quote Request Logged',
    title: 'Thank you',
    submit: 'Request Trade / Retail Quote',
    reset: 'Submit Another Quote Request',
  },
  contact: {
    logged: 'Enquiry Logged',
    title: 'Thank you',
    submit: 'Send Enquiry',
    reset: 'Send Another Enquiry',
  },
  service: {
    logged: 'Service Request Logged',
    title: 'Thank you',
    submit: 'Request Service Support',
    reset: 'Submit Another Service Request',
  },
  catalog: {
    logged: 'Catalog Request Logged',
    title: 'Thank you',
    submit: 'Request Wholesale Catalog',
    reset: 'Request Another Catalog',
  },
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
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const shortlistedProducts = PRODUCTS.filter((p) => shortlistIds.includes(p.id));
  const requestCopy = REQUEST_COPY[form.requestType] || REQUEST_COPY.quote;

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
    if (form.requestType === 'quote' && !form.location.trim()) {
      nextErrors.location = 'Please enter your delivery city or district.';
    }
    if (form.requestType === 'contact' && !form.notes.trim()) {
      nextErrors.notes = 'Please include a short message so we can route your enquiry.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleQuickMode = (mode) => {
    setForm((prev) => ({
      ...prev,
      orderType: mode.orderType,
      quantity: mode.quantity,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSending(true);
    setSubmitError('');

    try {
      const result = await sendMailRequest(form.requestType, {
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        orderType: form.orderType,
        productLine: form.productLine,
        quantity: form.quantity,
        location: form.location,
        notes: form.notes,
        shortlist: shortlistedProducts.map((p) => p.title).join(', '),
        source: window.location.href,
        companyWebsite: form.companyWebsite,
      });
      setSubmittedRef(result.reference || 'PA-RECEIVED');
      trackEvent('quote_submitted', {
        form: 'contact_page',
        request_type: form.requestType,
        order_type: form.orderType,
        product_line: form.productLine,
        quantity: form.quantity,
      });
    } catch (error) {
      if (error instanceof MailRequestError) {
        const serverFields = error.fields || {};
        const mapped = {};
        if (serverFields.name) mapped.fullName = serverFields.name;
        if (serverFields.email) mapped.email = serverFields.email;
        if (serverFields.phone) mapped.phone = serverFields.phone;
        if (serverFields.location) mapped.location = serverFields.location;
        if (serverFields.notes) mapped.notes = serverFields.notes;
        setErrors((prev) => ({ ...prev, ...mapped }));
        setSubmitError(error.message);
      } else {
        setSubmitError('Something went wrong while sending your request. Please try again.');
      }
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
    setSubmitError('');
  };

  return (
    <section id="inquiry" className="inquiry-full-split">
      <div className="inquiry-info-pane">
        <span className="eyebrow">Bulk &amp; Retail Inquiries</span>
        <h2 className="section-title" style={{ marginTop: '0.85rem' }}>
          Request a tailored <span className="gradient-span">quotation.</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '1.1rem', maxWidth: '44ch' }}>
          Order bespoke bedroom wardrobes &amp; suites, architectural staircases, and designer room
          partitions in retail or bulk directly from our Karunagappally supply hub.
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
            <span className="confirmation-ref">{requestCopy.logged} · {submittedRef}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.85rem' }}>
              <CheckCircle2 size={28} color="#00c2a8" />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', fontWeight: 700 }}>
                {requestCopy.title}, {form.fullName}.
              </h3>
            </div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              {form.requestType === 'contact' || form.requestType === 'service' ? (
                <>
                  Our Karunagappally team has received your enquiry and will reply to{' '}
                  <strong>{form.email}</strong> or call <strong>{form.phone}</strong> within one
                  business day.
                </>
              ) : (
                <>
                  Our sales desk in Karunagappally has received your{' '}
                  <strong>{form.orderType}</strong> inquiry for{' '}
                  <strong>{form.productLine}</strong> ({form.quantity})
                  {form.location ? (
                    <>
                      {' '}to <strong>{form.location}</strong>
                    </>
                  ) : null}
                  . We will send an itemized estimate to <strong>{form.email}</strong> or reach you
                  on <strong>{form.phone}</strong> within one business day.
                </>
              )}
            </p>
            {shortlistedProducts.length > 0 && (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Shortlisted models: {shortlistedProducts.map((p) => p.title).join(', ')}
              </p>
            )}
            <button type="button" className="btn btn-outline" onClick={handleReset}>
              {requestCopy.reset}
            </button>
          </motion.div>
        ) : (
          <>
            <div className="inquiry-form-head">
              <div>
                <span className="eyebrow eyebrow-coral">Start a Request</span>
                <h3>Tell us what you need</h3>
                <p>One short form for pricing, finish samples, or service support.</p>
              </div>
              <span className="inquiry-reply-chip">
                <Clock size={13} /> ~4 hr reply
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="companyWebsite"
              value={form.companyWebsite}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="form-honeypot"
            />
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
              <div className="form-field full">
                <label htmlFor="requestType">What can we help with? *</label>
                <select
                  id="requestType"
                  name="requestType"
                  value={form.requestType}
                  onChange={handleChange}
                >
                  {REQUEST_TYPES.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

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
                  <option value="Modular Kitchens">Modular Kitchens</option>
                  <option value="Living & Hall">Living &amp; Hall</option>
                  <option value="Bedroom Systems">Bedroom Systems</option>
                  <option value="Architectural Stairs">Architectural Stairs</option>
                  <option value="Designer Partitions">Designer Partitions</option>
                  <option value="Mixed / Full Interior Package">
                    Mixed / Full Interior Package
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
                  placeholder="Share room dimensions, preferred wood/glass shades, staircase ceiling height, or target delivery timeline..."
                  value={form.notes}
                  onChange={handleChange}
                />
                {errors.notes && <span className="form-error">{errors.notes}</span>}
              </div>
            </div>

            {submitError && (
              <div className="form-submit-error" role="alert">
                {submitError}
              </div>
            )}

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
                Direct trade pricing · Same-day callback ·{' '}
                <NavLink to="/privacy" className="inline-legal-link">
                  Privacy Policy
                </NavLink>
              </span>
              <button type="submit" className="btn btn-electric" disabled={sending}>
                {sending ? 'Sending…' : requestCopy.submit}
              </button>
            </div>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
