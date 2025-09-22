import logo from './logo.svg';
import React, { useState, useEffect } from 'react';
import './App.css';
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';

const App = () => {

  const heroData = [
    {text1:"Dive into", text2: "what you love"},
    {text1:"indulge", text2:"your passions"},
    {text1:"Give in to", text2:"your pasions"}
  ]

  const [heroCount, setHeroCount] = useState (2);
  const [playStatus, setPlayStatus] = useState (false);

  useEffect (() => {
    const interval = setInterval (() => {
      setHeroCount ((count) => {return count === 2 ? 0 : count + 1})
    }, 3000);
  }, []);
  return (
    <div className="App">
      <Background playStatus = {playStatus} heroCount = {heroCount} />
      <Navbar />
      <Hero  setPlayStatus={setPlayStatus}
      heroData={heroData}
      heroCount={heroCount}
      setHeroCount={setHeroCount}
      playStatus={playStatus}/>
    </div>
  );
}

export default App;
