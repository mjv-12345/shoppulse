import { useNavigate, useParams, Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import AppContext from "../Context/Context";
import axios, { API_BASE_URL } from "../axios";

const Product = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, refreshData } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [added, setAdded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/product/${id}`);
        setProduct(response.data);
        if (response.data.imageName) {
          fetchImage();
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    const fetchImage = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/api/product/${id}/image`,
          { responseType: "blob" }
        );
        setImageUrl(URL.createObjectURL(response.data));
      } catch {
        setImageUrl("");
      }
    };

    fetchProduct();
  }, [id]);

  const deleteProduct = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/api/product/${id}`);
      removeFromCart(Number(id));
      refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  if (!product) {
    return (
      <section className="store-container">
        <div className="empty-state">
          <p>Loading product…</p>
        </div>
      </section>
    );
  }

  const isAvailable = product.available ?? product.productAvailable;

  return (
    <section className="store-container">
      <Link to="/" className="back-link">
        <i className="bi bi-arrow-left"></i> Back to store
      </Link>

      <div className="product-detail-layout">
        <div className="product-detail-media">
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} className="detail-img" />
          ) : (
            <div className="image-fallback detail-fallback">
              <i className="bi bi-image"></i>
            </div>
          )}
        </div>

        <div className="product-detail-info">
          <div className="detail-top-meta">
            <span className="product-category-label">{product.category}</span>
            <span
              className={`stock-status ${
                isAvailable ? "in-stock" : "out-stock"
              }`}
            >
              <span className="stock-dot" />
              {isAvailable
                ? `${product.stockQuantity} in stock`
                : "Out of stock"}
            </span>
          </div>

          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-brand">{product.brand}</p>

          <div className="detail-price">
            ${Number(product.price).toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>

          <p className="detail-desc">{product.desc}</p>

          <div className="detail-actions">
            <button
              type="button"
              className="primary-cta-btn"
              onClick={handleAddToCart}
              disabled={!isAvailable}
            >
              {!isAvailable
                ? "Out of stock"
                : added
                ? "Added to bag"
                : "Add to bag"}
            </button>

            <button
              type="button"
              className="ghost-danger-btn"
              onClick={deleteProduct}
            >
              Delete
            </button>
          </div>

          <div className="detail-footnote">
            Listed on{" "}
            {product.releaseDate
              ? new Date(product.releaseDate).toLocaleDateString()
              : "—"}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Product;
