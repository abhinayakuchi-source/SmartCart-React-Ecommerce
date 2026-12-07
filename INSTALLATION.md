# Installation Guide

## 1. Extract the ZIP file
Right-click `react-ecommerce.zip` and choose **Extract All** (Windows) or double-click it (macOS). You will get a folder named `react-ecommerce`.

## 2. Open the project in VS Code
Open VS Code → **File → Open Folder…** → select the `react-ecommerce` folder. Open a terminal with **Terminal → New Terminal**.

## 3. Install Node.js dependencies
Make sure Node.js 18 or newer is installed (`node -v`). If not, download it from https://nodejs.org. Then run:

```bash
npm install
```

## 4. Run the development server

```bash
npm run dev
```

## 5. Open the website in the browser
Vite prints a local address, usually **http://localhost:5173**. It opens automatically; if not, click the link in the terminal. An internet connection is needed because products load from https://fakestoreapi.com.

## Extra commands
- `npm run build` – create the production build in `dist/`
- `npm run preview` – preview the production build locally

## Troubleshooting
- **Products don't load:** check your internet connection, then press "Try again".
- **Port already in use:** Vite will pick the next free port and show it in the terminal.
