import React, { useContext, useEffect, useState } from 'react';
import "./Myorders.css";
import { StoreContext } from '../../components/context/StoreContext';
import axios from 'axios';

const Myorders = () => {
  const { url, token } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        `${url}/api/order/userorders`,
        {},
        { headers: { token } }
      );
      setOrders(response.data.data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  if (loading) {
    return (
      <div className="myorders-loading">
        <div className="spinner"></div>
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="myorders">
      <h2>My Orders</h2>
      <div className="container">
        {orders.length === 0 ? (
          <p className="no-orders">You have no orders yet.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="my-orders-order">
              <img src="/parcel_icon.png" alt="Parcel" />
              <p>
                {order.items
                  .map((item) => `${item.name} x${item.quantity}`)
                  .join(", ")}
              </p>
              <p>₹{order.amount}.00</p>
              <p>Items:{order.items.length}</p>
              <p> <b>{order.status}</b> </p>
              <button onClick={fetchOrders}>Track Order </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Myorders;
