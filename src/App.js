import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import GameList from './GameList';
import Cart from './Pages/Cart';
import AboutUs from './Pages/AboutUs';
import Order from './Pages/Order';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import { CartProvider } from './CartContext';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [noResults, setNoResults] = useState(false);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleNoResults = (status) => {
    setNoResults(status);
  };

  return (
    <CartProvider>
      <Router>
        <div className="App">
          <header className="navbar">
            <div className="logo">GAME MART</div>
            <nav className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/cart">Cart</Link>
              <Link to="/order">Orders</Link>
              <Link to="/login">Sign Up</Link>
            </nav>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={handleSearchChange}
                aria-label="Search games"
              />
              <button className="btn-primary" onClick={() => {}}>
                Search
              </button>
            </div>
          </header>

          {noResults && (
            <div className="no-results-alert-app">
              <p>No games found in our store matching your search.</p>
            </div>
          )}

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <div className="main-content-container">
                    <section className="hero">
                      <div className="hero-content">
                        <h1>Welcome to GAME MART</h1>
                        <p>
                          Discover the hottest titles—from GTA classics to upcoming
                          blockbusters
                        </p>
                        <button className="btn-primary">Shop Now</button>
                      </div>
                    </section>

                    <section className="game-gallery">
                      <h2>Popular & Upcoming Games</h2>
                      <div className="game-container list-view">
                        <GameList searchQuery={searchQuery} onNoResults={handleNoResults} />
                      </div>
                    </section>
                  </div>
                </>
              }
            />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/order" element={<Order />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>

          <footer className="footer">
            <p>&copy; 2025 GAME MART. All rights reserved.</p>
          </footer>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;