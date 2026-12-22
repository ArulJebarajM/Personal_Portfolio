import React from 'react'

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from './components/About';
import Skills from './components/skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import { Toaster } from "react-hot-toast";
import Footer from './components/Footer';



function App() {
  return (
    <>
       <Toaster position="top-right" />

      <Navbar />
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Education/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;