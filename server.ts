import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { SCHEMES, CENTERS } from './src/data/staticData';
import { UploadedDoc, Message } from './src/types';

// Load environmental variables
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '15mb' })); // Support larger leaf photos

// In-memory document storage for the farmer/officer GO uploads (RAG context)
let uploadedDocuments: UploadedDoc[] = [
  {
    id: 'go_1',
    title: 'Andhra Pradesh Annadata Sukhibhava & Rythu Bharosa Guidelines 2026',
    content:
      'AGRICULTURE & COOPERATION DEPARTMENT (GOVT OF AP) - Annadata Sukhibhava / Rythu Bharosa provides Rs. 20,000 per year per eligible farmer family (including PM-KISAN Rs. 6,000) for seasonal agricultural inputs, seeds, and fertilizers. Land-owning farmers in Webland and CCRC tenant farmers verified via e-Crop (e-Panta) at village Rythu Bharosa Kendralu (RBKs) are covered. Funds are disbursed through DBT into Aadhaar-seeded bank accounts.',
    uploadDate: '2026-04-12T10:00:00Z',
    charCount: 446,
  },
  {
    id: 'go_2',
    title: 'ANGRAU Circular on Paddy Blast, Stem Borer & Zinc Deficiency',
    content:
      'AGRI ADVISORY PANEL ANDHRA PRADESH (ANGRAU): Heavy clay delta soils in Guntur, Krishna, West Godavari, and East Godavari show periodic Zinc (Zn) and Iron (Fe) deficiencies in Paddy 40-70 days after transplanting (pale yellowing, bronzing, stunted growth). Farmers are advised to spray Chelated Zinc at 1.5-2 g/L or apply 20-25 kg Zinc Sulphate (21%) per acre as basal dose. Ensure proper drainage. Micronutrient kits and certified seeds are available at local Rythu Bharosa Kendralu (RBKs).',
    uploadDate: '2026-05-18T14:30:00Z',
    charCount: 492,
  },
];

// Lazy-initialized Gemini Client
let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error(
        'GEMINI_API_KEY environment variable is not defined. Please configure it in your environment.'
      );
    }
    geminiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

// Resilient Gemini Invoker with automatic retry & model fallback
async function callGeminiWithRetry(
  ai: GoogleGenAI,
  requestConfig: any,
  maxRetries = 2
) {
  const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  let lastError: any = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    for (const model of models) {
      try {
        const response = await ai.models.generateContent({
          ...requestConfig,
          model,
        });
        return response;
      } catch (err: any) {
        lastError = err;
        console.warn(
          `[Gemini Attempt ${attempt + 1}] Model ${model} failed with: ${err?.message || err}`
        );
      }
    }
    if (attempt < maxRetries) {
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  }
  throw lastError;
}

