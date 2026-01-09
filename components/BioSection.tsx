import React from 'react';
import { BIO_TEXT } from '../constants';
import { Verified } from 'lucide-react';

export const BioSection: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-black border-y border-dark-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Image Side */}
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-brand rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-dark-800 shadow-neon-strong">
                <img 
                  src="/fadi.png" 
                  alt="Fadi Al-Abdi" 
                  className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                  onError={(e) => {
                     e.currentTarget.src = "https://placehold.co/400x400/FF5F1F/ffffff?text=Fadi";
                  }}
                />
              </div>
              <div className="absolute bottom-6 right-6 bg-brand text-white p-3 rounded-full border-4 border-black shadow-lg">
                <Verified className="w-8 h-8" />
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full md:w-2/3 text-right">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 flex items-center gap-4">
              <span className="text-brand">//</span> {BIO_TEXT.title}
            </h2>
            
            <div className="space-y-6">
              {BIO_TEXT.description.map((paragraph, index) => (
                <p key={index} className="text-gray-300 text-xl leading-loose font-light">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <span className="px-6 py-3 bg-dark-800 rounded-full text-base text-gray-300 border border-dark-700 hover:border-brand transition-colors cursor-default">
                🚀 +7 سنوات خبرة
              </span>
              <span className="px-6 py-3 bg-dark-800 rounded-full text-base text-gray-300 border border-dark-700 hover:border-brand transition-colors cursor-default">
                🤖 خبير AI Content
              </span>
              <span className="px-6 py-3 bg-dark-800 rounded-full text-base text-gray-300 border border-dark-700 hover:border-brand transition-colors cursor-default">
                📈 Growth Marketing
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};