import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image10 from '../assets/images/product.jpg';



function Contact()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor:'yellow' }}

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
<h1 className= "text-center">Contact</h1>
<p className= "text-center text-primary fw-bold">FreshSip Juice Bar is committed to serving fresh and healthy juices every day.
We value customer satisfaction and quality service.
For any orders, feedback, or suggestions, feel free to contact us.</p>
<div className=" mt-3 mb-3 ">
      <img src={image10} className="d-block w-100" alt="juice"/>
    </div>

<section class="py-5 bg-light">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">

        <h2 class="text-center mb-4">Fresh juice contact</h2>
        <p class="text-center text-muted mb-4">
        </p>

        <form>
        
          <div class="mb-3">
            <label class="form-label">Your Name</label>
            <input type="text" class="form-control" placeholder="Enter your name" required/>
          </div>

          
          <div class="mb-3">
            <label class="form-label">Email Address</label>
            <input type="email" class="form-control" placeholder="Enter your email" required/>
          </div>

          <div class="mb-3">
            <label class="form-label">Phone Number</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>


          <div class="mb-3">
            <label class="form-label">Subject</label>
            <select class="form-select">
              <option selected>Choose a fresh juice</option>
              <option>Apple</option>
              <option>Orange</option>
              <option>watermelon</option>
              <option>grapes</option>
            </select>
          </div>

    
          <div class="mb-3">
            <label class="form-label">Message</label>
            <textarea class="form-control" rows="4" placeholder="Write your message here..."></textarea>
          </div>

        
          <div class="text-center">
            <button type="submit" class="btn btn-dark px-5">
              Send Message
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>

  </section>
  <section class="container text-center my-5 mt-2">
  <h4 class="text-success fw-bold mb-">Why Contact FreshSip?</h4>
  <div class="row mt-2 ">
    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">🕘 Daily 9AM–10PM</div>
    </div>
    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">🚚 Fast Delivery</div>
    </div>
    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">🎉 Event Orders</div>
    </div>
    <div class="col-md-3 mb-2">
      <div class="card p-3 shadow-sm">💬 Friendly Support</div>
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
export default Contact;
