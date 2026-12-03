import { Bookmark } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';
import { Scheme } from '../../types';

interface SchemeResultCardProps {
  scheme: Scheme;
  index: number;
  language: LanguageKey;
  pSpacingClass: string;
}

export default function SchemeResultCard({
  scheme,
  index,
  language,
  pSpacingClass,
}: SchemeResultCardProps) {
  const t = TRANSLATIONS[language];

  const name =
    language === 'te'
      ? scheme.nameTe
      : language === 'ur'
        ? scheme.nameUr
        : scheme.nameEn;
  const desc =
    language === 'te'
      ? scheme.descTe
      : language === 'ur'
        ? scheme.descUr
        : scheme.descEn;
  const benefits =
    language === 'te'
      ? scheme.benefitsTe
      : language === 'ur'
        ? scheme.benefitsUr
        : scheme.benefitsEn;
  const howToApply =
    language === 'te'
      ? scheme.howToApplyTe
      : language === 'ur'
        ? scheme.howToApplyUr
        : scheme.howToApplyEn;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      className="bg-white rounded-xl border border-earth-100 p-5 md:p-6 shadow-xs flex flex-col md:flex-row md:items-start gap-4 hover:border-crop-600 transition-colors"
    >
      <div className="w-10 h-10 rounded-lg bg-crop-50 flex items-center justify-center text-crop-600 shrink-0 border border-crop-100">
        <Bookmark className="w-5 h-5" />
      </div>

      <div className="space-y-3 flex-1 text-start">
        <div>
          <h3 className="text-base font-display font-medium text-crop-900 tracking-tight">
            {name}
          </h3>
          <p className={`text-xs text-stone-700 mt-1 ${pSpacingClass}`}>
            {desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          <div className="p-3 rounded-lg bg-crop-50 border border-crop-100 text-xs text-stone-800">
            <p className="font-bold text-crop-800 flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wide">
              🟢 {t.benefits}
            </p>
            <p className={`text-stone-800 ${pSpacingClass}`}>{benefits}</p>
          </div>

          <div className="p-3 rounded-lg bg-earth-50 border border-earth-100 text-xs text-stone-800">
            <p className="font-bold text-crop-900 flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wide">
              🌾 {t.applyNow}
            </p>
            <p className={`text-stone-800 ${pSpacingClass}`}>{howToApply}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
