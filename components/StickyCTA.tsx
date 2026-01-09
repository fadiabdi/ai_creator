import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { usePrice } from './PriceContext';

export const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { price } = usePrice();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/90 backdrop-blur-md border-t border-brand/30 z-50 animate-fade-in-up shadow-[0_-5px_20px_rgba(0,0,0,0.8)]">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="hidden md:block">
           <p className="font-bold text-white text-lg">العرض ينتهي قريباً</p>
           <p className="text-xs text-gray-400">انضم لأكثر من 1,200 مبدع الآن</p>
        </div>
        <Button text={`اشترك الآن - ${price} فقط`} className="w-full md:w-auto py-3 text-lg font-black" />
      </div>
    </div>
  );
};