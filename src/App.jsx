// src/App.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto p-4 lg:p-8 pt-0">
        <Hero />
        <Outlet /> 
      </main>
      <footer className="bg-card-glass backdrop-blur-sm text-center p-4 mt-16 border-t border-white/50 shadow-inner">
        <p className="text-base text-light-gray font-body">© 2024 MovieMania. Designed with elegance and color.</p>
      </footer>
    </div>
  );
}

export default App;