import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext.jsx';
import { categoryLabel, formatPrice } from '../data/products.js';
import Rating from './Rating.jsx';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const liked = isWishlisted(product.id);

  return (
    <article className="product-card">
      <button
        className={`heart ${liked ? 'liked' : ''}`}
        onClick={() => toggleWishlist(product)}
        aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={liked}
      >
        {liked ? '♥' : '♡'}
      </button>
      <Link to={`/product/${product.id}`} className="product-media">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-body">
        <span className="product-category">{categoryLabel(product.category)}</span>
        <h3 className="product-title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="product-desc">{product.description}</p>
        <Rating rate={product.rating?.rate} count={product.rating?.count} />
        <div className="product-footer">
          <strong className="price">{formatPrice(product.price)}</strong>
          <button className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
