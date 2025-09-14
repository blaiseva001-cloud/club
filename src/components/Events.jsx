import React from 'react';

const Events = () => {
  const events = [
    {
      date: 'Fri, Oct 15 • 9 PM',
      title: 'Neon Nights',
      description: 'Join us for a night of electronic beats with world-renowned DJs. Dress code: Neon.',
      icon: 'fas fa-music'
    },
    {
      date: 'Sat, Oct 23 • 10 PM',
      title: 'VIP Luxury Night',
      description: 'Exclusive event for VIP members with premium bottle service and celebrity guests.',
      icon: 'fas fa-crown'
    },
    {
      date: 'Fri, Oct 29 • 8 PM',
      title: 'Halloween Special',
      description: 'Spooky costumes, themed cocktails, and a night of frightful fun. Prizes for best costume.',
      icon: 'fas fa-glass-cheers'
    }
  ];

  return (
    <section className="events" id="events">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        <div className="event-cards">
          {events.map((event, index) => (
            <div className="event-card" key={index}>
              <div className="event-img">
                <i className={event.icon}></i>
              </div>
              <div className="event-content">
                <div className="event-date">{event.date}</div>
                <h3 className="event-title">{event.title}</h3>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;