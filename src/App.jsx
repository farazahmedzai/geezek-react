import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Campus from './components/Campus/Campus'
import Testimonails from './components/Testimonials/Testimonails'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import VideoPlay from './components/VideoPlay/VideoPlay'

const App = () => {

  const [playState, setPlayState] = useState(false);


  return (
    <div>
      <Navbar />
      <Hero/>
      <div className='container'>
          <Title title='Our Program' subtitle='What we Offer'/>
          <Programs/>
          <About setPlayState={setPlayState}/>
          <Title title='Gallery' subtitle='Campus photos'/>
          <Campus/>
          <Title title='Testimonail' subtitle='What Student Says'/>
          <Testimonails/>
          <Title title='Contact Us' subtitle='Get in Touch'/>
          <Contact/>
          <Footer/>
      </div>
      
      <VideoPlay playState={playState} setPlayState={setPlayState}/>
      
    </div>
  )
}

export default App
