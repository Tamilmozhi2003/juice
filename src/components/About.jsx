import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image6 from '../assets/images/about.jpg';
import image7 from '../assets/images/insta1.jpg';
import image8 from '../assets/images/insta2.jpg';
import image9 from '../assets/images/insta3.jpg';
import image10 from '../assets/images/insta4.jpg';



function About()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'yellow' }}

>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
       FreshSip Juice Bar
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/products" className="nav-link text-black d-flex align-items-center">Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
        </li>
        <li className="nav-item mx-2">
                          <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
        </li>
        </ul>
    </div>
  </div>
</nav>

<section>
    <div className="container mt-3">
  <div className="row align-items-center">
    <h2 className= "fw-bold">About FreshSip Juice Bar</h2>
    <p className="fw-bold text-primary">FreshSip Juice Bar is dedicated to serving fresh and healthy juices made from 100% natural fruits.
We carefully select quality fruits to ensure great taste and nutrition in every glass.</p>
  
    <div className="col-sm-6 col-lg-5 mt-2 mb-5 ms-auto text-end">
      <img
        src={image6}className="img-fluid"
alt="pet shop"
      />
    </div>
    <div className="col-md-6">
      <h1 className="fw-bold text-danger">Fresh fish directly from the sea!!</h1>
      <p className="text-black fw-bold">
     FreshSip Juice Bar is dedicated to serving healthy and refreshing fruit juices made from fresh ingredients.
    We carefully select quality fruits from local farmers to ensure natural taste and nutrition.
    Our mission is to promote a healthy lifestyle through delicious drinks.
    Every juice is freshly prepared for our customers.
    We believe in purity, freshness, and customer happiness.
    Our shop provides a clean and friendly environment.
    Enjoy every sip with natural goodness.
      </p>
      <button className="btn btn-primary">
        Order Now
      </button>
    </div>
 </div>
</div>
<section class="container text-center my-5">
  <h2 class="text-success fw-bold">Shop by Categories</h2>

  <div class="row mt-4">

    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>Fruit Juices</h5>
        <p>Mango, Orange, Apple, Pineapple</p>
      </div>
    </div>

    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>Vegetable Juices</h5>
        <p>Carrot, Beetroot, Cucumber</p>
      </div>
    </div>

    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>Detox Juices</h5>
        <p>Lemon Mint, Green Detox, Aloe Vera</p>
      </div>
    </div>

    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>Milkshakes</h5>
        <p>Chocolate, Strawberry, Banana</p>
      </div>
    </div>

  </div>
</section>

</section>
<section class="container my-5">

  <h4 class="text-center mb-4 fw-bold">Follow us on Instagram</h4>

  <div class="row g-3 justify-content-center">

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image7} class="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image8} class="img-fluid rounded" alt="Instagram 2"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image9} class="img-fluid rounded" alt="Instagram 3"/>
    </div>


    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image10} class="img-fluid rounded" alt="Instagram 4"/>
    </div>

  </div>
</section>
<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p> Sip Fresh. Live Healthy. Smile More. 😊 
    Freshly made juices with natural fruits every day
            </p>
        </div>

        <div className="footer-col">
            <h4>fresh juice bar</h4>
            <ul>
                <li><a href="#">Premium Fresh Juices </a></li>
                <li><a href="#"> Hygienic Preparation</a></li>
                <li><a href="#">Quick Service</a></li>
    
            </ul>
        </div>
        <div className="footer-col">
            <h4>Explore</h4>
            
                <p>✔ 100% Natural Fruits</p>
                <p>✔ No Preservatives</p>
                <p>✔ Freshly Prepared </p>
            
            
        </div>

        <div className="footer-col">
            <h4>Contact</h4>
              <p>chennai</p>
              <p>+91 98765 43210</p>
              <p>freshjuice@gmail.com</p>
              
        </div>

    </div>
</footer>

</>
);
}
export default About;