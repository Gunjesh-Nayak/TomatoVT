import React, { useState, useContext } from 'react'
import './Navbar.css'
import { Link, useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
// import { assets } from '../../assets';
const Navbar = ({ setshowLogin }) => {
    const [menu, setmenu] = useState("home");
    const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
    const navigate = useNavigate();
    const location = useLocation();
    const handleDoubleClick = (e) => {
        e.preventDefault(); // stop the default link action
        const targetEl = document.getElementById('head');
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'auto' });
        }
    };
    const Logout = () => {
        localStorage.removeItem("token");
        setToken("");
        alert("Logged out successfully");
        navigate('/');
    }

    return (
        <div>
            <nav className="navbar">
                <Link to={'/'}><img src="logo.png" alt="logo" className='logo' /></Link>
                <ul className="navbar-menu" >
                    <Link
                        to={location.pathname === '/' ? '#head' : '/'}
                        onClick={() => setmenu('home')}
                        onDoubleClick={handleDoubleClick}
                        className={menu === 'home' ? 'active' : ''}
                    >
                        Home
                    </Link>
                    <li onClick={() => { setmenu('menu') }} className={menu === 'menu' ? 'active' : ''}> <a href="#explore-menu">Menu</a> </li>
                    <li onClick={() => { setmenu('mobile-app') }} className={menu === 'mobile-app' ? 'active' : ''}> <a href="#explore-app">Mobile-App</a> </li>
                    <li onClick={() => { setmenu('contact-us') }} className={menu === 'contact-us' ? 'active' : ''}> <a href="#footer">Contact-Us</a> </li>
                </ul>
                <div className="navbar-right">

                    <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 50 50">
                        <path d="M 21 3 C 11.601563 3 4 10.601563 4 20 C 4 29.398438 11.601563 37 21 37 C 24.355469 37 27.460938 36.015625 30.09375 34.34375 L 42.375 46.625 L 46.625 42.375 L 34.5 30.28125 C 36.679688 27.421875 38 23.878906 38 20 C 38 10.601563 30.398438 3 21 3 Z M 21 7 C 28.199219 7 34 12.800781 34 20 C 34 27.199219 28.199219 33 21 33 C 13.800781 33 8 27.199219 8 20 C 8 12.800781 13.800781 7 21 7 Z"></path>
                    </svg>
                    <Link to='/cart'><div className="navbar-search-icon">
                        <img width="30" height="30" src="https://img.icons8.com/sf-black-filled/30/shopping-cart.png" alt="shopping-cart" />
                        <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
                    </div>
                    </Link>

                    {!token ? <button className="signin" onClick={() => { setshowLogin(true) }}>Sign in</button> 
                    : <div className='navbar-profile'>
                        <img src="profile_icon.png" alt="" />
                        <ul className='navbar-profile-dropdown'>
                            <li onClick={()=>navigate('/myorders')} > <img src="bag_icon.png" alt="" /> <p >Orders</p> </li>
                            <hr />
                            <li onClick={Logout}> <img src="logout_icon.png" alt="" /> <p>Logout</p> </li>
                        </ul>
                    </div> }
                    {/* <button className="signin" onClick={() => { setshowLogin(true) }}>Sign in</button> */}
                </div>
            </nav>
        </div>
    )
}

export default Navbar
