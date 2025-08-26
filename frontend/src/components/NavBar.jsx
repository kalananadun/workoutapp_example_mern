import React from 'react'
import { Link } from 'react-router'
const NavBar = () => {
  return (
    <header>
        <div className="container">
            <Link to={'/'}>
            <h1>Work out</h1></Link>
        </div>
    </header>
  )
}

export default NavBar