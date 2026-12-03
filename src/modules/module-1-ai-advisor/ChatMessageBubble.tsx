import { Check, Copy, Sparkles, User, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import RichText from '../../components/RichText';
import { LanguageKey } from '../../data/translations';
import { Message } from '../../types';

interface ChatMessageBubbleProps {
  message: Message;
  textSize: 'sm' | 'md' | 'lg' | 'xl';
  copiedId: string | null;
  onSpeak: (text: string, lang: LanguageKey) => void;
  onCopy: (text: string, id: string) => void;
}

const LANGUAGE_NAMES: Record<LanguageKey, string> = {
  te: 'Telugu',
  ur: 'Urdu',
  en: 'English',
};

export default function ChatMessageBubble({
  message,
  textSize,
  copiedId,
  onSpeak,
  onCopy,
}: ChatMessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} w-full`}
    >
      <div
        className={`flex items-start gap-2.5 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      >
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center border text-xs shrink-0 ${
            isUser
              ? 'bg-crop-900 border-crop-900 text-white'
              : 'bg-crop-600 border-crop-800 text-white'
          }`}
        >
          {isUser ? (
            <User className="w-4 h-4" />
          ) : (
            <Sparkles className="w-4 h-4 animate-pulse" />
          )}
        </div>

        <div className="space-y-1.5 flex-1 max-w-[88%]">
          <div
            className={`p-4 rounded-xl relative group/bubble transition-all ${
              isUser
                ? 'bg-crop-600 text-white rounded-te-none text-end shadow-xs'
                : 'bg-white text-stone-800 border border-earth-100 rounded-ts-none pe-10 text-start shadow-2xs hover:border-crop-200'
            }`}
          >
            {!isUser && (
              <div className="flex items-center gap-1.5 mb-2 sm:mb-0 sm:absolute sm:end-2 sm:top-2 opacity-100 sm:opacity-0 group-hover/bubble:opacity-100 transition-all">
                <button
                  type="button"
                  onClick={() => onSpeak(message.content, message.language)}
                  className="p-1.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 hover:text-emerald-900 transition-all cursor-pointer shadow-2xs"
                  title="Speak advice aloud"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onCopy(message.content, message.id)}
                  className="p-1.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-600 hover:text-crop-800 transition-all cursor-pointer shadow-2xs"
                  title="Copy advice text"
                >
                  {copiedId === message.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}

            {message.image && (
              <div className="mb-3 rounded-lg overflow-hidden border border-earth-100 bg-stone-100 max-w-sm">
                <img
                  src={message.image}
                  alt="Crop leaves diagnostics thumbnail"
                  className="object-cover w-full max-h-48"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <RichText
              content={message.content}
              language={message.language}
              textSize={textSize}
              isUser={isUser}
            />
          </div>

          <div
            className={`text-[10px] font-mono text-stone-500 uppercase px-2 flex gap-2 items-center ${isUser ? 'justify-end' : 'justify-start'}`}
          >
            <span>{message.timestamp}</span>
            <span>•</span>
            <span>{LANGUAGE_NAMES[message.language]}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
