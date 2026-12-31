// Contact details shared by the nav, product modal and Contact page.
// The WhatsApp number is the hotline (0303 8847336) in international format.
export const WHATSAPP_NUMBER = '923038847336';
export const HOTLINE = '0303 8847336';

// The chat assistant's name, everywhere it appears
export const ASSISTANT_NAME = 'Gilzy';

export const whatsappLink = (text, number = WHATSAPP_NUMBER) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Digits only, for tel: links built from display strings like "0345-8432667".
export const telHref = (display) => `tel:${display.replace(/[^\d+]/g, '')}`;
