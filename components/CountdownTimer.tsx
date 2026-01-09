import React from 'react';
import { usePrice } from './PriceContext';
import { Timer } from 'lucide-react';

export const CountdownTimer: React.FC = () => {
  const { timeLeft, isExpired } = usePrice();

  if (isExpired) {
    return (
      <div className="w-full bg-red-900/80 border-b border-red-600 text-white text-center py-3 font-bold animate-pulse text-lg">
        ⚠️ انتهى العرض الخاص! السعر عاد إلى وضعه الطبيعي.
      </div>
    );
  }

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="w-full bg-brand/10 border-y border-brand/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto py-4 px-4 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center">
        <div className="flex items-center gap-2 text-brand font-bold animate-pulse text-lg">
          <Timer className="w-6 h-6" />
          <span>ينتهي عرض الإطلاق خلال:</span>
        </div>
        
        {/* Force Left-To-Right direction for time format HH:MM:SS */}
        <div dir="ltr" className="flex items-center gap-2 text-3xl md:text-4xl font-mono font-black text-white tracking-widest">
          <div className="bg-black/80 rounded px-3 py-2 min-w-[3ch] border border-dark-700 shadow-neon">
            {hours.toString().padStart(2, '0')}
          </div>
          <span className="text-brand animate-pulse pb-2">:</span>
          <div className="bg-black/80 rounded px-3 py-2 min-w-[3ch] border border-dark-700 shadow-neon">
            {minutes.toString().padStart(2, '0')}
          </div>
          <span className="text-brand animate-pulse pb-2">:</span>
          <div className="bg-black/80 rounded px-3 py-2 min-w-[3ch] border border-dark-700 shadow-neon">
            {seconds.toString().padStart(2, '0')}
          </div>
        </div>
      </div>
    </div>
  );
};