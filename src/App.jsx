import './App.css'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { HelmetProvider } from './components/SEO'
import ChatAssistant from './components/glz/ChatAssistant'
import { PageScroll, usePageTransition } from './components/glz/usePageTransition'

// Disable browser scroll restoration globally so PageScroll controls it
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
import PrivacyPolicy from './pages/PrivacyPolicy'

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

/* Everything below reads the location that is being shown, which trails the
   address bar by the length of a page transition. */
function Shell({ restore }) {
  const { pathname } = useLocation();
  return (
    <>
      <PageScroll pathname={pathname} restore={restore} />
      <GlobalNavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/about' element={<AboutUs />} />
        <Route path='/team' element={<OurTeam />} />
        <Route path='/contact' element={<ContactUS />} />
        <Route path='/footprint' element={<Footprint />} />
        <Route path='/privacy' element={<PrivacyPolicy />} />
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
      <ChatAssistant />
    </>
  );
}

function TransitioningApp() {
  const { shown, restore } = usePageTransition();
  return (
    <Routes location={shown}>
      <Route path="*" element={<Shell restore={restore} />} />
    </Routes>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <TransitioningApp />
      </BrowserRouter>
    </HelmetProvider>
  )
}
