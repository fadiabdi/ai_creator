import React from 'react';
import { TESTIMONIALS } from '../constants';
import { CheckCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-dark-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#FF5F1F 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 leading-tight">
          نتائج حقيقية.. محادثات <span className="text-brand decoration-wavy underline">غير مفلترة</span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-[#0b141a] rounded-xl overflow-hidden shadow-2xl border border-dark-700 transform hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full">
              {/* WhatsApp Header Style */}
              <div className="bg-[#202c33] p-4 flex items-center gap-3 border-b border-[#2f3b43]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-gray-600 to-gray-500 flex items-center justify-center text-white font-bold text-base shadow-sm">
                    {t.name[0]}
                </div>
                <div className="flex-1">
                    <p className="text-white font-bold text-base">{t.name}</p>
                    <p className="text-xs text-brand/90 font-medium">Online</p>
                </div>
              </div>

              {/* Chat Area - Fixed Layout */}
              <div className="flex-1 p-6 bg-[url('https://i.pinimg.com/originals/8c/98/99/8c98994518b575bfd8c949e91d20548b.jpg')] bg-cover bg-center bg-blend-overlay bg-black/80 flex flex-col justify-center min-h-[300px]">
                <div className="bg-[#005c4b] text-[#e9edef] p-4 rounded-xl rounded-tr-none self-end max-w-[95%] shadow-lg mb-4 relative transform translate-y-[-10px]">
                    <p className="text-base leading-relaxed whitespace-pre-line dir-rtl text-right">
                        {t.content}
                    </p>
                    <div className="flex justify-end items-center gap-1 mt-2 opacity-70">
                        <span className="text-[11px]">10:42 PM</span>
                        <CheckCheck className="w-4 h-4 text-[#53bdeb]" />
                    </div>
                </div>
                <div className="text-right mr-2">
                    <span className="text-xs text-gray-400 font-mono bg-black/50 px-2 py-1 rounded">
                        {t.role}
                    </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Social Proof Stats */}
        <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 text-center border-t border-dark-700 pt-10">
            <div>
                <p className="text-4xl md:text-5xl font-black text-white mb-2">+1,200</p>
                <p className="text-gray-500 text-base">مشترك سعيد</p>
            </div>
            <div>
                <p className="text-4xl md:text-5xl font-black text-white mb-2">4.9/5</p>
                <p className="text-gray-500 text-base">تقييم عام</p>
            </div>
            <div>
                <p className="text-4xl md:text-5xl font-black text-white mb-2">+50K</p>
                <p className="text-gray-500 text-base">محتوى تم إنشاؤه</p>
            </div>
        </div>
      </div>
    </section>
  );
};