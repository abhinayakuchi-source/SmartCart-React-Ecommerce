import { Link, useLocation } from 'react-router-dom';
import { EmptyState } from '../components/States.jsx';
import { formatPrice } from '../data/products.js';

export default function OrderSuccess() {
  const { state } = useLocation();
  let order = state?.order;
  if (!order) {
    try {
      order = JSON.parse(localStorage.getItem('kartly_orders') || '[]')[0];
    } catch {
      order = null;
    }
  }

  if (!order) {
    return (
      <div className="container page">
        <EmptyState icon="📦" title="No recent order" text="Place an order and your confirmation will show up here." actionLabel="Start shopping" actionTo="/products" />
      </div>
    );
  }

  return (
    <div className="container page">
      <div className="success-card">
        <div className="success-check">✓</div>
        <h1>Thank you, {order.customer.name.split(' ')[0]}!</h1>
        <p>Your order <strong>{order.id}</strong> is confirmed. A receipt is on its way to {order.customer.email}.</p>

        <ul className="mini-list">
          {order.items.map((i) => (
            <li key={i.id}>
              <img src={i.image} alt="" />
              <span className="mini-title">{i.title}<small>Qty {i.quantity}</small></span>
              <span>{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="summary-row total"><span>Total paid</span><span>{formatPrice(order.total)}</span></div>
        <p className="muted">Shipping to {order.customer.address}, {order.customer.city} {order.customer.zip}</p>
        <Link to="/products" className="btn btn-primary btn-lg">Continue shopping</Link>
      </div>
    </div>
  );
}
