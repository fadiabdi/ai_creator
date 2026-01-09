import React from 'react';
import { Button } from './Button';
import { usePrice } from './PriceContext';
import { CountdownTimer } from './CountdownTimer';

export const Hero: React.FC = () => {
  const { price, originalPrice, isExpired } = usePrice();

  return (
    <div className="relative">
      <CountdownTimer />
      <section className="relative pt-12 pb-24 px-4 md:pt-20 md:pb-40 overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand opacity-10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block bg-dark-800 border border-brand/30 rounded-full px-6 py-2 mb-10 animate-fade-in-up">
            <span className="text-brand font-bold text-base md:text-lg tracking-wide">⚠️ تنبيه: الإصدار 2.0 لعام 2026 متاح الآن</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-10 leading-tight">
            لا تكتف بـ "تعلم" الذكاء الاصطناعي... <br className="hidden md:block" />
            امتلك <span className="text-brand text-stroke">"النظام الكامل"</span> الذي يحولك إلى وكالة إبداعية متنقلة.
          </h1>

          <p className="text-xl md:text-3xl text-gray-300 mb-14 max-w-4xl mx-auto leading-loose font-light">
            النظام التطبيقي الوحيد (Blueprint) الذي يمنحك السيطرة الكاملة على جميع الـ LLMs القادمة، 
            البرومبتات الهندسية (P.R.I.S.M)، وأدوات 2026 الحصرية.
          </p>

          <div className="bg-dark-900/80 border border-dark-700 p-10 rounded-3xl max-w-3xl mx-auto mb-14 shadow-2xl backdrop-blur-sm transform hover:scale-[1.02] transition-transform">
            <p className="text-3xl md:text-4xl font-black text-brand mb-4 shadow-neon-text">
               وفر 20 ساعة عمل أسبوعياً
            </p>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              واستغن عن فريق كامل من المصممين والكتاب، وأنتج محتوى بجودة المحترفين في جلستك الأولى باستخدام SeeDream و NanoBanana Pro.
            </p>
          </div>

          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-6 text-2xl md:text-3xl font-bold mb-2">
              <span className="text-gray-500 line-through decoration-red-500 decoration-4">{originalPrice}</span>
              <span className="text-white">اليوم فقط:</span>
              <span className={`text-brand text-6xl md:text-7xl shadow-neon-text ${isExpired ? 'text-red-500' : ''}`}>
                {price}
              </span>
            </div>
            
            <Button text="احصل على نظام AI Creator الكامل الآن" subtext="وصول فوري + ضمان استرجاع 30 يوم" className="text-2xl py-6 px-12" />
            
            <p className="text-base text-gray-500 mt-2 font-medium">
              {isExpired ? "انتهى العرض الخاص." : "سعر الإطلاق التجريبي (Beta Launch) - متاح لفترة محدودة جداً"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};