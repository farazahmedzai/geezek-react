import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className='about-left'>
        <img src={about_img} alt='' className='about-img'/>
        <img src={play_icon} alt='' className='play-icon' onClick={()=>{setPlayState(true)}} />
      </div>
      <div className='about-right'>
            <h3>About University</h3>
            <h2>Nurturing tomorrow leading today</h2>
            <p>Geezak Solutions was established in 2008 with the aim of providing high quality and reliable web design, IM, development, search engine optimization, and other similar services.</p>
            <p>We begun with web design services but, later evolved into one of the best web development firms.The most important thing about our services is that we offer our services to a wide variety of clients ranging from small sized companies to international entities. </p>
            <p>What is more, our services are available at very competitive rates. We also employ highly trained web design professionals who will go out of their way to ensure that you get the best services.</p>
      </div>
    </div>
    
  )
}

export default About
