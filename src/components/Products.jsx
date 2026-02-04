import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image2 from '../assets/images/mango.jpg';
import image3 from '../assets/images/orange.jpg';
import image4 from '../assets/images/watermelon.jpg';
import image5 from '../assets/images/apple.jpg';
import image11 from '../assets/images/berry.jpg';
import image12 from '../assets/images/detox.jpg';
import image13 from '../assets/images/punch.jpg';
import image14 from '../assets/images/lemon.jpg';






function product()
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
          <Link to="/Products" className="nav-link text-black d-flex align-items-center">Product</Link>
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
<div className="container mt-3">
  <div className="row align-items-center">
    <h2>Our Fresh Juices</h2>
    <p className="text-primary fw-bold">Fresh and healthy juices are prepared daily using 100% natural fruits with no added preservatives.
Enjoy refreshing flavors and today’s special offers for a healthy lifestyle.</p>
<div className="container mt-5 mb-2">
  <div className="row">
<div className="col-sm-3 mb-2">
 <img src={image2} className="img-fluid rounded circle" alt="redrose"/>
  <h5 class="card-title">Mango Juice</h5>
  <p class="card-text">Sweet and refreshing mango juice.</p>
  <button class="btn btn-success">Add to Cart</button>
</div>


  <div className="col-sm-3 mb-2">
  <img src={image3} className="img-fluid rounded circle" alt="sunflowers"/>
  <h5 class="card-title">Orange Juice</h5>
  <p class="card-text">Freshly squeezed oranges full of vitamin C.</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
   <div className="col-sm-3 mb-2">
  <img src={image4} className="img-fluid rounded circle" alt="tulips"/>
  <h5 class="card-title">Watermelon Juice</h5>
  <p class="card-text">Cool and hydrating watermelon juice.</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
 <div className="col-sm-3 mb-2">
  <img src={image5} className="img-fluid rounded circle" alt="mixedbouquet"/>
  <h5 class="card-title">Apple juice</h5>
  <p class="card-text">Refreshing Apple Juice</p>
  <button class="btn btn-success">Add to Cart</button>
  </div>
</div>
</div>
</div>
</div>
<section class="container my-5">

  <h4 class="text-center mb-4 fw-bold">New Arrivals</h4>
  <p className="text-primary fw-bold">Fresh flavors just launched! Try our new seasonal juices made with natural ingredients.</p>

  <div class="row g-3 justify-content-center">

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image11} class="img-fluid rounded" alt="juice"/>
      <h6 class="fw-bold">Berry Blast Mix</h6>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image12} class="img-fluid rounded" alt="juice"/>
      <p class="fw-bold">Healthy detox with greens.</p>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image13} class="img-fluid rounded" alt="juice"/>
       <h6 class="fw-bold">Tropical Fruit Punch</h6>
    </div>


    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image14} class="img-fluid rounded" alt="juice"/>
      <h6 class="fw-bold">Mint Lemon Cooler</h6>
    </div>

  </div>
</section>




<section class="container text-center my-5">
  <h2 class="text-success fw-bold">Customer Reviews</h2>

  <div class="row mt-4">
    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <p>"Very fresh and tasty juices. Mango juice is my favorite!"</p>
        <h6 class="text-success">Anitha</h6>
      </div>
    </div>

    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <p>"Clean shop and good service. I order daily after my workout."</p>
        <h6 class="text-success"> Rajesh</h6>
      </div>
    </div>

    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <p>"Healthy drinks and affordable price. Highly recommended."</p>
        <h6 class="text-success">Priya</h6>
      </div>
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
export default product;