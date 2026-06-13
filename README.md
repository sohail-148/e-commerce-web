# 🛒 E-Commerce Web App

A full-featured e-commerce web application built with React, Redux Toolkit, Firebase, and Bootstrap. It supports product browsing, cart management, user authentication, and an admin dashboard for managing products and users.

---

## 🚀 Live Demo

> Coming soon / deploy to Firebase Hosting or Vercel

---

## ✨ Features

### Customer-Facing
- **Home** — Hero section, featured products, promotional countdown timer
- **Shop** — Browse all products with category filtering
- **Product Details** — Detailed view with add-to-cart functionality
- **Cart** — View, update quantities, and remove items
- **Checkout** — Place orders (protected, login required)
- **Authentication** — Sign up and log in via Firebase Auth

### Admin Panel (protected routes)
- **Dashboard** — Overview of store stats
- **All Products** — View and manage existing products
- **Add Product** — Upload new products with images (Firebase Storage)
- **Users** — View registered users

---

## 🛠 Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| UI           | React 18, Bootstrap 5, Reactstrap   |
| Routing      | React Router DOM v6                 |
| State        | Redux Toolkit + React-Redux         |
| Backend/DB   | Firebase Firestore                  |
| Auth         | Firebase Authentication             |
| Storage      | Firebase Storage                    |
| Animations   | Framer Motion                       |
| Notifications| React Toastify                      |
| Icons        | Remix Icon                          |

---

## 📁 Project Structure

```
src/
├── admin/          # Admin panel pages (Dashboard, AddProducts, AllProducts, User)
├── assets/         # Static images and mock data
├── components/
│   ├── header/     # Site header & navigation
│   ├── footer/     # Site footer
│   ├── layout/     # Layout wrapper
│   ├── helmet/     # Page title helper
│   └── ui/         # Reusable UI components (ProductCard, Clock, etc.)
├── custom-hooks/   # useAuth, useGetData
├── pages/          # Route-level pages (Home, Shop, Cart, Checkout, Login, Signup)
├── redux/          # Redux store and slices (cartSlice)
├── routers/        # App router and ProtectedRoute
├── services/       # Services/Features section component
├── styles/         # Page-level CSS files
└── firebase.config.js  # Firebase initialization
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v16+
- npm v8+
- A Firebase project ([create one here](https://console.firebase.google.com/))

### Installation

```bash
git clone https://github.com/sohail-148/e-commerce-web.git
cd e-commerce-web
npm install
```

### Firebase Setup

1. Create a Firebase project and enable **Authentication** (Email/Password), **Firestore**, and **Storage**.
2. Copy your Firebase config and update `src/firebase.config.js`:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### Running the App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Available Scripts

| Command         | Description                          |
|-----------------|--------------------------------------|
| `npm start`     | Start development server             |
| `npm run build` | Build for production                 |
| `npm test`      | Run tests in watch mode              |
| `npm run eject` | Eject CRA configuration (one-way)    |

---

## 🔐 Environment Note

The `firebase.config.js` file contains Firebase credentials. For production, move these to environment variables:

```bash
# .env
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_domain
# ...etc
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
