import React from 'react'
import Project from '../data/Project'
import Card from '../Components/Card'
import { FaArrowRightLong, FaFacebook, FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from 'react-icons/fa6'
import SkillCard from '../Components/SkillCard'
import { FaCogs } from 'react-icons/fa'
import Skill from '../data/Skill'

const Home = () => {
  return (
    <div id='home'>
    <div className='heading'>
      <h1 >Hi! My name is <span>Priya Saru</span><br />and I am a web developer based in Butwal.</h1><br />
      <button className='learn'>Learn more</button>
    </div>
    <div>
      <img className='image' src="https://astro-fe-portfolio.netlify.app/_astro/hero.f50e213d_Fme8W.png" alt="" />
    </div>
    <div id='about'>
      <div>
        <h3>About me</h3>
        <hr className='hr1'/>
        </div>
      <div>
        <p className='lorem'>
          I'm a passionate Front-end-developer with a strong eye for design and a deep love for building responsive, user-friendly websites and applications. 
          With hands-on experience in HTML, CSS, JavaScript, Bootstrap and React, I focus on writing clean, maintainable code and delivering engaging user experiences.
            I enjoy turning complex problems into simple, elegant solutions. Whether it's building from scratch or improving existing projects, I take pride in crafting
            interfaces that are both beautiful and functional. I'm always eager to learn new tools, and best practices to stay current in the fast moving world of web-development.
        </p>
      </div>
    </div>
     <div>
      <h2>Projects</h2>
      <div className='app-container'>
          {Project.map((item, i) => {
             return <Card
             image={item.image}
             title={item.title}
             describe={item.describe}
             react={item.react}
             css={item.css}
             />
          })}
      </div>  
      <p className='view'>View full private projects archive 
        <FaArrowRightLong className='arrow' />
      </p>
    </div>
    <div>
      <section id='skills' className='skill' style={{padding:'0px'}}>
        <h2 className='skills-title'>
           <FaCogs className='cogs' />Skills 
        </h2>
         <div className='skills-container'>
          {Skill.map((item, i) => {
             return <SkillCard
             image={item.image}
             title={item.title}
             icon={item.icon}
             describe={item.describe}
             />
          })}
      </div>
      </section>
    </div>
    <div id='contact'>
      <h1 className='me'>Contact me</h1>
      <span className="contact-desc">Please fill out the form below to discuss any work opportunities.</span>
      <form action="" className='contact-form'>
            <input type="text" name="name" id="" className="name" placeholder='Name' />
            <input type="email" name="email" id="" className="email" placeholder='Email' />
            <textarea name="message" id="" rows={5} className='msg'>Your message</textarea>
            <button type='submit ' className="submitbtn">Submit</button>
      </form>
          {/* <button className='hello'>Say hello!</button> */}
          <hr />
          <div className='icons'>
            <a href="https://www.linkedin.com/" className='git'><FaGithub /></a>
            <a href="" className='linked'><FaLinkedin /></a>
            {/* <a href="" className='git'><FaTwitter /></a> */}
            <a href="https://www.facebook.com/" className='book'><FaFacebook /></a>
            <a href="https://www.whatsapp.com/" className='app'><FaWhatsapp /></a>
          </div>
        </div>
    
    </div>
    
  )

}

export default Home
