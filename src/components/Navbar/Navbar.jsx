import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo-wrapper">
          <div className="logo-box">A</div>
          <div className="logo-text">
            <span className="mar">MAR</span>
            <span className="vel">VEL</span>
          </div>
        </div>

        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          <div className={isOpen ? "bar open" : "bar"}></div>
          <div className={isOpen ? "bar open" : "bar"}></div>
          <div className={isOpen ? "bar open" : "bar"}></div>
        </div>
        <nav className={`nav-menu ${isOpen ? "active" : ""}`}>
          <ul>
            <li>HOME</li>
            <li>SERVICE</li>
            <li>ABOUT</li>
            <li>PORTFOLIO</li>
            <li>PAGE </li>
            <li>BLOG</li>
            <li>CONTACT</li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
