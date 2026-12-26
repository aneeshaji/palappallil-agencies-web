import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Download,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPANY_INFO, PRODUCTS } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import { MailRequestError, sendMailRequest } from '../lib/mailApi';
import { trackEvent } from '../lib/analytics';
import { useFocusTrap } from '../lib/useFocusTrap';

const DRAFT_KEY = 'palappallil_quote_draft_v1';
const DRAFT_FIELDS = [
  'fullName',
  'phone',
  'email',
  'location',
  'productLine',
  'orderType',
  'quantity',
  'notes',
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  productLine: 'Modular Kitchens',
  orderType: 'Retail / Home Purchase',
  quantity: '1 – 4 Units (Home / Single Set)',
  notes: '',
  companyWebsite: '',
};

const ORDER_TYPES = [
  'Retail / Home Purchase',
  'Bulk / Wholesale Order',
  'Builder / Apartment Project',
  'Showroom / Dealer Partnership',
];

const QUANTITIES = [
  '1 – 4 Units (Home / Single Set)',
  '5 – 15 Units',
  '15 – 40 Units',
  '40+ Units (Wholesale / Trade)',
];

const PRODUCT_LINES = [
  'Modular Kitchens',
  'Living & Hall',
  'Bedroom Systems',
  'Architectural Stairs',
  'Designer Partitions',
  'Mixed / Full Interior Package',
];

function readDraft() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const clean = {};
    for (const field of DRAFT_FIELDS) {
      if (typeof parsed[field] === 'string') clean[field] = parsed[field];
    }
    return clean;
  } catch {
    return null;
  }
}

function saveDraft(form) {
  if (typeof window === 'undefined') return;
  try {
    const payload = {};
    for (const field of DRAFT_FIELDS) payload[field] = form[field] || '';
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
  } catch {
    // Storage can be blocked in private mode — the form still works.
  }
}

function clearDraft() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DRAFT_KEY);
  } catch {
    // Ignore storage errors.
  }
}

function withCurrentOption(options, current) {
  if (!current || options.includes(current)) return options;
  return [current, ...options];
}

