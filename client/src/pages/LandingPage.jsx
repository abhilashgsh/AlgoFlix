import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative overflow-hidden">
      
      {/* Subtle Radial Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-4xl aspect-square bg-red-600/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Premium Navbar */}
      <nav className="w-full px-8 py-6 absolute top-0 z-50 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <PlayCircle className="w-8 h-8 text-white transition-transform duration-300 group-hover:scale-110" />
          <span className="text-2xl font-extrabold tracking-tight text-white">
            ALGO<span className="text-gray-400 group-hover:text-white transition-colors duration-300">FLIX</span>
          </span>
        </Link>
        <Link 
          to="/login"
          className="px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/50 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.0)] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] flex items-center justify-center"
        >
          Sign In
        </Link>
      </nav>

      {/* Main Centered Hero */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 px-4">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Animated Floating Title */}
          <motion.h1 
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="text-7xl md:text-9xl font-black tracking-wide mb-10 text-transparent bg-clip-text bg-gradient-to-r from-white via-red-500 to-white animate-text-gradient cursor-default"
            style={{
              backgroundSize: '200% auto',
              animation: 'gradientFlow 4s linear infinite'
            }}
          >
            ALGOFLIX
          </motion.h1>
          
          {/* Primary CTA */}
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center h-12 px-8 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-base transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] active:scale-95"
          >
            Start Learning
          </button>
        </motion.div>

      </main>

      {/* Global Style for Text Gradient Animation (since standard tailwind doesn't loop bg-position) */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}} />

    </div>
  );
};

export default LandingPage;
