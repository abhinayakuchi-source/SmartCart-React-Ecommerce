import ProductCard from '../components/ProductCard.jsx';
import { EmptyState } from '../components/States.jsx';
import { useShop } from '../context/ShopContext.jsx';

export default function Wishlist() {
  const { wishlist, addToCart, toggleWishlist } = useShop();

  const moveAll = () => {
    wishlist.forEach((p) => addToCart(p));
  };

  if (wishlist.length === 0) {
    return (
      <div className="container page">
        <EmptyState icon="💚" title="Your wishlist is empty" text="Tap the heart on any product to save it here for later." actionLabel="Discover products" actionTo="/products" />
      </div>
    );
  }

  return (
    <div className="container page">
      <header className="page-head">
        <div>
          <h1>My wishlist</h1>
          <p>{wishlist.length} saved item{wishlist.length === 1 ? '' : 's'}</p>
        </div>
        <div className="head-actions">
          <button className="btn btn-primary" onClick={moveAll}>Add all to cart</button>
          <button className="btn btn-outline" onClick={() => [...wishlist].forEach(toggleWishlist)}>Clear wishlist</button>
        </div>
      </header>
      <div className="product-grid">
        {wishlist.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
