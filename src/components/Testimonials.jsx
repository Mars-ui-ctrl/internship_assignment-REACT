import React from 'react'
import person_9 from "../assets/img/person9.png"
import person_10 from "../assets/img/person10.png"
import person_11 from "../assets/img/person11.png"
import person_12 from "../assets/img/person12.png"
import person_13 from "../assets/img/person13.png"
import person_14 from "../assets/img/person14.png"
import person_16 from "../assets/img/person16.png"
import person_17 from "../assets/img/person17.png"
import quote1 from "../assets/img/quote1.png"
import quote2 from "../assets/img/quote2.png"

const Testimonials = () => {
  return (
    <section className='testimonials-section'>
      <div className="testimonials-cards">
        <img src={person_9} alt="" className='img9'/>
        <img src={person_10} alt="" className='img10'/>
        <img src={person_11} alt="" className='img11'/>
        <img src={person_12} alt="" className='img12'/>
        <img src={person_13} alt="" className='img13'/>
        <img src={person_14} alt="" className='img14'/>
        <img src={person_16} alt="" className='img16'/>
        <img src={person_17} alt="" className='img17'/>
      </div>
      <div className='testimonials-contents'>
        <h2 className="testimonial-heading">
          <span className="highlight-green">What</span> our customer <br />
          says About Us
        </h2>
        <div className="quote-box">
          <img src={quote1} alt="Quote" className="quote-icon-left" />
          <p className="quote-text">
            Elementum delivered the site with in the timeline as they requested.
            In the end, the client found a 50% increase in traffic within days
            since its launch. They also had an impressive ability to use technologies
            that the company hasn't used, which have also proved to be easy to use
            and reliable
          </p>
          <img src={quote2} alt="Quote" className="quote-icon-right" />
        </div>
      </div>
    </section >
  )
}

export default Testimonials
