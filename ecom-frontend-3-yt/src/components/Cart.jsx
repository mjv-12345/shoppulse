import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AppContext from "../Context/Context";
import axios from "axios";
import { API_BASE_URL } from "../axios";
import CheckoutPopup from "./CheckoutPopup.jsx";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchImagesAndUpdateCart = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/products`);
        const backendProducts = response.data;
        const backendMap = new Map(backendProducts.map((p) => [p.id, p]));

        const updatedCartItems = cart.filter((item) => backendMap.has(item.id));
        const cartItemsWithImages = await Promise.all(
          updatedCartItems.map(async (item) => {
            const latest = backendMap.get(item.id);
            try {
              const imgResp = await axios.get(
                `${API_BASE_URL}/api/product/${item.id}/image`,
                { responseType: "blob" }
              );
              const imageFile = new File(
                [imgResp.data],
                latest?.imageName || "product-image",
                { type: imgResp.data.type }
              );
              const imageUrl = URL.createObjectURL(imgResp.data);
              return { ...latest, ...item, imageUrl, imageFile };
            } catch {
              return { ...latest, ...item, imageUrl: "", imageFile: null };
            }
          })
        );
        setCartItems(cartItemsWithImages);
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    if (cart.length) {
      fetchImagesAndUpdateCart();
    } else {
      setCartItems([]);
    }
  }, [cart]);

  useEffect(() => {
    const total = cartItems.reduce(
      (acc, item) => acc + Number(item.price) * item.quantity,
      0
    );
    setTotalPrice(total);
  }, [cartItems]);

  const handleIncreaseQuantity = (itemId) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          if (item.quantity < item.stockQuantity) {
            return { ...item, quantity: item.quantity + 1 };
          }
          alert("Cannot add more than available stock");
        }
        return item;
      })
    );
  };

  const handleDecreaseQuantity = (itemId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
          : item
      )
    );
  };

  const handleRemoveFromCart = (itemId) => {
    removeFromCart(itemId);
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleCheckout = async () => {
    try {
      for (const item of cartItems) {
        const { imageUrl, imageFile, imageName, imageData, imageType, quantity, ...rest } =
          item;
        const updatedStockQuantity = Math.max(0, item.stockQuantity - item.quantity);
        const updatedProductData = {
          ...rest,
          stockQuantity: updatedStockQuantity,
          available: updatedStockQuantity > 0,
        };

        const cartProduct = new FormData();
        if (imageFile) {
          cartProduct.append("imageFile", imageFile);
        }
        cartProduct.append(
          "product",
          new Blob([JSON.stringify(updatedProductData)], {
            type: "application/json",
          })
        );

        await axios.put(
          `${API_BASE_URL}/api/product/${item.id}`,
          cartProduct,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      }
      clearCart();
      setCartItems([]);
      setShowModal(false);
    } catch (error) {
      console.error("Error during checkout", error);
    }
  };

  return (
    <section className="store-container">
      <div className="bag-shell">
        <div className="bag-header">
          <h1 className="store-title">Shopping Bag</h1>
          <Link to="/" className="back-link mb-0">
            Continue shopping
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-bag empty-state-icon"></i>
            <h2>Your bag is empty</h2>
            <p>Browse the catalog to add products to your bag.</p>
            <Link to="/" className="primary-cta-btn mt-3 text-decoration-none">
              Explore store
            </Link>
          </div>
        ) : (
          <div className="bag-grid">
            <ul className="bag-list">
              {cartItems.map((item) => (
                <li key={item.id} className="bag-row">
                  <div className="bag-thumb">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} />
                    ) : (
                      <i className="bi bi-image"></i>
                    )}
                  </div>

                  <div className="bag-info">
                    <span className="product-category-label">{item.brand}</span>
                    <Link to={`/product/${item.id}`} className="bag-item-name">
                      {item.name}
                    </Link>
                    <span className="bag-unit-price">
                      ${Number(item.price).toLocaleString()} each
                    </span>
                  </div>

                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => handleDecreaseQuantity(item.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => handleIncreaseQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <div className="bag-line-total">
                    ${(Number(item.price) * item.quantity).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </div>

                  <button
                    type="button"
                    className="bag-remove-btn"
                    onClick={() => handleRemoveFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    <i className="bi bi-x-lg"></i>
                  </button>
                </li>
              ))}
            </ul>

            <aside className="bag-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>
                  ${totalPrice.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>
                  ${totalPrice.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <button
                type="button"
                className="primary-cta-btn w-100 mt-3"
                onClick={() => setShowModal(true)}
              >
                Checkout
              </button>
            </aside>
          </div>
        )}
      </div>

      <CheckoutPopup
        show={showModal}
        handleClose={() => setShowModal(false)}
        cartItems={cartItems}
        totalPrice={totalPrice}
        handleCheckout={handleCheckout}
      />
    </section>
  );
};

export default Cart;
