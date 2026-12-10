import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/palappallilData';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="testimonials-full" aria-label="Client and Trade Testimonials">
      <div className="testimonial-full-inner">
        <div className="testimonial-left">
          <div className="testimonial-quote-icon" aria-hidden="true">
            <Quote size={20} />
          </div>
          <span className="eyebrow">Customer &amp; Dealer Reviews</span>
          <div className="testimonial-controls">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              className="circle-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              className="circle-btn"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </motion.button>
            <span className="testimonial-counter">
              0{index + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.author}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="testimonial-quote-full">“{current.quote}”</blockquote>
            <div className="testimonial-author">{current.author}</div>
            <div className="testimonial-role">{current.role}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
