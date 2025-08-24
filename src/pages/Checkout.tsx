import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinus, faPlus, faTrashAlt, faArrowRight, faShieldAlt } from "@fortawesome/free-solid-svg-icons";

const Checkout = () => {
  const [quantity, setQuantity] = useState(1);

  const updateQuantity = (delta) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  const removeItem = () => {
    setQuantity(0);
  };

  const basePrice = 25.0;
  const subtotal = quantity * basePrice;
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <main className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold gradient-text">Shopping Pod</h1>
        <div className="text-secondary">
          Items in Cart: <span className="text-white">{quantity}</span>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Side */}
        <div className="col-lg-8">
          {quantity > 0 && (
            <div className="card-custom p-4 mb-4 hover-scale gradient-border rounded">
              <div className="row g-3 align-items-center glass-effect rounded p-3">
                <div className="col-md-3 text-center">
                  <img
                    src="https://m.media-amazon.com/images/I/61l906x+fZL._AC_SL1500_.jpg"
                    className="img-fluid rounded"
                    alt="Product"
                  />
                </div>
                <div className="col-md-7">
                  <h4 className="fw-bold">JBL Quantum 100 Gaming Headset</h4>
                  <p className="text-secondary small">
                    Detachable Voice-Focus Boom Mic, QuantumSOUND, Lightweight Headband, Memory Foam Cushion
                  </p>
                  <div className="d-flex align-items-center gap-4">
                    <div className="d-flex align-items-center border rounded px-3 py-1">
                      <button className="btn btn-link text-secondary p-0" onClick={() => updateQuantity(-1)}>
                        <FontAwesomeIcon icon={faMinus} />
                      </button>
                      <span className="mx-3 fw-bold">{quantity}</span>
                      <button className="btn btn-link text-secondary p-0" onClick={() => updateQuantity(1)}>
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </div>
                    <h5 className="fw-bold gradient-text mb-0">${subtotal.toFixed(2)}</h5>
                  </div>
                </div>
                <div className="col-md-2 text-center">
                  <button className="btn remove-btn text-secondary" onClick={removeItem}>
                    <FontAwesomeIcon icon={faTrashAlt} />
                    <span className="d-block small">Remove</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="col-lg-4">
          <div className="card-custom p-4 sticky-top glass-effect rounded" style={{ top: "6rem" }}>
            <h3 className="fw-bold mb-4 gradient-text">Order Summary</h3>
            <div className="d-flex justify-content-between mb-2">
              <span>Base Cost</span>
              <span>${basePrice.toFixed(2)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold mb-4">
              <span>Total</span>
              <span className="gradient-text">${total.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary w-100 d-flex justify-content-between align-items-center">
              <span>Checkout</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </button>
            <p className="text-center text-secondary mt-3 small">
              <FontAwesomeIcon icon={faShieldAlt} /> Secure Payment
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
