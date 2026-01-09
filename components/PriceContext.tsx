import React, { createContext, useContext, useState, useEffect } from 'react';

interface PriceContextType {
  price: string;
  originalPrice: string;
  isExpired: boolean;
  timeLeft: number;
}

const PriceContext = createContext<PriceContextType | undefined>(undefined);

export const PriceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [timeLeft, setTimeLeft] = useState<number>(72 * 60 * 60); // 72 hours in seconds
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    // Check for existing timer in localStorage
    const savedEndTime = localStorage.getItem('aiCreatorTimerEnd');
    const now = Date.now();

    let endTime: number;

    if (savedEndTime) {
      endTime = parseInt(savedEndTime, 10);
      const remaining = Math.floor((endTime - now) / 1000);
      if (remaining <= 0) {
        setTimeLeft(0);
        setIsExpired(true);
      } else {
        setTimeLeft(remaining);
      }
    } else {
      // Set new 72 hour timer
      endTime = now + 72 * 60 * 60 * 1000;
      localStorage.setItem('aiCreatorTimerEnd', endTime.toString());
    }

    const timer = setInterval(() => {
      const currentNow = Date.now();
      const remaining = Math.floor((endTime - currentNow) / 1000);

      if (remaining <= 0) {
        setTimeLeft(0);
        setIsExpired(true);
        clearInterval(timer);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const price = isExpired ? "$197" : "$33";
  const originalPrice = "$1,235";

  return (
    <PriceContext.Provider value={{ price, originalPrice, isExpired, timeLeft }}>
      {children}
    </PriceContext.Provider>
  );
};

export const usePrice = () => {
  const context = useContext(PriceContext);
  if (context === undefined) {
    throw new Error('usePrice must be used within a PriceProvider');
  }
  return context;
};