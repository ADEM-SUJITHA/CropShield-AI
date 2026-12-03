import {
  Award,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { SCHEMES } from '../../data/staticData';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';
import { QuizAnswers } from '../../types';
import { filterEligibleSchemes } from '../../utils/agriHelpers';
import SchemeResultCard from './SchemeResultCard';

interface SchemeQuizProps {
  language: LanguageKey;
  onQuizCompleted: (answers: Record<string, boolean>) => void;
}

const DEFAULT_ANSWERS: QuizAnswers = {
  isResident: false,
  isLandowner: false,
  isSmallFarmer: false,
  hasCropLoan: false,
  needsInsurance: false,
};

const QUIZ_COPY: Record<
  LanguageKey,
  {
    analyzerBadge: string;
    chooseStyle: string;
    onePage: string;
    guidedSteps: string;
    formHintTitle: string;
    formHint: string;
    submitBtn: string;
    stepHeader: string;
    questionOf: (curr: number, total: number) => string;
    savedProfile: string;
    residentTag: string;
    landownerTag: string;
    smallFarmerTag: string;
    changeProfile: string;
    resetAll: string;
  }
> = {
  en: {
    analyzerBadge: 'Andhra Pradesh State Welfare Analyzer',
    chooseStyle: 'Choose input style',
    onePage: 'One-Page Form',
    guidedSteps: 'Guided Steps',
    formHintTitle: 'At-Once Form:',
    formHint:
      'Adjust these attributes on a single layout and check eligibility with one click. Your answers persist locally.',
    submitBtn: 'Save Attributes & Check Eligibility',
    stepHeader: 'Andhra Pradesh Agri Guided Steps',
    questionOf: (curr, total) => `Question ${curr} of ${total}`,
    savedProfile: 'Saved Profile',
    residentTag: 'AP Resident:',
    landownerTag: 'Landowner:',
    smallFarmerTag: 'Small Farmer:',
    changeProfile: 'Change Profile Values',
    resetAll: 'Reset & Clear',
  },
  te: {
    analyzerBadge: 'ఆంధ్రప్రదేశ్ ప్రభుత్వ పథకాల విశ్లేషణ',
    chooseStyle: 'అర్హత గుర్తింపు విధానాన్ని ఎంచుకోండి',
    onePage: 'ఒకటే పేజీ ఫారం',
    guidedSteps: 'స్టెప్-బై-స్టెప్ క్విజ్',
    formHintTitle: 'సూచన:',
    formHint:
      'కింది నిబంధనలను ఒకేసారి సెట్ చేసి అర్హతను వెంటనే విశ్లేషించండి. మీ సమాధానాలు బ్రౌజర్ మెమరీలో భద్రపరచబడతాయి.',
    submitBtn: 'అర్హతను విశ్లేషించండి & సేవ్ చేయండి',
    stepHeader: 'ఆంధ్రప్రదేశ్ పథకాల అర్హత క్విజ్',
    questionOf: (curr, total) => `ప్రశ్న ${curr} / ${total}`,
    savedProfile: 'మీ ప్రొఫైల్',
    residentTag: 'ఆంధ్రప్రదేశ్ వాసి:',
    landownerTag: 'భూయజమాని:',
    smallFarmerTag: 'చిన్న రైతు:',
    changeProfile: 'ప్రొఫైల్ మార్చు',
    resetAll: 'పూర్తిగా రీసెట్ చేయండి',
  },
  ur: {
    analyzerBadge: 'آندھرا پردیش ریاستی فلاحی تجزیہ کار',
    chooseStyle: 'طریقہ منتخب کریں',
    onePage: 'ایک صفحہ فارم',
    guidedSteps: 'سوالنامہ',
    formHintTitle: 'رہنمائی:',
    formHint:
      'ایک ہی بار تمام شرائط منتخب کریں اور فوری طور پر اپنی اہلیت چیک کریں۔ آپ کے جوابات محفوظ رہتے ہیں۔',
    submitBtn: 'اہلیت کا تجزیہ کریں اور محفوظ کریں',
    stepHeader: 'آندھرا پردیش زرعی رہنمائی مراحل',
    questionOf: (curr, total) => `سوال ${curr} از ${total}`,
    savedProfile: 'آپ کا پروفائل',
    residentTag: 'آندھرا پردیش رہائشی:',
    landownerTag: 'زمیندار:',
    smallFarmerTag: 'چھوٹا کسان:',
    changeProfile: 'پروفائل تبدیل کریں',
    resetAll: 'دوبارہ شروع کریں',
  },
};

export default function SchemeQuiz({
  language,
  onQuizCompleted,
}: SchemeQuizProps) {
  const t = TRANSLATIONS[language];
  const copy = QUIZ_COPY[language];

  const pSpacingClass =
    language === 'te'
      ? 'leading-[1.95] tracking-[0.035em]'
      : language === 'ur'
        ? 'leading-[1.95] tracking-[0.04em]'
        : 'leading-relaxed';

  const [quizMode, setQuizMode] = useState<'form' | 'steps'>('form');
  const [currentStep, setCurrentStep] = useState<number>(0);

  const [answers, setAnswers] = useState<QuizAnswers>(() => {
    try {
      const saved = localStorage.getItem('rythu_sethu_quiz_answers');
      if (saved) {
        return { ...DEFAULT_ANSWERS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Error loading quiz answers:', e);
    }
    return DEFAULT_ANSWERS;
  });

  const [isDone, setIsDone] = useState<boolean>(() => {
    try {
      return localStorage.getItem('rythu_sethu_quiz_completed') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const savedAnswers = localStorage.getItem('rythu_sethu_quiz_answers');
    if (savedAnswers && isDone) {
      try {
        onQuizCompleted(JSON.parse(savedAnswers));
      } catch (e) {
        console.error(e);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const questions: Array<{ id: keyof QuizAnswers; text: string }> = [
    { id: 'isResident', text: t.quizQ1 },
    { id: 'isLandowner', text: t.quizQ2 },
    { id: 'isSmallFarmer', text: t.quizQ3 },
    { id: 'hasCropLoan', text: t.quizQ4 },
    { id: 'needsInsurance', text: t.quizQ5 },
  ];

  const completeQuiz = (finalAnswers: QuizAnswers) => {
    setIsDone(true);
    localStorage.setItem(
      'rythu_sethu_quiz_answers',
      JSON.stringify(finalAnswers)
    );
    localStorage.setItem('rythu_sethu_quiz_completed', 'true');
    onQuizCompleted({ ...finalAnswers });
  };

  const handleAnswerSteps = (value: boolean) => {
    const currentField = questions[currentStep].id;
    const updatedAnswers: QuizAnswers = { ...answers, [currentField]: value };
    setAnswers(updatedAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeQuiz(updatedAnswers);
    }
  };

  const handleReset = () => {
    setAnswers(DEFAULT_ANSWERS);
    setCurrentStep(0);
    setIsDone(false);
    localStorage.removeItem('rythu_sethu_quiz_completed');
    localStorage.removeItem('rythu_sethu_quiz_answers');
  };

  const eligibleSchemes = filterEligibleSchemes(SCHEMES, answers);

  return (
    <div className="max-w-3xl mx-auto bg-transparent" id="scheme-quiz-root">
      <AnimatePresence mode="wait">
        {!isDone ? (
          <motion.div
            key="quiz-setup-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-xl p-6 md:p-8 shadow-xs border border-earth-100 text-center relative overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-200 pb-4 mb-6 gap-3">
              <div className="text-start">
                <span className="text-[10px] font-mono font-bold text-crop-600 uppercase tracking-wider block">
                  {copy.analyzerBadge}
                </span>
                <span className="text-xs text-stone-600 font-medium">
                  {copy.chooseStyle}
                </span>
              </div>

              <div className="inline-flex rounded-md p-0.5 bg-stone-100 border border-stone-200 shrink-0 self-start sm:self-center">
                <button
                  type="button"
                  onClick={() => setQuizMode('form')}
                  className={`px-3 py-1 rounded text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer min-h-[44px] ${
                    quizMode === 'form'
                      ? 'bg-crop-600 text-white shadow-2xs'
                      : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {copy.onePage}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuizMode('steps');
                    setCurrentStep(0);
                  }}
                  className={`px-3 py-1 rounded text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer min-h-[44px] ${
                    quizMode === 'steps'
                      ? 'bg-crop-600 text-white shadow-2xs'
                      : 'text-stone-700 hover:text-stone-900'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {copy.guidedSteps}
                </button>
              </div>
            </div>

            {quizMode === 'form' ? (
              <div className="space-y-6">
                <div className="text-start bg-crop-50 border border-crop-100 rounded-lg p-3.5">
                  <p
                    className={`text-xs text-crop-900 font-medium ${pSpacingClass}`}
                  >
                    💡 <strong>{copy.formHintTitle}</strong> {copy.formHint}
                  </p>
                </div>

                <div className="space-y-4 text-start">
                  {questions.map((q) => {
                    const isChecked = answers[q.id];
                    return (
                      <div
                        key={q.id}
                        className={`flex items-center justify-between gap-4 p-4 rounded-xl border transition-all ${
                          isChecked
                            ? 'bg-crop-50/40 border-crop-200'
                            : 'bg-stone-50 border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <p
                          className={`flex-1 font-sans font-semibold text-stone-800 ${
                            language === 'te'
                              ? 'text-base font-medium'
                              : 'text-xs md:text-sm'
                          } ${pSpacingClass}`}
                        >
                          {q.text}
                        </p>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isChecked}
                          onClick={() => {
                            setAnswers((prev) => ({
                              ...prev,
                              [q.id]: !isChecked,
                            }));
                          }}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <span
                            className={`relative inline-flex h-6 w-11 items-center rounded-full border-2 border-transparent transition-colors duration-200 ${
                              isChecked ? 'bg-crop-600' : 'bg-stone-300'
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                                isChecked
                                  ? language === 'ur'
                                    ? '-translate-x-5'
                                    : 'translate-x-5'
                                  : 'translate-x-0'
                              }`}
                            />
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => completeQuiz(answers)}
                  className="w-full bg-crop-600 hover:bg-crop-700 active:bg-crop-800 text-white font-sans font-bold py-4 px-6 rounded-lg text-sm transition-all shadow-sm border-b-2 border-crop-800 flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  {copy.submitBtn}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-stone-100">
                  <div
                    className="h-full bg-crop-600 transition-all duration-300"
                    style={{
                      width: `${((currentStep + 1) / questions.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="flex justify-between items-center text-xs font-mono font-bold text-stone-600 uppercase tracking-widest ps-1 mb-2">
                  <span className="text-crop-700">{copy.stepHeader}</span>
                  <span>
                    {copy.questionOf(currentStep + 1, questions.length)}
                  </span>
                </div>

                <div className="w-12 h-12 rounded-lg bg-crop-50 flex items-center justify-center mx-auto mb-4 text-crop-600 border border-crop-200">
                  <HelpCircle className="w-6 h-6" />
                </div>

                <h2
                  className={`text-xl md:text-2xl font-display font-medium text-stone-800 leading-snug tracking-tight mb-8 px-4 min-h-[80px] flex items-center justify-center ${
                    language === 'te' ? 'text-2xl' : ''
                  } ${pSpacingClass}`}
                >
                  {questions[currentStep].text}
                </h2>

                <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                  <button
                    id="btn-quiz-yes"
                    type="button"
                    onClick={() => handleAnswerSteps(true)}
                    className="bg-crop-600 hover:bg-crop-700 active:bg-crop-800 text-white font-sans font-bold py-4 px-6 rounded-lg text-sm transition-all shadow-sm border-b-2 border-crop-800 flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {t.yes}
                  </button>
                  <button
                    id="btn-quiz-no"
                    type="button"
                    onClick={() => handleAnswerSteps(false)}
                    className="bg-stone-100 hover:bg-stone-200 active:bg-stone-300 text-stone-800 font-sans font-bold py-4 px-6 rounded-lg text-sm transition-all border border-stone-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
                  >
                    <XCircle className="w-4 h-4" />
                    {t.no}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="quiz-results-card"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="space-y-6"
          >
            <div className="bg-crop-900 text-white rounded-xl p-6 md:p-8 text-center shadow-md border border-crop-900 relative overflow-hidden">
              <div className="relative z-10 space-y-3">
                <div className="w-12 h-12 rounded-lg bg-crop-700 mx-auto flex items-center justify-center border border-white/10 text-crop-200">
                  <Award className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-display font-medium text-white tracking-tight">
                  {t.results}
                </h2>
                <p
                  className={`text-xs text-stone-200 max-w-md mx-auto font-sans ${pSpacingClass}`}
                >
                  {t.matchSuccess}
                </p>
              </div>
            </div>

            <div className="bg-stone-100 border border-stone-200 rounded-lg p-4 flex flex-wrap gap-4 items-center justify-between text-xs text-stone-800">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="font-bold text-[10px] bg-stone-200 px-2 py-1 rounded text-stone-700 tracking-wider font-mono uppercase">
                  {copy.savedProfile}
                </span>
                <span
                  className={`px-2 py-1 rounded font-semibold ${answers.isResident ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}`}
                >
                  {copy.residentTag} {answers.isResident ? t.yes : t.no}
                </span>
                <span
                  className={`px-2 py-1 rounded font-semibold ${answers.isLandowner ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}`}
                >
                  {copy.landownerTag} {answers.isLandowner ? t.yes : t.no}
                </span>
                <span
                  className={`px-2 py-1 rounded font-semibold ${answers.isSmallFarmer ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}`}
                >
                  {copy.smallFarmerTag} {answers.isSmallFarmer ? t.yes : t.no}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsDone(false);
                  setQuizMode('form');
                }}
                className="text-crop-800 hover:text-crop-900 font-extrabold hover:underline cursor-pointer flex items-center gap-1.5 min-h-[44px] px-2"
              >
                ⚙️ {copy.changeProfile}
              </button>
            </div>

            <div className="space-y-4">
              {eligibleSchemes.length > 0 ? (
                eligibleSchemes.map((scheme, idx) => (
                  <SchemeResultCard
                    key={scheme.id}
                    scheme={scheme}
                    index={idx}
                    language={language}
                    pSpacingClass={pSpacingClass}
                  />
                ))
              ) : (
                <div className="bg-white border border-earth-100 rounded-xl p-8 py-12 text-center text-stone-700">
                  <p className="text-xl">🏜️</p>
                  <p className={`text-sm font-medium mt-2 ${pSpacingClass}`}>
                    {t.notEligible}
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-4 pt-3">
              <button
                id="btn-quiz-reset"
                type="button"
                onClick={handleReset}
                className="flex items-center justify-center gap-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-sans font-bold py-3 px-5 rounded-lg text-xs transition-all tracking-wider shadow-sm cursor-pointer border border-stone-300 min-h-[44px]"
              >
                <RefreshCw className="w-4 h-4" />
                {copy.resetAll}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
