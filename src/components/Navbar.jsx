import React from 'react'
import { SearchCity } from './SearchCity'
import '../styles/Navbar.css'

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <h1>Weather<span>App</span></h1>
        </div>
        <div className="search-box">
          <SearchCity/>
        </div>
      </div>
    </nav>
  )
}
