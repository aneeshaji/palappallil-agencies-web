import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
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
          <motion.div
            className="testimonial-quote-icon"
            aria-hidden="true"
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Quote size={20} />
          </motion.div>
          <span className="eyebrow">Customer &amp; Dealer Reviews</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)' }}>
            Trusted across <span className="gradient-span">Kerala homes &amp; projects.</span>
          </h2>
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

          <div className="testimonial-dots" role="tablist" aria-label="Select testimonial">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.author}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`View review by ${item.author}`}
                className={`testimonial-dot-btn ${idx === index ? 'active' : ''}`}
                onClick={() => setIndex(idx)}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.author}
            className="testimonial-card-stage"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="testimonial-meta-top">
              <div className="testimonial-stars" aria-label={`${current.rating} out of 5 stars`}>
                {Array.from({ length: current.rating || 5 }).map((_, starIdx) => (
                  <motion.span
                    key={starIdx}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: starIdx * 0.06, type: 'spring', stiffness: 360, damping: 20 }}
                    style={{ display: 'inline-flex' }}
                  >
                    <Star size={16} fill="currentColor" />
                  </motion.span>
                ))}
              </div>
              {current.projectTag && (
                <span className="testimonial-project-pill">{current.projectTag}</span>
              )}
            </div>

            <blockquote className="testimonial-quote-full">“{current.quote}”</blockquote>
            <div className="testimonial-author">{current.author}</div>
            <div className="testimonial-role">{current.role}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
