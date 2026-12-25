import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../axios";
import AppContext from "../Context/Context";

const Navbar = ({ onSelectCategory }) => {
  const { cart } = useContext(AppContext);
  const navigate = useNavigate();

  const getInitialTheme = () => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme ? storedTheme : "light-theme";
  };

  const [theme, setTheme] = useState(getInitialTheme());
  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [noResults, setNoResults] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const handleChange = async (value) => {
    setInput(value);
    if (value.trim().length >= 1) {
      setShowSearchResults(true);
      try {
        const response = await axios.get(
          `${API_BASE_URL}/api/products/search?keyword=${encodeURIComponent(value.trim())}`
        );
        setSearchResults(response.data);
        setNoResults(response.data.length === 0);
      } catch (error) {
        console.error("Error searching:", error);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  const handleCategorySelect = (category) => {
    onSelectCategory(category);
    navigate("/");
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const categories = [
    "Laptop",
    "Headphone",
    "Mobile",
    "Electronics",
    "Toys",
    "Fashion",
  ];

  return (
    <header>
      <nav className="navbar navbar-expand-lg fixed-top">
        <div className="container-fluid nav-inner">
          <Link
            className="navbar-brand"
            to="/"
            onClick={() => onSelectCategory("")}
          >
            <span className="brand-mark" aria-hidden="true" />
            <span>ShopPulse</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 nav-links-group">
              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/"
                  onClick={() => onSelectCategory("")}
                >
                  Store
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/add_product">
                  Add Product
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#categories"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Categories
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={() => handleCategorySelect("")}
                    >
                      All Products
                    </button>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        className="dropdown-item"
                        onClick={() => handleCategorySelect(category)}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>

            <div className="nav-actions">
              <div className="search-wrap">
                <i className="bi bi-search search-icon" aria-hidden="true"></i>
                <input
                  className="form-control search-input"
                  type="search"
                  placeholder="Search products..."
                  aria-label="Search products"
                  value={input}
                  onChange={(e) => handleChange(e.target.value)}
                  onFocus={() => {
                    if (input.trim().length >= 1) setShowSearchResults(true);
                  }}
                  onBlur={() => setTimeout(() => setShowSearchResults(false), 180)}
                />
                {showSearchResults && (
                  <ul className="list-group search-dropdown">
                    {searchResults.length > 0 ? (
                      searchResults.map((result) => (
                        <li key={result.id} className="list-group-item">
                          <Link
                            to={`/product/${result.id}`}
                            className="search-result-link"
                            onClick={() => setShowSearchResults(false)}
                          >
                            <span>{result.name}</span>
                            <span className="search-result-price">
                              ${Number(result.price).toLocaleString()}
                            </span>
                          </Link>
                        </li>
                      ))
                    ) : (
                      noResults && (
                        <li className="list-group-item no-results-message">
                          No matching products
                        </li>
                      )
                    )}
                  </ul>
                )}
              </div>

              <Link to="/cart" className="nav-link cart-pill" aria-label="Cart">
                <i className="bi bi-bag"></i>
                <span>Bag</span>
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </Link>

              <button
                className="theme-btn"
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle color theme"
              >
                {theme === "dark-theme" ? (
                  <i className="bi bi-sun"></i>
                ) : (
                  <i className="bi bi-moon"></i>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
