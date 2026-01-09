import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white text-black border-y-8 border-brand">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16">
        <div className="shrink-0">
          <ShieldCheck className="w-40 h-40 md:w-56 md:h-56 text-brand drop-shadow-2xl" strokeWidth={1} />
        </div>
        
        <div className="text-center md:text-right">
          <h2 className="text-4xl md:text-5xl font-black mb-6">ضمان "ادفع صفراً إذا لم تعشق النظام"</h2>
          <p className="text-xl md:text-2xl font-medium mb-6">
            أنا واثق تماماً من هذا النظام لدرجة أنني سأتحمل المخاطرة بالكامل.
          </p>
          <p className="text-gray-700 text-lg md:text-xl leading-loose mb-8">
            ادخل للكورس، حمل القوالب، استخدم البرومبتات، وطبق الاستراتيجيات لمدة 30 يوماً. 
            إذا لم تشعر أنك سرقت مني هذا النظام مقابل 33$، أو إذا لم يوفر عليك 10 ساعات عمل على الأقل... 
            أرسل لي إيميلاً واحداً وسأعيد لك مالك فوراً.
          </p>
          
          <div className="bg-black text-white p-6 rounded-2xl inline-block shadow-2xl border-2 border-brand/20">
            <p className="text-brand font-black text-2xl md:text-3xl leading-snug">
              وفوق ذلك، يمكنك الاحتفاظ بجميع القوالب وملفات الـ PDF كهدية واعتذار مني على إضاعة وقتك.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};