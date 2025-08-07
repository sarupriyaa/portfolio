import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
// import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
const Contact = () => {
  return (
    <div id='contact'>
      <button className='hello'>Say hello!</button>
      <hr />
      <div className='icons'>
        <a href="" className='git'><FaGithub /></a>
        <a href="https://www.linkedin.com/" className='linked'><FaLinkedin /></a>
        {/* <a href="" className='git'><FaTwitter /></a> */}
        <a href="https://www.facebook.com/" className='book'><FaFacebook /></a>
        <a href="https://www.whatsapp.com/" className="app"><FaWhatsapp /></a>
      </div>
    </div>
  )
}

export default Contact
