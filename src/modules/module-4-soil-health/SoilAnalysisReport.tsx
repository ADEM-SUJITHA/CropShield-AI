import {
  CheckCircle,
  FlaskConical,
  Info,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React from 'react';
import RichText from '../../components/RichText';
import { LanguageKey } from '../../data/translations';
import { SoilAiReport, SoilCopy, SoilValues } from './soilTranslations';

interface SoilAnalysisReportProps {
  language: LanguageKey;
  cur: SoilCopy;
  soilValues: SoilValues;
  activeTab: 'manual' | 'upload';
  isPending: boolean;
  loadingStep: string;
  aiReport: SoilAiReport | null;
  isSpeaking: boolean;
  pSpacingClass: string;
  onSpeak: (text: string) => void;
  onStopSpeak: () => void;
  onReset: () => void;
}

export default function SoilAnalysisReport({
  language,
  cur,
  soilValues,
  activeTab,
  isPending,
  loadingStep,
  aiReport,
  isSpeaking,
  pSpacingClass,
  onSpeak,
  onStopSpeak,
  onReset,
}: SoilAnalysisReportProps) {
  const showDeficiencies =
    Boolean(aiReport?.micronutrientDeficiencies?.length) ||
    (activeTab === 'manual' &&
      (soilValues.zincDeficient || soilValues.ironDeficient));

  const badges = [
    { label: cur.badgePh, value: String(aiReport?.soilPh ?? soilValues.pH) },
    {
      label: cur.badgeOc,
      value: aiReport?.organicCarbon || soilValues.organicCarbon,
    },
    { label: cur.badgeN, value: aiReport?.nitrogen || soilValues.nitrogen },
    {
      label: cur.badgeP,
      value: aiReport?.phosphorus || soilValues.phosphorus,
    },
    { label: cur.badgeK, value: aiReport?.potassium || soilValues.potassium },
  ];

  return (
    <div className="lg:col-span-7 space-y-4">
      <AnimatePresence mode="wait">
        {isPending ? (
          <motion.div
            key="loading-shc-report-block"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white p-6 rounded-xl border border-stone-200 text-center min-h-[350px] flex flex-col justify-center items-center space-y-4 shadow-2xs"
          >
            <div className="relative flex justify-center items-center">
              <div className="w-16 h-16 border-4 border-crop-100 border-t-crop-600 rounded-full animate-spin" />
              <div className="absolute text-xl animate-bounce">🧪</div>
            </div>
            <div className="space-y-1.5 max-w-sm">
              <h4 className="text-xs font-mono font-black text-crop-800 tracking-widest uppercase">
                {cur.analyzingHeader}
              </h4>
              <p
                className={`text-xs font-bold text-stone-700 min-h-[40px] ${pSpacingClass}`}
              >
                {loadingStep}
              </p>
            </div>
          </motion.div>
        ) : aiReport ? (
          <motion.div
            key="shc-results-report"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#fefcf6] border border-emerald-300 p-5 sm:p-6 rounded-xl text-start space-y-5 shadow-sm"
          >
            <div className="flex flex-wrap justify-between items-start gap-4 border-b border-emerald-200 pb-3.5">
              <div className="space-y-1">
                <h4 className="text-sm font-sans font-black text-[#064e3b] tracking-tight uppercase flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" />
                  {cur.reportTitle}
                </h4>
                <p className="text-[11px] font-mono text-stone-600 font-bold">
                  🧑‍🌾 {cur.crops[soilValues.crop]} • {soilValues.acres} Ac •{' '}
                  {soilValues.season === 'rabi'
                    ? cur.rabiLabel
                    : cur.kharifLabel}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking
                      ? onStopSpeak()
                      : onSpeak(aiReport.recommendationsMarkdown || '')
                  }
                  className={`min-h-[44px] px-4 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border shadow-2xs ${
                    isSpeaking
                      ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                      : 'bg-emerald-700 border-emerald-800 text-white hover:bg-emerald-800'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <VolumeX className="w-4 h-4 shrink-0" />
                      <span>{cur.stopBtn}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 shrink-0" />
                      <span>{cur.listenBtn}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onReset}
                  className="min-h-[44px] px-3 border border-stone-300 bg-white hover:bg-stone-50 rounded-lg text-xs font-bold text-stone-700 cursor-pointer shadow-2xs shrink-0"
                >
                  {cur.resetBtn}
                </button>
              </div>
            </div>

            <div
              className="grid grid-cols-2 sm:grid-cols-5 gap-2"
              id="extracted-nutrient-badges"
            >
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="p-2.5 rounded-lg border border-emerald-200 bg-white shadow-2xs text-center space-y-0.5"
                >
                  <span className="text-[10px] font-bold text-stone-600 block uppercase">
                    {b.label}
                  </span>
                  <span className="text-xs font-mono font-black text-[#064e3b] uppercase block">
                    {b.value}
                  </span>
                </div>
              ))}
            </div>

            {showDeficiencies && (
              <div className="p-3 bg-amber-50 border border-amber-300 text-stone-900 rounded-lg flex items-start gap-2.5 text-xs font-medium">
                <Info className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
                <div>
                  <strong>{cur.deficienciesLabel} </strong>
                  {activeTab === 'manual' ? (
                    <span>
                      {soilValues.zincDeficient && 'Zinc (Zn)'}
                      {soilValues.zincDeficient &&
                        soilValues.ironDeficient &&
                        ' & '}
                      {soilValues.ironDeficient && 'Iron (Fe)'}
                    </span>
                  ) : (
                    <span>
                      {aiReport?.micronutrientDeficiencies?.join(', ')}
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="p-4 max-h-[500px] overflow-y-auto border border-emerald-200 rounded-lg bg-white">
              <RichText
                content={aiReport.recommendationsMarkdown || ''}
                language={language}
                textSize="md"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty-shc-advice-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white p-8 rounded-xl border border-stone-200 min-h-[350px] flex flex-col justify-center items-center space-y-4 text-center text-stone-600 shadow-2xs"
          >
            <div className="p-4 rounded-full bg-stone-50 text-stone-500">
              <FlaskConical className="w-8 h-8" />
            </div>
            <div className="space-y-1.5 max-w-sm">
              <h4 className="text-xs font-mono font-black text-stone-600 uppercase tracking-widest">
                {cur.noResultsTitle}
              </h4>
              <p
                className={`text-xs text-stone-600 font-sans ${pSpacingClass}`}
              >
                {cur.noResults}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