export default function QuoteModal({
  open,
  onClose,
  prefill = null,
  shortlistIds = [],
  onToggleShortlist = () => {},
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);
  const nameInputRef = useRef(null);
  const cardRef = useRef(null);

  useFocusTrap(cardRef, open);

  const shortlistedProducts = PRODUCTS.filter((p) => shortlistIds.includes(p.id));

  useEffect(() => {
    if (!open) return undefined;

    const draft = readDraft();
    const seeded = { ...INITIAL_FORM, ...(draft || {}), ...(prefill || {}) };
    setForm(seeded);
    saveDraft(seeded);
    setErrors({});
    setSubmitError('');
    setSubmittedRef(null);

    const focusTimer = setTimeout(() => nameInputRef.current?.focus(), 120);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
    // Re-seed the form only when the modal opens, not on every prefill change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your name or business name.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact / WhatsApp number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Please enter your delivery city or district.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (!submittedRef) saveDraft(next);
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (submitError) setSubmitError('');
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
      const result = await sendMailRequest('quote', {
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
      clearDraft();
      trackEvent('quote_submitted', {
        form: 'popup',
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
        setErrors((prev) => ({ ...prev, ...mapped }));
        setSubmitError(error.message);
      } else {
        setSubmitError('Something went wrong while sending your request. Please try again.');
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="quote-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            ref={cardRef}
            className="quote-modal-card"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="quote-modal-close"
              aria-label="Close quote form"
              onClick={onClose}
            >
              <X size={18} />
            </button>

            {submittedRef ? (
              <div className="quote-modal-success" role="status">
                <span className="quote-modal-success-icon">
                  <CheckCircle2 size={30} />
                </span>
                <span className="eyebrow eyebrow-mint">Quote Request Logged · {submittedRef}</span>
                <h2 id="quote-modal-title" className="quote-modal-title">
                  Thank you, {form.fullName}.
                </h2>
                <p className="quote-modal-lede">
                  Our Karunagappally sales desk has received your{' '}
                  <strong>{form.orderType}</strong> request for <strong>{form.productLine}</strong>{' '}
                  ({form.quantity}){form.location ? <> to <strong>{form.location}</strong></> : null}.
                  We&apos;ll send an itemized estimate to <strong>{form.email}</strong> within one
                  business day.
                </p>
                {shortlistedProducts.length > 0 && (
                  <p className="quote-modal-shortlist-note">
                    Shortlisted models: {shortlistedProducts.map((p) => p.title).join(', ')}
                  </p>
                )}
                <div className="quote-modal-actions">
                  <button type="button" className="btn btn-electric" onClick={onClose}>
                    Done
                  </button>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-mint"
                  >
                    <MessageCircle size={15} /> WhatsApp the Desk
                  </a>
                  <a
                    href="/palappallil-catalog.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <Download size={15} /> Catalog (PDF)
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="quote-modal-head">
                  <div>
                    <span className="eyebrow">Free Quote · 24-Hour Turnaround</span>
                    <h2 id="quote-modal-title" className="quote-modal-title">
                      Request your <span className="gradient-span">tailored quote.</span>
                    </h2>
                    <p className="quote-modal-lede">
                      Share a few details and our Karunagappally desk will send itemized retail or
                      bulk pricing.
                    </p>
                  </div>
                  <span className="quote-modal-chip">
                    <Clock size={13} /> ~4 hr reply
                  </span>
                </div>

                {shortlistedProducts.length > 0 && (
                  <div className="shortlist-banner">
                    <div className="shortlist-banner-title">
                      Shortlisted Models ({shortlistedProducts.length})
                    </div>
                    <div className="shortlist-chips">
                      {shortlistedProducts.map((item) => (
                        <span key={item.id} className="shortlist-chip">
                          {item.title}
                          <button
                            type="button"
                            aria-label={`Remove ${item.title} from quote list`}
                            onClick={() => onToggleShortlist(item.id)}
                          >
                            <X size={13} />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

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

                  <div className="form-grid">
                    <div className="form-field">
                      <label htmlFor="quote-fullName">Name / Firm Name *</label>
                      <input
                        ref={nameInputRef}
                        id="quote-fullName"
                        name="fullName"
                        type="text"
                        placeholder="Arjun Menon / Menon Interiors"
                        value={form.fullName}
                        onChange={handleChange}
                      />
                      {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-phone">Phone / WhatsApp *</label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98470 XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                      />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-email">Email Address *</label>
                      <input
                        id="quote-email"
                        name="email"
                        type="email"
                        placeholder="arjun@example.com"
                        value={form.email}
                        onChange={handleChange}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-location">Delivery City / District *</label>
                      <input
                        id="quote-location"
                        name="location"
                        type="text"
                        placeholder="Karunagappally, Kollam, Kochi..."
                        value={form.location}
                        onChange={handleChange}
                      />
                      {errors.location && <span className="form-error">{errors.location}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-productLine">Primary Product Line</label>
                      <select
                        id="quote-productLine"
                        name="productLine"
                        value={form.productLine}
                        onChange={handleChange}
                      >
                        {withCurrentOption(PRODUCT_LINES, form.productLine).map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="quote-orderType">Order Category</label>
                      <select
                        id="quote-orderType"
                        name="orderType"
                        value={form.orderType}
                        onChange={handleChange}
                      >
                        {withCurrentOption(ORDER_TYPES, form.orderType).map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field full">
                      <label htmlFor="quote-quantity">Estimated Order Quantity</label>
                      <select
                        id="quote-quantity"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                      >
                        {withCurrentOption(QUANTITIES, form.quantity).map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field full">
                      <label htmlFor="quote-notes">Finish Preferences &amp; Notes</label>
                      <textarea
                        id="quote-notes"
                        name="notes"
                        rows={3}
                        placeholder="Preferred wood/laminate shades, seating count, wardrobe door style, or target delivery timeline..."
                        value={form.notes}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <p className="quote-modal-estimate-hint">
                    Not sure about volume or finishes?{' '}
                    <NavLink to="/services" onClick={onClose}>
                      Estimate bulk tier pricing →
                    </NavLink>
                  </p>

                  {submitError && (
                    <div className="form-submit-error" role="alert">
                      {submitError}
                    </div>
                  )}

                  <div className="quote-modal-actions">
                    <span className="quote-modal-note">
                      <ShieldCheck size={14} /> Direct trade pricing · No spam
                    </span>
                    <button type="submit" className="btn btn-electric" disabled={sending}>
                      {sending ? 'Sending…' : 'Request Quote'} <ArrowUpRight size={15} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
