import { useState } from 'react';
import { COMPANY_INFO } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const [catalogEmail, setCatalogEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCatalogRequest = (e) => {
    e.preventDefault();
    if (!catalogEmail.trim() || !catalogEmail.includes('@')) return;
    setSubscribed(true);
    setCatalogEmail('');
  };

  return (
    <footer className="footer-full">
      <div className="footer-top-full">
        <div>
          <BrandLogo inverted />
          <p style={{ color: 'rgba(255, 255, 255, 0.82)', fontSize: '0.92rem', marginTop: '1.1rem', maxWidth: '38ch' }}>
            Established in 2018 in Karunagappally, Kerala. Leading supplier and trader of
            designer wardrobes, dining room tables, and designer dressing tables in retail and bulk.
          </p>
        </div>

        <div>
          <div className="footer-heading">Pages</div>
          <ul className="footer-list">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/collections">Products</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>

        <div>
          <div className="footer-heading">Product Lines</div>
          <ul className="footer-list">
            <li><NavLink to="/collections/wardrobes">Designer Wardrobes</NavLink></li>
            <li><NavLink to="/collections/dining">Dining Room Tables</NavLink></li>
            <li><NavLink to="/collections/dressing">Designer Dressing Tables</NavLink></li>
            <li>{COMPANY_INFO.phone}</li>
            <li>{COMPANY_INFO.email}</li>
          </ul>
        </div>

        <div>
          <div className="footer-heading">Get Wholesale Catalog</div>
          <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)' }}>
            Receive our latest product catalog with dimensions, finish options, and bulk pricing.
          </p>
          {subscribed ? (
            <p style={{ marginTop: '0.85rem', fontSize: '0.88rem', color: '#FFD36E', fontWeight: 600 }}>
              Thank you! Our Karunagappally sales desk will send the catalog shortly.
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleCatalogRequest}>
              <input
                type="email"
                aria-label="Email address for wholesale catalog"
                placeholder="Enter your email"
                value={catalogEmail}
                onChange={(e) => setCatalogEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-electric" style={{ padding: '0.75rem 1.35rem' }}>
                Send
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom-full">
        <span>© {new Date().getFullYear()} Palappallil Agencies · Karunagappally, Kerala, India.</span>
        <span>Designer Wardrobes · Dining Room Tables · Dressing Tables</span>
      </div>
    </footer>
  );
}
