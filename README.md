# Kartly – React E-Commerce Storefront

A responsive online store built with **React + Vite** for Milestone Project 2. Products, categories and product details are fetched live from the free [Fake Store API](https://fakestoreapi.com); the cart, wishlist and orders are saved in the browser with LocalStorage.

## Features

- Home page: navbar with live cart/wishlist badges, hero with search, category tiles, featured products, footer
- Products page: cards with image, title, price, description and rating; category filter (from the categories endpoint), live search, price sorting (low→high / high→low); filters are kept in the URL
- Product details page (`/product/:id`): large image, description, category, rating, quantity picker, add to cart, wishlist
- Shopping cart: increase / decrease / remove, item totals, subtotal, shipping and grand total, persisted in LocalStorage, empty state with "Continue shopping"
- Wishlist: add / remove favourites, persisted in LocalStorage, "Add all to cart"
- Checkout: customer + address form with validation, order summary, place order, order confirmation page
- Loading skeletons, error states with retry, empty states, toast notifications, 404 page
- Fully responsive (mobile, tablet, desktop), plain CSS, no UI libraries

## Technologies used

React 18 (functional components + hooks: `useState`, `useEffect`, `useContext`, `useMemo`), React Router DOM 6, Context API, Fetch API, LocalStorage, Vite 5, plain CSS.

## Folder structure

```
react-ecommerce/
├── public/            favicon + images/hero.svg
├── src/
│   ├── assets/images/
│   ├── components/    Navbar, Footer, ProductCard, SearchBar, CategoryFilter, Toast, Rating, States, ScrollToTop
│   ├── pages/         Home, Products, ProductDetails, Cart, Wishlist, Checkout, OrderSuccess, NotFound
│   ├── context/       ShopContext.jsx (cart, wishlist, toasts, orders)
│   ├── hooks/         useFetch.js (loading / error handling)
│   ├── data/          products.js (Fake Store API helpers + formatting)
│   ├── styles/        global.css + one stylesheet per page area
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── INSTALLATION.md
└── README.md
```

## Installation

```bash
npm install
npm run dev
```

Open http://localhost:5173. See `INSTALLATION.md` for the step-by-step guide. Production build: `npm run build`.

## Screenshots

Add your screenshots to `public/images/` and link them here (mobile and desktop):

| Desktop | Mobile |
| --- | --- |
| _home-desktop.png_ | _home-mobile.png_ |

## Live link

_Add your Vercel / Netlify URL here after deploying._

## AI usage note

AI tools were used to help generate the initial project structure and code. Replace this note with the parts you reviewed and understand before submitting.

## Future enhancements

Pagination, dark mode, user accounts, real payment integration, order history page, product reviews, and unit tests.
