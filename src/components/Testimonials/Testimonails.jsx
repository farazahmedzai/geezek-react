import React, { useRef } from 'react'
import './testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'


const Testimonails = () => {

    const slider = useRef();
    let tx = 0;

    const slideForwrd = () =>{
        if(tx > -50){
            tx -= 25
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }

    const slideBack = () =>{
        if(tx < 0){
            tx += 25
        }
        slider.current.style.transform = `translateX(${tx}%)`
    }

  return (
    <div className='testimonial'>
        <img src={next_icon} alt='' className='next-btn' onClick={slideForwrd}/>
        <img src={back_icon} alt='' className='back-btn' onClick={slideBack}/>
        <div className='slider'>
            <ul ref={slider}>
                <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_1} alt='' />
                            <div>
                                <h3>William Jackson 1</h3>
                                <span>Geezek, USA</span>
                            </div>
                        </div>
                        <p>Geezak Solutions was established in 2008 with the aim of providing high quality and reliable web design, IM, 
                            development, search engine optimization, and other similar services.</p>
                    </div>
                </li>

                <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_2} alt='' />
                            <div>
                                <h3>William Jackson 2</h3>
                                <span>Geezek, USA</span>
                            </div>
                        </div>
                        <p>Geezak Solutions was established in 2008 with the aim of providing high quality and reliable web design, IM, 
                            development, search engine optimization, and other similar services.</p>
                    </div>
                </li>

                <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_3} alt='' />
                            <div>
                                <h3>William Jackson 3</h3>
                                <span>Geezek, USA</span>
                            </div>
                        </div>
                        <p>Geezak Solutions was established in 2008 with the aim of providing high quality and reliable web design, IM, 
                            development, search engine optimization, and other similar services.</p>
                    </div>
                </li>

                <li>
                    <div className='slide'>
                        <div className='user-info'>
                            <img src={user_4} alt='' />
                            <div>
                                <h3>William Jackson 4</h3>
                                <span>Geezek, USA</span>
                            </div>
                        </div>
                        <p>Geezak Solutions was established in 2008 with the aim of providing high quality and reliable web design, IM, 
                            development, search engine optimization, and other similar services.</p>
                    </div>
                </li>

                
            </ul>
        </div>
    </div>
  )
}

export default Testimonails
