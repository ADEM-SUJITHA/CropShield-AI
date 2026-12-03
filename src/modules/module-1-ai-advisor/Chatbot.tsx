import { RefreshCw, Trash2, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';
import { Message } from '../../types';
import { useSpeechSynthesis } from '../../utils/useSpeechSynthesis';
import ChatInputBar from './ChatInputBar';
import ChatMessageBubble from './ChatMessageBubble';
import ChatSidebar from './ChatSidebar';
import { CHAT_TEXT, createWelcomeMessage } from './chatTranslations';

interface ChatbotProps {
  language: LanguageKey;
  quizAnswers: Record<string, boolean> | null;
  selectedDistrict: string;
}

export default function Chatbot({
  language,
  quizAnswers,
  selectedDistrict,
}: ChatbotProps) {
  const t = TRANSLATIONS[language];
  const copy = CHAT_TEXT[language];
  const { speak, stop: stopSpeech } = useSpeechSynthesis(language);

  const [messages, setMessages] = useState<Message[]>(() => [
    createWelcomeMessage(language),
  ]);
  const [input, setInput] = useState<string>('');
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSoundOn, setIsSoundOn] = useState<boolean>(true);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [textSize, setTextSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loadedDocsCount, setLoadedDocsCount] = useState<number>(2);

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Sync initial welcome message if the user changes language before chatting
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [createWelcomeMessage(language)];
      }
      return prev;
    });
  }, [language]);

  useEffect(() => {
    fetch('/api/documents')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setLoadedDocsCount(data.length);
        }
      })
      .catch((err) =>
        console.error('Error fetching docs count for sidebar:', err)
      );
  }, []);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      recognitionRef.current = null;
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang =
      language === 'te' ? 'te-IN' : language === 'ur' ? 'ur-IN' : 'en-IN';

    rec.onstart = () => {
      setIsListening(true);
      setBannerMessage(null);
    };
    rec.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) setInput(transcript);
    };
    rec.onerror = (event: any) => {
      console.error('Speech recognition error', event);
      setBannerMessage(copy.speechFailed);
      setIsListening(false);
      setTimeout(() => setBannerMessage(null), 4000);
    };
    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;

    return () => {
      try {
        rec.abort();
      } catch {
        // ignore if already stopped
      }
      recognitionRef.current = null;
      setIsListening(false);
    };
  }, [language, copy.speechFailed]);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleSound = () => {
    const nextSound = !isSoundOn;
    setIsSoundOn(nextSound);
    if (!nextSound) {
      stopSpeech();
    }
    setBannerMessage(t.voiceMuteAlert);
    setTimeout(() => setBannerMessage(null), 3000);
  };

  const handleMicPress = () => {
    if (!recognitionRef.current) {
      setBannerMessage(copy.speechUnsupported);
      setTimeout(() => setBannerMessage(null), 3000);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSendMessage = async (customText?: string) => {
    const finalContent = customText ?? input;
    if (!finalContent.trim() && !image) return;

    setInput('');
    const attachedImage = image;
    setImage(null);

    const userMessage: Message = {
      id: `m_${Date.now()}`,
      role: 'user',
      content: finalContent,
      language,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      image: attachedImage || undefined,
    };

    const messageHistory = [...messages, userMessage];
    setMessages(messageHistory);
    setIsLoading(true);
    setBannerMessage(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messageHistory,
          quizAnswers: quizAnswers || undefined,
          locationInfo: selectedDistrict
            ? { district: selectedDistrict }
            : undefined,
          language,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(
          errData.error ||
            'Server returned an error answering your advice request.'
        );
      }

      const data = await res.json();

      const assistantMessage: Message = {
        id: `m_${Date.now() + 1}`,
        role: 'assistant',
        content: data.reply,
        language,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (isSoundOn) {
        speak(data.reply, { language, maxLength: 350 });
      }
    } catch (err: any) {
      console.error(err);
      setBannerMessage(
        err.message || 'Connecting to backend agri-server failed.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearChatLogs = () => {
    setMessages([createWelcomeMessage(language)]);
    stopSpeech();
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-transparent h-full min-h-[580px]"
      id="chatbot-component"
    >
      <ChatSidebar
        language={language}
        selectedDistrict={selectedDistrict}
        quizAnswers={quizAnswers}
        isSoundOn={isSoundOn}
        loadedDocsCount={loadedDocsCount}
        onPresetClick={(text) => handleSendMessage(text)}
      />

      <div className="lg:col-span-9 flex flex-col justify-between bg-white rounded-xl border border-earth-100 overflow-hidden shadow-xs h-full min-h-[540px]">
        {/* Header Controls */}
        <div className="px-5 py-4 border-b border-earth-100 bg-earth-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-crop-510 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-crop-600" />
            </span>
            <div>
              <h2 className="text-sm font-display font-medium text-crop-900">
                {t.chatTab}
              </h2>
              <p className="text-[10px] text-stone-600 font-mono">
                AI Engine: Gemini 2.5 Flash • AP Advisory
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearChatLogs}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center hover:bg-stone-100 rounded-lg text-stone-600 hover:text-stone-900 transition-colors cursor-pointer"
              title="Clear conversation logs"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleSound}
              className={`p-2 min-h-[44px] min-w-[44px] rounded-lg border transition-all flex items-center justify-center cursor-pointer ${
                isSoundOn
                  ? 'bg-crop-50 border-crop-200 text-crop-700 hover:bg-crop-100'
                  : 'bg-stone-100 border-stone-200 text-stone-600 hover:bg-stone-200'
              }`}
              title={isSoundOn ? t.audioOn : t.audioOff}
            >
              {isSoundOn ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Typography & Accessibility Settings */}
        <div className="px-5 py-2.5 bg-stone-50 border-b border-earth-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-medium text-stone-700 uppercase tracking-wider flex items-center gap-1 shrink-0">
              <span>🌾</span>
              <span>{copy.textSizeLabel}:</span>
            </span>
            <div className="inline-flex rounded-md p-0.5 bg-stone-200 border border-stone-300">
              {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setTextSize(sz)}
                  className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase transition-all tracking-wider cursor-pointer min-h-[44px] flex items-center justify-center ${
                    textSize === sz
                      ? 'bg-crop-600 text-white shadow-2xs font-extrabold'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-300/40'
                  }`}
                >
                  {copy.sizes[sz]}
                </button>
              ))}
            </div>
          </div>

          <span className="text-[11px] text-crop-900 font-sans font-medium px-2.5 py-1 rounded-md bg-crop-50 border border-crop-200 leading-normal">
            💡 {copy.clarityTip}
          </span>
        </div>

        {/* Chat Log */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4 max-h-[380px] custom-scrollbar bg-earth-50/40">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <ChatMessageBubble
                key={msg.id}
                message={msg}
                textSize={textSize}
                copiedId={copiedId}
                onSpeak={(text, lang) =>
                  speak(text, { language: lang, maxLength: 350 })
                }
                onCopy={handleCopyText}
              />
            ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start w-full"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-crop-50 border border-crop-200 text-crop-600 shrink-0">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-white text-stone-600 text-xs font-mono py-3 px-5 rounded-lg rounded-ts-none border border-earth-100 animate-pulse text-start">
                    {copy.thinking}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={chatBottomRef} />
        </div>

        <ChatInputBar
          language={language}
          input={input}
          image={image}
          isLoading={isLoading}
          isListening={isListening}
          bannerMessage={bannerMessage}
          onInputChange={setInput}
          onImageChange={setImage}
          onBanner={setBannerMessage}
          onMicPress={handleMicPress}
          onStopListening={() => recognitionRef.current?.stop()}
          onSend={() => handleSendMessage()}
        />
      </div>
    </div>
  );
}
