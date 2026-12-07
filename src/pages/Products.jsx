import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { EmptyState, ErrorState, ProductGridSkeleton } from '../components/States.jsx';
import useFetch from '../hooks/useFetch.js';
import { categoryLabel, fetchByCategory, fetchCategories, fetchProducts } from '../data/products.js';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'all';
  const search = params.get('search') || '';
  const sort = params.get('sort') || 'default';

  const categories = useFetch(fetchCategories, []);
  const { data, loading, error, retry } = useFetch(
    () => (category === 'all' ? fetchProducts() : fetchByCategory(category)),
    [category]
  );

  const update = (key, value, empty) => {
    const next = new URLSearchParams(params);
    if (!value || value === empty) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const visible = useMemo(() => {
    if (!data) return [];
    const term = search.trim().toLowerCase();
    const list = data.filter((p) => p.title.toLowerCase().includes(term));
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    return list;
  }, [data, search, sort]);

  const reset = () => setParams({}, { replace: true });

  return (
    <div className="container page">
      <header className="page-head">
        <div>
          <h1>{category === 'all' ? 'All products' : categoryLabel(category)}</h1>
          <p>{loading ? 'Fetching the latest products…' : `${visible.length} product${visible.length === 1 ? '' : 's'} found`}</p>
        </div>
      </header>

      <div className="toolbar">
        <SearchBar value={search} onChange={(v) => update('search', v, '')} />
        <label className="select-wrap">
          <span>Sort by</span>
          <select value={sort} onChange={(e) => update('sort', e.target.value, 'default')}>
            <option value="default">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      {categories.data && (
        <CategoryFilter categories={categories.data} active={category} onChange={(c) => update('category', c, 'all')} />
      )}

      {loading && <ProductGridSkeleton />}
      {error && <ErrorState message={error} onRetry={retry} />}
      {!loading && !error && visible.length === 0 && (
        <div className="empty-wrap">
          <EmptyState icon="🔎" title="No products match your search" text="Try a different keyword or clear your filters." />
          <button className="btn btn-primary" onClick={reset}>Clear filters</button>
        </div>
      )}
      {!loading && !error && visible.length > 0 && (
        <div className="product-grid">
          {visible.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
