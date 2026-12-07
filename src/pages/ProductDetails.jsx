import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Rating from '../components/Rating.jsx';
import { ErrorState, Loader } from '../components/States.jsx';
import useFetch from '../hooks/useFetch.js';
import { useShop } from '../context/ShopContext.jsx';
import { categoryLabel, fetchProduct, formatPrice } from '../data/products.js';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const { data: product, loading, error, retry } = useFetch(() => fetchProduct(id), [id]);

  if (loading) return <div className="container page"><Loader label="Loading product…" /></div>;
  if (error || !product) {
    return (
      <div className="container page">
        <ErrorState message={error || 'This product could not be found.'} onRetry={retry} />
        <p className="center"><Link className="link" to="/products">← Back to all products</Link></p>
      </div>
    );
  }

  const liked = isWishlisted(product.id);

  return (
    <div className="container page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/products">Shop</Link> /{' '}
        <Link to={`/products?category=${encodeURIComponent(product.category)}`}>{categoryLabel(product.category)}</Link>
      </nav>

      <div className="details">
        <div className="details-media">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="details-info">
          <span className="product-category">{categoryLabel(product.category)}</span>
          <h1>{product.title}</h1>
          <Rating rate={product.rating?.rate} count={product.rating?.count} />
          <p className="details-price">{formatPrice(product.price)}</p>
          <p className="details-desc">{product.description}</p>

          <div className="details-buy">
            <div className="qty" aria-label="Quantity">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button className="btn btn-primary btn-lg" onClick={() => addToCart(product, qty)}>
              Add to cart
            </button>
            <button className={`btn btn-outline btn-lg ${liked ? 'is-liked' : ''}`} onClick={() => toggleWishlist(product)}>
              {liked ? '♥ In wishlist' : '♡ Wishlist'}
            </button>
          </div>

          <ul className="details-points">
            <li>🚚 Free shipping on orders over $100</li>
            <li>↩️ 30-day returns</li>
          </ul>
          <button className="link-btn" onClick={() => navigate(-1)}>← Go back</button>
        </div>
      </div>
    </div>
  );
}
