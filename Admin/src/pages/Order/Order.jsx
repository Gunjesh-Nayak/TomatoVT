import React, { useEffect, useState } from 'react';
import './Order.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../../assets/assets';

const Order = ({ url }) => {
    const [orders, setOrders] = useState([]);

    const fetchOrders = async () => {
        try {
            const response = await axios.get(`${url}/api/order/list`);
            console.log("Full API response:", response.data);

            if (response.data.success) {

                setOrders(response.data.food);

                //   console.log(response.data);


                // console.log(response.data.success);

                // console.log(orders);

                // console.log(response.data.food);


            } else {
                toast.error('Error fetching orders');
            }
        } catch (err) {
            console.error(err);
            toast.error('Server error while fetching orders');
        }
    };

    const statusHandler = async (e , orderId) => {
        const response = await axios.post(`${url}/api/order/status`, {
            orderId: orderId,
            status: e.target.value
        });
        if (response.data.success) {
            toast.success('Status updated');
            await fetchOrders();
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);
    useEffect(() => {

        console.log("Orders updated:", orders);
    }, [orders]);



    return (
        <div className="list-add">
            <h2>All Orders</h2>

            {orders.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                orders.map((order) => (
                    <div key={order._id} className="order-item">
                        <img src={assets.parcel_icon} alt="Parcel" />
                        <div className="order-details">
                            <p className="order-item-food">
                                {order.items
                                    .map((item) => `${item.name} x ${item.quantity}`)
                                    .join(', ')}
                            </p>
                            <p className="order-item-name">
                                {order.address.firstName} {order.address.lastName}
                            </p>
                            <div className="order-item-address">


                                <span>{order.address.street},</span>
                                <span>
                                    {order.address.city}, {order.address.state},{' '}
                                    {order.address.country}, {order.address.zipCode}
                                </span>
                                <span>{order.address.phone}</span>
                                <span>Items: {order.items.length}</span>
                                <span>Amount: ₹{order.amount}</span>
                                <select name="" id="" onChange={(e) => statusHandler(e, order._id)} value={order.status}>
                                    <option value="Food Processing">Food Processing</option>
                                    <option value="Out for Delivery">Out for Delivery</option>
                                    <option value="Delivered">Delivered</option>
                                </select>
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default Order;