// High-precision ANGRAU rule-based soil health card analysis fallback
function generateLocalSoilAnalysis(values: any, language: string) {
  const crop = String(values?.crop || 'paddy');
  const acres = Number(values?.acres) || 3;
  const pH = Number(values?.pH) || 7.0;
  const oc = String(values?.organicCarbon || 'medium');
  const n = String(values?.nitrogen || 'medium');
  const p = String(values?.phosphorus || 'medium');
  const k = String(values?.potassium || 'medium');
  const zincDef = Boolean(values?.zincDeficient);
  const ironDef = Boolean(values?.ironDeficient);

  const phStatus =
    pH < 6.0 ? 'Acidic' : pH > 8.0 ? 'Alkaline' : 'Normal / Ideal';

  let recommendations = '';
  if (language === 'te') {
    const reclamation =
      pH < 6.0
        ? '• **నేల ఆమ్లత్వ సవరణ:** నాటే ముందు ఎకరానికి 200-250 కిలోల వ్యవసాయ సున్నం (Lime / డోలమైట్) వేయండి.'
        : pH > 8.0
          ? '• **నేల క్షారత్వ సవరణ:** లవణాలను తగ్గించడానికి ఎకరానికి 300-400 కిలోల జిప్సం (Gypsum) వేసి జీలుగ/జనుము పచ్చిరొట్ట సాగు చేయండి.'
          : '• **నేల pH అనుకూలం:** మీ నేల pH సాధారణ శ్రేణిలో ఉన్నందున ప్రత్యేక రసాయన సవరణలు అవసరం లేదు.';

    let micronutrientText = '';
    if (zincDef) {
      micronutrientText +=
        '\n• **జింక్ లోప నివారణ:** ఎకరానికి 20-25 కిలోల జింక్ సల్ఫేట్ (21%) దుక్కిలో వేయండి లేదా చీలేటెడ్ జింక్ 1.5 గ్రా/లీ నీటికి కలిపి పిచికారీ చేయండి.';
    }
    if (ironDef) {
      micronutrientText +=
        '\n• **ఇనుము లోపం నివారణ:** ఫెర్రస్ సల్ఫేట్ (FeSO₄) 5 గ్రా/లీ నీటికి 1 గ్రా నిమ్మ ఉప్పు కలిపి 10 రోజుల వ్యవధిలో రెండుసార్లు పిచికారీ చేయండి.';
    }

    recommendations = `### నమస్తే రైతు సోదరులకు! మీ భూసార పరీక్షా పత్రం ప్రకారం ANGRAU వర్సిటీ శాస్త్రీయ సిఫార్సులు:

#### 1. నేల విశ్లేషణ సారాంశం
- **నేల pH:** ${pH} (${phStatus})
- **సేంద్రీయ కర్బనం (OC):** ${oc}
- **ప్రధాన పోషకాలు (N-P-K):** నత్రజని: ${n}, భాస్వరం: ${p}, పొటాషియం: ${k}

#### 2. నేల పునరుద్ధరణ చర్యలు
${reclamation}

#### 3. ANGRAU ఎరువుల ప్రణాళిక (${crop.toUpperCase()} - ${acres} ఎకరాలు)
- **విత్తే సమయంలో (Basal Dose):** పూర్తి భాస్వరం (DAP) మరియు సగం పొటాష్ (MOP) దుక్కిలో వేయాలి.
- **మొదటి విడత (25-30 రోజులు):** సగం మోతాదు యూరియా చిలకరించండి.
- **రెండవ విడత (50-60 రోజులు):** మిగిలిన యూరియా మరియు మిగిలిన సగం పొటాష్ వేయండి.

#### 4. సూక్ష్మ పోషక లోపాల నివారణ
${micronutrientText || '• ప్రత్యేక సూక్ష్మ పోషక లోపాలు లేవు. సాధారణ పంట పోషణ కొనసాగించండి.'}

*గమనిక: ఈ నివేదిక ఆచార్య ఎన్జీ రంగా వ్యవసాయ విశ్వవిద్యాలయం (ANGRAU) ప్రామాణిక మార్గదర్శకాల ఆధారంగా రూపొందించబడింది.*`;
  } else if (language === 'ur') {
    const reclamation =
      pH < 6.0
        ? '• **تیزابیت کی اصلاح:** بوائی سے پہلے فی ایکڑ 200 تا 250 کلوگرام زرعی چونا (Lime / Dolomite) ڈالیں۔'
        : pH > 8.0
          ? '• **اساسی مٹی کی اصلاح:** فی ایکڑ 300 تا 400 کلوگرام جپسم ڈالیں اور سبز کھاد (ڈھینچہ/سنہیمپ) کا استعمال کریں۔'
          : '• **موزوں pH سطح:** مٹی کی pH متوازن ہے، اضافی کیمیائی اصلاح کی ضرورت نہیں۔';

    let micronutrientText = '';
    if (zincDef) {
      micronutrientText +=
        '\n• **زنک کی کمی کا علاج:** بوائی کے وقت فی ایکڑ 20 تا 25 کلوگرام زنک سلفیٹ (21%) ڈالیں یا چیلیٹڈ زنک 1.5 گرام فی لیٹر پانی میں اسپرے کریں۔';
    }
    if (ironDef) {
      micronutrientText +=
        '\n• **آئرن کی کمی کا علاج:** 5 گرام فیرس سلفیٹ اور 1 گرام سٹرک ایسڈ فی لیٹر پانی میں ملا کر 10 دن کے وقفے سے دو بار اسپرے کریں۔';
    }

    recommendations = `### نمستے کسان بھائیو! آپ کی مٹی کی صحت رپورٹ کے مطابق این جی رنگا یونیورسٹی (ANGRAU) کا سائنسی مشورہ:

#### 1. مٹی کی جانچ کا خلاصہ
- **مٹی کا pH:** ${pH} (${phStatus})
- **نامیاتی کاربن (OC):** ${oc}
- **بنیادی غذائی اجزاء (N-P-K):** نائٹروجن: ${n}، فاسفورس: ${p}، پوٹاشیم: ${k}

#### 2. مٹی کی اصلاح کے اقدامات
${reclamation}

#### 3. ANGRAU کھاد کا شیڈول (${crop.toUpperCase()} - ${acres} ایکڑ)
- **ابتدائی خوراک (Basal Dose):** بوائی کے وقت مکمل DAP اور آدھا پوٹاش (MOP) ڈالیں۔
- **پہلی قسط (25-30 دن):** آدھی مقدار یوریا کھاد دیں۔
- **دوسری قسط (50-60 دن):** باقی یوریا اور باقی آدھا پوٹاش استعمال کریں۔

#### 4. مائیکرو غذائی اجزاء
${micronutrientText || '• مائیکرو غذائی اجزاء کی کوئی شدید کمی نہیں پائی گئی۔ معمول کی غذائیت جاری رکھیں۔'}

*نوٹ: یہ سفارشات آچاریہ این جی رنگا ایگریکلچرل یونیورسٹی (ANGRAU) کے معیاری رہنما خطوط پر مبنی ہیں۔*`;
  } else {
    const reclamation =
      pH < 6.0
        ? '• **Soil Acidity Amendment:** Apply 200-250 kg of Agricultural Lime or Dolomite per acre prior to sowing.'
        : pH > 8.0
          ? '• **Soil Alkalinity Amendment:** Broadcast 300-400 kg Gypsum per acre and incorporate green manure (Dhaincha/Sunnhemp) before puddling.'
          : '• **Optimal pH Range:** Soil pH is within the ideal range (6.0 - 8.0); no chemical amendments needed.';

    let micronutrientText = '';
    if (zincDef) {
      micronutrientText +=
        '\n• **Zinc Deficiency Remedy:** Broadcast 20-25 kg Zinc Sulphate (21%) per acre at basal, or foliar spray Chelated Zinc at 1.5 g/L.';
    }
    if (ironDef) {
      micronutrientText +=
        '\n• **Iron Deficiency Remedy:** Foliar spray 0.5% Ferrous Sulphate (5 g/L) with 1 g citric acid twice at 10-day intervals.';
    }

    recommendations = `### Namaste Farmer! Based on your Soil Health Card, here is your personalized ANGRAU fertilizer prescription:

#### 1. Soil Diagnostic Summary
- **Soil pH:** ${pH} (${phStatus})
- **Organic Carbon:** ${oc}
- **Primary Nutrients (N-P-K):** Nitrogen: ${n}, Phosphorus: ${p}, Potassium: ${k}

#### 2. Soil Amendments
${reclamation}

#### 3. ANGRAU Recommended Fertilizer Plan (${crop.toUpperCase()} - ${acres} Acres)
- **Basal Dose (At Sowing/Transplanting):** Apply full Phosphorus (DAP) and half Potassium (MOP) into the soil.
- **First Top Dressing (Tillering Stage - 25-30 Days):** Broadcast half of the recommended Urea.
- **Second Top Dressing (Panicle/Boll Stage - 50-60 Days):** Apply remaining Urea and the remaining half of MOP.

#### 4. Micronutrient Guidance
${micronutrientText || '• No specific micronutrient deficiency flagged. Continue standard balanced crop nutrition.'}

*Note: Generated using Acharya N.G. Ranga Agricultural University (ANGRAU) baseline guidelines.*`;
  }

  return {
    soilPh: Number(pH),
    organicCarbon: oc,
    nitrogen: n,
    phosphorus: p,
    potassium: k,
    micronutrientDeficiencies: [
      zincDef ? 'Zinc' : null,
      ironDef ? 'Iron' : null,
    ].filter(Boolean),
    recommendationsMarkdown: recommendations,
  };
}


