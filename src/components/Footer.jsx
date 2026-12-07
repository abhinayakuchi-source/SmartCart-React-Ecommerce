import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand-light">
            <span className="brand-mark">K</span> Kartly
          </div>
          <p className="footer-text">
            Quality essentials delivered to your door. Product data provided by the free Fake Store API.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/products">All products</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Cart</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link to="/checkout">Checkout</Link>
          <Link to="/products">Free shipping over $100</Link>
          <Link to="/">Back to home</Link>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Kartly. Built with React as a learning project.</div>
    </footer>
  );
}
