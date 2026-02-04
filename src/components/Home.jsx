import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/juice.jpg';




function Home()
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
<h2 className="fw-bold mt-2">HOME</h2>
<h1 className="text-primary"> Welcome to FreshSip Juice Bar</h1>



<section>
 <div className=" mt-3 mb-3 ">
      <img src={image1} className="d-block w-100" alt="juice"/>
    </div>
    <div className="text-center">
      <h1 className="fw-bold text-danger"> We serve fresh juices daily with love and care.</h1>
      <p className="fw-bold text-black">
     Enjoy refreshing, healthy, and 100% natural fruit juices made fresh every day.
    Our juices are prepared using fresh fruits with no added colors or preservatives.
    Experience pure taste, natural energy, and healthy refreshment in every sip.
      </p>
      <button className="btn btn-success">
        Shop Now
      </button>
    </div>
</section>

<section class="container text-center my-5">
  <h2 class="text-success fw-bold">Our Services</h2>
  <div class="row mt-4">

    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>Fresh Juice on Order</h5>
        <p>We prepare fresh juices instantly using handpicked fruits for maximum freshness and taste.</p>
      </div>
    </div>

    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>Home Delivery</h5>
        <p>Order your favorite juice and get it delivered quickly to your home or office.</p>
      </div>
    </div>

    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>Party & Event Orders</h5>
        <p>We provide bulk fresh juice orders for parties, functions, and corporate events.</p>
      </div>
    </div>

  </div>
</section>
<section class="container text-center my-5">
  <h2 class="text-success fw-bold">Today's Special Offers</h2>
  <p class="mt-2">
    Enjoy fresh and healthy juices with exciting discounts today only.
    Don’t miss our limited-time offers on your favorite flavors.
  </p>

  <div class="row mt-4 mb-2">
    <div class="col-md-4">
      <div class="card p-3 shadow-sm mb-2">
        <h5>🥭 Mango Juice Offer</h5>
        <p>Buy 1 Get 1 Free on Mango Juice</p>
        <button class="btn btn-success" onclick="showOffer('mango')">View Offer</button>
      </div>
    </div>

    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>🍊 Orange Juice Offer</h5>
        <p>Flat 20% OFF on Orange Juice</p>
        <button class="btn btn-success" onclick="showOffer('orange')">View Offer</button>
      </div>
    </div>

    <div class="col-md-4 mb-2">
      <div class="card p-3 shadow-sm">
        <h5>🍉 Watermelon Offer</h5>
        <p>Buy 2 Get 1 Free on Watermelon Juice</p>
        <button class="btn btn-success" onclick="showOffer('watermelon')">View Offer</button>
      </div>
    </div>
  </div>

  <p id="todayOfferMsg" class="mt-4 fw-bold text-success"></p>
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
export default Home;