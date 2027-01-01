import React from 'react'
import First from './First'
import Register from './Register'
import Login from './Login'

import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='nav_container'>
        <div className='nav_card'>
        <Link to='/'>Home</Link>
        </div>
        <div className='nav_card'>
        <Link to='/register'>Register</Link>
        </div>
        <div className='nav_card'>
        <Link to='/login'>Login</Link>
        </div>
    </nav>
  )
}

export default Navbar