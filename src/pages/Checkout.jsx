import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../components/States.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../data/products.js';

const INITIAL = { name: '', email: '', phone: '', address: '', city: '', zip: '' };

const RULES = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your full name' : ''),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address'),
  phone: (v) => (/^\+?[0-9\s-]{10,15}$/.test(v.trim()) ? '' : 'Enter a valid phone number (10–15 digits)'),
  address: (v) => (v.trim().length < 5 ? 'Please enter your street address' : ''),
  city: (v) => (v.trim().length < 2 ? 'Please enter your city' : ''),
  zip: (v) => (/^[A-Za-z0-9\s-]{4,10}$/.test(v.trim()) ? '' : 'Enter a valid postal code'),
};

export default function Checkout() {
  const { cart, summary, placeOrder, showToast } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});

  if (cart.length === 0) {
    return (
      <div className="container page">
        <EmptyState icon="🧾" title="Nothing to check out" text="Add some products to your cart first." actionLabel="Continue shopping" actionTo="/products" />
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: RULES[name](value) }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((er) => ({ ...er, [name]: RULES[name](value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(RULES).map((k) => [k, RULES[k](form[k])]));
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      showToast('Please fix the highlighted fields', 'info');
      return;
    }
    const order = placeOrder(form);
    navigate('/order-success', { state: { order }, replace: true });
  };

  const field = (name, label, type = 'text', placeholder = '') => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={form[name]} placeholder={placeholder} onChange={handleChange} onBlur={handleBlur} />
      {errors[name] && <small className="error-text">{errors[name]}</small>}
    </div>
  );

  return (
    <div className="container page">
      <header className="page-head">
        <div>
          <h1>Checkout</h1>
          <p>Tell us where to send your order.</p>
        </div>
      </header>

      <div className="cart-layout">
        <form className="form-card" onSubmit={handleSubmit} noValidate>
          <h2>Customer details</h2>
          <div className="form-grid">
            {field('name', 'Full name', 'text', 'Jane Doe')}
            {field('email', 'Email', 'email', 'jane@example.com')}
            {field('phone', 'Phone number', 'tel', '+1 555 123 4567')}
          </div>
          <h2>Delivery address</h2>
          <div className="form-grid">
            <div className="span-2">{field('address', 'Street address', 'text', '12 Market Street')}</div>
            {field('city', 'City', 'text', 'Springfield')}
            {field('zip', 'Postal code', 'text', '12345')}
          </div>
          <button type="submit" className="btn btn-primary btn-lg">Place order · {formatPrice(summary.total)}</button>
          <Link to="/cart" className="link">← Back to cart</Link>
        </form>

        <aside className="summary">
          <h2>Order summary</h2>
          <ul className="mini-list">
            {cart.map((i) => (
              <li key={i.id}>
                <img src={i.image} alt="" />
                <span className="mini-title">{i.title}<small>Qty {i.quantity}</small></span>
                <span>{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="summary-row"><span>Subtotal</span><span>{formatPrice(summary.subtotal)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{summary.shipping === 0 ? 'Free' : formatPrice(summary.shipping)}</span></div>
          <div className="summary-row total"><span>Total</span><span>{formatPrice(summary.total)}</span></div>
        </aside>
      </div>
    </div>
  );
}
