import { AlertTriangle, Layers, Sliders, Sparkles, Upload } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React from 'react';
import { LanguageKey } from '../../data/translations';
import SoilCardUploader from './SoilCardUploader';
import { SoilCopy, SoilValues } from './soilTranslations';

interface SoilHealthFormProps {
  language: LanguageKey;
  cur: SoilCopy;
  activeTab: 'manual' | 'upload';
  soilValues: SoilValues;
  selectedFile: File | null;
  imagePreview: string | null;
  isPending: boolean;
  errorMsg: string | null;
  pSpacingClass: string;
  onTabChange: (tab: 'manual' | 'upload') => void;
  onValuesChange: React.Dispatch<React.SetStateAction<SoilValues>>;
  onFileSelected: (file: File, dataUrl: string) => void;
  onRemoveImage: () => void;
  onAnalyze: () => void;
}

export default function SoilHealthForm({
  cur,
  activeTab,
  soilValues,
  selectedFile,
  imagePreview,
  isPending,
  errorMsg,
  pSpacingClass,
  onTabChange,
  onValuesChange,
  onFileSelected,
  onRemoveImage,
  onAnalyze,
}: SoilHealthFormProps) {
  const getPHStatus = (val: number) => {
    if (val < 5.5)
      return {
        text: cur.stronglyAcidic,
        color: 'text-amber-800 bg-amber-100 border-amber-300',
      };
    if (val < 6.5)
      return {
        text: cur.acidic,
        color: 'text-orange-700 bg-orange-50 border-orange-200',
      };
    if (val <= 7.5)
      return {
        text: cur.neutral,
        color: 'text-emerald-800 bg-emerald-50 border-emerald-200',
      };
    if (val <= 8.5)
      return {
        text: cur.alkaline,
        color: 'text-indigo-700 bg-indigo-50 border-indigo-200',
      };
    return {
      text: cur.stronglyAlkaline,
      color: 'text-purple-800 bg-purple-100 border-purple-300',
    };
  };

  const phBadge = getPHStatus(soilValues.pH);
  const cropOptions: Array<SoilValues['crop']> = [
    'paddy',
    'cotton',
    'chilli',
    'maize',
  ];

  return (
    <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-earth-100 text-start space-y-5 shadow-2xs">
      <div
        className="flex bg-stone-100 p-1 rounded-lg border border-stone-200 w-full"
        id="shc-sub-tabs"
      >
        <button
          type="button"
          onClick={() => onTabChange('manual')}
          className={`flex-1 py-2.5 rounded-md text-xs font-bold text-center transition-all cursor-pointer min-h-[44px] flex items-center justify-center gap-1.5 ${
            activeTab === 'manual'
              ? 'bg-crop-600 font-black text-white shadow-2xs'
              : 'text-stone-700 hover:text-stone-900'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          {cur.manualTab}
        </button>
        <button
          type="button"
          onClick={() => onTabChange('upload')}
          className={`flex-1 py-2.5 rounded-md text-xs font-bold text-center transition-all cursor-pointer min-h-[44px] flex items-center justify-center gap-1.5 ${
            activeTab === 'upload'
              ? 'bg-crop-600 font-black text-white shadow-2xs'
              : 'text-stone-700 hover:text-stone-900'
          }`}
        >
          <Upload className="w-3.5 h-3.5" />
          {cur.uploadTab}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'manual' ? (
          <motion.div
            key="manual-entry-block"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-700 block">
                {cur.cropSelect}
              </label>
              <div className="grid grid-cols-2 gap-2">
                {cropOptions.map((cropId) => (
                  <button
                    key={cropId}
                    type="button"
                    onClick={() =>
                      onValuesChange((prev) => ({ ...prev, crop: cropId }))
                    }
                    className={`py-2 px-2 border rounded text-xs font-sans font-bold text-center cursor-pointer min-h-[44px] transition-all flex items-center justify-center ${
                      soilValues.crop === cropId
                        ? 'bg-crop-50 border-crop-600 text-crop-900 shadow-2xs ring-2 ring-crop-500/10'
                        : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                    }`}
                  >
                    {cur.crops[cropId]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pb-1">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700 block">
                  {cur.acresLabel}
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={soilValues.acres}
                  onChange={(e) =>
                    onValuesChange((prev) => ({
                      ...prev,
                      acres: Math.max(1, Number.parseInt(e.target.value) || 1),
                    }))
                  }
                  className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs font-mono font-bold text-stone-900 focus:outline-none focus:border-crop-600 min-h-[44px]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-700 block">
                  {cur.seasonLabel}
                </label>
                <select
                  value={soilValues.season}
                  onChange={(e) =>
                    onValuesChange((prev) => ({
                      ...prev,
                      season: e.target.value as SoilValues['season'],
                    }))
                  }
                  className="w-full px-2 py-2 border border-stone-200 rounded-lg text-xs font-bold text-stone-900 bg-white focus:outline-none focus:border-crop-600 min-h-[44px]"
                >
                  <option value="kharif">{cur.kharifLabel}</option>
                  <option value="rabi">{cur.rabiLabel}</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-stone-700 block">
                {cur.soilType}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'clay', label: cur.clay },
                    { id: 'loamy', label: cur.loamy },
                    { id: 'sandy', label: cur.sandy },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      onValuesChange((prev) => ({
                        ...prev,
                        soilTexture: item.id,
                      }))
                    }
                    className={`p-2 border rounded text-[11px] font-sans font-semibold text-center cursor-pointer min-h-[44px] transition-all flex flex-col justify-center items-center ${
                      soilValues.soilTexture === item.id
                        ? 'bg-crop-50 border-crop-600 text-crop-900 font-bold shadow-2xs'
                        : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 mb-1 text-stone-500" />
                    <span className="leading-tight">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 p-3 rounded-lg bg-stone-50 border border-stone-200">
              <div className="flex flex-wrap justify-between items-center gap-1 text-xs font-bold text-stone-700">
                <span className="flex items-center gap-1">
                  🔬 {cur.phLabel}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold inline-block border ${phBadge.color}`}
                >
                  pH: {soilValues.pH.toFixed(1)} ({phBadge.text})
                </span>
              </div>
              <input
                type="range"
                min={4.0}
                max={10.0}
                step={0.1}
                value={soilValues.pH}
                onChange={(e) =>
                  onValuesChange((prev) => ({
                    ...prev,
                    pH: Number.parseFloat(e.target.value),
                  }))
                }
                className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 my-2"
              />
              <div className="flex justify-between text-[10px] font-mono font-bold text-stone-500">
                <span>4.0 (Acid)</span>
                <span>7.0 (Neutral)</span>
                <span>10.0 (Alkaline)</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {(
                [
                  { key: 'nitrogen', label: cur.nLabel },
                  { key: 'phosphorus', label: cur.pLabel },
                  { key: 'potassium', label: cur.kLabel },
                ] as const
              ).map((nutrient) => (
                <div key={nutrient.key} className="space-y-1">
                  <span className="text-[10px] font-bold text-stone-700 block text-center uppercase tracking-wider">
                    {nutrient.label}
                  </span>
                  <select
                    value={soilValues[nutrient.key]}
                    onChange={(e) =>
                      onValuesChange((prev) => ({
                        ...prev,
                        [nutrient.key]: e.target.value as
                          | 'low'
                          | 'medium'
                          | 'high',
                      }))
                    }
                    className="w-full px-2 py-2 border border-stone-200 rounded-lg text-xs font-bold text-stone-900 text-center bg-white min-h-[44px]"
                  >
                    <option value="low">🔴 {cur.levelLow}</option>
                    <option value="medium">🟡 {cur.levelMedium}</option>
                    <option value="high">🟢 {cur.levelHigh}</option>
                  </select>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 pt-1">
              <label className="text-xs font-bold text-stone-700 block">
                {cur.ocLabel}
              </label>
              <select
                value={soilValues.organicCarbon}
                onChange={(e) =>
                  onValuesChange((prev) => ({
                    ...prev,
                    organicCarbon: e.target.value as 'low' | 'medium' | 'high',
                  }))
                }
                className="w-full px-3 py-2.5 border border-stone-200 rounded-lg text-xs font-bold text-stone-900 bg-white min-h-[44px]"
              >
                <option value="low">🔴 {cur.low}</option>
                <option value="medium">🟡 {cur.medium}</option>
                <option value="high">🟢 {cur.high}</option>
              </select>
            </div>

            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-bold text-stone-700 block">
                ✨ {cur.micronutrients}
              </span>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={soilValues.zincDeficient}
                    onChange={(e) =>
                      onValuesChange((prev) => ({
                        ...prev,
                        zincDeficient: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 rounded border-stone-300 text-crop-600 focus:ring-crop-500"
                  />
                  <span className="text-[11px] font-semibold text-stone-800">
                    {cur.zincDef}
                  </span>
                </label>
                <label className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 hover:bg-stone-50 transition-colors cursor-pointer min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={soilValues.ironDeficient}
                    onChange={(e) =>
                      onValuesChange((prev) => ({
                        ...prev,
                        ironDeficient: e.target.checked,
                      }))
                    }
                    className="w-4 h-4 rounded border-stone-300 text-crop-600 focus:ring-crop-500"
                  />
                  <span className="text-[11px] font-semibold text-stone-800">
                    {cur.ironDef}
                  </span>
                </label>
              </div>
            </div>
          </motion.div>
        ) : (
          <SoilCardUploader
            cur={cur}
            soilValues={soilValues}
            selectedFile={selectedFile}
            imagePreview={imagePreview}
            pSpacingClass={pSpacingClass}
            onValuesChange={onValuesChange}
            onFileSelected={onFileSelected}
            onRemoveImage={onRemoveImage}
          />
        )}
      </AnimatePresence>

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-[11px] font-semibold text-rose-800 flex gap-1.5 items-start">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className={pSpacingClass}>{errorMsg}</p>
        </div>
      )}

      <button
        type="button"
        id="shc-analyze-btn"
        onClick={onAnalyze}
        disabled={isPending || (activeTab === 'upload' && !imagePreview)}
        className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-black transition-all cursor-pointer border min-h-[44px] shadow-2xs ${
          isPending || (activeTab === 'upload' && !imagePreview)
            ? 'bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed'
            : 'bg-crop-600 hover:bg-crop-700 active:bg-crop-800 text-white border-crop-700'
        }`}
      >
        <Sparkles
          className={`w-4 h-4 ${isPending ? 'animate-spin text-crop-200' : ''}`}
        />
        <span>{isPending ? cur.analyzing : cur.analyzeBtn}</span>
      </button>
    </div>
  );
}
