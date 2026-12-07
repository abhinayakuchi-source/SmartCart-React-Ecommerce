# 🛍️ SmartCart – React E-Commerce Storefront

**SmartCart** is a responsive and interactive e-commerce storefront developed using React.js. It integrates the Fake Store API to retrieve real product data and provides a smooth shopping experience with product browsing, search, category filtering, product details, wishlist, shopping cart, and checkout functionality.

🌐 **Live Demo:** https://smartcart-store.netlify.app/

---

## 📌 Project Overview

SmartCart is a frontend e-commerce application developed as part of my React development milestone project.

The application retrieves product information dynamically from the Fake Store API and displays it through a responsive shopping interface. Users can explore products, search and filter items, view detailed product information, manage their wishlist, and interact with the shopping cart.

The project demonstrates practical implementation of React components, React Hooks, API integration, state management, routing, and responsive web design.

---

## ✨ Features

### 🛒 Product Management
- Dynamic product fetching using Fake Store API.
- Product listing with images, names, prices, and ratings.
- Individual product details pages.
- Category-based product browsing.
- Product information displayed dynamically.

### 🔎 Search and Filtering
- Search products by title.
- Filter products by category.
- Browse products using category options.

### 💳 Shopping Cart
- Add products to cart.
- Increase and decrease product quantities.
- Remove products from cart.
- Calculate item totals and grand total.
- Display cart item count.

### ❤️ Wishlist
- Add products to wishlist.
- View saved products.
- Manage wishlist items.

### 📦 Checkout
- Checkout interface.
- Order confirmation page.
- Shopping completion experience.

### 📱 User Interface
- Responsive design.
- Reusable React components.
- Interactive navigation.
- Loading and error handling.
- User-friendly shopping experience.

---

## 🧰 Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| React Router DOM | Application navigation |
| Context API | Shared state management |
| Fetch API | API requests |
| Fake Store API | Product data source |
| Vite | Development and build tool |
| Git | Version control |
| GitHub | Source code hosting |
| Netlify | Application deployment |

---

## 🔗 API Integration

SmartCart uses the **Fake Store API**, a free REST API that provides sample e-commerce product data.

**API Base URL:**

https://fakestoreapi.com

### API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Fetch all products |
| GET | `/products?limit=5` | Fetch limited products |
| GET | `/products/:id` | Fetch product by ID |
| GET | `/products/categories` | Fetch all product categories |
| GET | `/products/category/:categoryName` | Fetch products by category |

### Product Data Fields

The API provides the following product information:

- `id` – Unique product identifier
- `title` – Product name
- `price` – Product price
- `description` – Product description
- `category` – Product category
- `image` – Product image URL
- `rating` – Product rating information

### API Implementation

The project uses a reusable API data layer to manage requests.

```javascript
export const API_BASE = 'https://fakestoreapi.com';

async function request(path) {
  const res = await fetch(`${API_BASE}${path}`);

  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }

  const data = await res.json();

  if (data === null || data === '') {
    throw new Error('Not found');
  }

  return data;
}

export const fetchProducts = (limit) =>
  request(limit ? `/products?limit=${limit}` : '/products');

export const fetchProduct = (id) =>
  request(`/products/${id}`);

export const fetchCategories = () =>
  request('/products/categories');

export const fetchByCategory = (name) =>
  request(`/products/category/${encodeURIComponent(name)}`);
```

**Note:** Product information is fetched from the Fake Store API. Shopping cart, wishlist, and checkout interactions are handled on the frontend. The Fake Store API does not provide persistent real-world order processing.

---

## 🏗️ Project Structure

```text
react-ecommerce/
│
├── public/
│   ├── images/
│   ├── favicon.ico
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── CategoryFilter.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Rating.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   └── Toast.jsx
│   │
│   ├── context/
│   │   └── ShopContext.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── hooks/
│   │   └── useFetch.js
│   │
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── NotFound.jsx
│   │   ├── OrderSuccess.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Products.jsx
│   │   └── Wishlist.jsx
│   │
│   ├── styles/
│   │   ├── Cart.css
│   │   ├── Checkout.css
│   │   ├── global.css
│   │   ├── Home.css
│   │   ├── Navbar.css
│   │   ├── ProductDetails.css
│   │   ├── Products.css
│   │   └── Wishlist.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── screenshots/
│   ├── home.png
│   ├── products.png
│   ├── product-details.png
│   ├── cart.png
│   ├── wishlist.png
│   ├── checkout.png
│   └── mobile-view.png
│
├── .gitignore
├── index.html
├── INSTALLATION.md
├── package.json
├── README.md
└── vite.config.js
```

*The structure and screenshot filenames should match the files actually committed to your repository.*

---

## ⚙️ Installation and Setup

Follow these steps to run SmartCart locally.

### 1. Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/SmartCart-React-Ecommerce.git
```

### 2. Navigate to the Project Folder

```bash
cd SmartCart-React-Ecommerce
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Visit the local development URL shown in your terminal. Usually:

http://localhost:5173/

---

## 🚀 Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The optimized production files will be generated inside the `dist/` directory.

---

## 🌐 Live Deployment

SmartCart is deployed using Netlify.

**Live Application:**

https://smartcart-store.netlify.app/

---

## 📸 Application Screenshots

Homepage

Dahboard

Product Details

Shopping 

Wishlist

shopcart


---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building reusable components using React.
- Working with functional components and React Hooks.
- Fetching and displaying external API data.
- Implementing asynchronous operations using JavaScript.
- Managing shared application state using Context API.
- Implementing client-side routing using React Router.
- Handling loading and error states.
- Creating interactive search and filtering functionality.
- Developing responsive interfaces using CSS.
- Organizing a React application using a modular folder structure.
- Building and deploying a production-ready frontend application.
- Managing project versions using Git and GitHub.

---

## 🤖 AI Usage Disclosure

AI tools were used as development assistance for understanding concepts, debugging errors, improving implementation, and preparing project documentation.

The application was reviewed and tested during development, and the project helped strengthen my practical understanding of React development and API integration.

---

## 👩‍💻 Developed by

**Kuchi Abhinaya**

B.Tech – Artificial Intelligence and Data Science

GitHub: https://github.com/abhinayakuchi-source

---

## ⭐ Acknowledgements

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Fake Store API](https://fakestoreapi.com/)
- [Netlify](https://www.netlify.com/)

---

**SmartCart – Shop Smarter, Shop Better! 🛍️**

If you find this project interesting, feel free to explore the live application and GitHub repository.
