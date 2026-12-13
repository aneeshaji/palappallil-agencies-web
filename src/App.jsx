import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/palappallilData';
import { RouterProvider, useRouter } from './context/RouterContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function AppShell() {
  const { path, navigate } = useRouter();
  const [shortlistIds, setShortlistIds] = useState([]);
  const [prefillProduct, setPrefillProduct] = useState(null);
  const [prefillTier, setPrefillTier] = useState(null);

  useEffect(() => {
    const base = 'Palappallil Agencies';
    if (path === '/collections') {
      document.title = `Furniture Catalog — ${base}`;
    } else if (path === '/collections/wardrobes') {
      document.title = `Designer Wardrobes — ${base}`;
    } else if (path === '/collections/dining') {
      document.title = `Dining Room Tables — ${base}`;
    } else if (path === '/collections/dressing') {
      document.title = `Designer Dressing Tables — ${base}`;
    } else if (path.startsWith('/product/')) {
      const id = path.replace('/product/', '');
      const prod = PRODUCTS.find((p) => p.id === id);
      document.title = prod ? `${prod.title} — ${base}` : `Product Details — ${base}`;
    } else if (path === '/services' || path === '/bulk-supply') {
      document.title = `Services & Bulk Supply — ${base}`;
    } else if (path === '/about') {
      document.title = `About Us (Est. 2018) — ${base}`;
    } else if (path === '/contact') {
      document.title = `Request Quote & Contact — ${base}`;
    } else {
      document.title = `${base} — Modern Designer Wardrobes, Dining & Dressing Tables | Kerala`;
    }
  }, [path]);

  const handleToggleShortlist = (productId) => {
    setShortlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleRequestProductQuote = (productData) => {
    setPrefillProduct(productData);
    if (!shortlistIds.includes(productData.id)) {
      setShortlistIds((prev) => [...prev, productData.id]);
    }
    navigate('/contact');
  };

  const handleSelectTier = (tier, unitCount, productMix) => {
    setPrefillTier({ ...tier, unitCount, productMix });
    navigate('/contact');
  };

  const renderPage = () => {
    if (path === '/collections') {
      return (
        <CollectionsPage
          key="collections-all"
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
        />
      );
    }

    if (path.startsWith('/collections/')) {
      const categorySlug = path.replace('/collections/', '');
      return (
        <CollectionsPage
          key={`collections-${categorySlug}`}
          categorySlug={categorySlug}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
        />
      );
    }

    if (path.startsWith('/product/')) {
      const productId = path.replace('/product/', '');
      return (
        <ProductDetailPage
          key={`product-${productId}`}
          productId={productId}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onRequestProductQuote={handleRequestProductQuote}
        />
      );
    }

    if (path === '/services' || path === '/bulk-supply') {
      return <ServicesPage key="services" onSelectTier={handleSelectTier} />;
    }

    if (path === '/about') {
      return <AboutPage key="about" />;
    }

    if (path === '/contact') {
      return (
        <ContactPage
          key="contact"
          prefillProduct={prefillProduct}
          prefillTier={prefillTier}
          shortlistIds={shortlistIds}
          onRemoveShortlist={handleToggleShortlist}
        />
      );
    }

    return (
      <HomePage
        key="home"
        onSelectTier={handleSelectTier}
        shortlistIds={shortlistIds}
        onToggleShortlist={handleToggleShortlist}
      />
    );
  };

  return (
    <>
      <Navbar
        shortlistIds={shortlistIds}
        onToggleShortlist={handleToggleShortlist}
      />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={path}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </MotionConfig>
  );
}
