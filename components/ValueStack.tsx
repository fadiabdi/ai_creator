import React from 'react';
import { BONUSES } from '../constants';
import { CheckCircle2, Plus } from 'lucide-react';
import { Button } from './Button';
import { usePrice } from './PriceContext';

export const ValueStack: React.FC = () => {
  const { price, originalPrice } = usePrice();

  return (
    <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-dark-900 to-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">ماذا ستحصل عليه <span className="text-brand">بالضبط؟</span></h2>
          <p className="text-gray-400 text-lg">عرض الجراند سلام (The Grand Slam Offer)</p>
        </div>

        {/* Core Offer */}
        <div className="bg-dark-800 border-2 border-brand rounded-2xl p-8 md:p-10 mb-8 relative overflow-hidden shadow-neon">
          <div className="absolute top-0 right-0 bg-brand text-white text-xs font-bold px-4 py-1 rounded-bl-lg">
            العنصر الأساسي
          </div>
          <div className="md:flex items-start gap-8">
            <div className="flex-1">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">برنامج AI Creator التدريبي المكثف (2026)</h3>
              <p className="text-brand font-bold text-xl mb-6">(القيمة: $497)</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand shrink-0 mt-1" />
                  <span className="text-gray-300 text-lg leading-relaxed">إتقان شامل لكل الـ LLMs القادمة في 2026 وكيفية تطويعها لخدمتك.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand shrink-0 mt-1" />
                  <span className="text-gray-300 text-lg leading-relaxed">شرح عملي لأدوات التوليد الصوري الجديدة <strong className="text-white">NanoBanana Pro</strong> و <strong className="text-white">SeeDream</strong>.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand shrink-0 mt-1" />
                  <span className="text-gray-300 text-lg leading-relaxed">احتراف التجميع والمونتاج السينمائي عبر Canva AI و CapCut Desktop.</span>
                </li>
                 <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand shrink-0 mt-1" />
                  <span className="text-gray-300 text-lg leading-relaxed">ليس مجرد شرح للأزرار، بل استراتيجية تفكير تجعلك تسبق السوق بسنتين.</span>
                </li>
              </ul>
            </div>
            {/* Image Placeholder for Course Mockup */}
             <div className="hidden md:block w-48 h-48 bg-black rounded-lg border border-dark-700 shrink-0 shadow-lg transform rotate-3 hover:rotate-0 transition-transform duration-500">
               <img 
                 src="https://placehold.co/400x400/1a1a1a/FF5F1F?text=AI+Creator+2026" 
                 alt="AI Creator Course Box" 
                 className="w-full h-full object-cover rounded-lg opacity-90"
               />
             </div>
          </div>
        </div>

        {/* Bonuses */}
        <div className="space-y-6">
          <div className="flex items-center justify-center gap-4 text-2xl font-bold text-gray-500 my-10">
            <Plus />
            <span>مجاناً مع الطلب اليوم</span>
            <Plus />
          </div>

          {BONUSES.map((bonus) => (
            <div key={bonus.id} className="bg-dark-900 border border-dark-700 hover:border-brand/50 p-6 rounded-xl transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand/10 rounded-lg shrink-0">
                  {bonus.icon && <bonus.icon className="w-8 h-8 text-brand" />}
                </div>
                <div>
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <span className="bg-white/10 text-xs px-2 py-1 rounded">بونص #{bonus.id}</span>
                    <h4 className="text-xl font-bold text-white">{bonus.subtitle}</h4>
                  </div>
                  <h5 className="text-sm text-gray-400 font-mono mb-2">{bonus.title}</h5>
                  <p className="text-gray-300 text-base leading-relaxed mb-3">{bonus.description}</p>
                  <p className="text-brand font-bold text-lg">القيمة: {bonus.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Total Value Summary */}
        <div className="mt-16 bg-white text-black rounded-2xl p-8 md:p-12 text-center shadow-neon-strong relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-bold mb-2">إجمالي القيمة الحقيقية</h3>
            <p className="text-4xl md:text-5xl font-black text-gray-400 line-through decoration-red-500 decoration-4 mb-6">{originalPrice}</p>
            
            <h3 className="text-2xl font-bold mb-2">سعر اليوم (عرض خاص):</h3>
            <p className="text-7xl md:text-9xl font-black text-brand mb-10 tracking-tighter">{price}</p>
            
            <Button text="أريد الوصول الفوري للنظام" subtext="دفعة واحدة - وصول مدى الحياة" className="w-full md:w-auto text-xl py-5 px-10" fullWidth={true} />
            
            <div className="flex items-center justify-center gap-4 mt-8 opacity-70 grayscale hover:grayscale-0 transition-all">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-6 md:h-8 object-contain" alt="Visa" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" className="h-6 md:h-8 object-contain" alt="Mastercard" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Apple_Pay_logo.svg/2560px-Apple_Pay_logo.svg.png" className="h-6 md:h-8 object-contain" alt="Apple Pay" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};