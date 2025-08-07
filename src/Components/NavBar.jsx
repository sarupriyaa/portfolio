import React from 'react'
import { Link } from 'react-router-dom'
import Navitem from '../data/Navitem'
const NavBar = () => {
  return (
    <div className='nav'>
        <button className='cv'>Download CV</button>
      <div className='nav-links'> 
            <ul>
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
