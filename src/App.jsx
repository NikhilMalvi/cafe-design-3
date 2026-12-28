import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ToastBanner from './components/ToastBanner';
import FlyingBeanLayer from './components/FlyingBeanLayer';
import PageTransition from './components/PageTransition';
import SmoothScroll from './components/SmoothScroll';
import { ScrollProgressBar } from './components/MotionPrimitives';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import RoasteryPage from './pages/RoasteryPage';
import GalleryPage from './pages/GalleryPage';
import EventsPage from './pages/EventsPage';
import StoryPage from './pages/StoryPage';
import BrewGuidePage from './pages/BrewGuidePage';
import FaqPage from './pages/FaqPage';
import VisitPage from './pages/VisitPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/menu" element={<PageTransition><MenuPage /></PageTransition>} />
        <Route path="/roastery" element={<PageTransition><RoasteryPage /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><GalleryPage /></PageTransition>} />
        <Route path="/events" element={<PageTransition><EventsPage /></PageTransition>} />
        <Route path="/story" element={<PageTransition><StoryPage /></PageTransition>} />
        <Route path="/brew-guide" element={<PageTransition><BrewGuidePage /></PageTransition>} />
        <Route path="/faq" element={<PageTransition><FaqPage /></PageTransition>} />
        <Route path="/visit" element={<PageTransition><VisitPage /></PageTransition>} />
        <Route path="*" element={<PageTransition><HomePage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CartProvider>
          <BrowserRouter>
            <SmoothScroll>
              <div className="min-h-screen flex flex-col bg-cream text-espresso">
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-espresso focus:text-cream focus:text-sm focus:font-medium"
                >
                  Skip to main content
                </a>
                <ScrollProgressBar />
                <Navbar />
                <main id="main-content" className="flex-1">
                  <AnimatedRoutes />
                </main>
                <Footer />
                <CartDrawer />
                <ToastBanner />
                <FlyingBeanLayer />
              </div>
            </SmoothScroll>
          </BrowserRouter>
        </CartProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
