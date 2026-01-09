import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { STRIPE_LINK } from '../constants';

interface ButtonProps {
  text: string;
  subtext?: string;
  className?: string;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ text, subtext, className = "", fullWidth = false }) => {
  return (
    <a 
      href={STRIPE_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group relative inline-flex flex-col items-center justify-center 
        bg-brand hover:bg-brand-dark text-white font-bold 
        py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-neon
        ${fullWidth ? 'w-full' : 'w-auto'}
        ${className}
      `}
    >
      <div className="flex items-center gap-2 text-xl md:text-2xl">
        <ArrowLeft className="w-6 h-6 animate-pulse" />
        <span>{text}</span>
      </div>
      {subtext && (
        <span className="text-xs md:text-sm font-normal opacity-90 mt-1">{subtext}</span>
      )}
    </a>
  );
};