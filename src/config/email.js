import emailjs from '@emailjs/browser';

// IDs from the EmailJS dashboard. The template uses the field names sent below.
const SERVICE_ID = 'service_8h0t8jg';
const TEMPLATE_ID = 'template_r1myxxz';
const PUBLIC_KEY = '4e2b9TEOJsej1d830';
const TO_EMAIL = '783.muneeb@gmail.com';

export const sendEnquiry = ({ name, email, subject, message }) =>
  emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    { from_name: name, from_email: email, subject, message, to_email: TO_EMAIL },
    PUBLIC_KEY
  );
