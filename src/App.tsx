import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ServicesPage } from './pages/ServicesPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { ProductCenterPage } from './pages/ProductCenterPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProcurementCartPage } from './pages/ProcurementCartPage';
import { SuppressionSystemsPage } from './pages/SuppressionSystemsPage';
import { AMCServicesPage } from './pages/AMCServicesPage';
import { RiskConsultancyPage } from './pages/RiskConsultancyPage';
import { WhatsAppModal } from './components/WhatsAppModal';
import { QuoteModal } from './components/QuoteModal';
import { SpecSheetsModal } from './components/SpecSheetsModal';
import { PrivacyModal } from './components/PrivacyModal';
import { PRODUCTS, INITIAL_CART, CATEGORY_LABELS } from './data/mockData';
import { PageId, Product, CartItem, TechnicalCategory } from './types';
import { CheckCircle2, MessageSquare, Mail, X } from 'lucide-react';

const SITE_NAME = 'Commercial Fire Services';

const PAGE_SEO: Record<Exclude<PageId, 'product-detail' | 'cart'>, { title: string; description: string }> = {
  home: {
    title: 'Commercial Fire Services | Industrial Fire Protection & Safety Solutions in Pakistan',
    description:
      'CFS Karachi supplies certified fire extinguishers (DCP, CO2, Halotron, AFFF), fire alarm systems, FM-200 & CO2 suppression, hydrants, hoses and AMC refill services across Pakistan. NFPA & Civil Defence compliant.',
  },
  about: {
    title: 'About Us | Commercial Fire Services',
    description:
      'Learn about Commercial Fire Services, a Karachi-based fire protection company delivering compliant equipment, installations and annual maintenance contracts nationwide.',
  },
  shop: {
    title: 'Product Centre | Fire Safety Equipment for Sale in Pakistan',
    description:
      'Browse our product centre: fire extinguishers, alarm systems, suppression systems, hydrant infrastructure, hoses and more. Request an official quotation for certified fire safety equipment.',
  },
  services: {
    title: 'Services | Fire Fighting, AMC, Suppression & Consultancy | Commercial Fire Services',
    description:
      'Fire extinguisher supply and refill, FM-200/CO2 suppression, hydrant testing, annual maintenance contracts and fire risk consultancy across Pakistan.',
  },
  faq: {
    title: 'FAQ | Commercial Fire Services',
    description:
      'Answers to common questions about fire extinguishers, refills, NFPA/Civil Defence compliance, surveys and fire protection services.',
  },
  contact: {
    title: 'Contact Us | Commercial Fire Services, Karachi',
    description:
      'Shop #92, Iqbal Colony, Rabia Manzil, Near Teen Hatti, Karachi. Call, WhatsApp or email us for quotations, refills and emergency support.',
  },
  suppression: {
    title: 'FM-200, CO2 & Fire Suppression Systems | Commercial Fire Services',
    description:
      'Engineered FM-200 and CO2 suppression systems for server rooms, industrial plants and commercial facilities. Design, supply and installation.',
  },
  amc: {
    title: 'Annual Maintenance Contract (AMC) | Commercial Fire Services',
    description:
      'Get your fire extinguishers inspected, refilled and certified annually with a Commercial Fire Services AMC, including hydro testing options.',
  },
  risk: {
    title: 'Fire Risk Consultancy & Life Safety Audit | Commercial Fire Services',
    description:
      'NFPA-aligned fire risk assessments, site surveys and life-safety compliance audits for factories and facilities across Pakistan.',
  },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [shopCategory, setShopCategory] = useState<TechnicalCategory>('all');

  // Modals state
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const [whatsAppMsg, setWhatsAppMsg] = useState('');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState<Product | null>(null);
  const [quoteItems, setQuoteItems] = useState<
    { title: string; qty: number }[] | undefined
  >(undefined);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [quoteChannelOpen, setQuoteChannelOpen] = useState(false);
  const [channelProduct, setChannelProduct] = useState<Product | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // SEO: keep document title + meta description in sync with the active page
  useEffect(() => {
    document.title =
      currentPage === 'product-detail'
        ? `${selectedProduct.name}${selectedProduct.capacity ? ` (${selectedProduct.capacity})` : ''} | ${SITE_NAME}`
        : currentPage === 'cart'
        ? `Quotation List | ${SITE_NAME}`
        : PAGE_SEO[currentPage].title;

    const metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    const description =
      currentPage === 'product-detail'
        ? selectedProduct.description ||
          `${selectedProduct.name} ${selectedProduct.subtitle} — ${SITE_NAME} Karachi. Request an official quotation.`
        : currentPage === 'cart'
        ? 'Review your quotation list of fire safety equipment and request a formal quotation.'
        : PAGE_SEO[currentPage].description;

    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
  }, [currentPage, selectedProduct, cart]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleOpenWhatsApp = (customMsg?: string) => {
    setWhatsAppMsg(
      customMsg ||
        'Hello Commercial Fire Services, I would like to request an official quotation for industrial fire protection equipment.'
    );
    setWhatsAppOpen(true);
  };

  const handleEmergencyCall = () => {
    window.location.href = 'tel:+923009272585';
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.productId === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        const newItem: CartItem = {
          id: `cart-${Date.now()}`,
          productId: product.id,
          product,
          quantity,
        };
        return [...prevCart, newItem];
      }
    });
    showToast(`Added ${quantity}x ${product.name} to Quotation List`);
  };

  const handleUpdateQuantity = (id: string, newQty: number) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast('Item removed from cart');
  };

  const handleRequestQuote = (product: Product) => {
    setQuoteProduct(product);
    setQuoteItems(undefined);
    setChannelProduct(product);
    setQuoteChannelOpen(true);
  };

  const handleRequestCartRFQ = (
    items: { title: string; qty: number }[]
  ) => {
    setQuoteProduct(null);
    setQuoteItems(items);
    setQuoteOpen(true);
  };

  const handleQuoteByWhatsApp = (product: Product) => {
    setQuoteChannelOpen(false);
    handleOpenWhatsApp(
      `Hello, I would like to request a quotation for ${product.name}${
        product.capacity ? ` (${product.capacity})` : ''
      }. Please share pricing and availability.`
    );
  };

  const handleQuoteByEmail = (product: Product) => {
    const subject = encodeURIComponent(
      `Quotation Request - ${product.name}${
        product.capacity ? ` (${product.capacity})` : ''
      }`
    );
    const body = encodeURIComponent(
      `Hello Commercial Fire Services,\n\nI would like to request a quotation for ${product.name}${
        product.capacity ? ` (${product.capacity})` : ''
      }.\n\nPlease share pricing and availability.\n\nRegards,`
    );
    window.location.href = `mailto:commercialfireservices@gmail.com?subject=${subject}&body=${body}`;
    setQuoteChannelOpen(false);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-slate-100 selection:bg-red-700 selection:text-white">
      {/* Toast banner */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 bg-[#0e192f] border border-emerald-500/80 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center space-x-2 text-xs font-mono-code animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* Main Page Routing */}
      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenSpecs={() => setSpecsOpen(true)}
            onEmergencyCall={handleEmergencyCall}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentPage === 'about' && (
          <AboutUsPage
            onNavigate={handleNavigate}
            onOpenWhatsApp={handleOpenWhatsApp}
            onOpenSpecs={() => setSpecsOpen(true)}
          />
        )}

        {currentPage === 'shop' && (
          <ProductCenterPage
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            onRequestQuote={handleRequestQuote}
            onOpenWhatsApp={handleOpenWhatsApp}
            onNavigatePage={handleNavigate}
            onOpenSpecs={() => setSpecsOpen(true)}
            onEmergencyCall={handleEmergencyCall}
            searchFilter=""
            activeCategory={shopCategory}
            onCategoryChange={setShopCategory}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigatePage={handleNavigate}
            onOpenSpecs={() => setSpecsOpen(true)}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentPage === 'faq' && (
          <FAQPage
            onNavigate={handleNavigate}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenWhatsApp={handleOpenWhatsApp}
            onEmergencyCall={handleEmergencyCall}
          />
        )}

        {currentPage === 'product-detail' && (
          <ProductDetailPage
            product={selectedProduct}
            onBack={() => handleNavigate('shop')}
            backLabel={CATEGORY_LABELS[shopCategory] || 'Catalogue'}
            onAddToCart={handleAddToCart}
            onRequestQuote={handleRequestQuote}
            onOpenWhatsApp={handleOpenWhatsApp}
            onOpenSpecs={() => setSpecsOpen(true)}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'cart' && (
          <ProcurementCartPage
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onRequestRFQ={handleRequestCartRFQ}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'suppression' && (
          <SuppressionSystemsPage
            onNavigatePage={handleNavigate}
            onOpenSpecs={() => setSpecsOpen(true)}
            onOpenWhatsApp={handleOpenWhatsApp}
            onRequestSurvey={() => handleNavigate('risk')}
          />
        )}

        {currentPage === 'amc' && (
          <AMCServicesPage
            onOpenSpecs={() => setSpecsOpen(true)}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}

        {currentPage === 'risk' && (
          <RiskConsultancyPage
            onNavigatePage={handleNavigate}
            onOpenSpecs={() => setSpecsOpen(true)}
            onEmergencyCall={handleEmergencyCall}
            onOpenWhatsApp={handleOpenWhatsApp}
          />
        )}
      </div>

      {/* Footer */}
      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenSpecs={() => setSpecsOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Global Modals */}
      <WhatsAppModal
        isOpen={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        initialMessage={whatsAppMsg}
      />

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        product={quoteProduct}
        itemsSummary={quoteItems}
      />

      {quoteChannelOpen && channelProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#0c1322] border border-slate-700/90 rounded-xl max-w-md w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setQuoteChannelOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-4 pr-8">
              <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-tech font-bold text-white uppercase tracking-wider">
                  Request Quotation
                </h3>
                <p className="text-xs text-slate-400 font-mono-code">
                  Choose how you'd like to inquire
                </p>
              </div>
            </div>

            <div className="bg-[#121212] p-3 rounded border border-slate-800 mb-4">
              <p className="font-tech font-bold text-white text-sm">{channelProduct.name}</p>
              <p className="text-[11px] text-slate-400 font-mono-code mt-0.5">
                {channelProduct.subtitle}
                {channelProduct.capacity ? ` | ${channelProduct.capacity}` : ''}
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handleQuoteByWhatsApp(channelProduct)}
                className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg font-tech font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-lg"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Inquire via WhatsApp</span>
              </button>

              <button
                onClick={() => handleQuoteByEmail(channelProduct)}
                className="w-full py-3 px-4 bg-[#121212] hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg font-tech font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Inquire via Email</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <SpecSheetsModal
        isOpen={specsOpen}
        onClose={() => setSpecsOpen(false)}
      />

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
