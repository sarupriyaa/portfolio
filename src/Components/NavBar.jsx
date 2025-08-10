import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Navitem from '../data/Navitem'
const NavBar = () => {
  return (
    <div className='nav'>
        <a href="" ><button className='cv'>Download CV</button></a>
        {/* <img src="" alt="menu" className='monmenu' onClick={()=> setShowMenu(!showmenu)} /> */}
      {/* <div className='nav-links' style={{display: showmenu? 'flex': 'none'}}>  */}
        <div className='nav-links'>
            <ul>
                {/* li><Link to='/' onClick={()=> setShowMenu(!showmenu)} >Home</Link></li>
                <li><Link to='/about' onClick={()=> setShowMenu(!showmenu)} >About</Link></li>
                <li><Link to='/projects' onClick={()=> setShowMenu(!showmenu)}>Projects</Link></li>
                <li><Link to='/skills' onClick={()=> setShowMenu(!showmenu)}>Skills</Link></li>
                <li><Link to='/contact' onClick={()=> setShowMenu(!showmenu)}>Contact</Link></li>  */}
                <li><Link to='/'>Home</Link></li>
                <li><Link to='/about'>About</Link></li>
                <li><Link to='/projects'>Projects</Link></li>
                <li><Link to='/skills'>Skills</Link></li>
                <li><Link to='/contact'>Contact</Link></li> 

                {/* {Navitem.map((item, i) => {
                    <li>
                      <Link to={item.to}>
                      <item.icon/>{item.title} </Link>
                    </li>
                })} */}

            </ul>
      </div>
    </div>
  )
}

export default NavBar
