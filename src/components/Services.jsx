import React from 'react'
import arrow_right from "../assets/img/Arrow-right.svg"
import disc from "../assets/img/circle_disc.png"
import curve from "../assets/img/curvy_long_lines-2.svg"
import yellow_underline from "../assets/img/yellow_underline1.svg"
const Services = () => {
  return (
    <section className='services-section'>
      <img src={curve} alt="" className="bg-curve curve" />
      <div className="services-header">
        <h2 className="services-title">
          What we <span className="highlight-green">can</span> <br />
          offer you!
          <img src={yellow_underline} alt="" className="yellow_underline3" />
        </h2>
      </div>

      <div className='services-list'>
        <div className="service-row">
          <p className='service-text'>Office of multiple<br />interest content</p>
          <h3 className='service-title'>Colaborative & partnership</h3>
          <img src={arrow_right} alt="" className='arrow-right' />
        </div>
        <div className="service-row">
          <p className='service-text'>The hanger US Air force<br />digital experimental</p>
          <h3 className='service-title'>We talk about our weight</h3>
          <img src={arrow_right} alt="" className='arrow-right' />
        </div>
        <div className="service-row">
          <img src={disc} alt="" className='services-disc' />
          <p className='service-text'>Delta faucet content,<br />social, digital</p>
          <h3 className='service-title'>Piloting digital confidence</h3>
          <img src={arrow_right} alt="" className='arrow-right' />
        </div>
      </div>

    </section>
  )
}

export default Services
