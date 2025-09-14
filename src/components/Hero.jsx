import React from 'react';

const Hero = () => {
  const handleGetOnList = () => {
    alert('Welcome to Try ME💋! Guest list system would open here.');
  };

  return (
    <section className="hero" id="home">
      <div className="container hero-content">
        <h1>Experience The <span className="highlight">Night</span> Like Never Before</h1>
        <p>Welcome to Try ME💋, where the music never stops, the drinks keep flowing, and memories are made. Join us for an unforgettable nightlife experience.</p>
        <button className="cta-button" onClick={handleGetOnList}>Get On The List</button>
      </div>
    </section>
  );
};

export default Hero;