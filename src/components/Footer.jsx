import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

// TODO: Replace with official ASVA INDIA LLP WhatsApp business number (country code + number, no +)
const WHATSAPP_NUMBER = '919999999999';

function Footer() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }
    if (message.trim().length < 5) {
      setError('Please enter a short message.');
      return;
    }
    setError('');
    const text = [
      'ASVA INDIA LLP — Footer Enquiry',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Message: ${message.trim()}`
    ].join('\n');
    // TODO: Replace WhatsApp redirect with backend email/CRM API call when ready.
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <footer className="asva-footer">
      <div className="asva-footer__inner">
        <div className="asva-footer__brand">
          <div className="asva-footer__logo">ASVA INDIA LLP</div>
          <p className="asva-footer__tagline">
            Precision-engineered kitchen chimneys crafted for Indian cooking. From high-efficiency BLDC motors to
            filterless motion-sensor hoods and dual-baffle systems, ASVA delivers quiet, smoke-free performance.
          </p>
          <p className="asva-footer__meta">
            Sizes: 60 cm • 75 cm • 90 cm &nbsp;|&nbsp; Suction up to 1800 m³/h
          </p>
        </div>

        <div className="asva-footer__col">
          <h3 className="asva-footer__heading">Products</h3>
          <ul className="asva-footer__list">
            <li>
              <Link to="/products/asva-crv-02">ASVA Curve 2 (ASVA-CRV-02)</Link>
            </li>
            <li>
              <Link to="/products/asva-pyr-01">ASVA Pyramid 1 (ASVA-PYR-01)</Link>
            </li>
            <li>
              <Link to="/products/asva-bldc-crv1">ASVA BLDC Curve 1 (ASVA-BLDC-CRV1)</Link>
            </li>
            <li>
              <Link to="/products/asva-isl-01">ASVA Island Hood 1 (ASVA-ISL-01)</Link>
            </li>
            <li>
              <Link to="/products/asva-slt-01">ASVA Slant Pro 1 (ASVA-SLT-01)</Link>
            </li>
            <li>
              <Link to="/products/asva-bldc-pyr2">ASVA BLDC Pyramid 2 (ASVA-BLDC-PYR2)</Link>
            </li>
          </ul>
        </div>

        <div className="asva-footer__col">
          <h3 className="asva-footer__heading">Company</h3>
          <ul className="asva-footer__list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About ASVA INDIA LLP</Link>
            </li>
            <li>
              <Link to="/products">All Chimneys</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        <div className="asva-footer__col">
          <h3 className="asva-footer__heading">Quick Contact</h3>
          {sent ? (
            <div className="asva-footer__sent">
              <p>Thanks, we&apos;ll get back to you.</p>
              <button type="button" onClick={() => setSent(false)}>
                Send another
              </button>
            </div>
          ) : (
            <form className="asva-footer__form" onSubmit={handleSubmit} noValidate>
              <input
                type="text"
                placeholder="Full name"
                aria-label="Full name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="10-digit phone"
                aria-label="Phone number"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
              <input
                type="text"
                placeholder="Message or model code"
                aria-label="Message"
                value={message}
                onChange={e => setMessage(e.target.value)}
              />
              {error && <span className="asva-footer__error">{error}</span>}
              <button type="submit">Send Enquiry</button>
            </form>
          )}
        </div>
      </div>

      <div className="asva-footer__bottom">
        <span>© {new Date().getFullYear()} ASVA INDIA LLP. All rights reserved.</span>
        <span>Engineered for Modern Indian Kitchens</span>
      </div>
    </footer>
  );
}

export default Footer;
