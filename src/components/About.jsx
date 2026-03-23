import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/a1.jpg';
import image2 from '../assets/images/a2.jpg';


import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/style/style.css';

import 'bootstrap/dist/js/bootstrap.bundle.min';

function About() {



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

      
            

     <h1 className="display-4 fw-bold mb-3">About SCENTAURA</h1>
          <p className="lead mb-4">
            Crafting luxury perfumes that define elegance, individuality, and timeless sophistication.
          </p>

       
    
      {/* Brand Story */}
      <section className="brand-story container my-5">
        <div className="row align-items-center">
          <div className="col-md-6 mb-4 mb-md-0">
            <img src={image1} alt="About SCENTAURA" className="img-fluid rounded shadow"/>
          </div>
          <div className="col-md-6">
            <h2 className="mb-3">Our Story</h2>
            <p>
              SCENTAURA began with a passion for creating fragrances that evoke emotions
              and tell stories. Each perfume is meticulously crafted with premium ingredients,
              capturing the essence of luxury and sophistication.
            </p>
            <p>
              We believe that a perfume is more than a scent; it’s a statement of individuality.
              Our collections are designed to resonate with your personal style and personality.
            </p>
          </div>
        </div>
      </section>

      





      {/* PHILOSOPHY */}
      <section className="section light">
        <h2>Our Philosophy</h2>
        <p>
          We believe every scent tells a story. A fragrance is not just a smell,
          it’s an identity. Our goal is to help you discover your unique scent.
        </p>
      </section>

      {/* MISSION & VISION */}
      <section className="mission-vision">
        <h2 className="text-center mb-5">Mission & Vision</h2>

        <div className="mv-container">
          <div className="mv-card">
            <div className="icon">✨</div>
            <h3>Mission</h3>
            <p>
              To craft high-quality perfumes that inspire confidence,
              elegance, and individuality in every person.
            </p>
          </div>

          <div className="mv-card">
            <div className="icon">🌸</div>
            <h3>Vision</h3>
            <p>
              To become a globally recognized perfume brand known for
              luxury, creativity, and long-lasting fragrances.
            </p>
          </div>
        </div>
      </section>

      {/* CRAFTING PROCESS */}
      <section className="section container">
        <h2>Our Crafting Process</h2>
        <ul className="process">
          <li>🌿 Selecting premium natural ingredients</li>
          <li>🧪 Expert blending of fragrance notes</li>
          <li>⏳ Aging process for long-lasting scent</li>
          <li>✨ Final refinement and packaging</li>
        </ul>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section light">
        <h2>Why Choose Us</h2>
        <div className="features">
          <div>✔ Long-lasting fragrance</div>
          <div>✔ Skin-friendly ingredients</div>
          <div>✔ Unique luxury blends</div>
          <div>✔ Affordable premium quality</div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="section container">
        <h2>Sustainability</h2>
        <p>
          We are committed to eco-friendly practices. Our perfumes are cruelty-free
          and use sustainable ingredients and packaging.
        </p>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section light">
        <h2>Our Achievements</h2>
        <div className="achievements">
          <div>🌟 10,000+ Happy Customers</div>
          <div>🌟 Top Rated Perfume Brand</div>
          <div>🌟 50+ Unique Fragrances</div>
        </div>
      </section>

     

  



















      {/* Founder Section */}
      <section className="founder-section py-5 container text-center">
        <h2 className="mb-4">Meet Our Founder</h2>
        <div className="founder-img mb-3">
          <img src={image2} alt="Founder" className="img-fluid rounded-circle shadow"/>
        </div>
        <h5 className="fw-bold mb-2">Ananya </h5>
        <p className="text-light mb-0">
          Perfume Enthusiast & Founder of SCENTAURA. Dedicated to creating luxury fragrances
          that reflect individuality and timeless elegance.
        </p>
      </section>
      
    
  
  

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

export default About;
