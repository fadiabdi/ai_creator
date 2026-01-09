import React from 'react';
import { ArrowDown } from 'lucide-react';

export const SolutionBridge: React.FC = () => {
  return (
    <section className="py-20 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold mb-6">
          أنت بحاجة لـ <span className="text-brand underline decoration-wavy underline-offset-8">نظام</span>، ليس مجرد أداة.
        </h2>
        <p className="text-xl text-gray-300 leading-relaxed mb-8">
          لست بحاجة لتكون مبرمجاً أو خبيراً تقنياً. المشكلة لم تكن فيك، المشكلة كانت أنك تبدأ كل مرة من "صفحة بيضاء".
        </p>
        <p className="text-lg font-medium text-white">
          نحن لا نعطيك "كورس" للمشاهدة، نحن نسلمك <span className="text-brand font-bold">"أصولاً" للعمل بها (Assets).</span>
        </p>
        
        <div className="flex justify-center mt-12 animate-bounce">
          <ArrowDown className="w-12 h-12 text-brand" />
        </div>
      </div>
    </section>
  );
};