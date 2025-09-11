import { React, use, useState , useContext} from "react";
import "./LoginPopUp.css";
import { StoreContext } from "../context/StoreContext";
import axios from "axios";

const LoginPopUp = ({ setshowLogin }) => {
  const [currState, setcurrState] = useState("Login");
  const {url , setToken} = useContext(StoreContext);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({ ...data, [name]: value });
  };


  const onLogin = async(e) => {
    e.preventDefault();
    let newUrl = url;
    if(currState === "Login"){
      newUrl += "/api/user/login";
    }else{
      newUrl += "/api/user/register";
    }

    const response = await axios.post(newUrl, data);
    if(response.data.success){
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        setshowLogin(false);
    }
    else{
      alert(response.data.message);
    }


  }


  return (
    <div className="login-popup">
      <form className="login-popup-container" onSubmit={onLogin}>
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => {
              setshowLogin(false);
            }}
            src="cross_icon.png"
            alt=""
          />
        </div>
        <div className="login-popup-input">
          {currState === "Login" ? (
            <></>
          ) : (
            <input
              type="text"
              name="name"
              onChange={onChangeHandler}
              value={data.name}
              placeholder="Enter your name"
              required
            />
          )}
          <input
            type="email"
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            placeholder="Enter your email"
            required
          />
          <input
            type="password"
            name="password"
            onChange={onChangeHandler}
            value={data.password}
            placeholder="Enter your password"
          />
          {currState === "sign up" && (
            <input type="password" placeholder="Confirm password" />
          )}
        </div>
        <button className="login" type="submit">
          {currState === "sign up" ? "create account" : "Login"}
        </button>
        <div className="login-popup-condition">
          <input type="checkbox" name="" id="" required />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span
              onClick={() => {
                setcurrState("sign up");
              }}
            >
              Click Here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span
              onClick={() => {
                setcurrState("Login");
              }}
            >
              Login
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopUp;
