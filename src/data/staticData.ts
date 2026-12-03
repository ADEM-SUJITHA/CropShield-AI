import { Center, Scheme } from '../types';

export const AP_DISTRICTS_EN = [
  'Alluri Sitharama Raju',
  'Anakapalli',
  'Ananthapuramu',
  'Annamayya',
  'Bapatla',
  'Chittoor',
  'Dr. B.R. Ambedkar Konaseema',
  'East Godavari',
  'Eluru',
  'Guntur',
  'Kakinada',
  'Krishna',
  'Kurnool',
  'Nandyal',
  'NTR',
  'Palnadu',
  'Parvathipuram Manyam',
  'Prakasam',
  'Sri Potti Sriramulu Nellore',
  'Sri Sathya Sai',
  'Srikakulam',
  'Tirupati',
  'Visakhapatnam',
  'Vizianagaram',
  'West Godavari',
  'YSR Kadapa',
];

// Alias for backwards compatibility
export const TELANGANA_DISTRICTS_EN = AP_DISTRICTS_EN;

export const SCHEMES: Scheme[] = [
  {
    id: 'annadata_sukhibhava',
    nameEn: 'Annadata Sukhibhava / Rythu Bharosa',
    nameTe: 'అన్నదాత సుఖీభవ / రైతు భరోసా',
    nameUr: 'ان داتا سکھی بھوا / ریتھو بھروسہ',
    descEn:
      'Flagship input financial assistance scheme providing ₹20,000 per year per eligible farmer family (including PM-KISAN ₹6,000) for seasonal agricultural inputs, quality seeds, fertilizers, and cultivation expenses.',
    descTe:
      'వ్యవసాయ సేద్యం, విత్తనాలు, ఎరువులు మరియు సాగు ఖర్చుల కోసం ఆంధ్రప్రదేశ్ ప్రభుత్వం రైతు కుటుంబానికి సంవత్సరానికి ₹20,000 (పీఎం-కిసాన్ సహా) అందించే ప్రతిష్టాత్మక పథకం.',
    descUr:
      'کاشتکاری، بیج، کھاد اور اخراجات کے لیے حکومت آندھرا پردیش کی طرف سے فی خاندان سالانہ ₹20,000 کی مالی امداد فراہم کرنے والی اسکیم۔',
    benefitsEn:
      '₹20,000 per family per year disbursed in installments directly via DBT into Aadhaar-seeded bank accounts.',
    benefitsTe:
      'ఏడాదికి ₹20,000 ఆర్థిక సాయం నేరుగా రైతుల ఆధార్ లింక్ అయిన బ్యాంక్ ఖాతాల్లో డీబీటీ (DBT) ద్వారా జమ చేయబడుతుంది.',
    benefitsUr:
      'سالانہ ₹20,000 کی رقم قسطوں میں براہ راست کسانوں کے بینک اکاؤنٹس میں منتقل کی جاتی ہے۔',
    eligibilityEn:
      'All land-owning farmers and registered tenant farmers (CCRC holders) in Andhra Pradesh verified through e-Crop (e-Panta) & Webland.',
    eligibilityTe:
      'వెబ్‌ల్యాండ్ పట్టాదార్ పాస్‌బుక్ ఉన్న రైతులు మరియు CCRC కార్డులు కలిగిన కౌలు రైతులందరూ అర్హులు. ఈ-పంట ద్వారా ధృవీకరించబడుతుంది.',
    eligibilityUr:
      'آندھرا پردیش کے تمام زمیندار اور رجسٹرڈ کرایہ دار کسان جو ای-پنٹا (e-Crop) اور ویب لینڈ میں درج ہیں۔',
    howToApplyEn:
      'Verify your land and crop booking details at your local Rythu Bharosa Kendram (RBK) with the Village Agriculture Assistant (VAA).',
    howToApplyTe:
      'మీ గ్రామ సచివాలయ పరిధిలోని రైతు భరోసా కేంద్రం (RBK) లో గ్రామ వ్యవసాయ సహాయకుడిని (VAA) కలిసి ఈ-పంట వివరాలు నమోదు చేయించుకోండి.',
    howToApplyUr:
      'اپنے قریبی ریتھو بھروسہ کیندرا (RBK) میں جا کر ولیج ایگریکلچر اسسٹنٹ سے ای-کراپ کی تصدیق کروائیں۔',
    criteria: {
      residentOnly: true,
      landownerOnly: true,
      smallFarmerOnly: false,
    },
  },
  {
    id: 'free_crop_insurance',
    nameEn: 'Dr. YSR Free Crop Insurance Scheme',
    nameTe: 'ఉచిత పంటల బీమా పథకం',
    nameUr: 'مفت فصل انشورنس اسکیم',
    descEn:
      'Universal crop insurance coverage with 100% premium borne by the Andhra Pradesh government for notified crops enrolled in e-Crop booking.',
    descTe:
      'రైతులపై ఒక్క పైసా ప్రీమియం భారం లేకుండా ఈ-పంట (e-Crop) నమోదైన నోటిఫైడ్ పంటలకు ఆంధ్రప్రదేశ్ ప్రభుత్వమే 100% పూర్తి ప్రీమియం చెల్లించే ఉచిత పంట బీమా పథకం.',
    descUr:
      'آندھرا پردیش حکومت کی طرف سے مفت فصل انشورنس جس میں 100 فیصد پریمیم حکومت ادا کرتی ہے۔',
    benefitsEn:
      'Complete financial compensation against natural disasters, drought, unseasonal rains, and cyclone damage based on crop cutting experiments.',
    benefitsTe:
      'తుఫానులు, వరదలు, అకాల వర్షాలు మరియు కరువు వల్ల పంట నష్టం జరిగితే ఎటువంటి ప్రీమియం లేకుండా పరిహారం లభిస్తుంది.',
    benefitsUr:
      'سیلاب، طوفان یا خشک سالی کی صورت میں کسان کو نقصان کا مکمل معاوضہ دیا جاتا ہے۔',
    eligibilityEn:
      'All farmers in AP who have completed biometric e-Crop (e-Panta) registration for notified crops in that season.',
    eligibilityTe:
      'సంబంధిత సీజన్లో ఈ-పంట (e-Panta) లో బయోమెట్రిక్ నమోదు పూర్తి చేసుకున్న ఆంధ్రప్రదేశ్ రైతులందరికీ వర్తిస్తుంది.',
    eligibilityUr:
      'وہ تمام کسان جنہوں نے ای-پنٹا پر بائیو میٹرک تصدیق کے ساتھ اپنی فصل رجسٹر کروائی ہو۔',
    howToApplyEn:
      'Automatic enrollment upon successful e-Crop booking at local RBKs. Check your name in the social audit list displayed at the RBK.',
    howToApplyTe:
      'రైతు భరోసా కేంద్రం (RBK) లో ఈ-పంట నమోదు పూర్తయిన తర్వాత ఆటోమేటిక్‌గా బీమా వర్తిస్తుంది. RBK నోటీస్ బోర్డులో సోషల్ ఆడిట్ జాబితా పరిశీలించవచ్చు.',
    howToApplyUr:
      'ریتھو بھروسہ کیندرا پر ای-کراپ بکنگ ہوتے ہی خودکار اندراج ہو جاتا ہے۔',
    criteria: {
      residentOnly: true,
      landownerOnly: false,
      smallFarmerOnly: false,
      needsInsurance: true,
    },
  },
  {
    id: 'sunna_vaddi',
    nameEn: 'Sunna Vaddi Panta Runalu (Zero-Interest Crop Loans)',
    nameTe: 'సున్నా వడ్డీ పంట రుణాల పథకం',
    nameUr: 'سنا وڈی فصل قرض اسکیم (صفر فیصد سود)',
    descEn:
      'Zero-interest crop loan incentive scheme providing 100% interest subvention for farmers who repay short-term crop loans within the due date.',
    descTe:
      'కాలపరిమితి లోపు తీసుకున్న స్వల్పకాలిక పంట రుణాలను తిరిగి చెల్లించిన రైతులకు పూర్తి వడ్డీని ప్రభుత్వమే చెల్లించే సున్నా వడ్డీ పథకం.',
    descUr:
      'مقررہ وقت پر زرعی قرض واپس کرنے والے کسانوں کو 100 فیصد سود معافی کی سہولت۔',
    benefitsEn:
      '100% interest reimbursement on crop loans up to ₹1,00,000 (One Lakh Rupees) credited directly to bank account.',
    benefitsTe:
      'గరిష్టంగా ₹1,00,000 (లక్ష రూపాయల) పంట రుణాలపై వడ్డీని ప్రభుత్వమే భరించి నేరుగా రైతుల ఖాతాకు జమ చేస్తుంది.',
    benefitsUr:
      'ایک لاکھ روپے تک کے فصل کے قرض پر سود کی مکمل واپسی براہ راست بینک میں۔',
    eligibilityEn:
      'Farmers in AP who availed short-term crop loans from commercial or cooperative banks and repaid within one year.',
    eligibilityTe:
      'వాణిజ్య లేదా సహకార బ్యాంకుల నుండి స్వల్పకాలిక పంట రుణం పొంది, ఒక సంవత్సరం గడువులోగా చెల్లించిన రైతులు అర్హులు.',
    eligibilityUr:
      'آندھرا پردیش کے کسان جنہوں نے بینک سے قرض لیا اور ایک سال کے اندر ادا کیا۔',
    howToApplyEn:
      'Banks send eligible repaid loan data to the Agriculture Department. RBK assists with Aadhaar e-KYC authentication.',
    howToApplyTe:
      'బ్యాంకులు నేరుగా అర్హులైన రైతుల డేటాను ప్రభుత్వానికి పంపుతాయి. మీ సమీప RBK వద్ద ఈ-కేవైసీ (e-KYC) సరిచూసుకోండి.',
    howToApplyUr:
      'بینکوں سے موصولہ ریکارڈ کے ذریعے تصدیق۔ اپنے قریبی آر بی کے میں کے وائی سی کرائیں۔',
    criteria: {
      residentOnly: true,
      landownerOnly: true,
      smallFarmerOnly: false,
      cropLoanOutstanding: true,
    },
  },
  {
    id: 'ap_micro_irrigation',
    nameEn: 'AP Micro-Irrigation Project (AP-MIP)',
    nameTe: 'ఆంధ్రప్రదేశ్ సూక్ష్మ నీటి పారుదల ప్రాజెక్ట్ (AP-MIP)',
    nameUr: 'آندھرا پردیش مائیکرو اریگیشن پروجیکٹ',
    descEn:
      'High-subsidy water conservation initiative providing modern drip and sprinkler irrigation systems across AP, especially Rayalaseema and coastal zones.',
    descTe:
      'నీటి సంరక్షణ మరియు దిగుబడి పెంపు కోసం డ్రిప్ మరియు స్ప్రింక్లర్ సాగు పరికరాలను భారీ సబ్సిడీతో రైతులకు అందించే ఆంధ్రప్రదేశ్ పథకం.',
    descUr:
      'پانی کی بچت کے لیے ڈرپ اور اسپرنکلر آلات پر بھاری سبسڈی فراہم کرنے والا پروگرام۔',
    benefitsEn:
      '90% subsidy for SC/ST and Small/Marginal farmers (up to 5 acres); 70% subsidy for other farmers for micro-irrigation sets.',
    benefitsTe:
      'SC/ST మరియు చిన్న/సన్నకారు రైతులకు 90% సబ్సిడీ, ఇతర రైతులకు 70% సబ్సిడీతో డ్రిప్ లేదా స్ప్రింక్లర్ పరికరాలు లభిస్తాయి.',
    benefitsUr:
      'چھوٹے کسانوں کے لیے 90 فیصد اور دیگر کسانوں کے لیے 70 فیصد تک سبسڈی۔',
    eligibilityEn:
      'Land-owning farmers in AP with confirmed borewell, open well, or canal water source.',
    eligibilityTe:
      'ఆంధ్రప్రదేశ్‌లో వ్యవసాయ భూమి మరియు బోర్ లేదా బావి నీటి వనరు ఉన్న రైతులందరూ అర్హులు.',
    eligibilityUr:
      'وہ تمام کسان جن کے پاس قابل کاشت زمین اور پانی کا ذریعہ موجود ہو۔',
    howToApplyEn:
      'Register online through the AP-MIP portal or submit documents at your local Rythu Bharosa Kendram (RBK).',
    howToApplyTe:
      'AP-MIP పోర్టల్ ద్వారా లేదా స్థానిక రైతు భరోసా కేంద్రం (RBK) లో ఉద్యానవన అధికారికి (VHA) దరఖాస్తు చేసుకోండి.',
    howToApplyUr:
      'آن لائن پورٹل پر یا آر بی کے سینٹر پر باغبانی افسر کے پاس درخواست جمع کروائیں۔',
    criteria: {
      residentOnly: true,
      landownerOnly: true,
      smallFarmerOnly: true,
      needsInsurance: true,
    },
  },
  {
    id: 'farm_mechanization',
    nameEn: 'AP Agros Farm Mechanization & RBK CHCs',
    nameTe: 'వ్యవసాయ యాంత్రీకరణ & కస్టమ్ హైరింగ్ సెంటర్లు (AP Agros)',
    nameUr: 'زرعی مشینری اور کسٹم ہائرنگ سینٹرز',
    descEn:
      'Financial subsidy for farm machinery including tractors, rotavators, power weeders, combine harvesters, and sprayers via RBK farmer groups.',
    descTe:
      'రైతుల శ్రమను తగ్గించేందుకు ట్రాక్టర్లు, రోటవేటర్లు, పవర్ వీడర్లు, స్ప్రేయర్లు వంటి వ్యవసాయ యంత్రాలపై సబ్సిడీ మరియు RBK కస్టమ్ హైరింగ్ సెంటర్ల సేవలు.',
    descUr:
      'ٹریکٹر، روٹاوٰیٹر اور دیگر زرعی آلات پر سبسڈی فراہم کرنے والی اسکیم۔',
    benefitsEn:
      '40% to 50% subsidy on individual implements and up to 40% subsidy for RBK Custom Hiring Centers (CHCs).',
    benefitsTe:
      'వ్యక్తిగత పరికరాలపై 40% నుండి 50% వరకు సబ్సిడీ, RBK రైతు గ్రూపుల కస్టమ్ హైరింగ్ సెంటర్లకు 40% సబ్సిడీ.',
    benefitsUr:
      'زرعی مشینری پر 40 سے 50 فیصد تک کی حکومتی سبسڈی۔',
    eligibilityEn:
      'Registered farmers and Rythu Mitra Groups (Farmer Producer Groups) in Andhra Pradesh.',
    eligibilityTe:
      'ఆంధ్రప్రదేశ్ రైతులు మరియు గ్రామస్థాయి రైతు ఉత్పత్తిదారుల సంఘాలు (FPGs/CHCs) అర్హులు.',
    eligibilityUr:
      'آندھرا پردیش کے رجسٹرڈ کسان اور کسان گروپ اہل ہیں۔',
    howToApplyEn:
      'Apply through the AP Agros portal or through your village RBK Agriculture Assistant.',
    howToApplyTe:
      'AP Agros పోర్టల్ ద్వారా లేదా గ్రామ RBK లో వ్యవసాయ సహాయకుడి ద్వారా దరఖాస్తు చేసుకోవచ్చు.',
    howToApplyUr:
      'اے پی ایگروس پورٹل یا آر بی کے میں ولیج ایگریکلچر اسسٹنٹ سے رجوع کریں۔',
    criteria: {
      residentOnly: true,
      landownerOnly: false,
      smallFarmerOnly: false,
    },
  },
  {
    id: 'apcnf_natural_farming',
    nameEn: 'APCNF - AP Community Managed Natural Farming',
    nameTe: 'ఆంధ్రప్రదేశ్ ప్రకృతి వ్యవసాయం (APCNF)',
    nameUr: 'آندھرا پردیش قدرتی کاشتکاری پروگرام',
    descEn:
      'Pioneering agro-ecological transformation promoting chemical-free, climate-resilient natural farming with indigenous seeds and Jeevamrutham bio-inputs.',
    descTe:
      'రసాయన రహిత, పెట్టుబడి లేని ప్రకృతి వ్యవసాయాన్ని ప్రోత్సహించే ఆంధ్రప్రదేశ్ ప్రసిద్ధ పథకం. దేశీ ఆవు ఆధారిత జీవామృతం మరియు సేంద్రీయ పద్ధతులకు శిక్షణ మరియు సహాయం.',
    descUr:
      'بغیر کیمیکل کے قدرتی اور نامیاتی زراعت کو فروغ دینے والا پروگرام۔',
    benefitsEn:
      'Free training, bio-input preparation toolkits, Pre-monsoon dry sowing (PMDS) seeds, and premium market linkage.',
    benefitsTe:
      'ఉచిత శిక్షణ, కషాయాలు-జీవామృతం తయారీ పరికరాలు, పీఎండిఎస్ (PMDS) విత్తనాలు మరియు మార్కెట్ ప్రోత్సాహకాలు.',
    benefitsUr:
      'مفت تربیت، دیسی کھاد تیار کرنے کا سامان اور بہترین مارکیٹ کے روابط۔',
    eligibilityEn:
      'Any farmer in Andhra Pradesh committed to chemical-free natural farming.',
    eligibilityTe:
      'రసాయనాలు వాడకుండా ప్రకృతి వ్యవసాయం చేయడానికి సిద్ధంగా ఉన్న ఆంధ్రప్రదేశ్ రైతులందరూ అర్హులు.',
    eligibilityUr:
      'کوئی بھی کسان جو قدرتی کاشتکاری کا طریقہ اپنانا چاہتا ہو۔',
    howToApplyEn:
      'Contact the APCNF Community Resource Person (CRP) stationed at your village RBK.',
    howToApplyTe:
      'మీ గ్రామ రైతు భరోసా కేంద్రం (RBK) వద్ద ఉన్న ప్రకృతి వ్యవసాయ సిబ్బంది (CRP) ని సంప్రదించండి.',
    howToApplyUr:
      'اپنے مقامی آر بی کے پر قدرتی زراعت کے نمائندے سے رابطہ کریں۔',
    criteria: {
      residentOnly: true,
      landownerOnly: false,
      smallFarmerOnly: false,
    },
  },
];

