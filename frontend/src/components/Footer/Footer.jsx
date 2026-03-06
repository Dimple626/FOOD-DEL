
import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">

        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Experience the irresistible flavors of our restaurant, where every dish is a culinary masterpiece crafted with passion and served with love. Join us for an unforgettable dining experience that will tantalize your taste buds and leave you craving for more.
          </p>

          <div className="footer-social-icons">
            <a href="#"><img src={assets.facebook_icon} alt="Facebook" /></a>
            <a href="#"><img src={assets.twitter_icon} alt="Twitter" /></a>
            <a href="#"><img src={assets.linkedin_icon} alt="LinkedIn" /></a>
          </div>
        </div>

        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1 (123) 456-7890</li>
            <li>contact@restaurant.com</li>
          </ul>
        </div>

      </div>

      <p className="footer-copyright">
        &copy; 2023 Your Restaurant. All rights reserved.
      </p>
    </div>
  )
}

export default Footer