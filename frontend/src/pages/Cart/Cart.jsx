
import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../Context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount, url } =
    useContext(StoreContext);

  const navigate = useNavigate();

  return (
    <div className="cart-container">
      <h1 className="cart-heading">🛒 Your Shopping Cart</h1>

      <div className="cart-items">
        <div className="cart-items-title">
          <p>Item</p>
          <p>Name</p>
          <p>Price</p>
          <p>Qty</p>
          <p>Total</p>
          <p>Remove</p>
        </div>

        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={item._id} className="cart-items-row">
                <img src={url + "/images/" + item.image} alt="" />

                <p className="item-name">{item.name}</p>

                <p className="price">${item.price}</p>

                <p className="quantity">{cartItems[item._id]}</p>

                <p className="total">
                  ${item.price * cartItems[item._id]}
                </p>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item._id)}
                >
                  ❌
                </button>
              </div>
            );
          }
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Summary</h2>

          <div className="summary-row">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>

          <div className="summary-row">
            <p>Delivery Fee</p>
            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
          </div>

          <div className="summary-row total-price">
            <b>Total</b>
            <b>
              ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
            </b>
          </div>

          <button
            className="checkout-btn"
            onClick={() => navigate("/order")}
          >
            Proceed to Checkout →
          </button>
        </div>

        <div className="cart-promocode">
          <p>Have a Promo Code?</p>

          <div className="promo-input">
            <input type="text" placeholder="Enter promo code" />
            <button>Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;