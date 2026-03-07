import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = () => {
  return (
    <div className="navbar">

        <div className="navbar-left">
            <img src={assets.logo} alt="logo" className="logo"/>
            <h2 className="admin-title">Food Delivery Admin Panel</h2>
        </div>

        <div className="navbar-right">
            <p className="admin-text">Welcome, Admin</p>
        </div>

    </div>
  )
}

export default Navbar