// 1. Documents API (RAG storage)
app.get('/api/documents', (req, res) => {
  res.json(uploadedDocuments);
});

app.post('/api/documents/upload', (req, res) => {
  const { id, title, content } = req.body;
  if (!title || !content) {
    res.status(400).json({ error: 'Title and content are required' });
    return;
  }

  // Support updating existing policies in context memory
  if (id) {
    const index = uploadedDocuments.findIndex((d) => d.id === id);
    if (index !== -1) {
      uploadedDocuments[index] = {
        ...uploadedDocuments[index],
        title,
        content,
        uploadDate: new Date().toISOString(),
        charCount: content.length,
      };
      res.status(200).json(uploadedDocuments[index]);
      return;
    }
  }

  const newDoc: UploadedDoc = {
    id: `go_${Date.now()}`,
    title,
    content,
    uploadDate: new Date().toISOString(),
    charCount: content.length
  };
  uploadedDocuments.push(newDoc);
  res.status(201).json(newDoc);
});

app.delete('/api/documents/:id', (req, res) => {
  const { id } = req.params;
  uploadedDocuments = uploadedDocuments.filter((doc) => doc.id !== id);
  res.json({ success: true });
});

// 2. Chatbot response generation (multi-lingual and multi-modal)
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, quizAnswers, locationInfo, language = 'en' } = req.body as {
      messages: Message[];
      quizAnswers?: Record<string, boolean>;
      locationInfo?: { district?: string; type?: string };
      language?: 'te' | 'ur' | 'en';
    };

    if (!messages || messages.length === 0) {
      res.status(400).json({ error: 'Messages are required' });
      return;
    }

    const lastMessage = messages[messages.length - 1];

    const systemInstruction = `You are "Rythu Sethu", a multilingual, friendly agriculture expert chatbot and scheme eligibility officer for Andhra Pradesh farmers.
Your core goal is to guide Andhra Pradesh farmers clearly in their preferred language (Telugu natively, English, or Urdu) regarding crop diagnostics, ANGRAU fertilizer guidelines, AP state schemes, and local Rythu Bharosa Kendralu (RBK) contacts.

Key background knowledge:
- Andhra Pradesh agriculture has 3 major crop seasons: Sarva (Kharif), Dalva (Rabi), and Karu (Summer).
- Core Crops: Paddy (వరి), Cotton (ప్రత్తి), Redgram (కందులు), Maize (మొక్కజొన్న), Chillies (మిరప), Groundnut (వేరుశనగ).
- AP Soils: Red soils (Chalaka), Black cotton soils (Regur), Coastal Alluvial soils in Krishna-Godavari deltas, and Sandy/Dubba soils.
- Major pests: Stem borer, Blast (అగ్గి తెగులు), Brown Plant Hopper (BPH / సుడిదోమ), Helicoverpa, Thrips/Leaf curl in Chilli.
- Common issue: Iron/Zinc deficiency when leaves turn pale yellow around 40-70 days. Spray Chelated Zinc (1.5-2 g/L).

Andhra Pradesh State Schemes Database:
${JSON.stringify(SCHEMES, null, 2)}

Rythu Bharosa Kendralu (RBKs) & Krishi Vigyan Kendras (KVKs) in Andhra Pradesh:
${JSON.stringify(CENTERS, null, 2)}

Additional Context from Government Orders (GOs) and Policy Circulars (RAG):
${uploadedDocuments.map((d) => `Document: "${d.title}" - Uploaded ${d.uploadDate}:\n${d.content}`).join('\n\n')}

Current Farmer's Profile (if known from the eligibility quiz):
${quizAnswers ? `Quiz results: Resident of Andhra Pradesh? ${quizAnswers.isResident ? 'YES' : 'NO'}. Landowner / CCRC tenant card? ${quizAnswers.isLandowner ? 'YES' : 'NO'}. Small & Marginal Farmer (Owns <= 5 acres)? ${quizAnswers.isSmallFarmer ? 'YES' : 'NO'}. Active agricultural crop loans (Sunna Vaddi)? ${quizAnswers.hasCropLoan ? 'YES' : 'NO'}. Wants Free Crop Insurance via e-Crop? ${quizAnswers.needsInsurance ? 'YES' : 'NO'}.` : 'Quiz results: Not completed yet.'}

Current Localized District Input:
${locationInfo?.district ? `Farmer is located in: "${locationInfo.district}" district, Andhra Pradesh. Direct them to suitable RBK/KVK centers nearby if relevant.` : 'No registration district provided.'}

RESPONSE GUIDELINES:
1. Always reply in the requested language: ${language === 'te' ? 'Telugu (తెలుగు)' : language === 'ur' ? 'Urdu (اردو)' : 'English'}. Include a warm greeting. Be clear, simple, and structured using concise bullet points.
2. If the user presents a crop disease or health issue (including yellowing leaves, spots, or pests), provide:
   - Root cause hypothesis (pest/fungal/viral or nutrient deficiency like Zinc/Iron).
   - Immediate treatment (organic/integrated pest management, spray proportions, ANGRAU advice).
   - Relevant AP subsidy/support schemes (such as Annadata Sukhibhava, Dr. YSR Free Crop Insurance, AP-MIP micro-irrigation, or APCNF).
   - Guidance to contact their nearest RBK (Village Agriculture Assistant / VAA) or KVK in their district.
3. If their profile/quiz results match eligibility for Annadata Sukhibhava / Rythu Bharosa, Dr. YSR Free Crop Insurance, Sunna Vaddi, AP-MIP, Farm Mechanization, or APCNF, highlight those and explain "How to Apply" at their local RBK.
4. When they upload a leaf photo, examine it carefully and diagnose visible plant health conditions or pest symptoms, noting uncertainty if the image is unclear.
5. If they ask about a recent circular or policy, check the uploaded Government Orders (GOs) context carefully.
6. Mention at least one local RBK or KVK contact if applicable.`;

    // Process chat history and formats for Gemini API
    const contents: any[] = [];

    // Add history except the last message
    for (let i = 0; i < messages.length - 1; i++) {
      const msg = messages[i];
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      });
    }

    // Prepare last message parts
    const lastParts: any[] = [];
    if (lastMessage.image) {
      // Strip base64 prefix if present (e.g., "data:image/jpeg;base64,")
      const base64Data = lastMessage.image.replace(
        /^data:image\/\w+;base64,/,
        ''
      );
      lastParts.push({
        inlineData: {
          mimeType:
            lastMessage.image.match(/^data:([^;]+);/)?.[1] || 'image/jpeg',
          data: base64Data,
        },
      });
    }

    lastParts.push({ text: lastMessage.content });
    contents.push({
      role: 'user',
      parts: lastParts,
    });

    // Run generateContent with retry
    let replyText = '';
    try {
      const ai = getGeminiClient();
      const response = await callGeminiWithRetry(ai, {
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });
      replyText =
        response.text ||
        'Namaste Farmer Brother! Please ask again if you need further clarification.';
    } catch (apiErr: any) {
      console.warn(
        'Gemini chat unavailable or failed. Returning fallback advisory message:',
        apiErr?.message
      );
      replyText =
        language === 'te'
          ? 'నమస్తే రైతు సోదరులకు! ప్రస్తుతం AI సేవ అందుబాటులో లేనందున తాత్కాలిక జాప్యం ఏర్పడింది. దయచేసి కాసేపటి తర్వాత మళ్లీ ప్రయత్నించండి లేదా అత్యవసర వ్యవసాయ సలహాల కోసం ఆచార్య ఎన్జీ రంగా (ANGRAU) ఉచిత కిసాన్ కాల్ సెంటర్ 1800-425-1969 లేదా మీ గ్రామ RBK ను సంప్రదించండి.'
          : language === 'ur'
            ? 'نمستے کسان بھائیو! اس وقت AI سروس عارضی طور پر دستیاب نہیں ہے۔ براہ کرم کچھ دیر بعد کوشش کریں یا فوری زرعی مشورے کے لیے ANGRAU کسان کال سینٹر 1800-425-1969 یا قریبی RBK سے رابطہ کریں۔'
            : 'Namaste Farmer Brother! The AI service is temporarily unavailable. Please retry in a few moments, or contact your local RBK / toll-free ANGRAU Kisan Call Center at 1800-425-1969 for immediate support.';
    }
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error('Gemini Chat API Error:', error?.message || 'Unexpected error');
    res.status(500).json({
      error: 'An unexpected error occurred during chat advisory processing.',
    });
  }
});

