import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../axios";
import AppContext from "../Context/Context";

const CATEGORIES = [
  "All",
  "Laptop",
  "Headphone",
  "Mobile",
  "Electronics",
  "Toys",
  "Fashion",
];

const Home = ({ selectedCategory, onSelectCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    refreshData();
  }, []);

  useEffect(() => {
    let active = true;

    const fetchImagesAndUpdateProducts = async () => {
      if (!data) return;
      if (data.length === 0) {
        if (active) {
          setProducts([]);
          setIsLoading(false);
        }
        return;
      }

      const updatedProducts = await Promise.all(
        data.map(async (product) => {
          try {
            const response = await axios.get(
              `${API_BASE_URL}/api/product/${product.id}/image`,
              { responseType: "blob" }
            );
            const imageUrl = URL.createObjectURL(response.data);
            return { ...product, imageUrl };
          } catch {
            return { ...product, imageUrl: "" };
          }
        })
      );

      if (active) {
        setProducts(updatedProducts);
        setIsLoading(false);
      }
    };

    fetchImagesAndUpdateProducts();
    return () => {
      active = false;
    };
  }, [data]);

  const filteredProducts = selectedCategory
    ? products.filter(
        (product) =>
          product.category?.toLowerCase() === selectedCategory.toLowerCase()
      )
    : products;

  const handleAdd = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  if (isError) {
    return (
      <section className="store-container">
        <div className="empty-state">
          <i className="bi bi-wifi-off empty-state-icon"></i>
          <h2>Unable to reach store server</h2>
          <p>
            The backend may be waking up. Refresh in a few seconds to load the
            catalog.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="store-container">
      <div className="store-header">
        <div>
          <span className="store-eyebrow">ShopPulse Catalog</span>
          <h1 className="store-title">Curated Hardware &amp; Essentials</h1>
          <p className="store-subtitle">
            Thoughtfully selected tech, audio, wearables, toys, and everyday
            carry.
          </p>
        </div>
        <div className="store-count">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </div>
      </div>

      <div className="category-bar" role="tablist" aria-label="Product categories">
        {CATEGORIES.map((category) => {
          const isAll = category === "All";
          const isActive = isAll
            ? !selectedCategory
            : selectedCategory?.toLowerCase() === category.toLowerCase();
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`category-pill ${isActive ? "active" : ""}`}
              onClick={() => onSelectCategory(isAll ? "" : category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="empty-state">
          <p>Loading catalog…</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="empty-state">
          <i className="bi bi-box-seam empty-state-icon"></i>
          <h2>No products in this category</h2>
          <p>Select another category or add a new product from the header.</p>
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => {
            const { id, brand, name, price, category, imageUrl } = product;
            const isAvailable = product.available ?? product.productAvailable;
            const justAdded = addedId === id;

            return (
              <article
                className={`product-card-item ${
                  !isAvailable ? "is-unavailable" : ""
                }`}
                key={id}
              >
                <Link to={`/product/${id}`} className="product-card-link">
                  <div className="product-image-frame">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={name}
                        className="product-card-img"
                      />
                    ) : (
                      <div className="image-fallback">
                        <i className="bi bi-image"></i>
                      </div>
                    )}
                  </div>

                  <div className="product-card-content">
                    <div className="product-meta-row">
                      <span className="product-category-label">{category}</span>
                      <span
                        className={`stock-status ${
                          isAvailable ? "in-stock" : "out-stock"
                        }`}
                      >
                        <span className="stock-dot" />
                        {isAvailable ? "In stock" : "Out of stock"}
                      </span>
                    </div>

                    <h2 className="product-title">{name}</h2>
                    <p className="product-brand">{brand}</p>

                    <div className="product-bottom-row">
                      <span className="product-price-tag">
                        ${Number(price).toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>

                      <button
                        type="button"
                        className={`add-bag-btn ${justAdded ? "added" : ""}`}
                        onClick={(e) => handleAdd(e, product)}
                        disabled={!isAvailable}
                      >
                        {!isAvailable
                          ? "Sold out"
                          : justAdded
                          ? "Added"
                          : "Add to bag"}
                      </button>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Home;
