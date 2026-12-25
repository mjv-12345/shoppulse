import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../axios";
import AppContext from "../Context/Context";

const Home = ({ selectedCategory }) => {
  const { data, isError, addToCart, refreshData } = useContext(AppContext);
  const [products, setProducts] = useState([]);
  const [isDataFetched, setIsDataFetched] = useState(false);

  useEffect(() => {
    if (!isDataFetched) {
      refreshData();
      setIsDataFetched(true);
    }
  }, [refreshData, isDataFetched]);

  useEffect(() => {
    if (data && data.length > 0) {
      const fetchImagesAndUpdateProducts = async () => {
        const updatedProducts = await Promise.all(
          data.map(async (product) => {
            try {
              const response = await axios.get(
                `${API_BASE_URL}/api/product/${product.id}/image`,
                { responseType: "blob" }
              );
              const imageUrl = URL.createObjectURL(response.data);
              return { ...product, imageUrl };
            } catch (error) {
              console.error(
                "Error fetching image for product ID:",
                product.id,
                error
              );
              return { ...product, imageUrl: "placeholder-image-url" };
            }
          })
        );
        setProducts(updatedProducts);
      };

      fetchImagesAndUpdateProducts();
    }
  }, [data]);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  if (isError) {
    return (
      <h2 className="text-center" style={{ padding: "10rem" }}>
        Something went wrong...
      </h2>
    );
  }
  return (
    <>
      <div className="grid">
        {filteredProducts.length === 0 ? (
          <div className="empty-state text-center">
            <i className="bi bi-box-seam empty-state-icon"></i>
            <h2 className="mt-3 mb-1">No Products Available</h2>
            <p className="text-muted mb-0">
              Add a product from the navigation bar to get started.
            </p>
          </div>
        ) : (
          filteredProducts.map((product) => {
            const { id, brand, name, price, imageUrl } = product;
            const isAvailable = product.available ?? product.productAvailable;
            return (
              <div
                className={`card product-grid-card mb-3 ${
                  !isAvailable ? "out-of-stock" : ""
                }`}
                key={id}
              >
                <Link
                  to={`/product/${id}`}
                  className="product-card-link"
                >
                  <div className="product-image-wrapper">
                    <img
                      src={imageUrl}
                      alt={name}
                      className="product-card-img"
                    />
                    <span
                      className={`stock-badge ${
                        isAvailable ? "in-stock" : "out-stock"
                      }`}
                    >
                      {isAvailable ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                  <div className="card-body product-card-body">
                    <div>
                      <h5 className="card-title product-card-title">
                        {name.toUpperCase()}
                      </h5>
                      <span className="card-brand">{"~ " + brand}</span>
                    </div>
                    <div className="product-card-footer">
                      <h5 className="card-text product-card-price">
                        {"$" + price}
                      </h5>
                      <button
                        className="btn btn-primary w-100 add-cart-btn"
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product);
                        }}
                        disabled={!isAvailable}
                      >
                        {isAvailable ? "Add to Cart" : "Out of Stock"}
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default Home;
