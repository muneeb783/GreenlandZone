// Contact details shared by the nav, product modal and Contact page.
// TODO(owner): confirm the WhatsApp number. This defaults to the hotline
// listed on the Contact page (0303 8847336) in international format.
export const WHATSAPP_NUMBER = '923038847336';

export const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Digits only, for tel: links built from display strings like "0345-8432667".
export const telHref = (display) => `tel:${display.replace(/[^\d+]/g, '')}`;
