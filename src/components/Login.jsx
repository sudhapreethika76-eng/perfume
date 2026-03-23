import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/a1.jpg';
import image2 from '../assets/images/a2.jpg';


import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/style.css';

import 'bootstrap/dist/js/bootstrap.bundle.min';

function Login() {



  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'rgba(20, 20, 20, 0.4)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
          SCENTAURA
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      
<br></br>

      
     

          

        
    <div className="login-page">

      {/* LOGIN CARD */}
      <div className="login-container">

        <h2 className="login-title">Login  SCENTAURA</h2>
        

        <form className="login-form">
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />

          <div className="login-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <span className="forgot">Forgot Password?</span>
          </div>

          <button type="submit" className="btn-login">
            Login
          </button>
        </form>

        <p className="signup-text">
          Don’t have an account? <Link to="/Sign">Sign Up</Link>
        </p>

      </div>

    </div>
  


      
          

      
      
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h3>SCENTAURA</h3>
          <p>
            Discover luxury fragrances that express your unique personality
            and leave a lasting impression.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-section">
          <h3>Customer Support</h3>
          <ul>
            <li>Shipping & Delivery</li>
            <li>Returns Policy</li>
            <li>FAQs</li>
            <li>Help Center</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>📞 +91 9360814468   </p>
          <p>📧 scentaura@.com</p>
          <p>📍 Chennai, India</p>
        </div>

      </div>

      {/* SOCIAL */}
      <div className="footer-bottom">
        <div className="socials">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
        </div>

        <p>© 2026 SCENTAURA. All Rights Reserved.</p>
      </div>

    </footer>
  
        
            
    </>
  );
}

export default Login;
