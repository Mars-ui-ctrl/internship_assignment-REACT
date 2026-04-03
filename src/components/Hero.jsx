import React from 'react';
import person1 from '../assets/img/person1.png';
import person2 from '../assets/img/person2.png';
import person3 from '../assets/img/person3.png';
import person4 from '../assets/img/person4.png';
import person5 from '../assets/img/person5.png';
import person6 from '../assets/img/person6.png';
import person7 from '../assets/img/person7.png';
import person8 from '../assets/img/person8.png';
import curveLine1 from '../assets/img/curve-line1.svg';
import curveLine2 from '../assets/img/curve-line2.svg';
import yellow_underline1 from "../assets/img/yellow_underline1.svg"
import half_circle from "../assets/img/half_circle.png"


const Hero = () => {
  return (
    <section className='hero'>
     <img src={half_circle} alt="" className="half_circle" />
           
      {/* text container*/}
      <div className="hero-content">
        <h1 className="hero-title">
          The thinkers and <br />
          doers were ch<span className="highlight-pink">anging</span> <br />
          the <span className="highlight-green">status</span> Quo with
        </h1>
        <img src={yellow_underline1} alt="" className="bg-curve yellow_underline1" />
        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Together,
          we believe that progress only happens when you refuse to play things safe.
        </p>
      </div>
      {/* bg-curves */}
      <div>
        <img src={curveLine1} alt="Background curve" className="floating-img curve-1" />
        <img src={curveLine2} alt="Background curve" className="floating-img curve-2" />
      </div>
      {/* team members */}
      <div className="hero-graphics">
        <img src={person1} alt="Team member" className="img-1" />
        <img src={person2} alt="Team member" className="img-2" />
        <img src={person3} alt="Team member" className="img-3" />
        <img src={person4} alt="Team member" className="img-4" />
        <img src={person5} alt="Team member" className="img-5" />
        <img src={person6} alt="Team member" className="img-6" />
        <img src={person7} alt="Team member" className="img-7" />
        <img src={person8} alt="Team member" className="img-8" />
      </div>
    </section>
  );
};

export default Hero;
