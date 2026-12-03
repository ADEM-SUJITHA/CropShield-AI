import { Info } from 'lucide-react';
import React, { useState } from 'react';
import { LanguageKey } from '../../data/translations';
import { getNPKAdvice } from '../../utils/agriHelpers';

interface NpkCalculatorProps {
  language: LanguageKey;
}

export default function NpkCalculator({ language }: NpkCalculatorProps) {
  const [crop, setCrop] = useState<'paddy' | 'cotton' | 'chilli' | 'maize'>(
    'paddy'
  );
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
      subtitle:
        'Scientific bag recommendations based on Acharya N.G. Ranga Agricultural University standards.',
      controls: 'Calculator Controls',
      cropType: 'Select Active Crop',
      crops: {
        paddy: 'Paddy',
        cotton: 'Cotton',
        chilli: 'Chilli',
        maize: 'Maize',
      },
      landAcres: 'Total Land Size (Acres)',
      acresUnit: 'Acres',
      currentSeason: 'Agricultural Season',
      kharif: '🌾 Sarva (Kharif)',
      rabi: '❄️ Dalva (Rabi)',
      calcBadge: 'Calculated Recommended Dosages',
      calculatedBags:
        'Recommended Fertilizer Quantities (standard bags of 45-50 Kg)',
      urea: 'Urea Bags (Nitrogen Source)',
      dap: 'DAP Bags (Phosphorus + Nitrogen)',
      mop: 'Potash MOP Bags (Potassium)',
      note: 'The dosage recommendation represents standardized ANGRAU university guidelines. Verify soil health reports block-wise to tailor actual micronutrient needs.',
      timeline: 'Recommended Split Application Schedule',
      stage1: 'Basal Dose (Sowing/Transplantation stage)',
      stage1Desc: `Apply 100% of DAP bags (${advice.dap} bags) and 50% of Potash bags as basal dressing before sowing or transplanting.`,
      stage2: 'First Top Dressing (Tillering stage, 25-30 Days)',
      stage2Desc: `Broadcast 50% of calculated Urea (${Math.round(advice.urea * 0.5 * 10) / 10} bags) as first top-dressing during tillering.`,
      stage3: 'Second Top Dressing (Panicle / Boll setting, 50-60 Days)',
      stage3Desc:
        'Broadcast the remaining Urea and Potash bags split-wise to boost grain weight and boll strength.',
    },
    te: {
      title: 'ఆచార్య ఎన్జీ రంగా (ANGRAU) ఎరువుల లెక్కింపు యంత్రం',
      subtitle:
        'ఆచార్య ఎన్జీ రంగా వర్సిటీ శాస్త్రీయ ప్రమాణాల ఆధారంగా రూపొందించబడిన ఎరువుల బస్తాల లెక్కింపు.',
      controls: 'లెక్కింపు నియంత్రణలు',
      cropType: 'పంట రకాన్ని ఎంచుకోండి',
      crops: {
        paddy: 'వరి (Paddy)',
        cotton: 'ప్రత్తి (Cotton)',
        chilli: 'మిరప (Chilli)',
        maize: 'మొక్కజొన్న (Maize)',
      },
      landAcres: 'సాగు భూమి పరిమాణం (ఎకరాలు)',
      acresUnit: 'ఎకరాలు',
      currentSeason: 'వ్యవసాయ కాలం',
      kharif: '🌾 సార్వా (ఖరీఫ్)',
      rabi: '❄️ దాళ్వా (రబీ)',
      calcBadge: 'సిఫార్సు చేసిన ఎరువుల మోతాదు',
      calculatedBags:
        'సిఫార్సు చేయబడిన మొత్తం ఎరువుల బస్తాల లెక్కింపు (45 - 50 కిలోల బస్తా)',
      urea: 'యూరియా బస్తాలు (నత్రజని మూలం)',
      dap: 'DAP బస్తాలు (భాస్వరం మూలం)',
      mop: 'పొటాష్ MOP బస్తాలు (పొటాషియం స్థావరం)',
      note: 'గమనిక: ఈ లెక్కలు ఆచార్య ఎన్జీ రంగా (ANGRAU) వర్సిటీ శాస్త్రీయ ప్రమాణాల ఆధారంగా రూపొందించబడ్డాయి. మీ నేల సారాన్ని బట్టి మార్పుల కోసం స్థానిక గ్రామ RBK వ్యవసాయ అధికారిని (VAA) సంప్రదించండి.',
      timeline: 'పంట దశల వారీగా ఎరువులు వేసే విధానం',
      stage1: 'పంట నాటే సమయంలో (బేసల్ మోతాదు)',
      stage1Desc: `మొత్తం DAP బస్తాల (${advice.dap} బస్తాలు) మరియు పొటాష్ సగం మోతాదు నాటే ముందే వేయాలి. దీని ద్వారా వేళ్లు గట్టిపడతాయి.`,
      stage2: 'మొదటి విడత చిలకరింపు (25 - 30 రోజులలో)',
      stage2Desc: `మొత్తం యూరియాలో సగం మోతాదు (${Math.round(advice.urea * 0.5 * 10) / 10} బస్తాలు) వేయడం ద్వారా పిలకలు వేగంగా వస్తాయి.`,
      stage3: 'రెండవ విడత చిలకరింపు (పంట పూత వచ్చే దశ 50 - 60 రోజులలో)',
      stage3Desc:
        'మిగిలిన యూరియా మోతాదు మరియు సగం పొటాష్ వేయండి. దీని ద్వారా గింజ గట్టిపడటం మరియు పంట దిగుబడి పెరుగుతుంది.',
    },
    ur: {
      title: 'این جی رنگا یونیورسٹی کھاد کیلکولیٹر (NPK)',
      subtitle:
        'آچاریہ این جی رنگا یونیورسٹی سے تصدیق شدہ کھاد کا سائنسی حساب کتاب۔',
      controls: 'کیلکولیٹر کنٹرولز',
      cropType: 'فصل منتخب کریں',
      crops: {
        paddy: 'دھان (Paddy)',
        cotton: 'کپاس (Cotton)',
        chilli: 'مرچ (Chilli)',
        maize: 'مکئی (Maize)',
      },
      landAcres: 'زمین کا سائز (ایکڑ میں)',
      acresUnit: 'ایکڑ',
      currentSeason: 'زرعی موسم',
      kharif: '🌾 ساروا (خریف)',
      rabi: '❄️ دالوا (ربیع)',
      calcBadge: 'تجویز کردہ کھاد کی مقدار',
      calculatedBags: 'تجویز کردہ کھاد کی مقدار (45-50 کلوگرام کے بیگز)',
      urea: 'یوریا بیگز (نائٹروجن)',
      dap: 'DAP بیگز (فاسفورس)',
      mop: 'پوٹاش MOP بیگز (پوٹاشیم)',
      note: 'نوٹ: یہ مقدار ANGRAU یونیورسٹی کے معیاری اصولوں پر مبنی ہے۔ اپنی زمین کی جانچ رپورٹ کے مطابق قریبی RBK سے مشورہ کریں۔',
      timeline: 'کھاد ڈالنے کا بہترین زرعی طریقہ',
      stage1: 'ابتدائی خوراک (بیج بوتے وقت یا پودا لگاتے وقت)',
      stage1Desc: `بوائی یا روپی کے وقت مکمل DAP (${advice.dap} بیگز) اور آدھا پوٹاش زمین میں ڈالیں۔`,
      stage2: 'پہلی قسط (25-30 دنوں بعد)',
      stage2Desc: `کل یوریا کا آدھا حصہ (${Math.round(advice.urea * 0.5 * 10) / 10} بیگز) پہلی قسط کے طور پر استعمال کریں۔`,
      stage3: 'دوسری قسط (50-60 دنوں بعد)',
      stage3Desc:
        'باقی یوریا اور باقی آدھا پوٹاش استعمال کریں تاکہ دانے مضبوط اور پیداوار بہتر ہو۔',
    },
  };

  const currentLabel = labels[language] || labels.en;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-5 border border-earth-100 text-start space-y-1.5 shadow-2xs">
        <h2 className="text-lg md:text-xl font-display font-bold text-crop-900 tracking-tight">
          🌾 {currentLabel.title}
        </h2>
        <p className={`text-xs text-stone-700 font-medium ${pSpacingClass}`}>
          {currentLabel.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-5 bg-white rounded-xl p-5 border border-earth-100 text-start space-y-5 shadow-2xs">
          <h3 className="text-sm font-mono font-bold text-crop-700 tracking-wider uppercase border-b border-stone-200 pb-2">
            🛠️ {currentLabel.controls}
          </h3>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-800">
              {currentLabel.cropType}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['paddy', 'cotton', 'chilli', 'maize'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCrop(id)}
                  className={`py-2 px-3 min-h-[44px] flex items-center justify-center border rounded text-xs font-sans font-bold text-center cursor-pointer transition-all ${
                    crop === id
                      ? 'bg-crop-50 border-crop-600 text-crop-900 shadow-2xs'
                      : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800'
                  }`}
                >
                  {currentLabel.crops[id]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-stone-800">
                {currentLabel.landAcres}
              </label>
              <span className="px-2 py-0.5 bg-crop-50 border border-crop-200 rounded text-crop-800 text-xs font-mono font-bold">
                {acres} {currentLabel.acresUnit}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={25}
              value={acres}
              onChange={(e) => setAcres(Number.parseInt(e.target.value) || 1)}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-crop-600"
            />
            <div className="flex justify-between text-[10px] text-stone-500 font-mono font-semibold">
              <span>1 Ac</span>
              <span>10 Ac</span>
              <span>20 Ac</span>
              <span>25 Ac</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-stone-800">
              {currentLabel.currentSeason}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSeason('kharif')}
                className={`py-2 px-3 min-h-[44px] flex items-center justify-center border rounded text-xs font-sans font-semibold text-center cursor-pointer transition-all ${
                  season === 'kharif'
                    ? 'bg-crop-50 border-crop-600 text-crop-900 font-bold'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                }`}
              >
                {currentLabel.kharif}
              </button>
              <button
                type="button"
                onClick={() => setSeason('rabi')}
                className={`py-2 px-3 min-h-[44px] flex items-center justify-center border rounded text-xs font-sans font-semibold text-center cursor-pointer transition-all ${
                  season === 'rabi'
                    ? 'bg-crop-50 border-crop-600 text-crop-900 font-bold'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700'
                }`}
              >
                {currentLabel.rabi}
              </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="bg-crop-900 text-white rounded-xl p-5 md:p-6 border border-crop-900 text-start shadow-2xs">
            <h3 className="text-xs font-mono font-medium tracking-widest text-crop-200 uppercase bg-crop-800/60 px-3 py-1 rounded-full border border-crop-700/40 inline-block">
              🔢 {currentLabel.calcBadge}
            </h3>
            <p
              className={`text-xs text-stone-100 font-medium mt-2 ${pSpacingClass}`}
            >
              {currentLabel.calculatedBags}
            </p>

            <div className="grid grid-cols-3 gap-3.5 mt-5">
              <div className="p-3 rounded-lg bg-crop-800 border border-crop-700/50 text-center">
                <p className="text-xl font-mono font-black text-white">
                  {advice.urea}
                </p>
                <p className="text-[10px] text-crop-100 font-bold uppercase mt-1 leading-tight">
                  {currentLabel.urea}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-crop-800 border border-crop-700/50 text-center">
                <p className="text-xl font-mono font-black text-white">
                  {advice.dap}
                </p>
                <p className="text-[10px] text-crop-100 font-bold uppercase mt-1 leading-tight">
                  {currentLabel.dap}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-crop-800 border border-crop-700/50 text-center">
                <p className="text-xl font-mono font-black text-white">
                  {advice.mop}
                </p>
                <p className="text-[10px] text-crop-100 font-bold uppercase mt-1 leading-tight">
                  {currentLabel.mop}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 text-[11px] text-crop-100 bg-crop-800/50 p-3 rounded border border-crop-700/40">
              <Info className="w-4 h-4 shrink-0 text-crop-200 mt-0.5" />
              <p className={pSpacingClass}>{currentLabel.note}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-earth-100 text-start shadow-2xs">
            <h4 className="text-xs font-mono font-bold text-stone-700 uppercase tracking-widest ps-1 mb-3.5 flex items-center gap-1">
              ⏱️ {currentLabel.timeline}
            </h4>

            <div className="relative border-s border-crop-200 ms-2 ps-4 space-y-4 text-xs font-sans">
              <div className="relative">
                <span className="absolute -start-[22.5px] top-1 w-3 h-3 rounded-full bg-crop-600 outline-4 outline-white block" />
                <p className="font-bold text-stone-900">
                  {currentLabel.stage1}
                </p>
                <p
                  className={`text-[11px] text-stone-700 mt-0.5 ${pSpacingClass}`}
                >
                  {currentLabel.stage1Desc}
                </p>
              </div>

              <div className="relative">
                <span className="absolute -start-[22.5px] top-1 w-3 h-3 rounded-full bg-crop-700 outline-4 outline-white block" />
                <p className="font-bold text-stone-900">
                  {currentLabel.stage2}
                </p>
                <p
                  className={`text-[11px] text-stone-700 mt-0.5 ${pSpacingClass}`}
                >
                  {currentLabel.stage2Desc}
                </p>
              </div>

              <div className="relative">
                <span className="absolute -start-[22.5px] top-1 w-3 h-3 rounded-full bg-crop-510 outline-4 outline-white block" />
                <p className="font-bold text-stone-900">
                  {currentLabel.stage3}
                </p>
                <p
                  className={`text-[11px] text-stone-700 mt-0.5 ${pSpacingClass}`}
                >
                  {currentLabel.stage3Desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
