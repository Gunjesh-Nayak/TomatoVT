import axios from "axios";
import React, { useState, useEffect } from "react";
// import { food_list } from '../../../public/assets';

export const StoreContext = React.createContext(null);

const StoreContextProvider = (params) => {
  const [cartItems, setcartItems] = useState({});
  const url = "http://localhost:4000";
  const [token, setToken] = useState("");
  const [food_list, setFoodList] = useState([]);

  const addToCart = async (itemId) => {
    if (!cartItems[itemId]) {
      console.log("FoodItem rendered with id:", itemId);

      setcartItems((prevItems) => ({
        ...prevItems,
        [itemId]: 1,
      }));
    } else {
      setcartItems((prevItems) => ({
        ...prevItems,
        [itemId]: prevItems[itemId] + 1,
      }));
    }
    if (token) {
      await axios.post(
        url + "/api/cart/add",
        { itemId },
        { headers: { token } }
      );
    }
  };

  const removeFromCart = async(itemId) => {
    if (cartItems[itemId] > 1) {
      setcartItems((prevItems) => ({
        ...prevItems,
        [itemId]: prevItems[itemId] - 1,
      }));
    } else {
      const updatedItems = { ...cartItems };
      delete updatedItems[itemId];
      setcartItems(updatedItems);
    }
    if (token) {
      await axios.post(
        url + "/api/cart/remove",
        { itemId },
        { headers: { token } }
      );
    }
  };

  const fetchFoodItems = async () => {
    try {
      const response = await axios.get(url + "/api/foods/list");
      setFoodList(response.data.foods);
      // console.log("Fetched food items:", response);        // Debugging line to check the response
    } catch (error) {
      alert("Failed to fetch food items:", error);
    }
  };

  const loadCartData = async (token) => {
    const response = await axios.post(url + "/api/cart/get", {}, { headers: { token } });
    setcartItems(response.data.cartData);
  }

  // useEffect(() => {
  //   console.log("Cart Items Updated:", cartItems);
  // }, [cartItems]);

  useEffect(() => {
    async function loadData() {
      await fetchFoodItems(); // Fetch food items from the backend

      if (localStorage.getItem("token")) {
        //to stay logged in after refresh
        setToken(localStorage.getItem("token"));
        await loadCartData(localStorage.getItem("token"));
      }
    }
    loadData();
    console.log(food_list);
  }, []);

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let iteminfo = food_list.find((food) => food._id === item);
        totalAmount += iteminfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const contextValue = {
    food_list,
    cartItems,
    setcartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {params.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
