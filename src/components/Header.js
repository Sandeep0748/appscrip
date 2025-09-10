'use client'

import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  return (
    <>
      <header className="header">
        <div className="secondary-header">
          <div className="container">
            <div className="grid-icon">⊞</div>
            <span className="secondary-text">Lorem ipsum dolor</span>
          </div>
        </div>
        <div className="container">
          {/* Top row: Logo and actions */}
          <div className="header-top">
            <div className="header-top-left">
              <button
                className="mobile-menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)} // Assuming setIsMenuOpen is the correct state handler for the mobile menu
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
              <div className="header-grid-icon">⊞</div> {/* New grid icon next to menu */}
            </div>
            <a href="/" className="logo">
              LOGO
            </a>
            
            {/* The mobile-menu-toggle and header-left are replaced */}
            
            <div className="header-actions">
              <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              
              <svg className="wishlist-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              
              <svg className="user-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              
              <svg className="cart-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7a2 2 0 01-2 2H8a2 2 0 01-2-2L5 9z" />
              </svg>
              <div className="desktop-language-dropdown">
                <button className="language-selector">
                  ENG <span className="dropdown-arrow">▼</span>
                </button>
                <div className="language-menu">
                  <button className="language-option">ENG</button>
                  <button className="language-option">ESP</button>
                  <button className="language-option">FRA</button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Bottom row: Desktop navigation */}
          <nav className="desktop-nav">
            <a href="#" className="nav-link">SHOP</a>
            <a href="#" className="nav-link">SKILLS</a>
            <a href="#" className="nav-link">STORIES</a>
            <a href="#" className="nav-link">ABOUT</a>
            <a href="#" className="nav-link">CONTACT US</a>
          </nav>
        </div>
      </header>
      
      
      
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <span className="breadcrumb-item">HOME</span>
          <span className="breadcrumb-separator">|</span>
          <span className="breadcrumb-item active">SHOP</span>
        </div>
      </div>
      
      {/* Mobile filter bar removed as its functionality is moved to ProductListing.js */}
      
      {/* Mobile filter panel overlay */}
    </>
  )
}