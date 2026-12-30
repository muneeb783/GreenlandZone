import './App.css'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { HelmetProvider } from './components/SEO'

// Disable browser scroll restoration globally so ScrollToTop controls it
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}
import GlobalNavBar from './components/GlobalNavBar'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Footer from './pages/Footer'
import ContactUS from './pages/ContactUs'
import ProductsLanding from './pages/ProductsLanding'
import Mechanization from './pages/Mechanization'
import CowComfort from './pages/CowComfort'
import Feed from "./pages/FeedAdditives"
import PoultryProducts from './pages/PoultryProducts'
import OurTeam from './pages/OurTeam'
import Footprint from './pages/Footprint'
import NotFound from './pages/NotFound'

// Old product pages; every product on them now lives on one of the three ranges.
const LEGACY_REDIRECTS = {
  '/products/dairy': '/products/cowcomfort',
  '/products/parts': '/products/cowcomfort',
  '/products/forage': '/products/mechanization',
  '/products/milking': '/products/mechanization',
  '/products/hygiene': '/products/cowcomfort',
  '/products/teat': '/products/cowcomfort',
  '/products/monitoring': '/products/cowcomfort',
}

// ScrollToTop component to handle page navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 'instant': the smooth scrolling in index.css is for anchors, not page changes
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <GlobalNavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/about' element={<AboutUs />} />
          <Route path='/team' element={<OurTeam />} />
          <Route path='/contact' element={<ContactUS />} />
          <Route path='/footprint' element={<Footprint />} />
          <Route path="/products" element={<ProductsLanding />} />
          {/* New consolidated product pages */}
          <Route path="/products/mechanization" element={<Mechanization />} />
          <Route path="/products/cowcomfort" element={<CowComfort />} />
          <Route path='/products/feed' element={<Feed />} />
          <Route path='/products/poultry' element={<PoultryProducts />} />
          {Object.entries(LEGACY_REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </HelmetProvider>
  )
}
