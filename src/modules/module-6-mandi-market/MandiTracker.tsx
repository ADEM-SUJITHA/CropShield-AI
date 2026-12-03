import { PhoneCall, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import { LanguageKey } from '../../data/translations';

interface MandiTrackerProps {
  language: LanguageKey;
}

export default function MandiTracker({ language }: MandiTrackerProps) {
  const pSpacingClass =
    language === 'te'
      ? 'leading-[1.95] tracking-[0.035em]'
      : language === 'ur'
        ? 'leading-[1.95] tracking-[0.04em]'
        : 'leading-relaxed';

  const tl = {
    en: {
      mandiTitle: 'Andhra Pradesh Mandi Market Spot Prices Reference',
      demoBadge: 'Reference Demo Data',
      mandiDesc:
        'Illustrative Minimum Support Prices (MSP) compared with reference trading ranges across major AP Agricultural Market Committees (AMCs) like Guntur, Kurnool, Madanapalle, Duggirala, and Tadepalligudem.',
      cropName: 'Crop Name',
      mspPrice: 'Govt. MSP Rate (₹/Quintal)',
      marketPrice: 'Mandi Trading Range (₹/Quintal)',
      marketStatus: 'Spot Market Demand',
      mktHigh: '🟢 Trading Above MSP',
      mktHot: '🔥 High Demand',
      mktSteady: '📈 Steady',
      paddyFine: 'Paddy (Grade A / Fine)',
      paddyCommon: 'Paddy (Common)',
      cottonLong: 'Cotton (Long Staple)',
      redgram: 'Redgram (Kandulu)',
      maize: 'Maize (Mokkajonna)',
      chilli: 'Chilli (Teja/Guntur 334)',
      moistureNote:
        'Note: Wet grain moisture content must remain below 17% to qualify for state-managed procurement MSP rates.',
      helplineTitle: 'Official Agriculture Support Desk & Helplines',
      helplineDesc:
        'Immediate direct assistance contacts for agricultural emergencies, seed distribution, or insurance policies in Andhra Pradesh.',
      callNow: '📞 Call Now',
    },
    te: {
      mandiTitle: 'ఆంధ్రప్రదేశ్ రాష్ట్ర వ్యవసాయ మార్కెట్ల ధరల సూచిక',
      demoBadge: 'సూచనాత్మక డెమో ధరలు',
      mandiDesc:
        'గుంటూరు మిర్చి యార్డ్, కర్నూలు, మదనపల్లె, దుగ్గిరాల మరియు తాడేపల్లిగూడెం వంటి ప్రధాన మార్కెట్లలో కనీస మద్దతు ధర (MSP) మరియు సూచనాత్మక మార్కెట్ ట్రేడింగ్ ధరలు.',
      cropName: 'పంట శీర్షిక',
      mspPrice: 'కనీస మద్దతు ధర (MSP) (క్వింటాల్)',
      marketPrice: 'మార్కెట్ ట్రేడింగ్ పరిధి (క్వింటాల్)',
      marketStatus: 'మార్కెట్ డిమాండ్ స్థితి',
      mktHigh: '🟢 మద్దతు ధర కంటే ఎక్కువ',
      mktHot: '🔥 విపరీతమైన డిమాండ్',
      mktSteady: '📈 స్థిరంగా ఉంది',
      paddyFine: 'వరి (సన్న రకాలు / గ్రేడ్ A)',
      paddyCommon: 'వరి (సాధారణ రకాలు)',
      cottonLong: 'ప్రత్తి (పొడుగు పింజ రకం)',
      redgram: 'కందులు (ఎరుపు గ్రామ్స్)',
      maize: 'మొక్కజొన్న (మక్కలు)',
      chilli: 'మిరప (తేజ / గుంటూరు 334)',
      moistureNote:
        'సేకరణ నిబంధన: గ్రేడ్ A వరి కనీస సగటు నాణ్యతకు తేమ 17% కంటే తక్కువగా ఉండాలి. అమ్మకం కొరకు సమీప PACS/RBK కేంద్రాన్ని విచారించండి.',
      helplineTitle: 'ప్రభుత్వ వ్యవసాయ సహాయక కేంద్రాలు & హెల్ప్‌లైన్లు',
      helplineDesc:
        'విత్తనాల సబ్సిడీ, పంట రుణాలు లేదా ఉచిత పంటల బీమా సమాచారం కొరకు వెంటనే సంప్రదించండి.',
      callNow: '📞 కాల్ చేయండి',
    },
    ur: {
      mandiTitle: 'آندھرا پردیش منڈی مارکیٹ قیمت کی تفصیلات',
      demoBadge: 'حوالہ جاتی ڈیمو نرخ',
      mandiDesc:
        'گنٹور، کرنول، مدن پلی، دوگی رالا اور تاڑے پلی گوڑم مارکیٹوں میں فصلوں کے سرکاری نرخ اور حوالہ جاتی منڈی قیمتیں۔',
      cropName: 'فصل کا نام',
      mspPrice: 'سرکاری قیمت (MSP) فی کوئنٹل',
      marketPrice: 'منڈی کی تجارتی قیمت فی کوئنٹل',
      marketStatus: 'منڈی کی ڈیمانڈ کی صورتحال',
      mktHigh: '🟢 سرکاری نرخ سے زیادہ',
      mktHot: '🔥 تیز منڈی',
      mktSteady: '📈 مستحکم',
      paddyFine: 'دھان (اعلیٰ کوالٹی / گرینڈ A)',
      paddyCommon: 'دھان (عام قسم)',
      cottonLong: 'کپاس (لمبا ریشہ)',
      redgram: 'ارہر دال (کاندولو)',
      maize: 'مکئی (مکہ)',
      chilli: 'سرخ مرچ (گنٹور تیجا)',
      moistureNote:
        'نوٹ: سرکاری MSP خریداری کے لیے دھان میں نمی کی شرح 17% سے کم ہونی چاہیے۔ تفصیلات کے لیے قریبی RBK سے رابطہ کریں۔',
      helplineTitle: 'سرکاری کسان ہیلپ لائنز',
      helplineDesc:
        'کسی بھی زرعی ہنگامی صورتحال، بیج سبسڈی یا انشورنس کے لیے فوری طور پر رابطہ کریں۔',
      callNow: '📞 ابھی کال کریں',
    },
  };

  const currentTl = tl[language] || tl.en;

  const mandiData = [
    {
      name: currentTl.paddyFine,
      msp: '₹2,203',
      range: '₹2,350 - ₹2,580',
      status: currentTl.mktHigh,
      color: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    },
    {
      name: currentTl.paddyCommon,
      msp: '₹2,183',
      range: '₹2,200 - ₹2,320',
      status: currentTl.mktSteady,
      color: 'text-blue-800 bg-blue-50 border-blue-200',
    },
    {
      name: currentTl.cottonLong,
      msp: '₹7,020',
      range: '₹7,200 - ₹7,850',
      status: currentTl.mktHigh,
      color: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    },
    {
      name: currentTl.redgram,
      msp: '₹7,000',
      range: '₹8,100 - ₹9,400',
      status: currentTl.mktHot,
      color: 'text-rose-800 bg-rose-50 border-rose-200',
    },
    {
      name: currentTl.maize,
      msp: '₹2,090',
      range: '₹2,150 - ₹2,300',
      status: currentTl.mktSteady,
      color: 'text-blue-800 bg-blue-50 border-blue-200',
    },
    {
      name: currentTl.chilli,
      msp: 'None',
      range: '₹14,500 - ₹19,800',
      status: currentTl.mktHot,
      color: 'text-rose-800 bg-rose-50 border-rose-200',
    },
  ];

  const helplines = [
    {
      title:
        language === 'te'
          ? 'కిసాన్ కాల్ సెంటర్ (ఆచార్య ఎన్జీ రంగా వర్సిటీ)'
          : language === 'ur'
            ? 'کسان کال سینٹر (این جی رنگا یونیورسٹی)'
            : 'ANGRAU Kisan Call Center Advisory',
      number: '1800-425-1969',
      desc:
        language === 'te'
          ? 'చీడపీడల నివారణ, ఎరువుల మోతాదు మరియు పంట సూచనల కొరకు ANGRAU శాస్త్రవేత్తలతో ఉచిత సంభాషణ.'
          : language === 'ur'
            ? 'کیڑوں کی روک تھام، کھاد کی مقدار اور فصلوں کے مشورے کے لیے ANGRAU ماہرین سے مفت رابطہ۔'
            : 'Connect directly with ANGRAU agricultural scientists to clarify soil health and pest control questions.',
      color: 'border-amber-200 bg-amber-50 text-stone-900',
    },
    {
      title:
        language === 'te'
          ? 'ఉచిత పంటల బీమా & ఈ-పంట సహాయ డెస్క్'
          : language === 'ur'
            ? 'مفت فصل انشورنس اور ای-پنٹا ڈیسک'
            : 'Free Crop Insurance & e-Crop Grievance Desk',
      number: '1800-425-0302',
      desc:
        language === 'te'
          ? 'ఈ-పంట (e-Panta) నమోదు మరియు విపత్తు పంట నష్టపరిహారం వివరాల కొరకు.'
          : language === 'ur'
            ? 'ای-پنٹا رجسٹریشن اور قدرتی آفات سے فصل کے نقصان کے معاوضے کی تفصیلات کے لیے۔'
            : 'Liaison office handling automatic crop insurance enrollment and claims through e-Crop booking.',
      color: 'border-emerald-200 bg-emerald-50 text-stone-900',
    },
    {
      title:
        language === 'te'
          ? 'ఆంధ్రప్రదేశ్ విద్యుత్ సహాయ కేంద్రం (9 గంటల ఉచిత విద్యుత్)'
          : language === 'ur'
            ? 'آندھرا پردیش کسان بجلی ہیلپ لائن'
            : 'AP Centralized Power Grievance Desk',
      number: '1912',
      desc:
        language === 'te'
          ? 'వ్యవసాయ ఫీడర్లు, 9 గంటల ఉచిత పగటి విద్యుత్ సరఫరా లేదా ట్రాన్స్‌ఫార్మర్ సమస్యల పరిష్కారం.'
          : language === 'ur'
            ? 'زرعی فیڈر، 9 گھنٹے مفت بجلی کی فراہمی یا ٹرانسفارمر کی خرابی کی شکایت کے لیے۔'
            : 'Report daytime agricultural feeder trippings or transformer replacements across AP DISCOMs.',
      color: 'border-blue-200 bg-blue-50 text-stone-900',
    },
    {
      title:
        language === 'te'
          ? 'అఖిల భారత కిసాన్ కాల్ సెంటర్ (KCC)'
          : language === 'ur'
            ? 'آل انڈیا کسان کال سینٹر'
            : 'All-India Central Kisan Call Center',
      number: '1800-180-1551',
      desc:
        language === 'te'
          ? 'కేంద్ర వ్యవసాయ పథకాలు, పీఎం-కిసాన్ సాయం మరియు విత్తన నిబంధనలపై విచారణ.'
          : language === 'ur'
            ? 'مرکزی زرعی اسکیموں، پی ایم کسان امداد اور بیج کے قوانین سے متعلق معلومات کے لیے۔'
            : 'General central farm support liaison answering in regional languages from 6 AM to 10 PM.',
      color: 'border-purple-200 bg-purple-50 text-stone-900',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 border border-earth-100 text-start space-y-6 shadow-2xs">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1.5 flex-1">
            <h3 className="text-lg font-display font-medium text-crop-900 tracking-tight flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-crop-600" />
              {currentTl.mandiTitle}
            </h3>
            <p className={`text-xs text-stone-700 ${pSpacingClass}`}>
              {currentTl.mandiDesc}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-md bg-stone-100 border border-stone-200 text-[10px] font-mono font-bold text-stone-700 uppercase shrink-0">
            {currentTl.demoBadge}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-stone-800 font-sans">
            <thead>
              <tr className="bg-stone-50 border-y border-stone-200 font-mono font-bold tracking-wider uppercase text-[10px] text-stone-600">
                <th className="py-2.5 px-4 text-start">{currentTl.cropName}</th>
                <th className="py-2.5 px-4 text-center">
                  {currentTl.mspPrice}
                </th>
                <th className="py-2.5 px-4 text-center">
                  {currentTl.marketPrice}
                </th>
                <th className="py-2.5 px-4 text-end">
                  {currentTl.marketStatus}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-medium">
              {mandiData.map((row, idx) => (
                <tr key={idx} className="hover:bg-stone-50">
                  <td className="py-3 px-4 font-bold text-stone-900">
                    {row.name}
                  </td>
                  <td className="py-3 px-4 text-center font-mono font-bold text-stone-700">
                    {row.msp}
                  </td>
                  <td className="py-3 px-4 text-center font-mono font-black text-crop-800">
                    {row.range}
                  </td>
                  <td className="py-3 px-4 text-end">
                    <span
                      className={`px-2 py-0.5 rounded border text-[10px] font-bold ${row.color}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3.5 bg-crop-50 border border-crop-100 rounded-lg text-stone-800 text-xs flex gap-2.5 items-center">
          <span className="text-base text-crop-600">🔔</span>
          <p className={pSpacingClass}>{currentTl.moistureNote}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-5 rounded-xl border border-earth-100 text-start space-y-1.5 shadow-2xs">
          <h3 className="text-lg font-display font-medium text-crop-900 tracking-tight flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-crop-600" />
            {currentTl.helplineTitle}
          </h3>
          <p className={`text-xs text-stone-700 ${pSpacingClass}`}>
            {currentTl.helplineDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {helplines.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className={`p-5 rounded-xl border flex flex-col justify-between text-start gap-4 hover:shadow-xs transition-shadow ${item.color}`}
            >
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-stone-900 leading-tight">
                  {item.title}
                </h4>
                <p
                  className={`text-[11px] text-stone-800 font-medium ${pSpacingClass}`}
                >
                  {item.desc}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-stone-300/60 pt-3 mt-1">
                <span className="text-xs font-mono font-black text-stone-900">
                  {item.number}
                </span>
                <a
                  href={`tel:${item.number.replace(/-/g, '')}`}
                  className="px-3 py-1 min-h-[44px] flex items-center justify-center bg-crop-600 hover:bg-crop-700 active:bg-crop-800 text-white rounded text-[11px] font-sans font-black gap-1 transition-colors tracking-wider uppercase"
                >
                  {currentTl.callNow}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
