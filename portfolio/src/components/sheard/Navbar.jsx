import React from 'react'
import {Link} from 'react-router-dom'

function Navbar() {
  return (
      <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-gray-900">
          <Link to="/">Imran<span className="text-green-600">.</span></Link>
        </h1>
        
        {/* Navigation Links */}
        <div className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center gap-6">

          <Link to="/" className="text-green-600 font-semibold">
            Home
          </Link>

          <Link to="/About" className="text-gray-700 hover:text-green-600">
            About
          </Link>

          <Link to="/Skills" className="text-gray-700 hover:text-green-600">
            Skills
          </Link>

          <Link to="/Services" className="text-gray-700 hover:text-green-600">
            Services
          </Link>

          <Link to="/Projects" className="text-gray-700 hover:text-green-600">
            Projects
          </Link>

          <Link to="/Resume" className="text-gray-700 hover:text-green-600">
            Resume
          </Link>

          <Link to="/Contact" className="text-gray-700 hover:text-green-600">
            Contact
          </Link>

        </div>

        {/* Hire Me Button */}
        <Link
          to="/contact"
          className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition"
        >
          Hire Me
        </Link>

      </div>
    </nav>
  )
}

export default Navbar



