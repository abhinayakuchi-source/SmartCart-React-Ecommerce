import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { ErrorState, ProductGridSkeleton } from '../components/States.jsx';
import useFetch from '../hooks/useFetch.js';
import { CATEGORY_META, categoryLabel, fetchCategories, fetchProducts } from '../data/products.js';

const PERKS = [
  { icon: '🚚', title: 'Free shipping', text: 'On every order over $100' },
  { icon: '↩️', title: 'Easy returns', text: '30 days, no questions asked' },
  { icon: '🔒', title: 'Secure checkout', text: 'Your details stay private' },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const featured = useFetch(() => fetchProducts(8), []);
  const categories = useFetch(fetchCategories, []);

  const goSearch = (q) => navigate(q.trim() ? `/products?search=${encodeURIComponent(q.trim())}` : '/products');

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Everything you need, picked with care.</h1>
            <p>Browse electronics, jewellery and clothing from one friendly store. Save favourites, build your cart and check out in minutes.</p>
            <SearchBar large value={query} onChange={setQuery} onSubmit={goSearch} placeholder="Try “backpack” or “ring”" />
            <div className="hero-actions">
              <Link to="/products" className="btn btn-dark">Shop all products</Link>
              <Link to="/wishlist" className="btn btn-ghost">View wishlist</Link>
            </div>
          </div>
          <img className="hero-art" src="/images/hero.svg" alt="Illustration of two shopping bags" />
        </div>
      </section>

      <section className="container perks">
        {PERKS.map((p) => (
          <div className="perk" key={p.title}>
            <span className="perk-icon">{p.icon}</span>
            <div>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Shop by category</h2>
          <Link to="/products" className="link">See everything</Link>
        </div>
        {categories.error && <ErrorState message={categories.error} onRetry={categories.retry} />}
        <div className="category-grid">
          {categories.data?.map((c) => (
            <Link key={c} to={`/products?category=${encodeURIComponent(c)}`} className="category-tile">
              <span className="category-icon">{CATEGORY_META[c]?.icon ?? '🛍️'}</span>
              <strong>{categoryLabel(c)}</strong>
              <span>{CATEGORY_META[c]?.blurb ?? 'Browse the collection'}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Featured products</h2>
          <Link to="/products" className="link">View all</Link>
        </div>
        {featured.loading && <ProductGridSkeleton count={4} />}
        {featured.error && <ErrorState message={featured.error} onRetry={featured.retry} />}
        {featured.data && (
          <div className="product-grid">
            {featured.data.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      <section className="container section">
        <div className="promo">
          <div>
            <h2>Free shipping on orders over $100</h2>
            <p>Add a few favourites to your cart and the delivery charge disappears at checkout.</p>
          </div>
          <Link to="/products" className="btn btn-accent">Start shopping</Link>
        </div>
      </section>
    </>
  );
}
