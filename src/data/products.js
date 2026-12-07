// Data layer: all product data comes from the Fake Store API (no hard-coded products).
export const API_BASE = 'https://fakestoreapi.com';

async function request(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  if (data === null || data === '') throw new Error('Not found');
  return data;
}

export const fetchProducts = (limit) => request(limit ? `/products?limit=${limit}` : '/products');
export const fetchProduct = (id) => request(`/products/${id}`);
export const fetchCategories = () => request('/products/categories');
export const fetchByCategory = (name) =>
  request(`/products/category/${encodeURIComponent(name)}`);

// Display-only details for the category tiles (the API only returns names).
export const CATEGORY_META = {
  electronics: { label: 'Electronics', icon: '🎧', blurb: 'Gadgets, drives and displays' },
  jewelery: { label: 'Jewellery', icon: '💍', blurb: 'Rings, chains and gifts' },
  "men's clothing": { label: "Men's clothing", icon: '🧥', blurb: 'Everyday layers and tees' },
  "women's clothing": { label: "Women's clothing", icon: '👗', blurb: 'Jackets, tops and more' },
};

export const categoryLabel = (name) => CATEGORY_META[name]?.label ?? name;

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
