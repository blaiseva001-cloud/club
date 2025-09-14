import React from 'react';

const VIP = () => {
  const handleInquireVIP = () => {
    alert('Welcome to Try ME💋! VIP inquiry system would open here.');
  };

  return (
    <section className="vip" id="vip">
      <div className="container">
        <h2 className="section-title">VIP Experience</h2>
        <div className="vip-content">
          <p>Elevate your night with our exclusive VIP packages. Enjoy premium bottle service, reserved seating, dedicated hosts, and a truly luxurious experience.</p>
          <button className="cta-button" onClick={handleInquireVIP} style={{marginTop: '30px'}}>Inquire About VIP</button>
        </div>
      </div>
    </section>
  );
};

export default VIP;