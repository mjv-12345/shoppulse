import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../axios";
import AppContext from "../Context/Context";

const AddProduct = () => {
  const { refreshData } = useContext(AppContext);
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    brand: "",
    desc: "",
    price: "",
    category: "",
    stockQuantity: "",
    releaseDate: "",
    available: true,
  });
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    if (!image) {
      alert("Please select a product image");
      return;
    }

    setSubmitting(true);
    const formData = new FormData();
    formData.append("imageFile", image);
    formData.append(
      "product",
      new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    try {
      await axios.post(`${API_BASE_URL}/api/product`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      await refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Error adding product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="store-container">
      <div className="form-shell">
        <div className="form-header">
          <span className="store-eyebrow">Catalog Management</span>
          <h1 className="store-title">Add New Product</h1>
          <p className="store-subtitle">
            Publish an item to any ShopPulse category with an image and live
            inventory count.
          </p>
        </div>

        <form className="product-form-card row g-3" onSubmit={submitHandler}>
          <div className="col-md-6">
            <label htmlFor="name" className="form-label">
              Product Name
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Studio Reference M1"
              onChange={handleInputChange}
              value={product.name}
              name="name"
              id="name"
              required
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="brand" className="form-label">
              Brand
            </label>
            <input
              type="text"
              name="brand"
              id="brand"
              className="form-control"
              placeholder="e.g. AcousticLab"
              value={product.brand}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="col-12">
            <label htmlFor="desc" className="form-label">
              Description
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Concise product specifications and materials"
              value={product.desc}
              name="desc"
              onChange={handleInputChange}
              id="desc"
              required
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="price" className="form-label">
              Price (USD)
            </label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              placeholder="199.00"
              onChange={handleInputChange}
              value={product.price}
              name="price"
              id="price"
              required
            />
          </div>

          <div className="col-md-6">
            <label htmlFor="category" className="form-label">
              Category
            </label>
            <select
              className="form-select"
              value={product.category}
              onChange={handleInputChange}
              name="category"
              id="category"
              required
            >
              <option value="">Select category</option>
              <option value="Laptop">Laptop</option>
              <option value="Headphone">Headphone</option>
              <option value="Mobile">Mobile</option>
              <option value="Electronics">Electronics</option>
              <option value="Toys">Toys</option>
              <option value="Fashion">Fashion</option>
            </select>
          </div>

          <div className="col-md-4">
            <label htmlFor="stockQuantity" className="form-label">
              Stock Quantity
            </label>
            <input
              type="number"
              className="form-control"
              placeholder="25"
              onChange={handleInputChange}
              value={product.stockQuantity}
              name="stockQuantity"
              id="stockQuantity"
              required
            />
          </div>

          <div className="col-md-4">
            <label htmlFor="releaseDate" className="form-label">
              Release Date
            </label>
            <input
              type="date"
              className="form-control"
              value={product.releaseDate}
              name="releaseDate"
              onChange={handleInputChange}
              id="releaseDate"
              required
            />
          </div>

          <div className="col-md-4">
            <label htmlFor="imageFile" className="form-label">
              Product Image
            </label>
            <input
              id="imageFile"
              className="form-control"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </div>

          <div className="col-12">
            <div className="form-check mt-1">
              <input
                className="form-check-input"
                type="checkbox"
                name="available"
                id="gridCheck"
                checked={product.available}
                onChange={(e) =>
                  setProduct({ ...product, available: e.target.checked })
                }
              />
              <label className="form-check-label" htmlFor="gridCheck">
                Available for purchase
              </label>
            </div>
          </div>

          <div className="col-12 pt-2">
            <button
              type="submit"
              className="primary-cta-btn"
              disabled={submitting}
            >
              {submitting ? "Publishing…" : "Publish Product"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddProduct;
