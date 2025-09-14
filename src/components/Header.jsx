import React from 'react';

const Header = () => {
  const handleBookTable = () => {
    alert('Welcome to Try ME💋! Reservation system would open here.');
  };

  return (
    <header>
      <div className="container nav-container">
        <div className="logo">Try ME<span>💋</span></div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#vip">VIP</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="cta-button" onClick={handleBookTable}>Book Table</button>
      </div>
    </header>
  );
};

export default Header;