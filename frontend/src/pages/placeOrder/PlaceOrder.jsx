import { useContext, useEffect } from "react";
import { StoreContext } from "../../components/context/StoreContext";
import "./PlaceOrder.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const placeOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } =
    useContext(StoreContext);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({ ...data, [name]: value });
  };
  // useEffect(() => {
  //  console.log(data);

  // }, [data])
  const placeOrder = async (e) => {
    e.preventDefault();
    let orderItems = [];
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item;
        itemInfo.quantity = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });
    // console.log(orderItems);
    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 2, // Converting to INR and adding delivery charge of ₹176
    };
    try {
      const response = await axios.post(
        `${url}/api/order/place`,
        orderData,
        { headers: { token } } // or Authorization: `Bearer ${token}`
      );

      if (response.data.success) {
        const { session_url } = response.data;
        window.location.replace(session_url); // Redirect to Stripe checkout
      } else {
        alert(response.data.message || "Error placing order");
      }
    } catch (error) {
      console.error("Order placement failed:", error);
      alert("Something went wrong while placing your order. Please try again.");
    }
  };
  const navigate = useNavigate();

  useEffect(()=>{
    if(!token){
      navigate('/cart')
    }
    else if(getTotalCartAmount()===0){
      navigate('/cart')
    }
  },[token])

  return (
    <form onSubmit={placeOrder} className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-field">
          <input
            name="firstName"
            onChange={onChangeHandler}
            value={data.firstName}
            type="text"
            placeholder="First name "
          />
          <input
            name="lastName"
            onChange={onChangeHandler}
            value={data.lastName}
            type="text"
            placeholder="last name"
          />
        </div>
        <input
          onChange={onChangeHandler}
          value={data.email}
          type="email"
          name="email"
          id=""
          placeholder="email"
        />
        <input
          onChange={onChangeHandler}
          value={data.street}
          name="street"
          type="text"
          placeholder="Street"
        />
        <div className="multi-field">
          <input
            onChange={onChangeHandler}
            value={data.city}
            name="city"
            type="text"
            placeholder="City "
          />
          <input
            onChange={onChangeHandler}
            value={data.state}
            name="state"
            type="text"
            placeholder="State"
          />
        </div>
        <div className="multi-field">
          <input
            onChange={onChangeHandler}
            value={data.zipCode}
            name="zipCode"
            type="text"
            placeholder="Zip code "
          />
          <input
            onChange={onChangeHandler}
            value={data.country}
            name="country"
            type="text"
            placeholder="Country"
          />
        </div>
        <input
          onChange={onChangeHandler}
          value={data.phone}
          name="phone"
          type="text"
          placeholder="phone"
        />
      </div>
      <div className="place-order-right"></div>
      <div className="cart-total">
        <h2>Cart Total</h2>
        <div>
          <div className="cart-total-detail">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr />
          <div className="cart-total-detail">
            <p>Delivery Fee</p>
            <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
          </div>
          <hr />
          <div className="cart-total-detail">
            <b>Total</b>
            <b>
              ${getTotalCartAmount() + (getTotalCartAmount() === 0 ? 0 : 2)}{" "}
            </b>
            {/* <b>₹{(getTotalCartAmount()+2)*88} </b> */}
          </div>
          <hr />
          <div className="cart-total-detail">
            <b>Total (INR)</b>
            {/* <b>${getTotalCartAmount()+2} </b> */}
            <b>
              ₹
              {(getTotalCartAmount() + (getTotalCartAmount() === 0 ? 0 : 2)) *
                88}{" "}
            </b>
          </div>
          <hr />
        </div>
        <button type="submit">PROCEED TO PAYMENT </button>
      </div>
    </form>
  );
};

export default placeOrder;
