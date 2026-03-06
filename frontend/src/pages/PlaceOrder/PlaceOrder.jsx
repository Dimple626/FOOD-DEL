
import React from "react";
import "./PlaceOrder.css";
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  return (
    <form className="place-order">

      {/* LEFT SIDE - DELIVERY INFO */}
      <div className="place-order-left">

        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input type="text" placeholder="First Name" required />
          <input type="text" placeholder="Last Name" required />
        </div>

        <input type="email" placeholder="Email Address" required />

        <input type="text" placeholder="Street Address" required />

        <div className="multi-fields">
          <input type="text" placeholder="City" required />
          <input type="text" placeholder="State" required />
        </div>

        <div className="multi-fields">
          <input type="text" placeholder="Zip Code" required />
          <input type="text" placeholder="Country" required />
        </div>

        <input type="text" placeholder="Phone Number" required />

      </div>

      {/* RIGHT SIDE - ORDER SUMMARY */}

      <div className="place-order-right">

        <div className="cart-total">

          <h2>Order Summary</h2>

          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>$120</p>
          </div>

          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>$2</p>
          </div>

          <hr />

          <div className="cart-total-details">
            <b>Total</b>
            <b>$122</b>
          </div>

          <button type="submit">PLACE ORDER</button>

        </div>

      </div>

    </form>
  );
};

export default PlaceOrder;
