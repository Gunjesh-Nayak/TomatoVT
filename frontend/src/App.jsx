import { React } from "react";
import Navbar from "./components/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Cart from "./pages/cart/Cart";
import PlaceOrder from "./pages/placeOrder/PlaceOrder";
import Footer from "./components/footer/Footer";
import LoginPopUp from "./components/loginPopUp/LoginPopUp";
import { useState } from "react";
import Verify from "./pages/verify/Verify";
import Myorders from "./pages/myOrders/Myorders";

const App = () => {
  const [showLogin, setshowLogin] = useState(false);

  return (
    <div className="app">
      {showLogin ? <LoginPopUp setshowLogin={setshowLogin} /> : <></>}
      <Navbar setshowLogin={setshowLogin} />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path='#head' element={'#head'}/> */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/order" element={<PlaceOrder />} />
        {/* <Route path='*' element={<NotFound />} /> */}
        <Route path="/verify" element={<Verify />} />
        <Route path="/myorders" element={<Myorders />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
