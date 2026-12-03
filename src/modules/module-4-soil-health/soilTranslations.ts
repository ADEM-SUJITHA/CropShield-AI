import { LanguageKey } from '../../data/translations';

export interface SoilValues {
  crop: 'paddy' | 'cotton' | 'chilli' | 'maize';
  soilTexture: 'clay' | 'loamy' | 'sandy';
  pH: number;
  organicCarbon: 'low' | 'medium' | 'high';
  nitrogen: 'low' | 'medium' | 'high';
  phosphorus: 'low' | 'medium' | 'high';
  potassium: 'low' | 'medium' | 'high';
  zincDeficient: boolean;
  ironDeficient: boolean;
  acres: number;
  season: 'kharif' | 'rabi';
}

export interface SoilAiReport {
  soilPh?: number;
  organicCarbon?: string;
  nitrogen?: string;
  phosphorus?: string;
  potassium?: string;
  micronutrientDeficiencies?: string[];
  recommendationsMarkdown?: string;
}

export interface SoilCopy {
  shcTitle: string;
  shcSubtitle: string;
  manualTab: string;
  uploadTab: string;
  cropSelect: string;
  acresLabel: string;
  seasonLabel: string;
  kharifLabel: string;
  rabiLabel: string;
  crops: Record<'paddy' | 'cotton' | 'chilli' | 'maize', string>;
  soilType: string;
  clay: string;
  loamy: string;
  sandy: string;
  phLabel: string;
  stronglyAcidic: string;
  acidic: string;
  neutral: string;
  alkaline: string;
  stronglyAlkaline: string;
  ocLabel: string;
  low: string;
  medium: string;
  high: string;
  levelLow: string;
  levelMedium: string;
  levelHigh: string;
  nLabel: string;
  pLabel: string;
  kLabel: string;
  micronutrients: string;
  zincDef: string;
  ironDef: string;
  analyzeBtn: string;
  analyzing: string;
  analyzingHeader: string;
  reportTitle: string;
  listenBtn: string;
  stopBtn: string;
  resetBtn: string;
  dropText: string;
  orText: string;
  cardSelected: string;
  removeBtn: string;
  noResultsTitle: string;
  noResults: string;
  deficienciesLabel: string;
  badgePh: string;
  badgeOc: string;
  badgeN: string;
  badgeP: string;
  badgeK: string;
  loadingSteps: string[];
}

