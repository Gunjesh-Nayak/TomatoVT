import React, { useContext } from 'react';
import './Fooditems.css';
import { StoreContext } from '../context/StoreContext';

const FoodItems = ({ id, name, price, description, image }) => {

  const { cartItems, addToCart, removeFromCart ,url } = useContext(StoreContext);

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img className='food' src={url +'/images/'+ image} alt={name} />
        {
          !cartItems[id] ?
            <img className='add' onClick={() => addToCart(id)} src="add_icon_white.png" alt="" />
            :
            <div className='food-item-counter'>
              <img onClick={() => removeFromCart(id)} src="remove_icon_red.png" alt="" />
              <p>{cartItems[id]}</p>  {/* ✅ correct */}
              <img onClick={() => addToCart(id)} src="add_icon_green.png" alt="" />
            </div>
        }
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src="rating_starts.png" alt="" />
        </div>
        <p className="food-items-desc">{description}</p>
        <p className="food-item-price">₹{price}</p>
      </div>
    </div>
  )
}

export default FoodItems;
