import {
  CloudRain,
  CloudSun,
  Droplets,
  Sparkles,
  Thermometer,
  Wheat,
  Wind,
} from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';
import { AP_DISTRICTS_EN } from '../../data/staticData';
import { LanguageKey } from '../../data/translations';
import { getWeatherDetails } from '../../utils/agriHelpers';

interface WeatherAdvisoryProps {
  language: LanguageKey;
  initialDistrict?: string;
}

export default function WeatherAdvisory({
  language,
  initialDistrict = 'Guntur',
}: WeatherAdvisoryProps) {
  const [selectedWeatherDistrict, setSelectedWeatherDistrict] =
    useState<string>(initialDistrict);

  const pSpacingClass =
    language === 'te'
      ? 'leading-[1.95] tracking-[0.035em]'
      : language === 'ur'
        ? 'leading-[1.95] tracking-[0.04em]'
        : 'leading-relaxed';

  const weather = getWeatherDetails(selectedWeatherDistrict, language);

  const demoNotice =
    language === 'te'
      ? 'సిమ్యులేటెడ్ డెమో సమాచారం'
      : language === 'ur'
        ? 'تخمینہ جاتی ڈیمو ڈیٹا'
        : 'Simulated Demo Data';

  const themeGradient =
    weather.themeColor === 'blue'
      ? 'from-indigo-50 to-blue-50 border-blue-200'
      : weather.themeColor === 'sky'
        ? 'from-sky-50 to-blue-50 border-sky-200'
        : weather.themeColor === 'orange'
          ? 'from-amber-50 to-orange-50 border-orange-200'
          : 'from-stone-50 to-amber-50 border-stone-200';

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-earth-100 text-start space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-display font-medium text-crop-900 tracking-tight flex items-center gap-2">
                <CloudSun className="w-5 h-5 text-crop-600" />
                {language === 'te'
                  ? 'జిల్లా ముందస్తు వాతావరణ నివేదిక'
                  : language === 'ur'
                    ? 'ضلعی زرعی موسم کی پیش گوئی'
                    : 'District Agro-Weather Forecast'}
              </h3>
              <span className="px-2 py-0.5 rounded bg-stone-100 border border-stone-200 text-[10px] font-mono font-bold text-stone-700 uppercase">
                {demoNotice}
              </span>
            </div>
            <p className={`text-xs text-stone-700 mt-0.5 ${pSpacingClass}`}>
              {language === 'te'
                ? 'ఆంధ్రప్రదేశ్ జిల్లాల ఆధారిత వాతావరణ సూచికలు మరియు ANGRAU వ్యవసాయ చిట్కాలు.'
                : language === 'ur'
                  ? 'آندھرا پردیش کے اضلاع کے لحاظ سے موسم اور اہم زرعی ہدایات۔'
                  : 'Micro-climate assessments and ANGRAU agro-advisories tailored to Andhra Pradesh districts.'}
            </p>
          </div>

          <div className="w-full sm:w-64">
            <label className="block text-[10px] font-mono font-bold text-stone-600 uppercase tracking-wider mb-1">
              {language === 'te'
                ? 'జిల్లాను ఎంచుకోండి'
                : language === 'ur'
                  ? 'ضلع کا انتخاب کریں'
                  : 'Choose District'}
            </label>
            <select
              value={selectedWeatherDistrict}
              onChange={(e) => setSelectedWeatherDistrict(e.target.value)}
              className="w-full bg-stone-50 hover:bg-stone-100 border border-stone-200 text-xs font-bold text-stone-900 px-3.5 py-2.5 min-h-[44px] rounded-lg focus:outline-none focus:ring-1 focus:ring-crop-600 cursor-pointer transition-colors"
            >
              {AP_DISTRICTS_EN.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div
          className={`md:col-span-4 bg-gradient-to-br ${themeGradient} p-6 rounded-xl border flex flex-col justify-between text-start relative overflow-hidden h-full min-h-[225px] shadow-2xs`}
        >
          <div className="absolute end-[-10px] bottom-[-15px] text-[100px] opacity-15 select-none pointer-events-none">
            {weather.icon}
          </div>

          <div className="space-y-4">
            <span className="text-xs font-mono font-bold text-crop-900 uppercase bg-white px-2 py-1 rounded border border-crop-100 tracking-wider">
              📍 {selectedWeatherDistrict}
            </span>

            <div className="flex items-center gap-3">
              <div className="text-5xl font-extrabold tracking-tighter text-stone-900">
                {weather.temp}°C
              </div>
              <div className="text-3xl">{weather.icon}</div>
            </div>

            <div>
              <h4 className="text-base font-bold text-stone-900">
                {language === 'te'
                  ? weather.conditionTe
                  : language === 'ur'
                    ? weather.conditionUr
                    : weather.conditionEn}
              </h4>
              <p className="text-[11px] text-stone-700 mt-0.5 font-sans font-semibold">
                {language === 'te'
                  ? 'ఆంధ్రప్రదేశ్ స్మార్ట్ వాతావరణ అంచనా'
                  : language === 'ur'
                    ? 'آندھرا پردیش سمارٹ موسم کی پیش گوئی'
                    : 'Andhra Pradesh Smart Forecast'}
              </p>
            </div>
          </div>

          <div className="text-[11px] text-stone-600 font-mono mt-4 pt-3 border-t border-stone-300/40">
            {demoNotice}
          </div>
        </div>

        <div className="md:col-span-8 bg-white p-6 rounded-xl border border-earth-100 text-start space-y-4 flex flex-col justify-between shadow-2xs">
          <h4 className="text-xs font-mono font-bold text-crop-700 uppercase tracking-wider border-b border-stone-200 pb-2">
            📊{' '}
            {language === 'te'
              ? 'వ్యవసాయ వాతావరణ సూచికలు'
              : language === 'ur'
                ? 'زرعی موسم کے اشارے'
                : 'Agri-Meteorological Indicators'}
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-2">
              <span className="text-stone-700 flex items-center gap-1.5 text-[11px] font-sans font-bold">
                <Thermometer className="w-4 h-4 text-orange-600" />
                {language === 'te'
                  ? 'గాలి ఉష్ణోగ్రత'
                  : language === 'ur'
                    ? 'درجہ حرارت'
                    : 'Air Temp'}
              </span>
              <div className="text-lg font-black text-stone-900">
                {weather.temp}°C
              </div>
              <div className="text-[10px] text-stone-600 leading-normal">
                {weather.temp > 37
                  ? language === 'te'
                    ? 'అధిక వేడి స్థితి'
                    : language === 'ur'
                      ? 'شدید لو کا امکان'
                      : 'High Heat Stress'
                  : language === 'te'
                    ? 'సాధారణ పరిధి'
                    : language === 'ur'
                      ? 'معتدل درجہ'
                      : 'Optimal Growth'}
              </div>
            </div>

            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-2">
              <span className="text-stone-700 flex items-center gap-1.5 text-[11px] font-sans font-bold">
                <Droplets className="w-4 h-4 text-blue-600" />
                {language === 'te'
                  ? 'గాలిలో తేమ'
                  : language === 'ur'
                    ? 'ہوا میں نمی'
                    : 'Relative Humidity'}
              </span>
              <div className="text-lg font-black text-stone-900">
                {weather.humidity}%
              </div>
              <div className="text-[10px] text-stone-600 leading-normal">
                {weather.humidity > 75
                  ? language === 'te'
                    ? 'కీటకాల వ్యాప్తికి అనుకూలం'
                    : language === 'ur'
                      ? 'کیڑوں کا خطرہ'
                      : 'Pest multiplication risk'
                  : language === 'te'
                    ? 'సాధారణ తేమ'
                    : language === 'ur'
                      ? 'معتدل نمی'
                      : 'Moderate humidity'}
              </div>
            </div>

            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-2">
              <span className="text-stone-700 flex items-center gap-1.5 text-[11px] font-sans font-bold">
                <CloudRain className="w-4 h-4 text-sky-600" />
                {language === 'te'
                  ? 'వర్షపు సంభావ్యత'
                  : language === 'ur'
                    ? 'بارش کا امکان'
                    : 'Precipitation'}
              </span>
              <div className="text-lg font-black text-stone-900">
                {weather.rainProb}%
              </div>
              <div className="text-[10px] text-stone-600 leading-normal">
                {weather.rainProb > 60
                  ? language === 'te'
                    ? 'పిచికారీ నిలిపివేయండి'
                    : language === 'ur'
                      ? 'سپرے نہ کریں'
                      : 'Do not spray chemicals'
                  : language === 'te'
                    ? 'సురక్షిత పిచికారీ'
                    : language === 'ur'
                      ? 'سپرے کے لیے محفوظ'
                      : 'Safe to spray'}
              </div>
            </div>

            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-2">
              <span className="text-stone-700 flex items-center gap-1.5 text-[11px] font-sans font-bold">
                <Wheat className="w-4 h-4 text-emerald-700" />
                {language === 'te'
                  ? 'నేలలో తడి శాతం'
                  : language === 'ur'
                    ? 'مٹی کی نمی'
                    : 'Soil Moisture'}
              </span>
              <div className="text-lg font-black text-stone-900">
                {weather.soilMoisture}%
              </div>
              <div className="text-[10px] text-stone-600 leading-normal">
                {weather.soilMoisture < 25
                  ? language === 'te'
                    ? 'వెంటనే నీరు పెట్టాలి'
                    : language === 'ur'
                      ? 'پانی کی شدید ضرورت'
                      : 'Immediate Irrigation Needed'
                  : language === 'te'
                    ? 'నేల ఆరోగ్యంగా ఉంది'
                    : language === 'ur'
                      ? 'زمین نم ہے'
                      : 'Satisfactory Saturation'}
              </div>
            </div>

            <div className="bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-2 col-span-2">
              <span className="text-stone-700 flex items-center gap-1.5 text-[11px] font-sans font-bold">
                <Wind className="w-4 h-4 text-teal-700" />
                {language === 'te'
                  ? 'గాలి వేగము'
                  : language === 'ur'
                    ? 'ہوا کی رفتار'
                    : 'Wind Speed & Drift'}
              </span>
              <div className="text-lg font-black text-stone-900">
                {weather.windSpeed} km/h
              </div>
              <div className="text-[10px] text-stone-600 leading-normal">
                {weather.windSpeed > 15
                  ? language === 'te'
                    ? 'వేగవంతమైన గాలి - పిచికారీ తగదు'
                    : language === 'ur'
                      ? 'تیز ہوا - دوا ضائع ہوگی'
                      : 'High drift - postpone sprays'
                  : language === 'te'
                    ? 'పిచికారీకి అనుకూలం'
                    : language === 'ur'
                      ? 'سپرے کے لیے موزوں'
                      : 'Stable breeze - optimal spraying'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-crop-900 p-5 rounded-xl text-white text-start shadow-sm flex flex-col sm:flex-row items-center gap-4 border border-crop-900">
        <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center shrink-0 border border-white/15">
          <Sparkles className="w-6 h-6 text-yellow-300" />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-yellow-300">
            🎓{' '}
            {language === 'te'
              ? 'ANGRAU స్మార్ట్ వాతావరణ సలహా'
              : language === 'ur'
                ? 'ANGRAU سمارٹ موسمی مشورہ'
                : 'ANGRAU Smart Advisor System'}
          </h4>
          <p
            className={`text-xs font-sans tracking-wide font-medium ${pSpacingClass}`}
          >
            {language === 'te'
              ? weather.advisoryTe
              : language === 'ur'
                ? weather.advisoryUr
                : weather.advisoryEn}
          </p>
        </div>
      </div>

      <div className="space-y-3 text-start">
        <h4 className="text-xs font-mono font-bold text-stone-700 uppercase tracking-widest ps-1">
          📅{' '}
          {language === 'te'
            ? 'రాబోవు 3 రోజుల వివరాలు'
            : language === 'ur'
              ? 'آئندہ 3 دنوں کا موسم'
              : '3-Day Agricultural Trend Outlook'}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {weather.forecast.map((dayItem, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.01 }}
              className="bg-white p-4 rounded-xl border border-earth-100 flex items-center justify-between shadow-2xs"
            >
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono font-bold text-stone-600 uppercase">
                  {dayItem.day}
                </span>
                <h5 className="text-[13px] font-bold text-stone-900">
                  {dayItem.desc}
                </h5>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl">{dayItem.icon}</span>
                <div className="text-end">
                  <div className="text-xs font-black text-stone-900">
                    {dayItem.temp}
                  </div>
                  <div className="text-[10px] text-stone-600 font-mono">
                    💧 {dayItem.rain}{' '}
                    {language === 'te'
                      ? 'వర్షం'
                      : language === 'ur'
                        ? 'بارش'
                        : 'Rain'}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
