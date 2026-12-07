import { Link, useNavigate } from 'react-router-dom';
import { EmptyState } from '../components/States.jsx';
import { FREE_SHIPPING_AT, useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../data/products.js';

export default function Cart() {
  const { cart, summary, updateQuantity, removeFromCart, clearCart } = useShop();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container page">
        <EmptyState icon="🛒" title="Your cart is empty" text="Looks like you haven't added anything yet." actionLabel="Continue shopping" actionTo="/products" />
      </div>
    );
  }

  const remaining = FREE_SHIPPING_AT - summary.subtotal;

  return (
    <div className="container page">
      <header className="page-head">
        <div>
          <h1>Shopping cart</h1>
          <p>{cart.length} product{cart.length === 1 ? '' : 's'} in your cart</p>
        </div>
        <button className="link-btn danger" onClick={clearCart}>Clear cart</button>
      </header>

      <div className="cart-layout">
        <ul className="cart-list">
          {cart.map((item) => (
            <li className="cart-item" key={item.id}>
              <Link to={`/product/${item.id}`} className="cart-thumb">
                <img src={item.image} alt={item.title} />
              </Link>
              <div className="cart-info">
                <Link to={`/product/${item.id}`} className="cart-title">{item.title}</Link>
                <span className="muted">{formatPrice(item.price)} each</span>
                <div className="qty">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity === 1} aria-label="Decrease quantity">−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div className="cart-side">
                <strong>{formatPrice(item.price * item.quantity)}</strong>
                <button className="link-btn danger" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="summary">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>{formatPrice(summary.subtotal)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{summary.shipping === 0 ? 'Free' : formatPrice(summary.shipping)}</span></div>
          <div className="summary-row total"><span>Total</span><span>{formatPrice(summary.total)}</span></div>
          {remaining > 0 && <p className="ship-note">Add {formatPrice(remaining)} more for free shipping.</p>}
          <button className="btn btn-primary btn-block" onClick={() => navigate('/checkout')}>Proceed to checkout</button>
          <Link to="/products" className="btn btn-ghost btn-block">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