// Serve agricultural news / advisories dynamically
app.get('/api/agri-news', (req, res) => {
  const lang = req.query.lang || 'en';
  const newsEn = [
    {
      id: 1,
      title:
        'Annadata Sukhibhava / Rythu Bharosa e-Crop verification active at all AP RBKs.',
      date: 'May 28, 2026',
    },
    {
      id: 2,
      title:
        'AP 9-hour daytime free agricultural power check: report feeder issues at 1912 or nearest RBK.',
      date: 'May 24, 2026',
    },
  ];
  const newsTe = [
    {
      id: 1,
      title:
        'అన్నదాత సుఖీభవ / రైతు భరోసా కోసం అన్ని AP RBKలలో ఈ-పంట నమోదు మరియు ధృవీకరణ కొనసాగుతోంది.',
      date: 'మే 28, 2026',
    },
    {
      id: 2,
      title:
        'రాష్ట్రంలో 9 గంటల ఉచిత పగటి వ్యవసాయ విద్యుత్ సరఫరా: అంతరాయాలపై 1912 లేదా సమీప RBKలో ఫిర్యాదు చేయండి.',
      date: 'మే 24, 2026',
    },
  ];
  const newsUr = [
    {
      id: 1,
      title:
        'ان داتا سکھی بھوا / ریتھو بھروسہ کے لیے تمام AP RBKs میں ای-پنٹا تصدیق جاری ہے۔',
      date: 'مئی 28، 2026',
    },
    {
      id: 2,
      title:
        'آندھرا پردیش میں 9 گھنٹے مفت زرعی بجلی: کسی بھی خرابی کی اطلاع 1912 یا قریبی RBK پر دیں۔',
      date: 'مئی 24، 2026',
    },
  ];

  if (lang === 'te') res.json(newsTe);
  else if (lang === 'ur') res.json(newsUr);
  else res.json(newsEn);
});

