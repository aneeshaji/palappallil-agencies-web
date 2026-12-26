import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/palappallilData';

export default function FloatingWhatsApp() {
  const [hiddenByFooter, setHiddenByFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const distanceToBottom = doc.scrollHeight - (window.scrollY + window.innerHeight);
      setHiddenByFooter(distanceToBottom < 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <motion.a
      href={COMPANY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-fab ${hiddenByFooter ? 'is-hidden' : ''}`}
      aria-label="Chat with Palappallil Agencies on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: hiddenByFooter ? 0 : 1, scale: hiddenByFooter ? 0.92 : 1, y: hiddenByFooter ? 12 : 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hiddenByFooter ? undefined : { scale: 1.04 }}
      whileTap={hiddenByFooter ? undefined : { scale: 0.96 }}
      style={{ pointerEvents: hiddenByFooter ? 'none' : 'auto' }}>
      <span className="whatsapp-fab-icon">
        <MessageCircle size={21} />
      </span>
      <span className="whatsapp-fab-label">
        <strong>WhatsApp the Desk</strong>
        <small>Catalogs &amp; finish photos</small>
      </span>
    </motion.a>
  );
}
