import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import BrandLogo from './BrandLogo';
import { MailRequestError, sendMailRequest } from '../lib/mailApi';
import { trackEvent } from '../lib/analytics';

export default function Footer() {
  const [catalogEmail, setCatalogEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [sendingCatalog, setSendingCatalog] = useState(false);
  const [catalogError, setCatalogError] = useState('');

  const handleCatalogRequest = async (e) => {
    e.preventDefault();
    if (sendingCatalog) return;
    if (!catalogEmail.trim() || !catalogEmail.includes('@')) {
      setCatalogError('Please enter a valid email address.');
      return;
    }

    setSendingCatalog(true);
    setCatalogError('');

    try {
      await sendMailRequest('catalog', {
        email: catalogEmail.trim(),
        source: window.location.href,
      });
      setSubscribed(true);
      setCatalogEmail('');
      trackEvent('catalog_request', { source: 'footer_form' });
    } catch (error) {
      setCatalogError(
        error instanceof MailRequestError
          ? error.message
          : 'Could not send your catalog request. Please try again.'
      );
    } finally {
      setSendingCatalog(false);
    }
  };

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduceMotion ? 'auto' : 'smooth';
    window.scrollTo({ top: 0, left: 0, behavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    // Ensure smooth-scroll attempts don't leave mobile users mid-page.
    if (behavior === 'smooth') {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });
    }
  };

  return (
    <footer className="footer-full">
      <div className="footer-glow left" aria-hidden="true" />
      <div className="footer-glow right" aria-hidden="true" />

      <div className="footer-inner">
        {/* Clean Pre-Footer Trade & Showroom CTA Row */}
        <motion.div
          className="footer-cta-strip"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="eyebrow eyebrow-light">Karunagappally Supply Hub</span>
            <h2>
              Furnishing a home or a <span className="text-mint">40+ unit project?</span>
            </h2>
          </div>
          <div className="footer-cta-actions">
            <NavLink to="/contact" className="btn btn-mint">
              Request Trade Quote <ArrowUpRight size={15} />
            </NavLink>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white-outline"
            >
              <MessageCircle size={15} /> WhatsApp Desk
            </a>
          </div>
        </motion.div>

        <div className="footer-top-full">
          <div>
            <BrandLogo inverted />
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.82)',
                fontSize: '0.9rem',
                marginTop: '1.1rem',
                maxWidth: '38ch',
              }}
            >
              Established in 2018 in Karunagappally, Kerala. Leading supplier and architectural
              interior partner for modular kitchens, living halls, bedrooms, staircases, and
              partitions in retail and bulk.
            </p>

            <div className="footer-meta-lines">
              <span>{COMPANY_INFO.location}</span>
              <span className="footer-meta-hours">{COMPANY_INFO.hours}</span>
            </div>
          </div>

          <div>
            <div className="footer-heading">Explore</div>
            <ul className="footer-list">
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/about">About Us</NavLink></li>
              <li><NavLink to="/collections">Products (15 Models)</NavLink></li>
              <li><NavLink to="/services">Services &amp; Bulk</NavLink></li>
              <li><NavLink to="/projects">Projects &amp; Trade</NavLink></li>
              <li><NavLink to="/contact">Request Quote</NavLink></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Furniture &amp; Desk</div>
            <ul className="footer-list">
              <li><NavLink to="/collections/kitchen">Modular Kitchens</NavLink></li>
              <li><NavLink to="/collections/hall">Living &amp; Hall</NavLink></li>
              <li><NavLink to="/collections/bedroom">Bedroom Systems</NavLink></li>
              <li><NavLink to="/collections/stair">Architectural Stairs</NavLink></li>
              <li><NavLink to="/collections/partition">Designer Partitions</NavLink></li>
              <li><a href={COMPANY_INFO.primaryPhoneHref}>{COMPANY_INFO.phone}</a></li>
              <li><a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Get Wholesale Catalog</div>
            <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)' }}>
              Receive our latest product catalog with dimensions, finish swatches, and bulk rate sheets.
            </p>
            <a
              href="/palappallil-catalog.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-catalog-download"
            >
              Download the 2026 catalog (PDF)
            </a>
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.86rem',
                  color: '#7ef6e2',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={18} />
                <span>Catalog request sent! Our sales desk will email you shortly.</span>
              </motion.div>
            ) : (
              <>
                <form className="newsletter-form" onSubmit={handleCatalogRequest}>
                  <input
                    type="email"
                    aria-label="Email address for wholesale catalog"
                    placeholder="Enter your email"
                    value={catalogEmail}
                    onChange={(e) => {
                      setCatalogEmail(e.target.value);
                      if (catalogError) setCatalogError('');
                    }}
                    required
                  />
                  <button
                    type="submit"
                    className="btn btn-electric"
                    disabled={sendingCatalog}
                    style={{ padding: '0.72rem 1.3rem', flexShrink: 0 }}
                  >
                    {sendingCatalog ? 'Sending…' : 'Send'}
                  </button>
                </form>
                {catalogError && (
                  <p className="footer-form-error" role="alert">
                    {catalogError}
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        <div className="footer-bottom-full">
          <span>
            © {new Date().getFullYear()} Palappallil Agencies · Karunagappally, Kollam, Kerala.
          </span>
          <span className="footer-credit">
            Developed by{' '}
            <a
              href="https://technobyteinnovations.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              TechnoByte Innovations
            </a>
          </span>
          <span className="footer-legal-links">
            <NavLink to="/privacy">Privacy Policy</NavLink>
            <span aria-hidden="true">·</span>
            <NavLink to="/terms">Terms of Supply</NavLink>
            <span aria-hidden="true">·</span>
            <a
              href={COMPANY_INFO.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-legal-link"
            >
              Google Maps
            </a>
          </span>
          <button type="button" className="footer-top-btn" onClick={scrollToTop}>
            Back to Top <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
