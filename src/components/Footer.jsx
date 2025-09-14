import React from 'react';

const Footer = () => {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>Try ME💋</h3>
            <p>Where nightlife dreams come true. The ultimate destination for music, drinks, and unforgettable memories.</p>
          </div>
          <div className="footer-column">
            <h3>Hours</h3>
            <ul>
              <li>Wednesday - Thursday: 9PM - 2AM</li>
              <li>Friday - Saturday: 9PM - 4AM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Connect</h3>
            <p>123 Nightlife Avenue<br />City, State 10001</p>
            <p>Email: info@trymeclub.com<br />Phone: (123) 456-7890</p>
            <div className="social-icons">
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-tiktok"></i></a>
            </div>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 Try ME💋 Nightclub. All rights reserved. | Designed with ❤️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;