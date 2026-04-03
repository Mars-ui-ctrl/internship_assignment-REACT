import tomorrow_sec_img from "../assets/img/tomorrow_sec_img.svg"
import tomorrow_bottom from "../assets/img/person-tomorrow-bottom.png"
import arrow1 from "../assets/img/Arrow.svg"
import triangle1 from "../assets/img/triangle.png"
import triangle2 from "../assets/img/triangle2.png"
import square from "../assets/img/square.png"
import curve2 from "../assets/img/curvy_long_lines-2.svg"
import yellow_underline from "../assets/img/yellow_underline1.svg"

import red_circle from "../assets/img/red_circle.svg"

const About = () => {
  return (
    <section className='about-section'>
      <img src={curve2} alt="" className="bg-curve curve2" />
       <img src={red_circle} alt="" className="bg-curve red_circle" />
       <img src={yellow_underline} alt="" className="about_yellow_underline" />
       <img src={yellow_underline} alt="" className="about_yellow_underline2" />


      {/* top card */}
      <div className='cards top-card'>
        <div className='left-about'>
          <h2 className="about-title">
            Tomorrow should <br />
            be better than <span className="highlight-green">today</span>
          </h2>
          <p className="about-text">
            We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse
            to play things safe.
          </p>
          <div className="read-more-container">
            <a href="#readmore" className="read-more">Read more</a>
            <div className="read-more-line"><img src={arrow1} alt="" /></div>
          </div>
        </div>
        <div className='about-right-img'>
          <img src={tomorrow_sec_img} alt="" className="meeting-img"/>
          <img src={square} alt=""  className= "meeting-square"/>
        </div>
      </div>
      {/* bottom card */}
      <div className='cards bottom-card'>
        <div className='left-about_img'>
          <img src={tomorrow_bottom} alt=""  className="bottom-meeting-img"/>
          <img src={triangle1} alt="" className="triangle1"/>
          <img src={triangle2} alt="" className="triangle2"/>
        </div>
        <div className='right-about'>
          <h2 className="about-title">
            <span className="highlight-green">See</span> how we can <br />
            help you progress
          </h2>
          <p className="about-text">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <div className="read-more-container">
            <a href="#readmore" className="read-more">Read more</a>
            <div className="read-more-line"><img src={arrow1} alt="" /></div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default About
