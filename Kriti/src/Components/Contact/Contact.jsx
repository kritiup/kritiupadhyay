import React from 'react'
import './Contact.css'
import mail_icon from '../../assets/email.svg'
import location_icon from '../../assets/location.svg'
import call_icon from '../../assets/call.svg'
const Contact = () => {
  return (
    <div className='contact'>
        <div className="contact-title">
            <h1>Get in touch</h1>
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h1>Let's talk</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat cumque sed aspernatur enim dolore, necessitatibus velit excepturi culpa minus nulla sunt at veniam nesciunt? Officiis commodi dolor quas fuga autem!</p>
                <div className="contact-details">
                    <div className="contact-detail">
                        <img src={mail_icon} alt="" /><p>kritiu54@gmail.com</p>
                    </div>
                    <div className="contact-detail">
                        <img src={call_icon} alt="" /><p>9860263402</p>
                    </div>
                    <div className="contact-detail">
                        <img src={location_icon} alt="" /><p>Kalanki,Kathmandu</p>
                    </div>
                </div>
            </div>
            <form className="contact-right">
                <label htmlFor="">Your Name</label>
                <input type="text" placeholder='Enter your name' name='name' />
                <label htmlFor="">Your Email</label>
                <input type="email" placeholder='Enter your email' name='email' />
                <label htmlFor="">Enter your message</label>
                <textarea name="message" rows="8" placeholder='Enter your message'></textarea>
                <button type='submit' className="contact-submit">Submit now</button>
            </form>
        </div>
      
    </div>
  )
}

export default Contact
