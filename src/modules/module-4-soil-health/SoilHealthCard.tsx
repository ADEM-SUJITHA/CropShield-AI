import { FlaskConical } from 'lucide-react';
import React, { useState, useTransition } from 'react';
import { LanguageKey } from '../../data/translations';
import { useSpeechSynthesis } from '../../utils/useSpeechSynthesis';
import SoilAnalysisReport from './SoilAnalysisReport';
import SoilHealthForm from './SoilHealthForm';
import {
  SOIL_TRANSLATIONS,
  SoilAiReport,
  SoilValues,
} from './soilTranslations';

interface SoilHealthCardProps {
  language: LanguageKey;
}

export default function SoilHealthCard({ language }: SoilHealthCardProps) {
  const [activeTab, setActiveTab] = useState<'manual' | 'upload'>('manual');
  const [soilValues, setSoilValues] = useState<SoilValues>({
    crop: 'paddy',
    soilTexture: 'loamy',
    pH: 7.0,
    organicCarbon: 'medium',
    nitrogen: 'medium',
    phosphorus: 'medium',
    potassium: 'medium',
    zincDeficient: false,
    ironDeficient: false,
    acres: 3,
    season: 'kharif',
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [aiReport, setAiReport] = useState<SoilAiReport | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { isSpeaking, speak, stop } = useSpeechSynthesis(language);

  const cur = SOIL_TRANSLATIONS[language] || SOIL_TRANSLATIONS.en;

  const pSpacingClass =
    language === 'te'
      ? 'leading-[1.95] tracking-[0.035em]'
      : language === 'ur'
        ? 'leading-[1.95] tracking-[0.04em]'
        : 'leading-relaxed';

  const handleAnalyze = () => {
    setErrorMsg(null);
    setAiReport(null);
    stop();

    const steps = cur.loadingSteps;
    setLoadingStep(steps[0]);
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % steps.length;
      setLoadingStep(steps[index]);
    }, 2200);

    startTransition(async () => {
      try {
        const payload = {
          values: activeTab === 'manual' ? soilValues : null,
          image: activeTab === 'upload' ? imagePreview : null,
          crop: soilValues.crop,
          acres: soilValues.acres,
          language,
        };

        const res = await fetch('/api/analyze-soil-card', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(
            errData.error || 'Server error occurred parsing soil metrics.'
          );
        }

        const data = await res.json();
        setAiReport(data);
      } catch (err: any) {
        console.error(err);
        setErrorMsg(
          err.message || 'Unable to complete AI soil health card review.'
        );
      } finally {
        clearInterval(interval);
        setLoadingStep('');
      }
    });
  };

  const handleReset = () => {
    setAiReport(null);
    setErrorMsg(null);
    setSelectedFile(null);
    setImagePreview(null);
    stop();
  };

  return (
    <div className="bg-transparent space-y-6" id="soil-health-advisory-root">
      <div className="bg-white p-5 rounded-xl border border-earth-100 text-start space-y-1.5 shadow-2xs">
        <h3 className="text-lg font-display font-black text-crop-900 tracking-tight flex items-center gap-2">
          <FlaskConical className="w-5 h-5 text-crop-600" />
          {cur.shcTitle}
        </h3>
        <p className={`text-xs text-stone-700 ${pSpacingClass}`}>
          {cur.shcSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <SoilHealthForm
          language={language}
          cur={cur}
          activeTab={activeTab}
          soilValues={soilValues}
          selectedFile={selectedFile}
          imagePreview={imagePreview}
          isPending={isPending}
          errorMsg={errorMsg}
          pSpacingClass={pSpacingClass}
          onTabChange={(tab) => {
            setActiveTab(tab);
            setErrorMsg(null);
          }}
          onValuesChange={setSoilValues}
          onFileSelected={(file, dataUrl) => {
            setSelectedFile(file);
            setImagePreview(dataUrl);
          }}
          onRemoveImage={() => {
            setSelectedFile(null);
            setImagePreview(null);
          }}
          onAnalyze={handleAnalyze}
        />

        <SoilAnalysisReport
          language={language}
          cur={cur}
          soilValues={soilValues}
          activeTab={activeTab}
          isPending={isPending}
          loadingStep={loadingStep}
          aiReport={aiReport}
          isSpeaking={isSpeaking}
          pSpacingClass={pSpacingClass}
          onSpeak={(text) => speak(text, { language, maxLength: 1200 })}
          onStopSpeak={stop}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}
