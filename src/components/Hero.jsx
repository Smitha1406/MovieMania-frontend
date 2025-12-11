// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-[400px] glass-card rounded-3xl shadow-float mb-12 overflow-hidden">
      
      {/* Background Image - Blurred for Glass Effect - New, Brighter Image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-30"
           style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1547841243-c0d15e9c0b1a?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)' }}>
      </div>
      
      {/* Content in the clear area */}
      <div className="absolute inset-0 bg-white/50 flex flex-col justify-center items-center text-center p-8">
        
        {/* Large, Elegant Heading (Title Case) */}
        <h1 className="text-6xl lg:text-8xl font-heading font-bold text-primary-deep mb-4 tracking-tight sm:tracking-normal">
            Your <span className="text-accent-coral">Digital</span> Archive
        </h1>
        
        <p className="text-xl sm:text-2xl text-dark-text max-w-4xl font-light">
          "The elegant, personal vault for organizing and exploring your film collection."
        </p>
        
        {/* Aesthetic CTA Button (Sentence Case) */}
        <div className="mt-8">
          <button className="bg-accent-coral hover:bg-primary-deep text-white font-semibold py-3 px-10 rounded-full text-xl shadow-aesthetic transition-all duration-300 transform hover:scale-[1.05] border-2 border-white/50">
            Start Browsing
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;