import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Events from './components/Events';
import Gallery from './components/Gallery';
import VIP from './components/VIP';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Events />
      <Gallery />
      <VIP />
      <Footer />
    </div>
  );
}

export default App;