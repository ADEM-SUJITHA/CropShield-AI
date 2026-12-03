import { useCallback, useEffect, useState } from 'react';
import { LanguageKey } from '../data/translations';

interface SpeakOptions {
  language?: LanguageKey;
  maxLength?: number;
  rate?: number;
}

const LOCALE_MAP: Record<LanguageKey, string> = {
  te: 'te-IN',
  ur: 'ur-IN',
  en: 'en-IN',
};

/**
 * Shared Speakout hook following Rythu Sethu's Webkit/Chrome TTS lock guard:
 * cancels active synthesis, waits 50ms for buffer clear, and selects regional voices.
 */
export function useSpeechSynthesis(defaultLanguage: LanguageKey) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (rawText: string, options: SpeakOptions = {}) => {
      if (typeof window === 'undefined' || !window.speechSynthesis) return;
      if (!rawText.trim()) return;

      const targetLang = options.language ?? defaultLanguage;
      const maxLength = options.maxLength ?? 600;
      const rate = options.rate ?? 0.95;

      window.speechSynthesis.cancel();
      setIsSpeaking(true);

      setTimeout(() => {
        if (typeof window === 'undefined' || !window.speechSynthesis) return;

        const cleanText = rawText
          .replace(/[*#_~`[\]()]/g, ' ')
          .replace(/&nbsp;/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .substring(0, maxLength);

        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = LOCALE_MAP[targetLang];
        utterance.rate = rate;

        if (window.speechSynthesis.getVoices) {
          const voices = window.speechSynthesis.getVoices();
          const matchedVoice =
            voices.find((v) =>
              v.lang.toLowerCase().startsWith(targetLang.toLowerCase())
            ) ||
            voices.find(
              (v) =>
                v.lang.toLowerCase() === LOCALE_MAP[targetLang].toLowerCase()
            );
          if (matchedVoice) {
            utterance.voice = matchedVoice;
          }
        }

        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.resume();
        window.speechSynthesis.speak(utterance);
      }, 50);
    },
    [defaultLanguage]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return { isSpeaking, speak, stop };
}
