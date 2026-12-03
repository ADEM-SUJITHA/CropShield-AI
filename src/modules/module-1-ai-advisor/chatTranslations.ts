import { LanguageKey } from '../../data/translations';
import { Message } from '../../types';

export const CHAT_TEXT: Record<
  LanguageKey,
  {
    welcome: string;
    textSizeLabel: string;
    clarityTip: string;
    thinking: string;
    removePhoto: string;
    stopRecording: string;
    sizes: Record<'sm' | 'md' | 'lg' | 'xl', string>;
    speechUnsupported: string;
    speechFailed: string;
    imageTooLarge: string;
  }
> = {
  en: {
    welcome:
      'Namaste! I am Rythu Sethu, your personal agri-expert chatbot. Ask me crop issues, Andhra Pradesh schemes (like Annadata Sukhibhava or Free Crop Insurance), or attach crop leaf photos for analysis!',
    textSizeLabel: 'Text Size',
    clarityTip: 'Optimized for senior farmer reading clarity',
    thinking: 'Rythu Sethu is formulating crop plan & subsidy advice...',
    removePhoto: 'Remove Photo',
    stopRecording: 'Stop Recording',
    sizes: { sm: 'S', md: 'M', lg: 'L', xl: 'XL' },
    speechUnsupported:
      'Speech recognition is not supported on this browser. Please type your query.',
    speechFailed:
      'Speech input could not be processed. Please check mic permissions or type manually.',
    imageTooLarge:
      'Photo size exceeds 10MB limit. Please select a compressed image file.',
  },
  te: {
    welcome:
      'నమస్తే రైతు సోదరులకు! నేను మీ రైతు సేతు వ్యవసాయ సలహాదారును. మీ పంటల సమస్యలు, ఆంధ్రప్రదేశ్ పథకాలైన అన్నదాత సుఖీభవ లేదా ఉచిత పంటల బీమా గురించి అడగండి లేదా తెగుళ్ళు గుర్తించడానికి ఆకుల ఫోటోలను పంపించండి!',
    textSizeLabel: 'అక్షరాల సైజు',
    clarityTip: 'తెలుగు అక్షరాలు స్పష్టంగా చదవడానికి సహాయపడుతుంది',
    thinking: 'రైతు సేతు పంట సలహా & పథకాల సమాచారం సిద్ధం చేస్తోంది...',
    removePhoto: 'ఫోటో తొలగించు',
    stopRecording: 'రికార్డింగ్ ఆపు',
    sizes: { sm: 'చిన్నది', md: 'సాధారణ', lg: 'పెద్దది', xl: 'అతి పెద్దది' },
    speechUnsupported:
      'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. దయచేసి టైప్ చేయండి.',
    speechFailed:
      'వాయిస్ గుర్తింపులో లోపం జరిగింది. మైక్రోఫోన్ అనుమతి తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.',
    imageTooLarge:
      'ఫోటో పరిమాణం 10MB కంటే ఎక్కువగా ఉంది. దయచేసి చిన్న ఫోటోను ఎంచుకోండి.',
  },
  ur: {
    welcome:
      'نمستے! زرعی ماہر چیٹ بوٹ ریتھو سیتھو میں خوش آمدید۔ مجھ سے اپنی فصلوں، کھادوں، آندھرا پردیش حکومت کی اسکیموں جیسے ان داتا سکھی بھوا یا مفت فصل انشورنس کے بارے میں کچھ بھی پوچھیں یا پتے کی تصویر بھیجیں۔',
    textSizeLabel: 'حروف کا سائز',
    clarityTip: 'اردو پڑھنے میں آسان رہنمائی',
    thinking: 'ریتھو سیتھو فصل اور اسکیم کا مشورہ تیار کر رہا ہے...',
    removePhoto: 'تصویر ہٹائیں',
    stopRecording: 'ریکارڈنگ بند کریں',
    sizes: { sm: 'چھوٹا', md: 'درمیانہ', lg: 'بڑا', xl: 'بہت بڑا' },
    speechUnsupported:
      'اس براؤزر میں آواز کی شناخت دستیاب نہیں ہے۔ براہ کرم اپنا سوال ٹائپ کریں۔',
    speechFailed:
      'آواز کی شناخت میں مسئلہ پیش آیا۔ براہ کرم مائیکروفون کی اجازت چیک کریں۔',
    imageTooLarge:
      'تصویر کا سائز 10MB سے زیادہ ہے۔ براہ کرم چھوٹی تصویر منتخب کریں۔',
  },
};

export function createWelcomeMessage(lang: LanguageKey): Message {
  return {
    id: 'welcome',
    role: 'assistant',
    content: CHAT_TEXT[lang].welcome,
    language: lang,
    timestamp: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}
