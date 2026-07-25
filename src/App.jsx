import React from 'react'

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from './components/About';
import Skills from './components/skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import { Toaster } from "react-hot-toast";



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

      <main className="pt-20">
        <section id="home" className="h-screen">Home</section>
        <section id="about" className="h-screen">About</section>
        <section id="skills" className="h-screen">Skills</section>
        <section id="projects" className="h-screen">Projects</section>
        <section id="education" className="h-screen">Education</section>
        <section id="contact" className="h-screen">Contact</section>
      </main>
    </>
  );
}

export default App;