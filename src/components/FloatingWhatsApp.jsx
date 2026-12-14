import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/palappallilData';

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={COMPANY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat with Palappallil Agencies on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
    >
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
