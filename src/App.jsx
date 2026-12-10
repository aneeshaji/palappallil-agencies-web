import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';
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
        <AnimatePresence mode="wait">{renderPage()}</AnimatePresence>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
