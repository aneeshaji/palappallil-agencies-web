import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/palappallilData';

export default function MobileCtaBar({ onOpenQuote = () => {} }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      className="mobile-cta-bar"
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Quick contact bar"
    >
      <a href={COMPANY_INFO.primaryPhoneHref} className="mobile-cta-btn">
        <Phone size={16} />
        <span>Call</span>
      </a>
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-cta-btn"
      >
        <MessageCircle size={16} />
        <span>WhatsApp</span>
      </a>
      <button type="button" className="mobile-cta-btn primary" onClick={() => onOpenQuote(null, 'mobile_bar')}>
        <Sparkles size={16} />
        <span>Free Quote</span>
      </button>
    </motion.div>
  );
}
