import { AlertCircle, Camera, Mic, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useRef } from 'react';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';
import { CHAT_TEXT } from './chatTranslations';

interface ChatInputBarProps {
  language: LanguageKey;
  input: string;
  image: string | null;
  isLoading: boolean;
  isListening: boolean;
  bannerMessage: string | null;
  onInputChange: (val: string) => void;
  onImageChange: (dataUrl: string | null) => void;
  onBanner: (msg: string | null) => void;
  onMicPress: () => void;
  onStopListening: () => void;
  onSend: () => void;
}

export default function ChatInputBar({
  language,
  input,
  image,
  isLoading,
  isListening,
  bannerMessage,
  onInputChange,
  onImageChange,
  onBanner,
  onMicPress,
  onStopListening,
  onSend,
}: ChatInputBarProps) {
  const t = TRANSLATIONS[language];
  const copy = CHAT_TEXT[language];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      onBanner(copy.imageTooLarge);
      setTimeout(() => onBanner(null), 4000);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onImageChange(reader.result as string);
      onBanner(null);
    };
    reader.readAsDataURL(file);
  };

  const removeAttachedImage = () => {
    onImageChange(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="p-4 border-t border-earth-100 bg-earth-50/60 space-y-3">
      {image && (
        <div className="flex items-center gap-3 bg-white p-2 rounded-lg border border-earth-100 text-xs text-stone-700 w-fit max-w-[280px]">
          <div className="w-10 h-10 rounded-md overflow-hidden border border-earth-100 shrink-0 bg-stone-50">
            <img
              src={image}
              alt="crop-attached-preview"
              className="object-cover w-full h-full"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="truncate flex-1">
            <p className="font-semibold text-stone-800 tracking-tight text-[11px]">
              {t.photoTip}
            </p>
            <button
              type="button"
              onClick={removeAttachedImage}
              className="text-[11px] text-rose-600 hover:underline font-bold mt-0.5 cursor-pointer"
            >
              {copy.removePhoto}
            </button>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {bannerMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-2.5 bg-crop-50 border border-crop-200 rounded-lg text-xs flex items-center gap-2 text-stone-800"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-crop-600" />
            <span className="font-medium">{bannerMessage}</span>
          </motion.div>
        )}

        {isListening && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-3 bg-crop-900 text-white rounded-lg text-xs flex items-center justify-between gap-4 border border-crop-900 font-medium"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              {t.listening}
            </span>
            <button
              type="button"
              onClick={onStopListening}
              className="text-[10px] uppercase font-mono px-3 py-1.5 min-h-[44px] tracking-wider text-crop-200 border border-crop-700 bg-crop-800 rounded hover:text-white cursor-pointer"
            >
              {copy.stopRecording}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          id="btn-voice-mic"
          type="button"
          onClick={onMicPress}
          className={`p-3 relative rounded-lg flex items-center justify-center transition-all border shrink-0 cursor-pointer min-h-[44px] min-w-[44px] ${
            isListening
              ? 'bg-rose-600 text-white border-rose-700 shadow-md scale-105'
              : 'bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-700'
          }`}
          title={t.speakBtn}
        >
          <Mic className="w-5 h-5" />
        </button>

        <button
          id="btn-upload-leaf-photo"
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-3 bg-stone-100 hover:bg-stone-200 border border-stone-200 rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer min-h-[44px] min-w-[44px]"
          title={t.photoTip}
        >
          <Camera className="w-5 h-5 text-stone-700" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handlePhotoSelect}
        />

        <input
          id="chat-text-input"
          type="text"
          className="flex-1 bg-white border border-earth-100 rounded-lg py-3 px-4 text-xs text-stone-900 font-sans focus:outline-none focus:ring-2 focus:ring-crop-600 focus:border-crop-700 shadow-2xs leading-relaxed min-h-[44px]"
          placeholder={t.typePlaceholder}
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSend();
          }}
          disabled={isLoading || isListening}
        />

        <button
          id="btn-send-message"
          type="button"
          onClick={onSend}
          disabled={isLoading || isListening || (!input.trim() && !image)}
          className="p-3 bg-crop-600 hover:bg-crop-700 active:bg-crop-800 disabled:bg-stone-100 disabled:text-stone-400 text-white rounded-lg transition-all shadow-sm shrink-0 font-bold border-b-2 border-crop-800 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          title={t.send}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
