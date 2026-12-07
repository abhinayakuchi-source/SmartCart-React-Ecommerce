# 🛍️ SmartCart – React E-Commerce Storefront

A responsive and interactive e-commerce storefront built using React. SmartCart integrates the Fake Store API to display product information and provides a user-friendly shopping experience with product browsing, category filtering, search, product details, cart management, and more.

🔗 **Live Demo:** https://smartcart-store.netlify.app/

---

## 📌 Project Overview

SmartCart is a frontend e-commerce application developed as part of my React development milestone project.

The application retrieves product information from the Fake Store API and presents it through a responsive shopping interface. Users can explore products, view product details, search and filter products, and manage their shopping cart.

The project focuses on React fundamentals, reusable components, API integration, state management, routing, and responsive UI development.

## ✨ Features

### 🛒 Product Browsing
- Fetches product information dynamically from the Fake Store API.
- Displays product images, names, prices, and ratings.
- Provides individual product detail pages.
- Supports product browsing through category-based navigation.

### 🔎 Search and Filtering
- Search products by name.
- Filter products by category.
- Browse products through category options.

### 🛍️ Shopping Cart
- Add products to the shopping cart.
- Manage cart items and quantities.
- View cart details and pricing.
- Calculate cart totals.

### ❤️ Wishlist
- Save products to a wishlist.
- View and manage saved products.

### 💳 Checkout
- Provides a checkout interface.
- Includes an order confirmation experience.

### 📱 User Interface
- Responsive layout.
- Reusable React components.
- Navigation between application pages.
- Loading and error handling for API requests.
- User-friendly shopping experience.

## 🧰 Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| HTML5 | Structure |
| CSS3 | Styling and responsive design |
| React Router | Page navigation |
| Context API | Shared application state |
| Fake Store API | Product data |
| Fetch API | HTTP requests |
| Vite | Development and build tool |
| Git & GitHub | Version control |
| Netlify | Deployment |

## 🔗 API Integration

SmartCart uses the free Fake Store API to retrieve product and category information.

**API Base URL:**
`https://fakestoreapi.com`

### API Endpoints Used

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Retrieve all products |
| GET | `/products?limit=5` | Retrieve a limited number of products |
| GET | `/products/:id` | Retrieve a product by ID |
| GET | `/products/categories` | Retrieve available categories |
| GET | `/products/category/:categoryName` | Retrieve products by category |

### Product Data

The API provides:
- Product ID
- Product title
- Price
- Description
- Category
- Image
- Rating

### API Implementation

The project uses a reusable data layer to handle API requests.

```javascript
export const API_BASE = 'https://fakestoreapi.com';

export const fetchProducts = (limit) =>
  request(limit ? `/products?limit=${limit}` : '/products');

export const fetchProduct = (id) =>
  request(`/products/${id}`);

export const fetchCategories = () =>
  request('/products/categories');

export const fetchByCategory = (name) =>
  request(`/products/category/${encodeURIComponent(name)}`);
```

**Note:** Product information is retrieved from the API. Cart, wishlist, and order interactions are handled on the frontend; the Fake Store API does not provide persistent real-world order processing.

## 🏗️ Project Structure

```text
react-ecommerce/
│
├── public/
│   ├── images/
│   └── favicon.ico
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
├── .gitignore
├── index.html
├── INSTALLATION.md
├── package.json
├── vite.config.js
└── README.md
```

*Adjust this structure to match the final files in your GitHub repository.*

## ⚙️ Installation and Setup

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

### 5. Open in Browser

Open the local URL displayed in your terminal, usually:

`http://localhost:5173/`

## 🚀 Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The production files are generated inside the `dist/` directory.

## 🌐 Deployment

SmartCart is deployed using Netlify.

**Live Application:**  
https://smartcart-store.netlify.app/

## 📸 Screenshots

Add your actual application screenshots to a `screenshots/` folder in the repository.

Suggested screenshots:

| Screenshot | Description |
|---|---|
| `home.png` | SmartCart homepage |
| `products.png` | Product listing page |
| `product-details.png` | Product details |
| `cart.png` | Shopping cart |
| `wishlist.png` | Wishlist |
| `checkout.png` | Checkout page |
| `mobile-view.png` | Responsive mobile layout |

Example Markdown:

```markdown
![SmartCart Homepage](screenshots/home.png)
![Product Listing](screenshots/products.png)
![Shopping Cart](screenshots/cart.png)
![Mobile View](screenshots/mobile-view.png)
```

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Developing reusable React components.
- Working with functional components and React Hooks.
- Fetching external API data.
- Managing application state using Context API.
- Implementing navigation using React Router.
- Handling asynchronous operations and API errors.
- Building responsive interfaces using CSS.
- Organizing a React application into reusable modules.
- Building and deploying a frontend application.

## 🤖 AI Usage Disclosure

AI tools were used as development assistance for understanding concepts, troubleshooting errors, and improving documentation. The application code and functionality were reviewed and tested during development.

## 👩‍💻 Author

**Kuchi Abhinaya**

B.Tech – Artificial Intelligence and Data Science

GitHub: https://github.com/abhinayakuchi-source

---

⭐ If you find this project interesting, feel free to explore the live application and repository.
