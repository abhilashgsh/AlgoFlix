import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">
      <Navbar />
      <main className="flex-grow relative z-10 pt-20">
        <Outlet />
      </main>
      
      {/* Global Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none noise opacity-30"></div>
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#e50914] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#a855f7] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
    </div>
  );
};

export default Layout;