export const SOIL_TRANSLATIONS: Record<LanguageKey, SoilCopy> = {
  en: {
    shcTitle: 'AI Soil Health Card Advisor',
    shcSubtitle:
      'Personalize your farm fertilization plan beyond standard ratios. Upload your Soil Health card or input verified lab values for AI diagnostic recommendations.',
    manualTab: '🔬 Manual Lab Report',
    uploadTab: '📸 Upload Card Image',
    cropSelect: 'Selected Crop',
    acresLabel: 'Land Acres',
    seasonLabel: 'Crop Season',
    kharifLabel: '🌾 Sarva (Kharif)',
    rabiLabel: '❄️ Dalva (Rabi)',
    crops: {
      paddy: 'Paddy',
      cotton: 'Cotton',
      chilli: 'Chilli',
      maize: 'Maize',
    },
    soilType: 'Soil Texture',
    clay: 'Black Soil (Regur)',
    loamy: 'Red Soil (Chalaka)',
    sandy: 'Sandy Soil (Dubba)',
    phLabel: 'Soil pH (Acidic/Alkaline Balance)',
    stronglyAcidic: 'Strongly Acidic',
    acidic: 'Moderately Acidic',
    neutral: 'Ideal Neutral',
    alkaline: 'Moderately Alkaline',
    stronglyAlkaline: 'Strongly Alkaline',
    ocLabel: 'Organic Carbon (OC %)',
    low: 'Low (< 0.5% - Deficient)',
    medium: 'Medium (0.5% - 0.75%)',
    high: 'High (> 0.75% - Rich)',
    levelLow: 'Low',
    levelMedium: 'Medium',
    levelHigh: 'High',
    nLabel: 'Available Nitrogen (N)',
    pLabel: 'Available Phosphorus (P)',
    kLabel: 'Available Potassium (K)',
    micronutrients: 'Trace Micronutrient Deficiencies',
    zincDef: 'Zinc (Zn) Deficiency (pale/bronzed mid leaf)',
    ironDef: 'Iron (Fe) Deficiency (chlorosis/white tops)',
    analyzeBtn: 'Analyze Soil & Recommend 🧪',
    analyzing: 'AI Analyzing Soil Card...',
    analyzingHeader: 'Analyzing Sample Parameters',
    reportTitle: 'AI Regionalized Fertilizer Prescription & Amendment',
    listenBtn: 'Listen Advice 🔊',
    stopBtn: 'Stop Voice 🔇',
    resetBtn: 'Reset',
    dropText:
      'Drag & drop your Soil Health Card photo here, or click to upload',
    orText: 'Supports JPG, PNG up to 10MB',
    cardSelected: 'Selected image:',
    removeBtn: 'Remove photo',
    noResultsTitle: 'No active sample diagnostics',
    noResults:
      'Submit the soil health card parameters to generate a personalized fertilizer plan tailored to Andhra Pradesh conditions.',
    deficienciesLabel: 'Deficiencies Noted:',
    badgePh: 'Soil pH',
    badgeOc: 'Carbon (OC)',
    badgeN: 'Nitrogen (N)',
    badgeP: 'Phosphorus (P)',
    badgeK: 'Potassium (K)',
    loadingSteps: [
      'Interpreting nitrogen-to-potassium ratios...',
      'Calibrating micronutrient requirements...',
      'Configuring soil pH amendment adjustments...',
      'Integrating ANGRAU Agricultural University guidelines...',
    ],
  },
  te: {
    shcTitle: 'AI సాయిల్ హెల్త్ కార్డ్ సలహాదారు',
    shcSubtitle:
      'సాధారణ ఎరువుల లెక్కల కంటే అదనంగా మీ నేల సారాన్ని బట్టి ఖచ్చితమైన ప్రణాళిక. మీ భూసార పరీక్ష కార్డు ఫోటోను అప్‌లోడ్ చేయండి లేదా వివరాలు నమోదు చేయండి.',
    manualTab: '🔬 నేల పరీక్ష వివరాలు',
    uploadTab: '📸 భూసార కార్డు అప్‌లోడ్',
    cropSelect: 'సాగు పంట',
    acresLabel: 'పొలం పరిమాణం (ఎకరాలు)',
    seasonLabel: 'పంట కాలం',
    kharifLabel: '🌾 సార్వా (ఖరీఫ్)',
    rabiLabel: '❄️ దాళ్వా (రబీ)',
    crops: {
      paddy: 'వరి (Paddy)',
      cotton: 'ప్రత్తి (Cotton)',
      chilli: 'మిరప (Chilli)',
      maize: 'మొక్కజొన్న (Maize)',
    },
    soilType: 'నేల రకం',
    clay: 'నల్ల రేగడి నేల',
    loamy: 'చలక / ఎర్ర నేల',
    sandy: 'దుబ్బ / ఇసుక నేల',
    phLabel: 'నేల pH విలువ (ఆమ్లత్వ/క్షారత్వ తీవ్రత)',
    stronglyAcidic: 'తీవ్ర ఆమ్లత్వం (pH < 5.5) ⚠️',
    acidic: 'మిత ఆమ్లత్వం (pH 5.5 - 6.5)',
    neutral: 'సరైన సాధారణ స్థితి (pH 6.5 - 7.5) ✅',
    alkaline: 'మిత క్షారత్వం (pH 7.5 - 8.5)',
    stronglyAlkaline: 'తీవ్ర క్షారత్వం (pH > 8.5) ⚠️',
    ocLabel: 'సేంద్రీయ కర్బనం (OC %)',
    low: 'తక్కువ (< 0.5% - ఎరువులు అవసరం)',
    medium: 'మధ్యస్థం (0.5% - 0.75%)',
    high: 'ఎక్కువ (> 0.75% - సారవంతమైనది)',
    levelLow: 'తక్కువ',
    levelMedium: 'మధ్యస్థం',
    levelHigh: 'ఎక్కువ',
    nLabel: 'లభ్య నత్రజని (N)',
    pLabel: 'లభ్య భాస్వరం (P)',
    kLabel: 'లభ్య పొటాషియం (K)',
    micronutrients: 'లఘు పోషకాల లోపాలు (ఉంటే గుర్తు పెట్టండి)',
    zincDef: 'జింక్ (Zn) లోపం (ఆకులు తెల్లబడటం/ఇనుము రంగు రావడం)',
    ironDef: 'ఇనుము (Fe) లోపం (కొత్తగా వచ్చే ఆకులు పసుపుబారడం)',
    analyzeBtn: 'నేల సారాన్ని విశ్లేషించు 🧪',
    analyzing: 'AI నేల సారాన్ని విశ్లేషిస్తోంది...',
    analyzingHeader: 'నమూనా వివరాలను విశ్లేషిస్తోంది',
    reportTitle: 'AI ఎరువుల సిఫార్సు & నేల చికిత్స ప్రణాళిక',
    listenBtn: 'సలహా వినండి 🔊',
    stopBtn: 'ఆపండి 🔇',
    resetBtn: 'రీసెట్',
    dropText:
      'భూసార పరీక్ష పత్రం ఫోటోను ఇక్కడ వేయండి లేదా క్లిక్ చేసి సెలెక్ట్ చేయండి',
    orText: 'JPG, PNG చిత్రాలకు మాత్రమే మద్దతు ఉంది (గరిష్టంగా 10MB)',
    cardSelected: 'ఎంచుకున్న చిత్రం:',
    removeBtn: 'చిత్రం తొలగించు',
    noResultsTitle: 'ఇంకా విశ్లేషణ జరగలేదు',
    noResults:
      'ఆంధ్రప్రదేశ్ వాతావరణం, నేలల ఆధారంగా మీ పంటకు తగిన ఎరువుల సిఫార్సుల ప్రణాళికను సిద్ధం చేయడానికి వివరాలను నమోదు చేయండి.',
    deficienciesLabel: 'గుర్తించిన లోపాలు:',
    badgePh: 'నేల pH',
    badgeOc: 'కర్బనం (OC)',
    badgeN: 'నత్రజని (N)',
    badgeP: 'భాస్వరం (P)',
    badgeK: 'పొటాషియం (K)',
    loadingSteps: [
      'నత్రజని-భాస్వరం శాతాన్ని లెక్కిస్తోంది...',
      'సూక్ష్మ పోషకాల లోపాలను పరిశీలిస్తోంది...',
      'నేల పి.హెచ్ (pH) సవరణలను సిద్ధం చేస్తోంది...',
      'ఆచార్య ఎన్జీ రంగా (ANGRAU) వర్సిటీ గైడ్‌లైన్స్‌ను జోడిస్తోంది...',
    ],
  },
  ur: {
    shcTitle: 'سوائل ہیلتھ کارڈ AI مشیر',
    shcSubtitle:
      'فصل کی پیداوار بڑھانے کے لیے عمومی حساب سے آگے مٹی کی جانچ کے مطابق کھاد کا مشورہ۔ اپنے کارڈ کی تصویر اپ لوڈ کریں یا معلومات کا اندراج کریں۔',
    manualTab: '🔬 مٹی لیبارٹری رپورٹ',
    uploadTab: '📸 سوائل کارڈ اپ لوڈ',
    cropSelect: 'منتخب فصل',
    acresLabel: 'زمین کا رقبہ (ایکڑ)',
    seasonLabel: 'فصل کا موسم',
    kharifLabel: '🌾 ساروا (خریف)',
    rabiLabel: '❄️ دالوا (ربیع)',
    crops: {
      paddy: 'دھان (Paddy)',
      cotton: 'کپاس (Cotton)',
      chilli: 'مرچ (Chilli)',
      maize: 'مکئی (Maize)',
    },
    soilType: 'مٹی کی ساخت',
    clay: 'کالی مٹی (ریگوڑ)',
    loamy: 'سرخ مٹی (چالاکا)',
    sandy: 'ریتیلی مٹی (ڈبا)',
    phLabel: 'مٹی کی pH سطح (تیزابیت اور اساس کا تناسب)',
    stronglyAcidic: 'شدید تیزابی (pH < 5.5) ⚠️',
    acidic: 'معتدل تیزابی (pH 5.5 - 6.5)',
    neutral: 'معتدل بہترین (pH 6.5 - 7.5) ✅',
    alkaline: 'معتدل اساسی (pH 7.5 - 8.5)',
    stronglyAlkaline: 'شدید اساسی (pH > 8.5) ⚠️',
    ocLabel: 'نامیاتی کاربن (OC %)',
    low: 'کم (< 0.5% - شدید ضرورت)',
    medium: 'درمیانہ (0.5% - 0.75%)',
    high: 'زیادہ (> 0.75% - انتہائی زرخیز)',
    levelLow: 'کم',
    levelMedium: 'درمیانہ',
    levelHigh: 'زیادہ',
    nLabel: 'نائٹروجن (N) کی سطح',
    pLabel: 'فاسفورس (P) کی سطح',
    kLabel: 'پوٹاشیم (K) کی سطح',
    micronutrients: 'مائیکرو غذائی اجزاء کی کمی',
    zincDef: 'زنک (Zn) کی کمی (پتے پیلے یا جلی ہوئی لکیریں)',
    ironDef: 'آئرن (Fe) کی کمی (پتوں کا سفیدی مائل ہونا)',
    analyzeBtn: 'مٹی کا تجزیہ کریں 🧪',
    analyzing: 'کھاد کا سائنسی تجزیہ جاری ہے...',
    analyzingHeader: 'مٹی کے نمونے کا تجزیہ',
    reportTitle: 'AI کھاد کا مشورہ اور مٹی کا علاج',
    listenBtn: 'مشورہ سنیں 🔊',
    stopBtn: 'آواز بند کریں 🔇',
    resetBtn: 'صاف کریں',
    dropText:
      'اپنے مٹی کی صحت کارڈ کی تصویر یہاں کھینچیں یا فائل تلاش کرنے کے لیے کلک کریں',
    orText: 'صرف تصاویر (JPG، PNG) کی گنجائش ہے (زیادہ سے زیادہ 10MB)',
    cardSelected: 'منتخب تصویر:',
    removeBtn: 'تصویر ہٹائیں',
    noResultsTitle: 'ابھی کوئی تجزیہ نہیں ہوا',
    noResults:
      'آندھرا پردیش کی مقامی زمین اور فصلوں کے مطابق کھاد کا سائنسی علاج اور ذاتی مشورہ حاصل کرنے کے لیے معلومات درج کریں۔',
    deficienciesLabel: 'نوٹ کی گئی کمیاں:',
    badgePh: 'مٹی pH',
    badgeOc: 'کاربن (OC)',
    badgeN: 'نائٹروجن (N)',
    badgeP: 'فاسفورس (P)',
    badgeK: 'پوٹاشیم (K)',
    loadingSteps: [
      'نائٹروجن اور پوٹاشیم کے تناسب کا موازنہ جاری ہے...',
      'مائیکرو غذائی اجزاء کا سائنسی مطالعہ کیا جا رہا ہے...',
      'مٹی کے علاج کا نسخہ تیار ہو رہا ہے...',
      'ANGRAU یونیورسٹی کے زرعی قواعد مرتب کیے جا رہے ہیں...',
    ],
  },
};
