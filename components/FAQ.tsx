import React, { useState } from 'react';
import { FAQS } from '../constants';
import { Plus, Minus } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 bg-dark-900">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">أسئلة شائعة لإزالة العوائق</h2>
        
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="border border-dark-700 rounded-lg bg-black overflow-hidden">
              <button
                className="w-full p-4 flex items-center justify-between text-right hover:bg-dark-800 transition-colors"
                onClick={() => toggleFAQ(index)}
              >
                <span className="font-bold text-lg">{faq.question}</span>
                {openIndex === index ? <Minus className="text-brand" /> : <Plus className="text-gray-500" />}
              </button>
              
              {openIndex === index && (
                <div className="p-4 pt-0 text-gray-400 leading-relaxed border-t border-dark-800 mt-2">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};