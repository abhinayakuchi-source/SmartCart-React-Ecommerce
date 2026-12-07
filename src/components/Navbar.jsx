import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartCount, wishlist } = useShop();
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark">K</span>
          Kartly
        </Link>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/products" onClick={close}>Shop</NavLink>
          <NavLink to="/wishlist" onClick={close}>
            Wishlist
            {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
          </NavLink>
          <NavLink to="/cart" onClick={close} className="nav-cart">
            Cart
            {cartCount > 0 && <span className="badge badge-accent">{cartCount}</span>}
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/cart" className="icon-link" aria-label={`Cart with ${cartCount} items`}>
            🛒
            {cartCount > 0 && <span className="badge badge-accent badge-float">{cartCount}</span>}
          </Link>
          <button
            className="menu-btn"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
