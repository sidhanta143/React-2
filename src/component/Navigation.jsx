
import React from 'react'
import './navigation.css'

const Navigation = () => {
  return (
    <nav>
        <form >
        <div className="img">
            <img src="public/img-2.png" alt="Logo" />
        </div>
        <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
      </form>
    </nav>
  
  )
}

export default Navigation
