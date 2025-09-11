import React from 'react'
import './Footer.css';

const Footer = () => {
    return (
        < div className='footer' id='footer'>
        <div className='footer-content'>
            <div className="footer-content-left">
                <img src="logo.png" alt="tTOMATO" />
                <p>
                    Welcome to Tomato, your ultimate solution for fast and reliable food ordering and delivery! Our application is designed to connect food enthusiasts with their favorite restaurants and provide a seamless ordering experience. With Tomato, you can explore a wide variety of cuisines, customize your orders, and enjoy fast deliveries right to your doorstep.
                </p>

                <div className="footer-social-icon">
                    <img src="facebook_icon.png" alt="facebook" />
                    <img src="linkedin_icon.png" alt="linkedin" />
                    <img src="twitter_icon.png" alt="twitter" />
                </div>

            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>

            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul className=''>
                    <li>+91 1234567890</li>
                    <li>
                        <address>
                            <a href="mailto:abc.onlinehost@gmail.com">abc.onlinehost@gmail.com</a>
                            {/* abc.onlinehost@gmail.com */}
                            </address>
                            </li>

                </ul>

            </div>

        </div>
            <hr />
            <div className="code-by">
                <h3>Coded by ® Gunjesh Nayak</h3>
            </div>
</div>
    )
}
export default Footer 
