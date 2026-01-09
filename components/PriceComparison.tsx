import React from 'react';
import { X, Check } from 'lucide-react';
import { usePrice } from './PriceContext';

export const PriceComparison: React.FC = () => {
  const { price, originalPrice } = usePrice();

  return (
    <section className="py-20 px-4 bg-dark-900">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-center text-3xl font-bold mb-12">مقارنة القيمة بالسعر</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Old Way */}
          <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 opacity-60 hover:opacity-100 transition-opacity">
            <h3 className="text-xl font-bold text-gray-400 mb-6 border-b border-dark-600 pb-4">الطريقة القديمة المكلفة</h3>
            <ul className="space-y-4">
              <li className="flex items-center justify-between text-gray-400">
                <span>توظيف كاتب محتوى</span>
                <span className="font-mono text-red-400">$1,000/شهر</span>
              </li>
              <li className="flex items-center justify-between text-gray-400">
                <span>توظيف مصمم جرافيك</span>
                <span className="font-mono text-red-400">$800/شهر</span>
              </li>
              <li className="flex items-center justify-between text-gray-400">
                <span>شراء كورسات متفرقة</span>
                <span className="font-mono text-red-400">$500+</span>
              </li>
              <li className="flex items-start gap-2 text-gray-500 text-sm mt-4">
                <X className="w-4 h-4 shrink-0 mt-1" />
                <span>إضاعة وقتك في المحاولة والخطأ: لا يقدر بثمن</span>
              </li>
            </ul>
            <div className="mt-8 pt-6 border-t border-dark-600">
              <div className="flex justify-between items-center text-xl font-bold text-red-500">
                <span>الإجمالي:</span>
                <span>$2,300+ / شهر</span>
              </div>
              <p className="text-right text-xs text-gray-500 mt-1">صداع مستمر + دفعات شهرية</p>
            </div>
          </div>

          {/* New Way */}
          <div className="bg-black p-8 rounded-2xl border-2 border-brand shadow-neon transform md:-translate-y-4">
            <h3 className="text-xl font-bold text-brand mb-6 border-b border-brand/30 pb-4">طريقة النظام الجديد (AI Creator)</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white">
                <Check className="w-5 h-5 text-brand" />
                <span>نظام متكامل، أدوات جاهزة</span>
              </li>
              <li className="flex items-center gap-3 text-white">
                <Check className="w-5 h-5 text-brand" />
                <span>تدريب شامل من الصفر (2026)</span>
              </li>
              <li className="flex items-center gap-3 text-white">
                <Check className="w-5 h-5 text-brand" />
                <span>وصول مدى الحياة (لا اشتراكات)</span>
              </li>
              <li className="flex items-center gap-3 text-white">
                <Check className="w-5 h-5 text-brand" />
                <span>كل التحديثات المستقبلية مجاناً</span>
              </li>
            </ul>
            <div className="mt-10 pt-6 border-t border-brand/30">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-white">الإجمالي:</span>
                <div className="text-right">
                    <span className="text-sm text-gray-400 line-through block">{originalPrice.replace('$', '')}</span>
                    <span className="text-4xl font-black text-brand">{price}</span>
                </div>
              </div>
              <p className="text-right text-xs text-brand mt-1">دفعة واحدة فقط</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};