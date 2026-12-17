import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function DemoTabsNav({ activeTab, onSelectTab, allowedTabs = null, lang = 'fr' }) {
  const scrollRef = useRef(null);
  const isAr = lang === 'ar';

  const allTabs = [
    { id: 'agenda', icon: '📅', label: isAr ? 'الجدول وقاعة الانتظار' : "Agenda & File d'Attente" },
    { id: 'caisse', icon: '💳', label: isAr ? 'الصندوق والمداخيل' : 'Caisse & Recettes' },
    { id: 'whatsapp', icon: '💬', label: isAr ? 'واتساب ورسائل SMS' : 'WhatsApp & SMS' },
    { id: 'retard', icon: '⏱️', label: isAr ? 'تأخير العيادة' : 'Retard Cabinet' },
    { id: 'ehr', icon: '📁', label: isAr ? 'الملف الطبي (EHR)' : 'Dossier Médical (EHR)' },
    { id: 'ordonnance', icon: '💊', label: isAr ? 'الوصفات الطبية PCT' : 'Ordonnances PCT' },
    { id: 'cnam', icon: '🏛️', label: isAr ? 'بطاقة الكنام C1' : 'Bulletin CNAM C1' },
    { id: 'liaison', icon: '📨', label: isAr ? 'رسالة الربط' : 'Lettre de Liaison' },
    { id: 'cabinet', icon: '🏢', label: isAr ? 'عيادتي والسكرتارية' : 'Mon Cabinet' },
    { id: 'abonnement', icon: '🏦', label: isAr ? 'الاشتراك والدفع' : 'Abonnement & Paiement' },
    { id: 'reputation', icon: '⭐', label: isAr ? 'السمعة الرقمية' : 'E-Réputation & Avis' },
    { id: 'teleconsult', icon: '🎥', label: isAr ? 'الاستشارة عن بعد' : 'Salon Téléconsultation', isHighlight: true }
  ];

  const tabs = allTabs.filter((tab) => !Array.isArray(allowedTabs) || allowedTabs.includes(tab.id));

  const handleScrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: -240, behavior: 'smooth' });
  };

  const handleScrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: 240, behavior: 'smooth' });
  };

  return (
    <div className="w-full flex items-center gap-1.5 sm:gap-2.5 bg-white dark:bg-[#0c162d] p-2 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xs select-none">
      <button
        type="button"
        onClick={handleScrollLeft}
        className="w-8 h-8 rounded-2xl bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
        title="Faire défiler vers la gauche"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <div ref={scrollRef} className="flex-1 flex items-center gap-2 overflow-x-auto scroll-smooth hide-scrollbar px-1 py-0.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#00A896] text-white shadow-md shadow-teal-500/20 scale-[1.01]'
                  : tab.isHighlight
                  ? 'bg-teal-50 dark:bg-teal-950/60 text-[#00A896] dark:text-teal-300 border border-teal-200/80 dark:border-teal-900 hover:bg-teal-100/60'
                  : 'bg-white dark:bg-[#0c162d] text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 hover:text-slate-900'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.isHighlight && <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleScrollRight}
        className="w-8 h-8 rounded-2xl bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
        title="Faire défiler vers la droite"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
