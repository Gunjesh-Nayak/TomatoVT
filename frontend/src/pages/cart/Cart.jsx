import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { StoreContext } from '../../components/context/StoreContext';
import './Cart.css';
// import { food_list } from '../../../public/assets';

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount ,url} = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className='cart'>
      <div className="cart-item">
        <div className="cart-item-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />

        {food_list.map((food) => {
          if (cartItems[food._id] > 0) {
            return (
              <div className="cart-item-details" key={food._id}>
                <img src={url +'/images/'+food.image} alt={food.name} />
                <p>{food.name}</p>
                <p>₹{food.price}</p>
                <p>{cartItems[food._id]}</p>
                <p>₹{(food.price * cartItems[food._id]).toFixed(2)}</p>
                <button onClick={() => removeFromCart(food._id)}>Remove</button>
              </div>
            );
          }
          return null;
        })}

      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-detail">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>

            </div>
            <hr />
            <div className="cart-total-detail">
              <p>Delivery Fee</p>
              <p>₹{getTotalCartAmount()===0?0:2}</p>

            </div>
            <hr />
            <div className="cart-total-detail">
              <b>Total</b>
              <b>₹{getTotalCartAmount() + (getTotalCartAmount()===0?0:2)} </b>
              {/* <b>₹{(getTotalCartAmount()+2)*88} </b> */}

            </div>
            <hr />
            <div className="cart-total-detail">
              <b>Total (INR)</b>
              {/* <b>₹{getTotalCartAmount()+2} </b> */}
              <b>₹{(getTotalCartAmount() + (getTotalCartAmount()===0?0:2))} </b>

            </div>
            <hr />
          </div>
          <button onClick={() => { navigate('/order') }}>PROCEED TO CHECKOUT </button>
        </div>
        <div className="cart-promo-code">
          <div className="promo-code">
            <p>Enter your Redeem code </p>
            <div className="code-input">
              <input type="text" placeholder="Redeem here" />
              <button>Apply</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
