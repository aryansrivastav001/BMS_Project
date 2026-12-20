"use client"
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-md' : 'bg-white shadow-lg'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0 mr-10">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-blue-600 tracking-tight">
               <img src="/images/brand.png"className="fluid w-[70px] object-cover"/>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-blue-600 font-semibold text-sm uppercase transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 font-semibold text-sm uppercase transition-colors">
              About
            </Link>
            <Link href="/facilities" className="text-gray-600 hover:text-blue-600 font-semibold text-sm uppercase transition-colors">
              Facilities
            </Link>
            <Link href="/gallery" className="text-gray-600 hover:text-blue-600 font-semibold text-sm uppercase transition-colors">
              Gallery
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-blue-600 font-semibold text-sm uppercase transition-colors">
              Contact
            </Link>
          </div>

          {/* Right side: Call Icon and Number */}
          <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 shrink-0">
            <span className="text-blue-600">📞</span>
            <a href="tel:7991915131" className="text-blue-700 font-bold hover:underline">
              7991915131
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center ml-4 ">
            <button onClick={toggleMenu} className="text-gray-600 hover:text-blue-600 focus:outline-none bg-blue-100 p-2 rounded-md">
              {isOpen ?
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="Close menu">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                </svg>
              :
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="Open menu">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              }
            </button>
          </div>
        </div>
      </div>

      {/* Offcanvas Menu */}
      <div
        className={`fixed inset-y-0 right-0 w-64 bg-blue-950 text-white shadow-2xl transform transition-transform ease-in-out duration-300 md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <Link href="/" className="text-xl font-bold tracking-tight" onClick={toggleMenu}>
             <img src="/images/brand.png"className="fluid w-[70px] object-cover"/>
          </Link>
          <button onClick={toggleMenu} className="text-white hover:text-blue-300 focus:outline-none">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-col p-4 space-y-4">
          <Link href="/" className="block py-2 hover:text-blue-300 border-b border-white/20" onClick={toggleMenu}>
            Home
          </Link>
          <Link href="/about" className="block py-2 hover:text-blue-300 border-b border-white/20" onClick={toggleMenu}>
            About
          </Link>
          <Link href="/facilities" className="block py-2 hover:text-blue-300 border-b border-white/20" onClick={toggleMenu}>
            Facilities
          </Link>
          <Link href="/gallery" className="block py-2 hover:text-blue-300 border-b border-white/20" onClick={toggleMenu}>
            Gallery
          </Link>
          <Link href="/contact" className="block py-2 hover:text-blue-300 border-b border-white/20" onClick={toggleMenu}>
            Contact
          </Link>
        </nav>
      </div>
    </nav>
  )
}
