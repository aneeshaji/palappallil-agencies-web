import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CursorGlow from './components/CursorGlow';
import QuoteModal from './components/QuoteModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProjectsPage from './pages/ProjectsPage';
import { PrivacyPage, TermsPage } from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import { applyRouteSeo } from './lib/seo';
import { initAnalytics, trackEvent, trackPageView } from './lib/analytics';

const PRODUCT_ORDER_TIERS = {
  'Single Home Order': {
    orderType: 'Retail / Home Purchase',
    quantity: '1 – 4 Units (Home / Single Set)',
  },
  'Bulk Trade (10+ Units)': {
    orderType: 'Bulk / Wholesale Order',
    quantity: '5 – 15 Units',
  },
  'Builder / Showroom (25+ Units)': {
    orderType: 'Builder / Apartment Project',
    quantity: '15 – 40 Units',
  },
};

function tierToOrderType(unitCount) {
  if (unitCount <= 4) return 'Retail / Home Purchase';
  if (unitCount <= 15) return 'Bulk / Wholesale Order';
  if (unitCount <= 40) return 'Builder / Apartment Project';
  return 'Showroom / Dealer Partnership';
}

function tierToQuantity(unitCount) {
  if (unitCount <= 4) return '1 – 4 Units (Home / Single Set)';
  if (unitCount <= 15) return '5 – 15 Units';
  if (unitCount <= 40) return '15 – 40 Units';
  return '40+ Units (Wholesale / Trade)';
}

function AppShell() {
  const { path } = useRouter();
  const [shortlistIds, setShortlistIds] = useState([]);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quotePrefill, setQuotePrefill] = useState(null);

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    applyRouteSeo(path);
    trackPageView(path);
  }, [path]);

  // Capture phone, WhatsApp and catalog clicks from anywhere on the site.
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (href.startsWith('tel:')) {
        trackEvent('call_click', { location: path, phone: href });
      } else if (href.includes('wa.me')) {
        trackEvent('whatsapp_click', { location: path });
      } else if (href.endsWith('.pdf')) {
        trackEvent('catalog_download', { location: path, file: href });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [path]);

  const handleToggleShortlist = (productId) => {
    const adding = !shortlistIds.includes(productId);
    setShortlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
    trackEvent(adding ? 'shortlist_add' : 'shortlist_remove', {
      product_id: productId,
      count: adding ? shortlistIds.length + 1 : shortlistIds.length - 1,
    });
  };

  const handleOpenQuote = (prefill = null, source = 'unknown') => {
    setQuotePrefill(prefill);
    setQuoteOpen(true);
    trackEvent('quote_open', { source });
  };

  const handleRequestProductQuote = (productData) => {
    const tier = PRODUCT_ORDER_TIERS[productData.orderMode] || PRODUCT_ORDER_TIERS['Bulk Trade (10+ Units)'];
    handleOpenQuote(
      {
        productLine: productData.category,
        orderType: tier.orderType,
        quantity: tier.quantity,
        notes: `Requesting quotation for ${productData.title} · ${
          productData.selectedVariant || productData.dimensions
        } · Finish: ${productData.selectedFinish || 'standard'} · ${productData.orderMode}`,
      },
      'product_detail'
    );

    if (!shortlistIds.includes(productData.id)) {
      setShortlistIds((prev) => [...prev, productData.id]);
    }
  };

  const handleSelectTier = (tier, unitCount, productMix) => {
    handleOpenQuote(
      {
        orderType: tierToOrderType(unitCount),
        quantity: tierToQuantity(unitCount),
        productLine: productMix,
        notes: `Bulk estimator: ${unitCount} units · ${tier.title} · Dispatch ${tier.dispatch}.`,
      },
      'bulk_tier'
    );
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

    if (path === '/projects') {
      return <ProjectsPage key="projects" onOpenQuote={handleOpenQuote} />;
    }

    if (path === '/about') {
      return <AboutPage key="about" />;
    }

    if (path === '/contact') {
      return (
        <ContactPage
          key="contact"
          shortlistIds={shortlistIds}
          onRemoveShortlist={handleToggleShortlist}
        />
      );
    }

    if (path === '/privacy') {
      return <PrivacyPage key="privacy" />;
    }

    if (path === '/terms') {
      return <TermsPage key="terms" />;
    }

    if (path === '/') {
      return (
        <HomePage
          key="home"
          onOpenQuote={handleOpenQuote}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
        />
      );
    }

    return <NotFoundPage key="not-found" />;
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <CursorGlow />
      <Navbar
        shortlistIds={shortlistIds}
        onToggleShortlist={handleToggleShortlist}
        onOpenQuote={handleOpenQuote}
      />
      <main id="main-content">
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
      <FloatingWhatsApp />
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        prefill={quotePrefill}
        shortlistIds={shortlistIds}
        onToggleShortlist={handleToggleShortlist}
      />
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
