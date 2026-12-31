// Google Analytics 4: the Measurement ID from analytics.google.com. Empty it to
// turn Analytics off. Only the real site counts, not localhost or preview copies.
const MEASUREMENT_ID = 'G-J46X6EWT73';
const LIVE_HOSTS = ['greenlandzone.com', 'www.greenlandzone.com'];

export function startAnalytics() {
  if (!MEASUREMENT_ID || !LIVE_HOSTS.includes(window.location.hostname)) return;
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
