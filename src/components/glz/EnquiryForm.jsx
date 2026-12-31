import { useRef, useState } from 'react';
import { trackEnquiry } from '../../config/analytics';
import { sendEnquiry } from '../../config/email';

const FIELDS = [
  { name: 'name', type: 'text', autoComplete: 'name' },
  { name: 'email', type: 'email', autoComplete: 'email' },
  { name: 'subject', type: 'text' },
  { name: 'message', type: 'textarea' },
];

const EMPTY = { name: '', email: '', subject: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.email.trim()) errors.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Email is invalid';
  if (!form.subject.trim()) errors.subject = 'Subject is required';
  if (!form.message.trim()) errors.message = 'Message is required';
  return errors;
}

/* The one enquiry form, used on Home and Contact. `labels` keeps each page's
   own wording. */
export default function EnquiryForm({ labels, idPrefix, initialSubject = '', twoColumn = false }) {
  const [form, setForm] = useState({ ...EMPTY, subject: initialSubject });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const formRef = useRef(null);

  const handleChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (status === 'success') setStatus('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(form);
    setErrors(found);
    const firstBad = FIELDS.find(({ name }) => found[name]);
    if (firstBad) {
      formRef.current.elements[firstBad.name].focus();
      return;
    }
    setStatus('sending');
    try {
      await sendEnquiry(form);
      trackEnquiry();
      setForm(EMPTY);
      setStatus('success');
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={`glz-form${twoColumn ? ' glz-form--two' : ''}`}>
      {FIELDS.map(({ name, type, autoComplete }) => {
        const Field = type === 'textarea' ? 'textarea' : 'input';
        const id = `${idPrefix}-${name}`;
        const error = errors[name];
        return (
          <div key={name} className={`glz-field glz-field--${name}`}>
            <label htmlFor={id} className="glz-field__label">{labels[name]}</label>
            <Field
              id={id}
              name={name}
              type={type === 'textarea' ? undefined : type}
              rows={type === 'textarea' ? 5 : undefined}
              autoComplete={autoComplete}
              className={`glz-input${error ? ' glz-input--error' : ''}`}
              value={form[name]}
              onChange={handleChange}
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-error` : undefined}
            />
            {error && <span id={`${id}-error`} className="glz-field__error">{error}</span>}
          </div>
        );
      })}

      <button type="submit" className="glz-btn glz-btn--primary glz-form__submit" aria-disabled={status === 'sending'}>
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
  );
}
