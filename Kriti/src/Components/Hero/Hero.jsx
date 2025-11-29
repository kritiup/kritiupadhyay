import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.JPG'
const Hero = () => {
  return (
    <div className='hero'>
     <img src={profile_img} alt="" className='profile'/>
     <h1><span>I'm Kriti Upadhyay,</span> frontend developer based in Nepal</h1>
     <p>I am a software engineering student from Nepal, cureently study in pre-final year</p>
     <div className="hero-action">
        <div className="hero-connect">Connect with me</div>
        <div className="hero-resume">My resume</div>
     </div>
    </div>
  )
}

export default Hero
