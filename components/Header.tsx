import React from 'react';
import { STRIPE_LINK } from '../constants';

export const Header: React.FC = () => {
  return (
    <nav className="w-full py-6 px-6 md:px-12 flex justify-between items-center border-b border-dark-800 bg-black/90 backdrop-blur-md sticky top-0 z-50 transition-all duration-300">
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-full flex items-center justify-center border border-brand/50 overflow-hidden p-1 shadow-neon">
           <img 
            src="/logo.png" 
            alt="AI Creator Logo" 
            className="w-full h-full object-contain"
            onError={(e) => {
              // Fallback if image not found
              e.currentTarget.src = "https://placehold.co/200x200/000000/FF5F1F?text=AI";
            }}
          />
        </div>
        <span className="font-bold text-2xl md:text-3xl tracking-tighter text-white">
          AI <span className="text-brand">CREATOR</span>
        </span>
      </div>
      
      <a 
        href={STRIPE_LINK}
        className="hidden md:block bg-white text-black font-bold py-3 px-8 rounded-lg hover:bg-brand hover:text-white transition-all duration-300 shadow-lg transform hover:scale-105 text-lg"
      >
        انضم للبيتا
      </a>
    </nav>
  );
};