// 3. Soil Health Card AI Analysis Endpoint
app.post('/api/analyze-soil-card', async (req, res) => {
  try {
    const { values, image, language = 'en' } = req.body;

    const contents: any[] = [];
    let promptText = '';
    let crop = 'paddy';
    let acres = 3;
    let season = 'kharif';

    if (values) {
      crop = values.crop;
      acres = values.acres;
      season = values.season;
      const {
        soilTexture,
        pH,
        organicCarbon,
        nitrogen,
        phosphorus,
        potassium,
        zincDeficient,
        ironDeficient,
      } = values;
      promptText = `Provide tailored scientific fertilizer recommendations for ${acres} acres of ${crop} in the ${season === 'rabi' ? 'Dalva (Rabi)' : 'Sarva (Kharif)'} season under Andhra Pradesh agricultural soil patterns.
      The soil health card lab metrics entered manually by the farmer are:
      - Soil Texture / Type: ${soilTexture === 'clay' ? 'Black / Regur Clay soil' : soilTexture === 'loamy' ? 'Red / Chalaka Loamy soil' : 'Sandy / Dubba soil'}
      - Soil pH balance: ${pH}
      - Organic Carbon (OC%): ${organicCarbon}
      - Available Lab Nitrogen (N): ${nitrogen}
      - Available Lab Phosphorus (P): ${phosphorus}
      - Available Lab Potassium (K): ${potassium}
      - Secondary Trace Micronutrient deficiencies: ${zincDeficient ? 'Zinc (Zn) deficiency confirmed' : 'None'}, ${ironDeficient ? 'Iron (Fe) deficiency confirmed' : 'None'}.`;
    } else {
      crop = req.body.crop || 'Paddy';
      acres = req.body.acres || 3;
      promptText = `Analyze this uploaded image of an Andhra Pradesh Soil Health Card document/slip.
      1. Carefully scan the labels, numerical grids, and chemical findings.
      2. Extract and parse parameters: Soil pH, Organic Carbon (OC), Nitrogen (N), Phosphorus (P), Potassium (K), and trace micronutrients like Zinc (Zn) and Iron (Fe).
      3. For the crop type of "${crop}" and land size of ${acres} acres, produce a customized fertilizer dosage recommendation. Use standard ANGRAU (Acharya N.G. Ranga Agricultural University) guidelines.`;
    }

    if (image) {
      const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
      const mimeType = image.match(/^data:([^;]+);/)?.[1] || 'image/jpeg';
      contents.push({
        inlineData: {
          mimeType,
          data: base64Data,
        },
      });
    }

    contents.push({ text: promptText });

    const systemInstruction = `You are a Senior Andhra Pradesh State Soil Chemist and Agricultural Advisor from ANGRAU (Acharya N.G. Ranga Agricultural University).
Your job is to analyze a farmer's Soil Health Card (either via extracted manual values or by reading the uploaded image) and compile a personalized fertilizer recommendation and soil health plan.

You MUST write the recommendations exclusively in the farmer's requested language: ${language === 'te' ? 'Telugu (తెలుగు)' : language === 'ur' ? 'Urdu (اردو)' : 'English'}.
Always begin your advice with a warm, respectful farmer greeting like:
- In Telugu: "నమస్తే రైతు సోదరులకు! మీ భూసార పరీక్షా పత్రం ప్రకారం ANGRAU సిఫార్సులు క్రింది విధంగా ఉన్నాయి:"
- In Urdu: "نمستے کسان بھائیو! آپ کی مٹی کی صحت رپورٹ کے مطابق این جی رنگا یونیورسٹی (ANGRAU) کا مشورہ درج ذیل ہے:"
- In English: "Namaste Farmer! Based on your Soil Health Card, here is your personalized ANGRAU fertilizer prescription:"

Make your recommendations comprehensive and cover:
1. Soil Diagnostic Summary: Explain what their current pH and Organic Carbon levels mean (acidic, alkaline, or normal; low/medium/high OC).
2. Specialized Soil Treatment: If pH is low (acidic), recommend Agricultural Lime/Dolomite or organic compost before sowing. If pH is high (alkaline/saline), recommend Gypsum (kg/acre) or green manuring with Dhaincha (జీలుగ) / Sunnhemp (జనుము).
3. Optimized NPK Split-dose: Design a split application dosage of Urea, DAP, and MOP bags/kg for ${acres} acres of ${crop} in Sarva (Kharif) or Dalva (Rabi) season.
   - Adjust Urea/DAP/MOP based on Low/Medium/High N, P, K ratings.
   - Detail Basal dose, 1st top dressing (Tillering), and 2nd top dressing (Panicle/Boll stage).
4. Micronutrient Diagnostics: If Zinc (Zn) or Iron (Fe) deficiency is noted, give clear actionable remedies (Zinc Sulphate 21% basal or Chelated Zinc / Ferrous Sulphate foliar spray).
5. Organic Soil Upbringing: Emphasize FYM, neem cake, or vermicompost if Organic Carbon is Low.

Format clearly with markdown headings and bullet points, keeping terms accessible for Andhra Pradesh farmers.`;

    try {
      const ai = getGeminiClient();
      const response = await callGeminiWithRetry(ai, {
        contents: contents,
        config: {
          systemInstruction,
          temperature: 0.5,
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT' as any,
            properties: {
              soilPh: {
                type: 'NUMBER' as any,
                description: 'The absolute soil pH value extracted or provided.',
              },
              organicCarbon: {
                type: 'STRING' as any,
                description: 'Organic carbon content parsed or provided: low, medium, high.',
              },
              nitrogen: {
                type: 'STRING' as any,
                description: 'Available Nitrogen (N) rating: low, medium, high.',
              },
              phosphorus: {
                type: 'STRING' as any,
                description: 'Available Phosphorus (P) rating: low, medium, high.',
              },
              potassium: {
                type: 'STRING' as any,
                description: 'Available Potassium (K) rating: low, medium, high.',
              },
              micronutrientDeficiencies: {
                type: 'ARRAY' as any,
                items: { type: 'STRING' as any },
                description: 'Micronutrients deficient like Zinc, Iron, Sulphur, Boron',
              },
              recommendationsMarkdown: {
                type: 'STRING' as any,
                description: 'Complete localized personalized detailed advisory, fertilizer split schedule, and chemical soil treatment recommendations.',
              },
            },
            required: [
              'soilPh',
              'organicCarbon',
              'nitrogen',
              'phosphorus',
              'potassium',
              'recommendationsMarkdown',
            ],
          },
        },
      });

      const outputText = response.text || '{}';
      res.json(JSON.parse(outputText));
    } catch (geminiError: any) {
      console.warn(
        'Gemini Soil Analyzer unavailable. Falling back to ANGRAU rules:',
        geminiError?.message
      );
      if (values) {
        const fallbackReport = generateLocalSoilAnalysis(values, language);
        res.json(fallbackReport);
      } else {
        res.status(503).json({
          error: 'AI service is experiencing high demand. Please try uploading the image again or enter manual values for instant analysis.'
        });
      }
    }

  } catch (error: any) {
    console.error(
      'Soil Health Card AI Analyzer Error:',
      error?.message || 'Unexpected error'
    );
    res.status(500).json({
      error: 'Failed to process AI Soil Health diagnosis.',
    });
  }
});


// 4. Vite development middleware / Production bundle serving
async function initializeServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite development server middleware mounted.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static files route mounted.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Rythu Sethu Server] Running efficiently on http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error('Failed to initialize server:', err);
});
