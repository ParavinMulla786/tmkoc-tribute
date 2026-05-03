import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Members from './components/Members';

import Dialogues from './components/Dialogues';
import Quiz from './components/Quiz';
import FestivalMode from './components/FestivalMode';
import WhyLove from './components/WhyLove';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Members />
     
      <Dialogues />
      <Quiz />
      <FestivalMode />
      <WhyLove />
      <Footer />
    </div>
  );
}

export default App;