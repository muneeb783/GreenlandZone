// Google Analytics 4: the Measurement ID from analytics.google.com. Empty it to
// turn Analytics off. It stays off on localhost, so local testing is not counted.
const MEASUREMENT_ID = 'G-J46X6EWT73';

export function startAnalytics() {
  if (!MEASUREMENT_ID || !import.meta.env.PROD || window.location.hostname === 'localhost') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments); // gtag.js needs the arguments object, not an array
  };
  window.gtag('js', new Date());
  // GA4 follows page changes, outbound clicks (WhatsApp) and PDF downloads by itself
  window.gtag('config', MEASUREMENT_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

// Counts a sent enquiry. Never pass the visitor's details: Google forbids it.
export const trackEnquiry = () => window.gtag?.('event', 'generate_lead', { method: 'enquiry_form' });
