import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
        <div className='hero-text'>
            <h1>Expert WordPress Solutions</h1>
            <p>Custom Themes, E-Commerce Themes, Premium Themes & Customization, Plugin Development, Customization & much more</p>
            <button className='btn'>Explore More <img src={dark_arrow} alt=''/></button>
        </div>
      
    </div>
  )
}

export default Hero
