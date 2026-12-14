import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { FEATURED_PRODUCT_IDS, PRODUCTS } from '../data/palappallilData';
import { NavLink } from '../context/RouterContext';

export default function NotFoundPage() {
  const suggestions = FEATURED_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    Boolean
  );

  return (
    <motion.section
      className="not-found-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35 }}
    >
      <div className="not-found-inner">
        <span className="eyebrow">Error 404</span>
        <p className="not-found-code" aria-hidden="true">
          404
        </p>
        <h1>That page has moved or never existed.</h1>
        <p className="not-found-lede">
          The link may be old or mistyped. Head back to the catalog, estimate bulk pricing, or send
          us a message and we&apos;ll point you to the right model.
        </p>

        <div className="not-found-actions">
          <NavLink to="/" className="btn btn-electric">
            <ArrowLeft size={15} /> Back to Home
          </NavLink>
          <NavLink to="/collections" className="btn btn-outline">
            <Search size={15} /> Browse the Catalog
          </NavLink>
          <NavLink to="/contact" className="btn btn-outline">
            Contact the Desk
          </NavLink>
        </div>

        <div className="not-found-suggestions">
          <span className="not-found-suggestions-label">Popular models</span>
          <div className="not-found-product-grid">
            {suggestions.map((product) => (
              <NavLink
                key={product.id}
                to={`/product/${product.id}`}
                className="not-found-product-card"
              >
                <img src={product.image} alt="" loading="lazy" decoding="async" />
                <span>
                  <strong>{product.title}</strong>
                  <small>{product.category}</small>
                </span>
                <ArrowUpRight size={15} />
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
