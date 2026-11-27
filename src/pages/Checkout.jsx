import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import './Checkout.css';

// TODO: Replace with official ASVA INDIA LLP WhatsApp business number (country code + number, no +)
const WHATSAPP_NUMBER = '919999999999';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  address1: '',
  address2: '',
  city: '',
  state: '',
  pinCode: '',
  note: ''
};

function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [summaryOpen, setSummaryOpen] = useState(false);

  const hasMissingPrice = items.some(item => typeof item.price !== 'number');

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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!form.address1.trim()) next.address1 = 'Address line 1 is required.';
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.state.trim()) next.state = 'State is required.';
    if (!/^\d{6}$/.test(form.pinCode.trim())) next.pinCode = 'Enter a valid 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!items.length || !validate()) return;

    const itemLines = items
      .map(
        item =>
          `- ${item.name} (${item.modelCode}) x${item.qty}${
            typeof item.price === 'number' ? ` — $${(item.price * item.qty).toFixed(2)}` : ' — Price on request'
          }`
      )
      .join('\n');

    const totalLine = hasMissingPrice ? 'Subtotal: Price on request' : `Subtotal: $${subtotal.toFixed(2)}`;
    const message = [
      'ASVA INDIA LLP — Order Request',
      '',
      'Items:',
      itemLines,
      totalLine,
      'Shipping and installation: confirmed after order',
      '',
      'Customer Details:',
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Email: ${form.email.trim()}`,
      `Address: ${form.address1.trim()}${form.address2.trim() ? `, ${form.address2.trim()}` : ''}`,
      `${form.city.trim()}, ${form.state.trim()} - ${form.pinCode.trim()}`,
      form.note.trim() ? `Note: ${form.note.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    // TODO: Replace WhatsApp redirect with Razorpay payment or backend order API call when ready.
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    clearCart();
    navigate('/order-confirmation');
  };

  const summaryContent = (
    <div className="checkout-summary__body">
      <div className="checkout-summary__items">
        {items.map(item => (
          <div key={item.id} className="checkout-summary__item">
            <div>
              <div className="checkout-summary__item-name">{item.name}</div>
              <div className="checkout-summary__item-meta">
                {item.modelCode} • Qty {item.qty}
              </div>
            </div>
            <div className="checkout-summary__item-price">
              {typeof item.price === 'number' ? `$${(item.price * item.qty).toFixed(2)}` : 'Price on request'}
            </div>
          </div>
        ))}
      </div>

      <div className="checkout-summary__row">
        <span>Subtotal</span>
        <span>{hasMissingPrice ? 'Price on request' : `$${subtotal.toFixed(2)}`}</span>
      </div>
      <p className="checkout-summary__note">Shipping and installation: confirmed after order</p>
    </div>
  );

  return (
    <div className="checkout-page">
      <header className="navbar-main">
        <Navbar />
      </header>

      <main className="checkout-main">
        <h1 className="checkout-title">Checkout</h1>

        {items.length === 0 ? (
          <div className="checkout-empty">
            <p>Your cart is empty.</p>
            <Link to="/products">Browse products</Link>
          </div>
        ) : (
          <div className="checkout-grid">
            <div className="checkout-mobile-summary">
              <button
                type="button"
                className="checkout-mobile-summary__toggle"
                aria-expanded={summaryOpen}
                onClick={() => setSummaryOpen(open => !open)}
              >
                <span>Order Summary ({items.length})</span>
                <span>{hasMissingPrice ? 'Price on request' : `$${subtotal.toFixed(2)}`}</span>
              </button>
              {summaryOpen && summaryContent}
            </div>

            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              <div className="checkout-field">
                <label htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={e => updateField('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
              </div>

              <div className="checkout-row">
                <div className="checkout-field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.phone}
                    onChange={e => updateField('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="checkout-error">{errors.phone}</span>}
                </div>

                <div className="checkout-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={e => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="checkout-error">{errors.email}</span>}
                </div>
              </div>

              <div className="checkout-field">
                <label htmlFor="address1">Address line 1</label>
                <input
                  id="address1"
                  type="text"
                  value={form.address1}
                  onChange={e => updateField('address1', e.target.value)}
                  aria-invalid={Boolean(errors.address1)}
                />
                {errors.address1 && <span className="checkout-error">{errors.address1}</span>}
              </div>

              <div className="checkout-field">
                <label htmlFor="address2">Address line 2</label>
                <input
                  id="address2"
                  type="text"
                  value={form.address2}
                  onChange={e => updateField('address2', e.target.value)}
                />
              </div>

              <div className="checkout-row checkout-row--3">
                <div className="checkout-field">
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={e => updateField('city', e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                  />
                  {errors.city && <span className="checkout-error">{errors.city}</span>}
                </div>

                <div className="checkout-field">
                  <label htmlFor="state">State</label>
                  <input
                    id="state"
                    type="text"
                    value={form.state}
                    onChange={e => updateField('state', e.target.value)}
                    aria-invalid={Boolean(errors.state)}
                  />
                  {errors.state && <span className="checkout-error">{errors.state}</span>}
                </div>

                <div className="checkout-field">
                  <label htmlFor="pinCode">PIN code</label>
                  <input
                    id="pinCode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pinCode}
                    onChange={e => updateField('pinCode', e.target.value)}
                    aria-invalid={Boolean(errors.pinCode)}
                  />
                  {errors.pinCode && <span className="checkout-error">{errors.pinCode}</span>}
                </div>
              </div>

              <div className="checkout-field">
                <label htmlFor="note">Note (optional)</label>
                <input
                  id="note"
                  type="text"
                  value={form.note}
                  onChange={e => updateField('note', e.target.value)}
                />
              </div>

              <button type="submit" className="checkout-submit">
                {hasMissingPrice ? 'Request Quote' : 'Place Order Request'}
              </button>
            </form>

            <aside className="checkout-summary" aria-label="Order summary">
              <h2>Order summary</h2>
              {summaryContent}
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

export default Checkout;

