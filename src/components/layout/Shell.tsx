import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { View } from '../../types';
import { motion, AnimatePresence } from 'motion/react';

interface ShellProps {
  currentView: View;
  onViewChange: (view: View) => void;
  children: React.ReactNode;
}

export default function Shell({ currentView, onViewChange, children }: ShellProps) {
  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-800 font-sans flex overflow-hidden">
      <Sidebar currentView={currentView} onViewChange={onViewChange} />
      
      <div className="flex-1 ml-60 flex flex-col min-w-0">
        <Header currentView={currentView} />
        
        <main className="p-8 overflow-y-auto h-[calc(100vh-64px)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
