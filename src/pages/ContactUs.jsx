import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { Factory, MapPin, MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { SEO, siteUrl } from '../components/SEO';
import { Eyebrow, SectionHeader } from '../components/glz/ui';
import { telHref, whatsappLink } from '../config/site';

const greetings = ["Let's talk.", "Get in touch.", "Contact us."];

export default function ContactUs() {
  const [searchParams] = useSearchParams();
  // "Enquire about this product" links here with ?subject=<product name>
  const [form, setForm] = useState({ name: '', email: '', subject: searchParams.get('subject') || '', message: '' });
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});
  const [openFaq, setOpenFaq] = useState(0);
  const [currentGreeting, setCurrentGreeting] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGreeting(i => (i + 1) % greetings.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const infoCards = [
    {
      icon: Phone,
      label: 'Call Us',
      lines: ['Landline: 042-3644228267', 'Hotline: 0303 8847336']
    },
    {
      icon: MapPin,
      label: 'Head Office',
      lines: ['Ghaznavi Block Plot #29, Bahria Town Lahore', 'Phone: 0345-8432667']
    },
    {
      icon: Factory,
      label: 'Site Office',
      lines: ['2km Okara Toll Plaza, GT Road, Sahiwal', 'Phone: 0300 9692667']
    }
  ];

  const faqData = [
    {
      question: "What types of dairy equipment do you offer?",
      answer: "We offer a comprehensive range of dairy farming operation management solutions including farm environment, animal performance, and feeding efficiency enhancers. We provide cooling systems, milking parlors, feeding equipment, and hygiene products to enhance farm productivity and animal welfare."
    },
    {
      question: "Do you provide installation and support?",
      answer: "Yes, we provide full installation services for all dairy operation equipment. Our team also offers ongoing technical support and periodic maintenance to ensure your mechanization meets excellence always."
    },
    {
      question: "Can I get a customized solution for my farm?",
      answer: "Absolutely. We specialize in creating tailored solutions that fit the unique needs and scale of your dairy farm. Contact us for a free consultation and quote."
    }
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setStatus('sending');
    try {
      await emailjs.send(
        'service_8h0t8jg',
        'YOUR_TEMPLATE_ID',
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          to_email: '783.muneeb@gmail.com',
        },
        '4e2b9TEOJsej1d830'
      );
      setForm({ name: '', email: '', subject: '', message: '' });
      setStatus('success');
      setTimeout(() => setStatus(''), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setTimeout(() => setStatus(''), 5000);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text' },
    { name: 'email', label: 'Email Address', type: 'email' },
    { name: 'subject', label: 'Subject', type: 'text' },
    { name: 'message', label: 'Your Message', type: 'textarea' },
  ];

  // Phone lines ("Landline: 042-…") become tap-to-call links; addresses stay text.
  const renderLine = (line, i) => {
    const isPhone = /\d{4}/.test(line) && /(Landline|Hotline|Phone)/.test(line);
    const cls = `glz-info__line${i > 0 ? ' glz-info__line--muted' : ''}`;
    return isPhone
      ? <a key={i} className={cls} href={telHref(line.split(':')[1])}>{line}</a>
      : <span key={i} className={cls}>{line}</span>;
  };

  const nextGreetings = [1, 2].map(o => greetings[(currentGreeting + o) % greetings.length]);

  return (
    <div className="glz-page">
      <SEO
        title="Contact Us - Get in Touch"
        description="Contact Greenland Zone for dairy farming solutions, equipment inquiries, and farm consultancy. Visit our head office in Bahria Town Lahore or site office in Sahiwal."
        keywords="contact Greenland Zone, dairy farming inquiry, farm consultation, dairy equipment support, Pakistan dairy solutions"
        url={siteUrl + '/contact'}
      />


      <section className="glz-contact-split" data-navbar-theme="light">
        <div className="glz-brand-panel">
          <Eyebrow dark>Contact Us</Eyebrow>
          <h1 className="glz-greeting">
            <span className="glz-display glz-greeting__current" key={currentGreeting}>{greetings[currentGreeting]}</span>
            <span className="glz-greeting__next" style={{ opacity: 0.55 }} aria-hidden="true">{nextGreetings[0]}</span>
            <span className="glz-greeting__next" style={{ opacity: 0.3 }} aria-hidden="true">{nextGreetings[1]}</span>
          </h1>
          <p className="glz-lead" style={{ color: 'rgba(255,255,255,0.8)' }}>
            From Grass to Glass — we're with you every step of the way.
          </p>
          <ul className="glz-info-list">
            {infoCards.map((card) => {
              const IconComponent = card.icon;
              const { label, lines } = card;
              return (
              <li key={label} className="glz-info">
                <span className="glz-icon-tile glz-icon-tile--sm glz-icon-tile--solid"><IconComponent size={20} /></span>
                <div>
                  <span className="glz-info__label">{label}</span>
                  {lines.map(renderLine)}
                </div>
              </li>
              );
            })}
          </ul>
          <div>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="glz-btn glz-btn--ondark">
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
          <div className="glz-brand-panel__rule" />
          <p className="glz-caption" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Bahria Town Lahore &bull; GT Road Sahiwal &bull; Pakistan
          </p>
        </div>

        <div className="glz-form-panel">
          <div>
            <h2 className="glz-h2">Send a message</h2>
            <p className="glz-body" style={{ color: 'var(--glz-ink-500)', marginTop: 8 }}>We respond within 24 hours on business days.</p>
          </div>
          <form onSubmit={handleSubmit} noValidate className="glz-form">
            {fields.map(({ name, label, type }) => {
              const Field = type === 'textarea' ? 'textarea' : 'input';
              return (
                <div key={name} className="glz-field">
                  <label htmlFor={`cu-${name}`} className="glz-field__label">{label}</label>
                  <Field
                    id={`cu-${name}`}
                    name={name}
                    type={type === 'textarea' ? undefined : type}
                    rows={type === 'textarea' ? 5 : undefined}
                    className={`glz-input${errors[name] ? ' glz-input--error' : ''}`}
                    value={form[name]}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `cu-${name}-error` : undefined}
                  />
                  {errors[name] && <span id={`cu-${name}-error`} className="glz-field__error">{errors[name]}</span>}
                </div>
              );
            })}

            <button type="submit" className="glz-btn glz-btn--primary glz-btn--block" disabled={status === 'sending'}>
              {status === 'sending' ? (
                <>
                  <span className="glz-spinner" />
                  Sending…
                </>
              ) : 'Send Message'}
            </button>

            {status === 'success' && (
              <div className="glz-status glz-status--success" role="status">
                ✓ Message sent — we'll be in touch soon.
              </div>
            )}
            {status === 'error' && (
              <div className="glz-status glz-status--error" role="alert">
                Something went wrong. Please try again.
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="glz-section glz-section--surface" data-navbar-theme="light">
        <div className="glz-container">
          <SectionHeader eyebrow="Our Location" title="Head Office" subtitle="Ghaznavi Block, Bahria Town Lahore" align="left" />
          <div className="glz-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d529.8259672753991!2d74.17129288585336!3d31.35335800649205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391855b693a67967%3A0xfe5faf5691431764!2sGREENLAND%20ZONE%20HEAD%20OFFICE!5e0!3m2!1sen!2sus!4v1769966478921!5m2!1sen!2sus"
              loading="lazy"
              title="Head Office Location"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <section className="glz-section glz-section--cream" data-navbar-theme="light">
        <div className="glz-container glz-faq-layout">
          <SectionHeader eyebrow="Common Questions" title="Frequently Asked" align="left" />
          <div className="glz-faq">
            {faqData.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.question} className={`glz-faq__item${open ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="glz-faq__btn"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-${i}`}
                  >
                    <span className="glz-faq__num">0{i + 1}</span>
                    <span className="glz-faq__q">{faq.question}</span>
                    <span className="glz-faq__toggle" aria-hidden="true">{open ? <Minus size={18} /> : <Plus size={18} />}</span>
                  </button>
                  {open && (
                    <div id={`faq-${i}`} className="glz-faq__answer">
                      <p className="glz-body">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