export const CENTERS: Center[] = [
  {
    id: 'kvk_lam_guntur',
    nameEn: 'Krishi Vigyan Kendra (KVK), Lam, Guntur',
    nameTe: 'కృషి విజ్ఞాన కేంద్రం (KVK), లాం, గుంటూరు',
    nameUr: 'کرشی وگیان کیندرا، لام، گنٹور',
    type: 'KVK',
    districtEn: 'Guntur',
    districtTe: 'గుంటూరు',
    districtUr: 'گنٹور',
    addressEn:
      'ANGRAU Regional Agricultural Research Station, Lam Farm, Guntur, AP 522034',
    addressTe:
      'ఆచార్య ఎన్జీ రంగా వ్యవసాయ పరిశోధనా స్థానం, లాం ఫారమ్, గుంటూరు, ఆంధ్రప్రదేశ్ 522034',
    addressUr: 'زرعی ریسرچ اسٹیشن، لام فارم، گنٹور، آندھرا پردیش',
    latitude: 16.3824,
    longitude: 80.4412,
    contact: '+91 863 2524017',
    officerEn: 'Dr. N. Trimurtulu (Principal Scientist & Head)',
    officerTe: 'డాక్టర్ ఎన్. త్రిమూర్తులు (ప్రధాన శాస్త్రవేత్త & హెడ్)',
    officerUr: 'ڈاکٹر این تری مورتی',
  },
  {
    id: 'kvk_reddipalli',
    nameEn: 'Krishi Vigyan Kendra (KVK), Reddipalli',
    nameTe: 'కృషి విజ్ఞాన కేంద్రం (KVK), రెడ్డిపల్లి',
    nameUr: 'کرشی وگیان کیندرا، ریڈی پلی',
    type: 'KVK',
    districtEn: 'Ananthapuramu',
    districtTe: 'అనంతపురము',
    districtUr: 'اننت پور',
    addressEn:
      'Agricultural Research Station Campus, Reddipalli, Ananthapuramu, AP 515701',
    addressTe:
      'వ్యవసాయ పరిశోధనా స్థానం ప్రాంగణం, రెడ్డిపల్లి, అనంతపురము జిల్లా, ఆంధ్రప్రదేశ్ 515701',
    addressUr: 'زرعی ریسرچ اسٹیشن، ریڈی پلی، اننت پور، آندھرا پردیش',
    latitude: 14.7312,
    longitude: 77.5841,
    contact: '+91 8554 200424',
    officerEn: 'Dr. Y. Padmalatha (Senior Scientist)',
    officerTe: 'డాక్టర్ వై. పద్మలత (సీనియర్ శాస్త్రవేత్త)',
    officerUr: 'ڈاکٹر وائی پدما لتا',
  },
  {
    id: 'kvk_venkataramannagudem',
    nameEn: 'Krishi Vigyan Kendra (KVK), Venkataramannagudem',
    nameTe: 'కృషి విజ్ఞాన కేంద్రం (KVK), వెంకట్రామన్నగూడెం',
    nameUr: 'کرشی وگیان کیندرا، وینکٹ رامن گوڑم',
    type: 'KVK',
    districtEn: 'West Godavari',
    districtTe: 'పశ్చిమ గోదావరి',
    districtUr: 'مغربی گوداوری',
    addressEn:
      'Dr. YSR Horticultural University Campus, Venkataramannagudem, Tadepalligudem, AP 534101',
    addressTe:
      'వైఎస్ఆర్ ఉద్యానవన విశ్వవిద్యాలయం ప్రాంగణం, వెంకట్రామన్నగూడెం, తాడేపల్లిగూడెం, ఆంధ్రప్రదేశ్ 534101',
    addressUr: 'باغبانی یونیورسٹی کیمپس، وینکٹ رامن گوڑم، آندھرا پردیش',
    latitude: 16.8341,
    longitude: 81.5123,
    contact: '+91 8818 284311',
    officerEn: 'Dr. E. Karuna Sree (Programme Coordinator)',
    officerTe: 'డాక్టర్ ఇ. కరుణశ్రీ (కార్యక్రమ సమన్వయకర్త)',
    officerUr: 'ڈاکٹر ای کرونا سری',
  },
  {
    id: 'kvk_rastakuntubai',
    nameEn: 'Krishi Vigyan Kendra (KVK), Rastakuntubai',
    nameTe: 'కృషి విజ్ఞాన కేంద్రం (KVK), రాస్తాకుంతుబాయి',
    nameUr: 'کرشی وگیان کیندرا، راستہ کنتوبائی',
    type: 'KVK',
    districtEn: 'Parvathipuram Manyam',
    districtTe: 'పార్వతీపురం మన్యం',
    districtUr: 'پاروتی پورم منیم',
    addressEn:
      'Tribal Area Agricultural Station, Rastakuntubai, Parvathipuram Manyam, AP 535523',
    addressTe:
      'గిరిజన ప్రాంత పరిశోధనా కేంద్రం, రాస్తాకుంతుబాయి, పార్వతీపురం మన్యం జిల్లా, ఆంధ్రప్రదేశ్ 535523',
    addressUr: 'ٹرائبل زرعی اسٹیشن، راستہ کنتوبائی، آندھرا پردیش',
    latitude: 18.8241,
    longitude: 83.4215,
    contact: '+91 8963 226223',
    officerEn: 'Dr. K. Lakshmana (Senior Scientist)',
    officerTe: 'డాక్టర్ కె. లక్ష్మణ (సీనియర్ శాస్త్రవేత్త)',
    officerUr: 'ڈاکٹر کے لکشمن',
  },
  {
    id: 'kvk_utukur',
    nameEn: 'Krishi Vigyan Kendra (KVK), Utukur',
    nameTe: 'కృషి విజ్ఞాన కేంద్రం (KVK), ఊటుకూరు',
    nameUr: 'کرشی وگیان کیندرا، اوٹوکور',
    type: 'KVK',
    districtEn: 'YSR Kadapa',
    districtTe: 'వైఎస్ఆర్ కడప',
    districtUr: 'وائی ایس آر کڑپہ',
    addressEn:
      'Agricultural Research Station, Utukur, Kadapa, AP 516003',
    addressTe:
      'వ్యవసాయ పరిశోధనా స్థానం, ఊటుకూరు, కడప, ఆంధ్రప్రదేశ్ 516003',
    addressUr: 'زرعی ریسرچ اسٹیشن، اوٹوکور، کڑپہ، آندھرا پردیش',
    latitude: 14.4812,
    longitude: 78.8315,
    contact: '+91 8562 270420',
    officerEn: 'Dr. P. Sreelatha (Principal Scientist)',
    officerTe: 'డాక్టర్ పి. శ్రీలత (ప్రధాన శాస్త్రవేత్త)',
    officerUr: 'ڈاکٹر پی سری للتھا',
  },
  {
    id: 'kvk_perumallapalli',
    nameEn: 'Krishi Vigyan Kendra (KVK), Perumallapalli',
    nameTe: 'కృషి విజ్ఞాన కేంద్రం (KVK), పెరుమళ్ళపల్లి',
    nameUr: 'کرشی وگیان کیندرا، پیروملا پلی',
    type: 'KVK',
    districtEn: 'Tirupati',
    districtTe: 'తిరుపతి',
    districtUr: 'تروپتی',
    addressEn:
      'Regional Agricultural Research Station Campus, Perumallapalli, Tirupati, AP 517505',
    addressTe:
      'ప్రాంతీయ వ్యవసాయ పరిశోధనా స్థానం, పెరుమళ్ళపల్లి, తిరుపతి, ఆంధ్రప్రదేశ్ 517505',
    addressUr: 'ریسرچ اسٹیشن کیمپس، پیروملا پلی، تروپتی، آندھرا پردیش',
    latitude: 13.6214,
    longitude: 79.3587,
    contact: '+91 877 2276024',
    officerEn: 'Dr. T. Murali Krishna (Senior Coordinator)',
    officerTe: 'డాక్టర్ టి. మురళీ కృష్ణ (సీనియర్ కోఆర్డినేటర్)',
    officerUr: 'ڈاکٹر ٹی مرلی کرشنا',
  },
  {
    id: 'rbk_lam',
    nameEn: 'Rythu Bharosa Kendram (RBK) - Lam Cluster',
    nameTe: 'రైతు భరోసా కేంద్రం (RBK) - లాం క్లస్టర్',
    nameUr: 'ریتھو بھروسہ کیندرا - لام کلسٹر',
    type: 'RBK',
    districtEn: 'Guntur',
    districtTe: 'గుంటూరు',
    districtUr: 'گنٹور',
    addressEn:
      'Village Secretariat Building, Lam Gram Panchayat, Tadikonda Mandal, Guntur, AP 522034',
    addressTe:
      'గ్రామ సచివాలయ భవనం, లాం గ్రామ పంచాయతీ, తాడికొండ మండలం, గుంటూరు, ఆంధ్రప్రదేశ్ 522034',
    addressUr: 'ولیج سیکریٹریٹ، لام پنچایت، تاڈیکونڈہ منڈل، گنٹور، آندھرا پردیش',
    latitude: 16.3912,
    longitude: 80.4321,
    contact: '+91 863 2234199',
    officerEn: 'V. Sivakumar (Village Agriculture Assistant - VAA)',
    officerTe: 'వి. శివకుమార్ (గ్రామ వ్యవసాయ సహాయకుడు - VAA)',
    officerUr: 'وی شیو کمار (ولیج ایگریکلچر اسسٹنٹ)',
  },
  {
    id: 'rbk_tadepalligudem',
    nameEn: 'Rythu Bharosa Kendram (RBK) - Pentapadu Cluster',
    nameTe: 'రైతు భరోసా కేంద్రం (RBK) - పెంటపాడు క్లస్టర్',
    nameUr: 'ریتھو بھروسہ کیندرا - پینٹاپاڈو کلسٹر',
    type: 'RBK',
    districtEn: 'West Godavari',
    districtTe: 'పశ్చిమ గోదావరి',
    districtUr: 'مغربی گوداوری',
    addressEn:
      'Near Canal Junction, Pentapadu Gram Secretariat, Tadepalligudem Division, AP 534166',
    addressTe:
      'కాలువ కూడలి సమీపంలో, పెంటపాడు గ్రామ సచివాలయం, తాడేపల్లిగూడెం డివిజన్, ఆంధ్రప్రదేశ్ 534166',
    addressUr: 'نہری جنکشن، پینٹاپاڈو سیکریٹریٹ، تاڑے پلی گوڑم، آندھرا پردیش',
    latitude: 16.8124,
    longitude: 81.5284,
    contact: '+91 8818 245102',
    officerEn: 'M. Venkateswarlu (Village Agriculture Assistant)',
    officerTe: 'ఎమ్. వెంకటేశ్వర్లు (గ్రామ వ్యవసాయ సహాయకుడు)',
    officerUr: 'ایم وینکٹیشورلو',
  },
  {
    id: 'rbk_atmakur',
    nameEn: 'Rythu Bharosa Kendram (RBK) - Atmakur Cluster',
    nameTe: 'రైతు భరోసా కేంద్రం (RBK) - ఆత్మకూరు క్లస్టర్',
    nameUr: 'ریتھو بھروسہ کیندرا - اتمکور کلسٹر',
    type: 'RBK',
    districtEn: 'Ananthapuramu',
    districtTe: 'అనంతపురము',
    districtUr: 'اننت پور',
    addressEn:
      'Opposite Rythu Bazar, Atmakur Mandal HQ, Ananthapuramu District, AP 515751',
    addressTe:
      'రైతు బజార్ ఎదురుగా, ఆత్మకూరు మండల కేంద్రం, అనంతపురము జిల్లా, ఆంధ్రప్రదేశ్ 515751',
    addressUr: 'ریتھو بازار کے سامنے، اتمکور، ضلع اننت پور، آندھرا پردیش',
    latitude: 14.6321,
    longitude: 77.3612,
    contact: '+91 8554 278144',
    officerEn: 'K. Ramanjaneyulu (VAA In-charge)',
    officerTe: 'కె. రామాంజనేయులు (VAA అధికారి)',
    officerUr: 'کے راما انجنیلو',
  },
  {
    id: 'rbk_madanapalle',
    nameEn: 'Rythu Bharosa Kendram (RBK) - Madanapalle Cluster',
    nameTe: 'రైతు భరోసా కేంద్రం (RBK) - మదనపల్లె క్లస్టర్',
    nameUr: 'ریتھو بھروسہ کیندرا - مدن پلی کلسٹر',
    type: 'RBK',
    districtEn: 'Annamayya',
    districtTe: 'అన్నమయ్య',
    districtUr: 'انامیا',
    addressEn:
      'Near AMC Tomato Market Yard, Madanapalle Rural, Annamayya District, AP 517325',
    addressTe:
      'టమాటా మార్కెట్ యార్డ్ సమీపంలో, మదనపల్లె రూరల్, అన్నమయ్య జిల్లా, ఆంధ్రప్రదేశ్ 517325',
    addressUr: 'مارکیٹ یارڈ کے قریب، مدن پلی، ضلع انامیا، آندھرا پردیش',
    latitude: 13.5512,
    longitude: 78.5024,
    contact: '+91 8571 222190',
    officerEn: 'S. Prabhavathi (Village Horticulture Assistant - VHA)',
    officerTe: 'ఎస్. ప్రభావతి (గ్రామ ఉద్యానవన సహాయకురాలు - VHA)',
    officerUr: 'ایس پربھاوتھی',
  },
  {
    id: 'rbk_tenali',
    nameEn: 'Rythu Bharosa Kendram (RBK) - Duggirala Turmeric Belt',
    nameTe: 'రైతు భరోసా కేంద్రం (RBK) - దుగ్గిరాల పసుపు క్లస్టర్',
    nameUr: 'ریتھو بھروسہ کیندرا - دوگی رالا ہلدی کلسٹر',
    type: 'RBK',
    districtEn: 'Guntur',
    districtTe: 'గుంటూరు',
    districtUr: 'گنٹور',
    addressEn:
      'Turmeric Market Yard Road, Duggirala, Guntur District, AP 522330',
    addressTe:
      'పసుపు మార్కెట్ యార్డ్ రోడ్, దుగ్గిరాల, గుంటూరు జిల్లా, ఆంధ్రప్రదేశ్ 522330',
    addressUr: 'ہلدی مارکیٹ روڈ، دوگی رالا، گنٹور، آندھرا پردیش',
    latitude: 16.3214,
    longitude: 80.6289,
    contact: '+91 8644 277210',
    officerEn: 'G. Suresh (Agriculture Extension Officer)',
    officerTe: 'జి. సురేష్ (వ్యవసాయ విస్తరణ అధికారి)',
    officerUr: 'جی سریش',
  },
  {
    id: 'rbk_gudivada',
    nameEn: 'Rythu Bharosa Kendram (RBK) - Gudivada Delta Cluster',
    nameTe: 'రైతు భరోసా కేంద్రం (RBK) - గుడివాడ డెల్టా క్లస్టర్',
    nameUr: 'ریتھو بھروسہ کیندرا - گوڈیواڑہ کلسٹر',
    type: 'RBK',
    districtEn: 'Krishna',
    districtTe: 'కృష్ణా',
    districtUr: 'کرشنا',
    addressEn:
      'Eluru Road, near AMC Paddy Mandi, Gudivada, Krishna District, AP 521301',
    addressTe:
      'ఏలూరు రోడ్, ధాన్యం మార్కెట్ యార్డ్ సమీపంలో, గుడివాడ, కృష్ణా జిల్లా, ఆంధ్రప్రదేశ్ 521301',
    addressUr: 'ایلورو روڈ، گڈی واڑہ، ضلع کرشنا، آندھرا پردیش',
    latitude: 16.4412,
    longitude: 80.9984,
    contact: '+91 8674 241555',
    officerEn: 'P. Rajesh (Village Agriculture Assistant)',
    officerTe: 'పి. రాజేష్ (గ్రామ వ్యవసాయ సహాయకుడు)',
    officerUr: 'پی راجیش',
  },
];
