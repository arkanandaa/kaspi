import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Roles from '../components/Roles';
import ExpertiseSection from '../components/Expertise';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Roles />
      <ExpertiseSection />
      <Projects />
      <Contact />
    </main>
  );
}
