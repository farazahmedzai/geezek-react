import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

    const [result, setResult] = React.useState("");

        const onSubmit = async (event) => {
            event.preventDefault();
            setResult("Sending....");
            const formData = new FormData(event.target);

            formData.append("access_key", "31368fdf-5ecb-4bec-ad19-4280478f26d9");

            const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
            });

            const data = await response.json();

            if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
            } else {
            console.log("Error", data);
            setResult(data.message);
            }
        };

  return (
    <div className='contact'>
        <div className='contact-col'>
            <h3>Send us a message <img src={msg_icon} alt='' /></h3>
            <p>Our clients have generated some of the most remarkable results in the industry. We’re proud to showcase some of the creative, revenue-producing hotel websites and hotel Internet marketing solutions that have propelled our clients to outperform their competition. We have ecommerce ideas and solutions to grow market share for a wide range of properties—independents, brands, and property management groups. Browse a selection of our work. Get inspired. And create more happy guests today!</p>
            <ul>
                <li><img src={location_icon} alt='' />Site Area Hyderabad sindh Pakistan </li>
                <li><img src={mail_icon} alt='' />Jibran Ayub , admin@geezek.com </li>
                <li><img src={phone_icon} alt='' />00923332622962 </li>
            </ul>
        </div>

        <div className='contact-col'>
            <form onSubmit={onSubmit}>
                <label>Your Name</label>
                <input type='text' name='name' placeholder='Enter your name' required/>
                <label>Phone Number</label>
                <input type='tel' name='phone' placeholder='Enter your mobile number' required/>
                <label>Write your Messages here</label>
                <textarea name='message'  rows="6" placeholder='Enter you message' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit Now<img src={white_arrow} alt='' /></button>
            </form>
            <span>{result}</span>
        </div>
      
    </div>
  )
}

export default Contact
