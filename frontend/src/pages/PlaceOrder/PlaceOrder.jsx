import React, { useContext, useState } from "react";
import "./PlaceOrder.css";
import { useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";

const PlaceOrder = () => {

  const navigate = useNavigate();
  const { getTotalCartAmount, token, food_list, cartItems, url, setCartItems } = useContext(StoreContext);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Please login to place an order");
      navigate("/login");
      return;
    }

    // Prepare order items
    let orderItems = [];
    food_list.forEach((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = { ...item };
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });

    let orderData = {
      address: formData,
      items: orderItems,
      amount: getTotalCartAmount() + 2, // Adding delivery fee
    };

    try {
      const response = await axios.post(url + "/api/order/place", orderData, { headers: { token } });
      
      if (response.data.success) {
        navigate("/success");
        // Clear cart after successful order
        setCartItems({});
      } else {
        alert("Failed to place order");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Error placing order. Please try again.");
    }
  };

  return (

    <form className="place-order" onSubmit={handleSubmit}>

      {/* LEFT SIDE - DELIVERY INFO */}

      <div className="place-order-left">

        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} placeholder="First Name" required />
          <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Last Name" required />
        </div>

        <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email Address" required />

        <input type="text" name="street" value={formData.street} onChange={handleInputChange} placeholder="Street Address" required />

        <div className="multi-fields">
          <input type="text" name="city" value={formData.city} onChange={handleInputChange} placeholder="City" required />
          <input type="text" name="state" value={formData.state} onChange={handleInputChange} placeholder="State" required />
        </div>

        <div className="multi-fields">
          <input type="text" name="zipcode" value={formData.zipcode} onChange={handleInputChange} placeholder="Zip Code" required />
          <input type="text" name="country" value={formData.country} onChange={handleInputChange} placeholder="Country" required />
        </div>

        <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number" required />

      </div>


      {/* RIGHT SIDE - ORDER SUMMARY */}

      <div className="place-order-right">

        <div className="cart-total">

          <h2>Order Summary</h2>

          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>

          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>$2</p>
          </div>

          <hr />

          <div className="cart-total-details">
            <b>Total</b>
            <b>${getTotalCartAmount() + 2}</b>
          </div>

          <button type="submit">
            PLACE ORDER
          </button>

        </div>

      </div>

    </form>
  );
};

export default PlaceOrder;
