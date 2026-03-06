
import React, { useContext, useState } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {

  const { cartItems, food_list, removeFromCart } = useContext(StoreContext);
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  // Calculate subtotal
  const subtotal = food_list.reduce((total, item) => {
    if (cartItems[item._id] > 0) {
      return total + item.price * cartItems[item._id];
    }
    return total;
  }, 0);

  // Delivery fee logic
  const deliveryFee = subtotal === 0 ? 0 : 2;

  // Total price
  const total = subtotal + deliveryFee - discount;

  // Promo code logic
  const applyPromo = () => {

    if (promoCode === "SAVE10") {
      setDiscount(subtotal * 0.10);
      setMessage("🎉 10% discount applied!");
    }

    else if (promoCode === "FOOD20") {
      setDiscount(20);
      setMessage("🔥 $20 discount applied!");
    }

    else {
      setDiscount(0);
      setMessage("❌ Invalid promo code");
    }

  };

  return (
    <div className="cart">

      {/* CART ITEMS */}

      <div className="cart-items">

        <div className="cart-items-title">
          <p>Image</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        <hr />

        {food_list.map((item) => {

          if (cartItems[item._id] > 0) {

            return (

              <div className="cart-items-title cart-items-item" key={item._id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <p>{item.name}</p>

                <p>${item.price}</p>

                <p>{cartItems[item._id]}</p>

                <p>${(item.price * cartItems[item._id]).toFixed(2)}</p>

                <p
                  className="remove-btn"
                  onClick={() => removeFromCart(item._id)}
                >
                  x
                </p>

              </div>

            );

          }

          return null;

        })}

      </div>


      {/* CART BOTTOM SECTION */}

      <div className="cart-bottom">

        {/* CART TOTAL */}

        <div className="cart-total">

          <h2>Cart Totals</h2>

          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${subtotal.toFixed(2)}</p>
          </div>

          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>${deliveryFee}</p>
          </div>

          <div className="cart-total-details">
            <p>Discount</p>
            <p>- ${discount.toFixed(2)}</p>
          </div>

          <hr />

          <div className="cart-total-details">
            <b>Total</b>
            <b>${total.toFixed(2)}</b>
          </div>

          <button
            disabled={subtotal === 0}
            onClick={() => navigate("/order")}
          >
            PROCEED TO CHECKOUT
          </button>

        </div>


        {/* PROMO CODE */}

        <div className="cart-promocode">

          <p>If you have a promo code, enter it here</p>

          <div className="cart-promocode-input">

            <input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />

            <button onClick={applyPromo}>Apply</button>

          </div>

          <p className="promo-message">{message}</p>

          <div className="available-offers">

            <h4>Available Offers</h4>

            <p>🎉 SAVE10 – Get 10% off</p>

            <p>🔥 FOOD20 – Get $20 off</p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;