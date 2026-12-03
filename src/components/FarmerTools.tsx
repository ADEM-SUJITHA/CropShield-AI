import React, { useState, useEffect } from 'react';
import { LanguageKey } from '../data/translations';
import NpkCalculator from '../modules/module-5-npk-calculator';
import MandiTracker from '../modules/module-6-mandi-market';
import WeatherAdvisory from '../modules/module-7-weather-advisory';
import SoilHealthCard from '../modules/module-4-soil-health';

interface FarmerToolsProps {
  language: LanguageKey;
  initialSubTab?: 'npk' | 'shc' | 'mandi' | 'helpline' | 'weather';
}

export default function FarmerTools({ language, initialSubTab = 'npk' }: FarmerToolsProps) {
  const [activeSubTab, setActiveSubTab] = useState<'npk' | 'shc' | 'mandi' | 'helpline' | 'weather'>(initialSubTab);

  useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  return (
    <div className="space-y-6">
      {/* Subtab navigation */}
      <div className="flex rounded-lg p-0.5 bg-stone-100 border border-stone-200 shrink-0 self-start md:self-center overflow-x-auto max-w-full">
        <button
          onClick={() => setActiveSubTab('npk')}
          className={`px-3.5 py-2 min-h-[44px] flex items-center justify-center rounded text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === 'npk'
              ? 'bg-crop-600 text-white shadow-3xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          {language === 'te' ? 'ఎరువుల లెక్కింపు' : language === 'ur' ? 'کھاد کیلکولیٹر' : 'NPK Dosage'}
        </button>
        <button
          onClick={() => setActiveSubTab('shc')}
          className={`px-3.5 py-2 min-h-[44px] flex items-center justify-center rounded text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === 'shc'
              ? 'bg-crop-600 text-white shadow-3xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          {language === 'te' ? 'భూసార పరీక్ష' : language === 'ur' ? 'مٹی کی جانچ' : 'Soil Health'}
        </button>
        <button
          onClick={() => setActiveSubTab('mandi')}
          className={`px-3.5 py-2 min-h-[44px] flex items-center justify-center rounded text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === 'mandi' || activeSubTab === 'helpline'
              ? 'bg-crop-600 text-white shadow-3xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          {language === 'te' ? 'మండి ధరలు & హెల్ప్‌లైన్లు' : language === 'ur' ? 'منڈی اور ہیلپ لائن' : 'Mandi & Helplines'}
        </button>
        <button
          onClick={() => setActiveSubTab('weather')}
          className={`px-3.5 py-2 min-h-[44px] flex items-center justify-center rounded text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeSubTab === 'weather'
              ? 'bg-crop-600 text-white shadow-3xs'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          {language === 'te' ? 'వాతావరణము' : language === 'ur' ? 'موسمی ایڈوائزری' : 'Weather'}
        </button>
      </div>

      {activeSubTab === 'npk' && <NpkCalculator language={language} />}
      {activeSubTab === 'shc' && <SoilHealthCard language={language} />}
      {(activeSubTab === 'mandi' || activeSubTab === 'helpline') && <MandiTracker language={language} />}
      {activeSubTab === 'weather' && <WeatherAdvisory language={language} />}
    </div>
  );
}
