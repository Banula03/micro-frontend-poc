import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="scrollbox">
          {children}
        </div>
      </div>
    </div>
  );
}
