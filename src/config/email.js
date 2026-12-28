import emailjs from '@emailjs/browser';

// TODO(owner): replace YOUR_TEMPLATE_ID with the template ID from the EmailJS
// dashboard. Until then every enquiry form shows its "Something went wrong" message.
const SERVICE_ID = 'service_8h0t8jg';
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const PUBLIC_KEY = '4e2b9TEOJsej1d830';
const TO_EMAIL = '783.muneeb@gmail.com';

export const sendEnquiry = ({ name, email, subject, message }) =>
  emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    { from_name: name, from_email: email, subject, message, to_email: TO_EMAIL },
    PUBLIC_KEY
  );
