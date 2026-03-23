import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/P1.jpg';
import image2 from '../assets/images/p2.jpg';
import image3 from '../assets/images/p3.jpg';
import image4 from '../assets/images/l1.jpg';

import FlyingPosters from './FlyingPosters';
import RippleGrid from './RippleGrid';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/style.css';

import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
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

      {/* HERO SECTION */}
        <div style={{ position: 'relative', width: '100%', minHeight: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }} className="rounded">
          <RippleGrid
            enableRainbow={false}
            gridColor="#ffffff"
            rippleIntensity={0.05}
          />
          <div
  className=" p-5 rounded text-center"
  style={{ position: 'relative', zIndex: 1, maxWidth: '800px', color: '#f1f1f1' }}
>
  <h3 className="display-4 fw-bold mb-4" style={{ color: '#f1f1f1' }}>
    Discover Your Signature Scent
  </h3>
  <p className="lead mb-4" style={{ color: '#f1f1f1' }}>
    Luxury perfumes crafted to express your individuality and elegance.
  </p>
  <Link
    to="/products"
    className="btn btn-light btn-lg rounded-pill px-4"
    style={{ color: '#f1f1f1' }}
  >
    Explore Collection
  </Link>
</div>
        </div>
      

      <br></br>

      {/* EXCLUSIVE COLLECTION */}
      <section className="collection" id="collection">
        <h2 className="section-title">Exclusive Collection</h2>
        <br></br>
        <div className="cards">
          <div className="card">
            <img src={image1} alt="Rose Elegance" />
            <h3>Rose Elegance</h3>
            <p>Timeless blend of roses and soft vanilla for romantic souls.</p>
            <span className="price">₹865</span>
            <a href="#shop" className="btn-card">Buy Now</a>
          </div>
          <div className="card">
            <img src={image2} alt="Citrus Glow" />
            <h3>Citrus Glow</h3>
            <p>Fresh citrus notes to energize your senses all day long.</p>
            <span className="price">₹955</span>
            <a href="#shop" className="btn-card">Buy Now</a>
          </div>
          <div className="card">
            <img src={image3} alt="Midnight Oud" />
            <h3>Midnight Oud</h3>
            <p>Mysterious oud fragrance perfect for evening sophistication.</p>
            <span className="price">₹1075</span>
            <a href="#shop" className="btn-card">Buy Now</a>
          </div>
        </div>
      </section>

     

      {/* LIMITED EDITION */}
      <section className="limited" id="limited">
        <h2 className="section-title">Limited Edition</h2>
        <div style={{ height: '500px', width: '100%', position: 'relative' }}>
          <FlyingPosters
            items={[ image4 ]}
            planeWidth={300}
            planeHeight={400}
            distortion={2.5}
            scrollEase={0.05}
            cameraFov={45}
            cameraZ={20}
          />
        </div>
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
      <a href="#shop" className="btn-card" style={{ display: 'inline-block', marginTop: '10px' }}> WINTER BLOSSOM</a>
        </div>
      </section>

      {/* FRAGRANCE NOTES */}
      <section className="notes">
        <h2 className="section-title">Fragrance Notes</h2>
        <div className="notes-cards">
          <div className="note-card">
            <h3>Top Notes</h3>
            <p>Citrus, Bergamot, Green Apple</p>
          </div>
          <div className="note-card">
            <h3>Middle Notes</h3>
            <p>Rose, Jasmine, Lavender</p>
          </div>
          <div className="note-card">
            <h3>Base Notes</h3>
            <p>Vanilla, Sandalwood, Musk</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="cards">
          <div className="card">
            <p>"Absolutely love Rose Elegance! It has become my signature scent."</p>
            <span>- Ram s.</span>
          </div>
          <div className="card">
            <p>"Citrus Glow is so fresh and uplifting. I wear it daily!"</p>
            <span>- shalini K.</span>
          </div>
        </div>
      </section>
<br></br>
      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2 className="section-title">Subscribe for Exclusive Offers</h2>
        <form>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit" className="btn">Subscribe</button>
        </form>
      </section>

      
      
<br></br>
      
  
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

export default Home;
