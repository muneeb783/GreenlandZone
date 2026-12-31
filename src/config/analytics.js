// Google Analytics 4. Paste the Measurement ID (G-...) from analytics.google.com
// here. While it is empty, nothing loads. It also stays off on localhost, so
// your own testing is not counted.
const MEASUREMENT_ID = '';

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
