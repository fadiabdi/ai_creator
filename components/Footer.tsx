import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 px-4 border-t border-dark-800 bg-black text-center text-gray-600 text-sm">
      <p>© {new Date().getFullYear()} AI Creator System. All Rights Reserved.</p>
      <p className="mt-2">This site is not a part of the Facebook website or Facebook Inc. Additionally, This site is NOT endorsed by Facebook in any way.</p>
    </footer>
  );
};