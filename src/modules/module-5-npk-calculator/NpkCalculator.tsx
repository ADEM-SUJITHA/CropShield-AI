import { Info } from 'lucide-react';
import React, { useState } from 'react';
import { LanguageKey } from '../../data/translations';
import { getNPKAdvice } from '../../utils/agriHelpers';

interface NpkCalculatorProps {
  language: LanguageKey;
}

export default function NpkCalculator({ language }: NpkCalculatorProps) {
  const [crop, setCrop] = useState<'paddy' | 'cotton' | 'chilli' | 'maize'>('paddy');
  const [acres, setAcres] = useState<number>(3);
  const [season, setSeason] = useState<'kharif' | 'rabi'>('kharif');

  const pSpacingClass =
    language === 'te'
      ? 'leading-[1.95] tracking-[0.035em]'
      : language === 'ur'
        ? 'leading-[1.95] tracking-[0.04em]'
        : 'leading-relaxed';

  const advice = getNPKAdvice(crop, acres, season);

  const labels = {
    en: {
      title: 'ANGRAU NPK Fertilizer Dosage Calculator',
      subtitle: 'Scientific bag recommendations based on Acharya N.G. Ranga Agricultural University standards.',
      controls: 'Calculator Controls',
      cropType: 'Select Active Crop',
      landAcres: 'Total Land Size (Acres)',
      currentSeason: 'Agricultural Season',
      calculatedBags: 'Recommended Fertilizer Quantities (standard bags of 45-50 Kg)',
      urea: 'Urea Bags (Nitrogen Source)',
      dap: 'DAP Bags (Phosphorus + Nitrogen)',
      mop: 'Potash MOP Bags (Potassium)',
      timeline: 'Recommended Split Application Schedule',
      stage1: 'Basal Dose (Sowing/Transplantation stage)',
      stage2: 'First Top Dressing (Tillering stage, 25-30 Days)',
      stage3: 'Second Top Dressing (Panicle / Boll setting, 50-60 Days)',
    },
    te: {
      title: 'ఆచార్య ఎన్జీ రంగా (ANGRAU) ఎరువుల లెక్కింపు యంత్రం',
      subtitle: 'ఆచార్య ఎన్జీ రంగా వర్సిటీ శాస్త్రీయ ప్రమాణాల ఆధారంగా రూపొందించబడిన ఎరువుల బస్తాల లెక్కింపు.',
      controls: 'లెక్కింపు నియంత్రణలు',
      cropType: 'పంట రకాన్ని ఎంచుకోండి',
      landAcres: 'సాగు భూమి పరిమాణం (ఎకరాలు)',
      currentSeason: 'వ్యవసాయ కాలం',
      calculatedBags: 'సిఫార్సు చేయబడిన మొత్తం ఎరువుల బస్తాల లెక్కింపు (45 - 50 కిలోల బస్తా)',
      urea: 'యూరియా బస్తాలు (నత్రజని మూలం)',
      dap: 'DAP బస్తాలు (భాస్వరం మూలం)',
      mop: 'పొటాష్ MOP బస్తాలు (పొటాషియం స్థావరం)',
      timeline: 'పంట దశల వారీగా ఎరువులు వేసే విధానం',
      stage1: 'పంట నాటే సమయంలో (మొదటి సగం మోతాదు)',
      stage2: 'మొదటి విడత చిలకరింపు (25 - 30 రోజులలో)',
      stage3: 'రెండవ విడత చిలకరింపు (పంట పూత వచ్చే దశ 50 - 60 రోజులలో)',
    },
    ur: {
      title: 'این جی رنگا یونیورسٹی کھاد کیلکولیٹر (NPK)',
      subtitle: 'آچاریہ این جی رنگا یونیورسٹی سے تصدیق شدہ کھاد کا سائنسی حساب کتاب۔',
      controls: 'کیلکولیٹر کنٹرولز',
      cropType: 'فصل منتخب کریں',
      landAcres: 'زمین کا سائز (ایکڑ میں)',
      currentSeason: 'زرعی موسم',
      calculatedBags: 'تجویز کردہ کھاد کی مقدار (45-50 کلوگرام کے بیگز)',
      urea: 'یوریا بیگز (نائٹروجن)',
      dap: 'DAP بیگز (فاسفورس)',
      mop: 'پوٹاش MOP بیگز (پوٹاشیم)',
      timeline: 'کھاد ڈالنے کا بہترین زرعی طریقہ',
      stage1: 'ابتدائی خوراک (بیج بوتے وقت یا پودا لگاتے وقت)',
      stage2: 'پہلی قسط (25-30 دنوں بعد)',
      stage3: 'دوسری قسط (50-60 دنوں بعد)',
    },
  };

  const currentLabel = labels[language] || labels.en;

  return (
    <div className="space-y-6">
      {/* Header Info Banner */}
      <div className="bg-white rounded-xl p-5 border border-earth-100 text-left space-y-1.5 shadow-2xs">
        <h2 className="text-lg md:text-xl font-display font-bold text-crop-900 tracking-tight">
          🌾 {currentLabel.title}
        </h2>
        <p className={`text-xs text-stone-600 font-medium ${pSpacingClass}`}>
          {currentLabel.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Controls form */}
        <div className="md:col-span-5 bg-white rounded-xl p-5 border border-earth-100 text-left space-y-5 shadow-2xs">
          <h3 className="text-sm font-mono font-bold text-crop-600 tracking-wider uppercase border-b border-stone-100 pb-2">
            🛠️ {currentLabel.controls}
          </h3>

          {/* Crop Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-700">
              {currentLabel.cropType}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'paddy', label: language === 'te' ? 'వరి (Paddy)' : 'Paddy' },
                { id: 'cotton', label: language === 'te' ? 'ప్రత్తి (Cotton)' : 'Cotton' },
                { id: 'chilli', label: language === 'te' ? 'మిరప (Chilli)' : 'Chilli' },
                { id: 'maize', label: language === 'te' ? 'మొక్కజొన్న (Maize)' : 'Maize' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCrop(item.id as any)}
                  className={`py-2 px-3 min-h-[44px] flex items-center justify-center border rounded text-xs font-sans font-bold text-center cursor-pointer transition-all ${
                    crop === item.id
                      ? 'bg-crop-50 border-crop-600 text-crop-900 shadow-3xs'
                      : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Acres Slider and Box */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-stone-700">
                {currentLabel.landAcres}
              </label>
              <span className="px-2 py-0.5 bg-crop-50 border border-crop-205 rounded text-crop-800 text-xs font-mono font-bold">
                {acres} {language === 'te' ? 'ఎకరాలు' : 'Acres'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={acres}
              onChange={(e) => setAcres(Number.parseInt(e.target.value) || 1)}
              className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-crop-600"
            />
            <div className="flex justify-between text-[10px] text-stone-400 font-mono font-semibold">
              <span>1 Ac</span>
              <span>10 Ac</span>
              <span>20 Ac</span>
              <span>25 Ac</span>
            </div>
          </div>

          {/* Season selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-700">
              {currentLabel.currentSeason}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSeason('kharif')}
                className={`py-2 px-3 min-h-[44px] flex items-center justify-center border rounded text-xs font-sans font-semibold text-center cursor-pointer transition-all ${
                  season === 'kharif'
                    ? 'bg-crop-50 border-crop-600 text-crop-900 font-bold'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-600'
                }`}
              >
                🌾 Vanakalam (Kharif)
              </button>
              <button
                onClick={() => setSeason('rabi')}
                className={`py-2 px-3 min-h-[44px] flex items-center justify-center border rounded text-xs font-sans font-semibold text-center cursor-pointer transition-all ${
                  season === 'rabi'
                    ? 'bg-crop-50 border-crop-600 text-crop-900 font-bold'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-600'
                }`}
              >
                ❄️ Yasangi (Rabi)
              </button>
            </div>
          </div>
        </div>

        {/* Results advice */}
        <div className="md:col-span-7 space-y-4">
          <div className="bg-crop-900 text-white rounded-xl p-5 md:p-6 border border-crop-950 text-left shadow-2xs">
            <h3 className="text-xs font-mono font-medium tracking-widest text-crop-200 uppercase bg-crop-950/40 px-3 py-1 rounded-full border border-crop-700/20 inline-block">
              🔢 Calculated Recommended Dosages
            </h3>
            <p className={`text-xs text-stone-200 font-medium mt-2 ${pSpacingClass}`}>
              {currentLabel.calculatedBags}
            </p>

            {/* Three chemical values columns */}
            <div className="grid grid-cols-3 gap-3.5 mt-5">
              <div className="p-3 rounded-lg bg-crop-800 border border-crop-700/50 text-center">
                <p className="text-xl font-mono font-black text-white">
                  {advice.urea}
                </p>
                <p className="text-[10px] text-crop-220 font-bold uppercase mt-1 leading-tight">
                  {currentLabel.urea}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-crop-800 border border-crop-700/50 text-center">
                <p className="text-xl font-mono font-black text-white">
                  {advice.dap}
                </p>
                <p className="text-[10px] text-crop-220 font-bold uppercase mt-1 leading-tight">
                  {currentLabel.dap}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-crop-800 border border-crop-700/50 text-center">
                <p className="text-xl font-mono font-black text-white">
                  {advice.mop}
                </p>
                <p className="text-[10px] text-crop-220 font-bold uppercase mt-1 leading-tight">
                  {currentLabel.mop}
                </p>
              </div>
            </div>

            {/* Extra notice */}
            <div className="mt-4 flex items-start gap-2 text-[10px] text-crop-100 bg-crop-950/30 p-2.5 rounded border border-crop-800/40">
              <Info className="w-4 h-4 shrink-0 text-crop-300" />
              <p className={pSpacingClass}>
                {language === 'te'
                  ? 'గమనిక: ఈ లెక్కలు ఆచార్య ఎన్జీ రంగా (ANGRAU) వర్సిటీ శాస్త్రీయ ప్రమాణాల ఆధారంగా రూపొందించబడ్డాయి. మీ నేల సారాన్ని బట్టి మార్పుల కోసం స్థానిక గ్రామ RBK వ్యవసాయ అధికారిని (VAA) సంప్రదించండి.'
                  : 'The dosage recommendation represents standardized ANGRAU university guidelines. Verify soil health reports block-wise to tailor actual micronutrient needs.'}
              </p>
            </div>
          </div>

          {/* Split Schedule timeline card */}
          <div className="bg-white rounded-xl p-5 border border-earth-100 text-left shadow-2xs">
            <h4 className="text-xs font-mono font-bold text-stone-500 uppercase tracking-widest pl-1 mb-3.5 flex items-center gap-1">
              ⏱️ {currentLabel.timeline}
            </h4>

            <div className="relative border-l border-crop-200 ml-2 pl-4 space-y-4 text-xs font-sans">
              {/* Stage 1 */}
              <div className="relative">
                <span className="absolute -left-[20.5px] top-1 w-3 h-3 rounded-full bg-crop-600 outline-4 outline-white block" />
                <p className="font-bold text-stone-850">{currentLabel.stage1}</p>
                <p className={`text-[11px] text-stone-500 mt-0.5 ${pSpacingClass}`}>
                  {language === 'te'
                    ? `మొత్తం DAP బస్తాల (${advice.dap} బస్తాలు) మరియు పొటాష్ సగం మోతాదు నాటే ముందే వేయాలి. దీని ద్వారా వేళ్లు గట్టిపడతాయి.`
                    : `Apply 100% of DAP crop bags (${advice.dap} bags) and 50% of Potash bags as base dressing before transplantation.`}
                </p>
              </div>

              {/* Stage 2 */}
              <div className="relative">
                <span className="absolute -left-[20.5px] top-1 w-3 h-3 rounded-full bg-crop-500 outline-4 outline-white block" />
                <p className="font-bold text-stone-850">{currentLabel.stage2}</p>
                <p className={`text-[11px] text-stone-500 mt-0.5 ${pSpacingClass}`}>
                  {language === 'te'
                    ? `మొత్తం యూరియాలో సగం మోతాదు (${Math.round(advice.urea * 0.5 * 10) / 10} బస్తాలు) వేయడం ద్వారా పిలకలు వేగంగా వస్తాయి.`
                    : `Broadcast 50% of calculated Urea (${Math.round(advice.urea * 0.5 * 10) / 10} bags) directly as first top-dressing during tillering.`}
                </p>
              </div>

              {/* Stage 3 */}
              <div className="relative">
                <span className="absolute -left-[20.5px] top-1 w-3 h-3 rounded-full bg-crop-400 outline-4 outline-white block" />
                <p className="font-bold text-stone-850">{currentLabel.stage3}</p>
                <p className={`text-[11px] text-stone-500 mt-0.5 ${pSpacingClass}`}>
                  {language === 'te'
                    ? `మిగిలిన యూరియా మోతాదు మరియు సగం పొటాష్ వేయండి. దీని ద్వారా గింజ గట్టిపడటం మరియు పంట దిగుబడి పెరుగుతుంది.`
                    : `Broadcast the remaining Urea and Potash bags split-wise to boost grain weight and boll strength.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
