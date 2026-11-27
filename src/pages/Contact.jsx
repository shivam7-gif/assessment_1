import { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Contact.css';

// TODO: Update official ASVA INDIA LLP contact details before launch.
const CONTACT = {
  salesEmail: 'sales@asvaindia.com',
  supportEmail: 'support@asvaindia.com',
  hours: 'Mon – Sat, 9:30 AM – 6:30 PM',
  phone: '',
  whatsapp: '919999999999',
  address: '',
  mapsUrl: ''
};

const FAQS = [
  {
    q: 'How do I book kitchen chimney installation?',
    a: 'TODO: Add official installation booking process and contact instructions.'
  },
  {
    q: 'What details are needed for warranty or service support?',
    a: 'TODO: Add official warranty terms and required purchase documentation.'
  },
  {
    q: 'How do I choose between 60 cm, 75 cm, and 90 cm sizes?',
    a: 'TODO: Add sizing guidance matching cooktop width.'
  },
  {
    q: 'How can dealers partner with ASVA INDIA LLP?',
    a: 'TODO: Add dealership onboarding steps and regional contact details.'
  }
];

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  enquiryType: 'Product enquiry',
  message: ''
};

function FadeSection({ className = '', children, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`contact-fade${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.message.trim().length < 10) next.message = 'Message must be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitForm = data => {
    const text = [
      'ASVA INDIA LLP — Contact Enquiry',
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : '',
      `Enquiry Type: ${data.enquiryType}`,
      `Message: ${data.message.trim()}`
    ]
      .filter(Boolean)
      .join('\n');

    // TODO: Replace WhatsApp redirect with an email service or backend API call when ready.
    const number = CONTACT.whatsapp || '919999999999';
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    submitForm(form);
    setSubmitting(false);
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="contact-page">
      <header className="navbar-main">
        <Navbar />
      </header>

      <main className="contact-main">
        <FadeSection className="contact-hero" aria-label="Contact ASVA INDIA LLP">
          <span className="contact-label">CONTACT</span>
          <h1 className="contact-title">Contact ASVA INDIA LLP</h1>
          <p className="contact-subtitle">
            Reach out for kitchen chimney specifications, dealer inquiries, or installation and service support.
          </p>
        </FadeSection>

        <FadeSection className="contact-grid" aria-label="Contact Details">
          <article className="contact-card">
            <h2>Sales &amp; Dealership</h2>
            <p>Partner with ASVA INDIA LLP for modular kitchen showrooms and wholesale inquiries.</p>
            <div className="contact-card__rows">
              {CONTACT.salesEmail && (
                <a href={`mailto:${CONTACT.salesEmail}`} className="contact-card__link">
                  {CONTACT.salesEmail}
                </a>
              )}
              {CONTACT.phone && (
                <a href={`tel:${CONTACT.phone}`} className="contact-card__link">
                  {CONTACT.phone}
                </a>
              )}
              {CONTACT.whatsapp && (
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card__link"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </article>

          <article className="contact-card">
            <h2>Customer Support</h2>
            <p>Pan-India installation guidance, filterless maintenance, and warranty assistance.</p>
            <div className="contact-card__rows">
              {CONTACT.supportEmail && (
                <a href={`mailto:${CONTACT.supportEmail}`} className="contact-card__link">
                  {CONTACT.supportEmail}
                </a>
              )}
              {CONTACT.phone && (
                <a href={`tel:${CONTACT.phone}`} className="contact-card__link">
                  {CONTACT.phone}
                </a>
              )}
              {CONTACT.whatsapp && (
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card__link"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </article>

          <article className="contact-card">
            <h2>Head Office</h2>
            <p>ASVA INDIA LLP — Kitchen Chimneys &amp; Home Appliances Division.</p>
            <div className="contact-card__rows">
              {CONTACT.hours && <span className="contact-card__meta">{CONTACT.hours}</span>}
              {CONTACT.address && <span className="contact-card__meta">{CONTACT.address}</span>}
              {CONTACT.address && CONTACT.mapsUrl && (
                <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="contact-card__link">
                  Get directions
                </a>
              )}
            </div>
          </article>
        </FadeSection>

        <FadeSection className="contact-form-section" aria-label="Send a message">
          <div className="contact-form-section__intro">
            <h2>Send us a message</h2>
            <p>Share your model code, kitchen size, or enquiry details and our team will assist you.</p>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <p>Thanks, we&apos;ll get back to you</p>
                <button type="button" className="contact-reset" onClick={() => setSubmitted(false)}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-field">
                  <label htmlFor="contact-name">Full name</label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.fullName}
                    onChange={e => updateField('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && <span className="contact-error">{errors.fullName}</span>}
                </div>

                <div className="contact-field-row">
                  <div className="contact-field">
                    <label htmlFor="contact-phone">Phone</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={form.phone}
                      onChange={e => updateField('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone && <span className="contact-error">{errors.phone}</span>}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Email (optional)</label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={e => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="contact-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-type">Enquiry type</label>
                  <select
                    id="contact-type"
                    value={form.enquiryType}
                    onChange={e => updateField('enquiryType', e.target.value)}
                  >
                    <option value="Product enquiry">Product enquiry</option>
                    <option value="Dealer enquiry">Dealer enquiry</option>
                    <option value="Service and support">Service and support</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={e => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="contact-error">{errors.message}</span>}
                </div>

                <button type="submit" className="contact-submit" disabled={submitting}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </FadeSection>

        <p className="contact-service-note">
          For installation or warranty support, keep your model code and purchase date ready.
        </p>

        <FadeSection className="contact-faq" aria-label="Frequently Asked Questions">
          {FAQS.map(item => (
            <details key={item.q} className="contact-faq__item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </FadeSection>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;
