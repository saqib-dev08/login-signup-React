import React from 'react'
import { Link } from 'react-router-dom'
import About from '../pages/About'
import Home from '../pages/Home'

const Navbar = (props) => {
    
  return (
    <nav>
        <div className='logo'>
            <img className='logo' src='./src/assets/logo.png' alt="Logo" />
        </div>
        <div className='pages'>
            <ul>
               <Link to='/' ><li>Home</li></Link>
                <Link to='/about' ><li>About</li></Link>
                <Link to='/contact'><li>Contact</li></Link>
                <Link to='/login'><button className='signin-btn'>Sign In</button></Link>
            </ul>
        </div>
    </nav>
  )
}

export default Navbar