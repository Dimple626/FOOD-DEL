import React from "react";
import "./Success.css";
import { useNavigate } from "react-router-dom";

const Success = () => {

  const navigate = useNavigate();

  return (
    <div className="success-page">
      <div className="success-card">

        <h1>🎉 Order Placed Successfully!</h1>

        <p>Your delicious food is being prepared.</p>

        <button onClick={()=>navigate("/myorders")}>
          View My Orders
        </button>

      </div>
    </div>
  );
};

export default Success;