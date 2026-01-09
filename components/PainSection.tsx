import React from 'react';
import { AlertTriangle, XCircle, UserX, AlertOctagon } from 'lucide-react';

export const PainSection: React.FC = () => {
  return (
    <section className="py-20 bg-dark-900 border-y border-dark-800">
      <div className="max-w-5xl mx-auto px-4">
        <div className="bg-red-900/20 border border-red-600/50 rounded-xl p-6 mb-16 text-center">
          <h3 className="flex items-center justify-center gap-2 text-red-500 font-bold text-xl mb-2">
            <AlertTriangle />
            تحذير: غادر هذه الصفحة فوراً إذا...
          </h3>
          <p className="text-gray-300">
            كنت تبحث عن زر سحري للثراء السريع. هذا النظام مخصص حصراً لصناع المحتوى، 
            رواد الأعمال، والمسوقين الذين سئموا من إضاعة الوقت مع النتائج العشوائية.
          </p>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          لماذا تفشل الطرق التقليدية؟
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-black p-8 rounded-2xl border border-dark-700 relative group hover:border-red-500 transition-colors">
            <div className="absolute -top-6 right-1/2 translate-x-1/2 bg-dark-800 p-3 rounded-full border border-dark-700 group-hover:border-red-500 transition-colors">
              <AlertOctagon className="w-8 h-8 text-red-500" />
            </div>
            <h4 className="text-xl font-bold mt-4 mb-4 text-center">فخ "سياق الهوية"</h4>
            <p className="text-gray-400 text-center text-sm leading-relaxed">
              هل تطلب من ChatGPT كتابة منشور فيعطيك كلاماً "روبوتياً" عاماً، مملاً، ومفضوحاً؟ 
              السبب أنك تفتقد ملف سياق الهوية الذي يعلم الذكاء الاصطناعي من أنت.
            </p>
          </div>

          <div className="bg-black p-8 rounded-2xl border border-dark-700 relative group hover:border-red-500 transition-colors">
             <div className="absolute -top-6 right-1/2 translate-x-1/2 bg-dark-800 p-3 rounded-full border border-dark-700 group-hover:border-red-500 transition-colors">
              <UserX className="w-8 h-8 text-red-500" />
            </div>
            <h4 className="text-xl font-bold mt-4 mb-4 text-center">غياب "المدير الفني"</h4>
            <p className="text-gray-400 text-center text-sm leading-relaxed">
              هل لديك أفكار عظيمة في رأسك، لكنك تتوقف وتصاب بالإحباط لأنك لا تملك مهارات التصميم الجرافيكي 
              أو المونتاج لتحويلها لواقع؟ أنت تفتقد المدير الفني الذكي.
            </p>
          </div>

          <div className="bg-black p-8 rounded-2xl border border-dark-700 relative group hover:border-red-500 transition-colors">
             <div className="absolute -top-6 right-1/2 translate-x-1/2 bg-dark-800 p-3 rounded-full border border-dark-700 group-hover:border-red-500 transition-colors">
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
            <h4 className="text-xl font-bold mt-4 mb-4 text-center">خرافة "الاستبدال"</h4>
            <p className="text-gray-400 text-center text-sm leading-relaxed">
              هل تشعر بالقلق من أن الذكاء الاصطناعي سيأخذ مكانك؟ الحقيقة المرة هي: الذكاء الاصطناعي لن يستبدلك، 
              بل سيستبدلك "شخص" يتقن استخدام هذا النظام ببراعة بينما أنت تتفرج.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};