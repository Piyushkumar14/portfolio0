import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import MiniCaseStudies from '../components/MiniCaseStudies';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import '../App.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <Header />
      <Hero />
      <section id="about">
        <About />
      </section>
      <section id="case-studies">
        <MiniCaseStudies />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <Footer />
    </div>
  );
};

export default HomePage;