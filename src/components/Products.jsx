import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/i1.jpg';
import image2 from '../assets/images/i2.jpg';
import image3 from '../assets/images/i3.jpg';
import image4 from '../assets/images/i4.jpg';
import image5 from '../assets/images/i5.jpg';
import image6 from '../assets/images/i6.jpg';
import image7 from '../assets/images/i7.jpg';
import image8 from '../assets/images/i8.jpg';
import image9 from '../assets/images/i9.jpg';


import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/style.css';

import 'bootstrap/dist/js/bootstrap.bundle.min';

function Products() {


const products = [
  {
    id: 1,
    name: "Rose Elegance",
    price: "₹665",
    description: "Timeless blend of roses and soft vanilla for romantic souls.",
    image: image1,
  },
  {
    id: 2,
    name: "Citrus Glow",
    price: "₹765",
    description: "Fresh citrus notes to energize your senses all day long.",
    image: image2,
  },
  {
    id: 3,
    name: "Midnight Oud",
    price: "₹865",
    description: "Mysterious oud fragrance perfect for evening sophistication.",
    image: image3,
  },
  {
    id: 4,
    name: "Saffron Luxe",
    price:"₹965",
    description: "Rich, warm fragrance loved by our customers worldwide.",
    image: image4,
  },
  {
    id: 5,
    name: "Vanilla Bloom",
    price: "₹1065",
    description: "Sweet and soft aroma perfect for everyday wear.",
    image: image5,
  },
  {
    id: 6,
    name: "Blue Escape",
    price: "₹665",
    description: "Seasonal floral fragrance available only this winter.",
    image: image6,
  },


 {
    id: 7,
    name: "Royal MUsk",
    price:"₹985",
    description: "Rich, warm fragrance loved by our customers worldwide.",
    image: image7,
  },
  {
    id: 8,
    name: "Intense Night",
    price: "₹785",
    description: "Sweet and soft aroma perfect for everyday wear.",
    image: image8,
  },
  {
    id: 9,
    name: "Shadow Scent",
    price: "₹885",
    description: "Seasonal floral fragrance available only this winter.",
    image: image9,
  },








];


    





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

      
            

     

        <h1 className="display-4 fw-bold text-center mb-4">Our Perfume Collection</h1>
        <p className="lead text-center mb-5">
          Explore luxury perfumes curated for every mood and occasion.
        </p>
      


   

      {/* Products Grid */}
      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="image-container">
              <img src={product.image} alt={product.name} />
            </div>
            <h3>{product.name}</h3>
            <p className="product-desc">{product.description}</p>
            <span className="price">{product.price}</span>
            <button className="btn btn-accent">Add to Cart</button>
          </div>
        ))}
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

export default Products;
