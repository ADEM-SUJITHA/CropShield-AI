import { Compass } from 'lucide-react';
import React from 'react';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';

interface ChatSidebarProps {
  language: LanguageKey;
  selectedDistrict: string;
  quizAnswers: Record<string, boolean> | null;
  isSoundOn: boolean;
  loadedDocsCount: number;
  onPresetClick: (text: string) => void;
}

const SIDEBAR_LABELS: Record<
  LanguageKey,
  {
    profileTitle: string;
    districtLabel: string;
    notSelected: string;
    quizLabel: string;
    filled: string;
    notDone: string;
    speechLabel: string;
    active: string;
    silent: string;
    ragLabel: string;
    loadedUnit: string;
  }
> = {
  en: {
    profileTitle: 'Active Farm Profile',
    districtLabel: 'District Context',
    notSelected: 'Not Selected',
    quizLabel: 'Eligibility Card',
    filled: 'Filled',
    notDone: 'Not Done',
    speechLabel: 'Speech Read Aloud',
    active: 'Active',
    silent: 'Silent',
    ragLabel: 'Gov Orders (RAG)',
    loadedUnit: 'loaded',
  },
  te: {
    profileTitle: 'రైతు క్షేత్ర సమాచారం',
    districtLabel: 'జిల్లా',
    notSelected: 'ఎంచుకోలేదు',
    quizLabel: 'పథకాల కార్డు',
    filled: 'పూర్తయింది',
    notDone: 'పూర్తి కాలేదు',
    speechLabel: 'వాయిస్ సాయం',
    active: 'ఆన్',
    silent: 'మ్యూట్',
    ragLabel: 'ప్రభుత్వ జీవోలు',
    loadedUnit: 'లోడ్ అయ్యాయి',
  },
  ur: {
    profileTitle: 'فعال فارم پروفائل',
    districtLabel: 'ضلع',
    notSelected: 'منتخب نہیں',
    quizLabel: 'اسکیم کارڈ',
    filled: 'مکمل',
    notDone: 'نامکمل',
    speechLabel: 'آواز کی سہولت',
    active: 'آن',
    silent: 'بند',
    ragLabel: 'سرکاری سرکلرز',
    loadedUnit: 'محفوظ',
  },
};

export default function ChatSidebar({
  language,
  selectedDistrict,
  quizAnswers,
  isSoundOn,
  loadedDocsCount,
  onPresetClick,
}: ChatSidebarProps) {
  const t = TRANSLATIONS[language];
  const labels = SIDEBAR_LABELS[language];

  const sampleQuestions = [
    t.sampleQ1,
    t.sampleQ2,
    t.sampleQ3,
    t.sampleQ4,
    t.sampleQ5,
    t.sampleQ6,
    t.sampleQ7,
  ];

  return (
    <div className="lg:col-span-3 space-y-4 text-start hidden lg:block">
      <div className="bg-white p-5 rounded-xl border border-earth-100 shadow-xs">
        <h3 className="text-xs font-mono font-bold text-stone-600 uppercase tracking-wider mb-4 flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-crop-600" />
          {t.sampleQTitle}
        </h3>
        <div className="space-y-2.5 max-h-[380px] overflow-y-auto custom-scrollbar pe-1">
          {sampleQuestions.map((qText, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onPresetClick(qText)}
              className={`w-full text-start bg-stone-50 hover:bg-crop-50 hover:text-crop-900 hover:border-crop-200 p-2.5 min-h-[44px] flex items-center justify-start rounded-lg border border-earth-100 transition-all leading-snug font-medium cursor-pointer ${
                language === 'te'
                  ? 'text-[12.5px] font-telugu leading-[1.95] tracking-[0.035em]'
                  : language === 'ur'
                    ? 'text-[13px] font-sans leading-[1.95] tracking-[0.04em]'
                    : 'text-[11px] font-sans'
              }`}
            >
              {qText}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-crop-900 text-white p-5 rounded-xl border border-crop-900 shadow-xs text-xs space-y-2">
        <p className="font-mono text-crop-200 uppercase text-[10px] tracking-wider">
          🌾 {labels.profileTitle}
        </p>
        <div className="space-y-1.5 text-[11px] text-stone-200">
          <p>
            • {labels.districtLabel}:{' '}
            <span className="font-bold text-white uppercase">
              {selectedDistrict || labels.notSelected}
            </span>
          </p>
          <p>
            • {labels.quizLabel}:{' '}
            <span className="font-bold text-white uppercase">
              {quizAnswers ? labels.filled : labels.notDone}
            </span>
          </p>
          <p>
            • {labels.speechLabel}:{' '}
            <span className="font-bold text-white uppercase">
              {isSoundOn ? labels.active : labels.silent}
            </span>
          </p>
          <p>
            • {labels.ragLabel}:{' '}
            <span className="font-bold text-white uppercase">
              {loadedDocsCount} {labels.loadedUnit}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
