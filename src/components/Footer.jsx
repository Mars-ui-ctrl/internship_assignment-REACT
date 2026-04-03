import React from 'react'
import curveLines1 from "../assets/img/footer_curve_line1.png"
import curveLines2 from "../assets/img/footer_curve_line2.png"
import half_circle2 from "../assets/img/half_circle_2.png"

const Footer = () => {
  return (
    <footer className='footer-section'>
      <img src={curveLines1} alt="" className='curve-line1' />
      <img src={curveLines2} alt="" className='curve-line2' />
      <div className="newsletter-container">

        <h2 className="newsletter-title">
          Subscribe to <br /> our newsletter
        </h2>
        <p className="newsletter-subtitle">
          To make your stay special and even more memorable
        </p>

        <button className="subscribe-btn">Subscribe Now</button>

        <img src={half_circle2} alt="" className="half_circle2" />
      </div>
      <div className="footer-content">
        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#studio">Studio</a></li>
            <li><a href="#service">Service</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Terms & Policies</h4>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#explore">Explore</a></li>
            <li><a href="#accessibility">Accessibility</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="#instagram">Instagram</a></li>
            <li><a href="#linkedin">LinkedIn</a></li>
            <li><a href="#youtube">YouTube</a></li>
            <li><a href="#twitter">Twitter</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact</h4> 
          <p>1498w Fluxon ste, STE<br />2D Chicago, IL 63667</p>
          <p>(123) 456-789000</p>
          <p>info@elementum.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy;2023 Elementum. All rights reserved</p>
      </div>

    </footer>
  )
}

export default Footer
