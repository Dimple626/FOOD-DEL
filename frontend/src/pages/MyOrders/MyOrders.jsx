import React, { useContext, useEffect, useState } from 'react'
import { StoreContext } from '../../context/StoreContext.jsx';
import axios from 'axios';
import { assets } from '../../assets/assets';
import './MyOrders.css'



const MyOrders = () => {
    const [data,setData] = useState([]);
    const {url,token} = useContext(StoreContext);
    
    
    const fetchOrders = async () => {
        try {
            console.log("Fetching orders with token:", token);
            console.log("URL:", url);
            const response = await axios.post(url+"/api/order/userorders",{},{headers:{token}});
            console.log("Response:", response.data);
            console.log("Response status:", response.status);
            console.log("Response headers:", response.headers);
            setData(response.data.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
            console.error("Error message:", error.message);
            console.error("Error response:", error.response);
        }
    }

    useEffect(()=>{
        console.log("MyOrders useEffect - token:", token);
        if (token) {
            fetchOrders();
        } else {
            console.log("No token found, user not logged in");
        }
    },[token])

    return (
        <div className='my-orders'>
        <h2 >My Orders</h2>
        <div className="container">
            {data.length === 0 ? (
                <p>You have no orders yet. Place your first order to see it here!</p>
            ) : (
                data.map((order,index)=>{
                    return (
                        <div key={index} className='my-orders-order'>
                            <img src={assets.parcel_icon} alt="" />
                            <p>{order.items.map((item,index)=>{
                                if (index === order.items.length-1) {
                                    return item.name+" x "+item.quantity
                                }
                                else{
                                    return item.name+" x "+item.quantity+","
                                }
                            })}</p>
                            <p>${order.amount}.00</p>
                            <p>Items: {order.items.length}</p>
                            <p><span>&#x25cf;</span> <b>{order.status}</b></p>
                            <button onClick={fetchOrders}>Track Order</button>
                        </div>
                    )
                })
            )}
        </div>
    </div>
  )
}

export default MyOrders