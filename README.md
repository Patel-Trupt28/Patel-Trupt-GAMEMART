<div align="center">

# 🎮 GAMEMART — Gaming E-Commerce Storefront

### **Interactive, Modern E-Commerce Platform for Video Games & Gaming Gear Built with React 18**

[![React CI](https://github.com/Patel-Trupt28/Patel-Trupt-GAMEMART/actions/workflows/ci.yml/badge.svg)](https://github.com/Patel-Trupt28/Patel-Trupt-GAMEMART/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v6-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Modern_Theme-1572B6?logo=css3&logoColor=white)](src/App.css)
[![Testing Library](https://img.shields.io/badge/Tests-Jest_%26_RTL-E33332?logo=testing-library&logoColor=white)](src/Pages/__tests__)

<p align="center">
  <a href="#-overview">Overview</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-component-matrix">Components</a> •
  <a href="#-quickstart">Quickstart</a> •
  <a href="#-testing">Testing</a> •
  <a href="#-contributing">Contributing</a>
</p>

</div>

---

## 🌟 Overview

**GAMEMART** is a single-page e-commerce application tailored specifically for video games, accessories, and gaming merch. Built using **React 18** and **React Router v6**, it delivers fluid navigation, real-time cart state management via React's Context API, user session handling, and a sleek neon/dark gaming visual theme.

```text
Game Browsing & Search ──► Cart Context (Live Totals) ──► User Auth ──► Order Checkout Simulation
```

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph Client["Frontend Client (React 18 + React Router v6)"]
        Nav[Navbar & Route Controller]
        Catalog[Game Catalog & Search Filters]
        CartView[Cart & Order Summary]
        AuthView[Login & Registration Views]
    end

    subgraph State["State Management (React Context API)"]
        AuthCtx[AuthContext - User Sessions & Tokens]
        CartCtx[CartContext - Cart Items, Quantities & Totals]
    end

    subgraph Views["Application Pages (src/Pages/)"]
        GameList[GameList.js]
        Cart[Cart.js]
        Login[Login.js]
        Signup[Signup.js]
        Order[Order.js]
        About[AboutUs.js]
    end

    Nav --> Views
    Catalog <--> CartCtx
    CartView <--> CartCtx
    AuthView <--> AuthCtx
    CartView <--> AuthCtx
    Views <--> State
```

---

## 🕹️ Key Features

### 🎮 1. Dynamic Game Catalog & Search
- Curated game library with high-resolution artwork, descriptions, genres, and pricing.
- Instant search filter allowing gamers to quickly discover titles by name or category.
- Clean product cards with interactive price badges and one-click "Add to Cart" triggers.

### 🛒 2. Real-Time Shopping Cart Engine
- Powered by `CartContext` for seamless global state across all routes.
- Dynamic quantity adjusters (increment, decrement, remove).
- Automatic subtotal, taxes, and grand total calculations updated in real time.

### 🔐 3. Authentication & User Management
- Dedicated **Login** and **Sign Up** workflows backed by `AuthContext`.
- Contextual navbar changes reflecting user login state and personalized greetings.
- Protected cart and checkout journeys.

### 📦 4. Order Management & Checkout Simulation
- Complete order confirmation summary with line-item breakdown.
- Delivery simulation and order status views (`Order.js`).

### 🎨 5. Responsive Dark Gaming Aesthetic
- Tailored gaming color scheme with deep obsidian backgrounds, vibrant neon accents, and smooth hover micro-animations.
- Fully responsive across desktop, tablet, and mobile displays.

---

## 🧩 Component & Route Matrix

| Route | Component | Stylesheet | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `GameList.js` | `GameList.css` | Main gaming catalog, banner highlights, and search |
| `/cart` | `Cart.js` | `Cart.css` | Shopping cart items, quantity manipulation, total pricing |
| `/login` | `Login.js` | `Login.css` | User login form and authentication |
| `/signup` | `Signup.js` | `Login.css` | New gamer registration |
| `/order` | `Order.js` | `Order.css` | Order confirmation and checkout summary |
| `/about` | `AboutUs.js` | `App.css` | Store mission, gaming news, and company info |

---

## 🚀 Quickstart

### Prerequisites
- **Node.js**: 16+ (Recommended Node.js 18 or 20)
- **npm**: 8+

### 1. Clone the Repository
```bash
git clone https://github.com/Patel-Trupt28/Patel-Trupt-GAMEMART.git
cd Patel-Trupt-GAMEMART
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Launch Development Server
```bash
npm start
```
Open **`http://localhost:3000`** in your browser to explore the store.

---

## 🧪 Testing & Production Build

### Run Unit Tests
```bash
npm test
```
Executes test suites in `src/Pages/__tests__` with Jest and React Testing Library.

### Build Production Bundle
```bash
npm run build
```
Creates an optimized, minified production build in the `build/` directory ready for deployment on Vercel, Netlify, or GitHub Pages.

---

## 📁 Project Structure

```text
Patel-Trupt-GAMEMART/
├── .github/                 # GitHub Actions CI workflow & issue templates
│   ├── workflows/ci.yml
│   └── ISSUE_TEMPLATE/
├── .gitignore               # Clean git ignore for node_modules and build artifacts
├── LICENSE                  # MIT License
├── CONTRIBUTING.md          # Developer onboarding guide
├── CODE_OF_CONDUCT.md       # Contributor Covenant v2.1
├── SECURITY.md              # Security disclosure policy
├── package.json             # React dependencies and scripts
├── package-lock.json        # Deterministic dependency lockfile
├── README.md                # Project documentation
├── public/                  # Static assets and index.html
└── src/
    ├── App.js               # Root application router and layout
    ├── App.css              # Global gaming styles and variables
    ├── index.js             # React DOM rendering root
    ├── index.css            # Base typography and reset rules
    ├── AuthContext.js       # Authentication state context
    ├── CartContext.js       # Shopping cart state context
    ├── GameList.js          # Catalog view and product showcase
    ├── GameList.css         # Game grid styling
    └── Pages/
        ├── Cart.js / Cart.css
        ├── Login.js / Login.css
        ├── Signup.js
        ├── Order.js / Order.css
        ├── AboutUs.js
        └── __tests__/       # Component unit test suites
```

---

## 🤝 Contributing

Contributions are welcomed! Feel free to report issues or submit PRs:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/EpicGameFeature`)
3. Commit your Changes (`git commit -m 'feat: Add EpicGameFeature'`)
4. Push to the Branch (`git push origin feature/EpicGameFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.

---

<div align="center">
  <sub>Maintained by <a href="https://github.com/Patel-Trupt28">Patel-Trupt28</a>. If you enjoy GAMEMART, give it a ⭐ on GitHub!</sub>
</div>
