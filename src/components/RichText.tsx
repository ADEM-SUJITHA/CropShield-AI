import React from 'react';
import { LanguageKey } from '../data/translations';

interface RichTextProps {
  content: string;
  language: LanguageKey;
  textSize?: 'sm' | 'md' | 'lg' | 'xl';
  isUser?: boolean;
}

/**
 * Lightweight markdown renderer with high-contrast styling and regional
 * line-height / letter-spacing optimized for Telugu and Urdu on mobile screens.
 */
export default function RichText({
  content,
  language,
  textSize = 'md',
  isUser = false,
}: RichTextProps) {
  const isUr = language === 'ur';
  const isTe = language === 'te';
  const isSpecial = isTe || isUr;

  const baseClasses = isTe
    ? 'font-telugu tracking-[0.035em] leading-[1.95] text-start'
    : isUr
      ? 'font-sans tracking-[0.04em] leading-[1.95] text-start'
      : 'font-sans tracking-normal leading-relaxed text-start';

  const textColorClass = isUser ? 'text-white' : 'text-stone-800';

  let sizeClass = '';
  if (isSpecial) {
    switch (textSize) {
      case 'sm':
        sizeClass = 'text-[14px]';
        break;
      case 'md':
        sizeClass = 'text-[16px]';
        break;
      case 'lg':
        sizeClass = 'text-[18.5px] font-medium';
        break;
      case 'xl':
        sizeClass = 'text-[21.5px] font-semibold';
        break;
    }
  } else {
    switch (textSize) {
      case 'sm':
        sizeClass = 'text-[11.5px]';
        break;
      case 'md':
        sizeClass = 'text-xs md:text-sm';
        break;
      case 'lg':
        sizeClass = 'text-sm md:text-base';
        break;
      case 'xl':
        sizeClass = 'text-base md:text-lg';
        break;
    }
  }

  const lines = content.split('\n');

  const renderInlineStyles = (txt: string) => {
    if (!txt) return null;

    const regex = /(\*\*.*?\*\*|\[.*?\]\(.*?\)|`.*?`)/g;
    const parts = txt.split(regex);

    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong
            key={index}
            className={`font-black ${
              isUser
                ? 'text-white underline decoration-white/35 decoration-2'
                : 'text-crop-900 font-extrabold bg-crop-50 px-0.5 rounded'
            }`}
          >
            {part.slice(2, -2)}
          </strong>
        );
      }

      if (part.startsWith('[') && part.includes('](')) {
        const match = part.match(/^\[(.*?)\]\((.*?)\)$/);
        if (match) {
          const [, label, url] = match;
          return (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`underline font-bold transition-all ${
                isUser
                  ? 'text-white hover:text-stone-100 decoration-white/50'
                  : 'text-crop-700 hover:text-crop-900 decoration-crop-200'
              }`}
            >
              {label} 🔗
            </a>
          );
        }
      }

      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={index}
            className={`font-mono text-[0.85em] px-1.5 py-0.5 rounded border transition-colors ${
              isUser
                ? 'bg-crop-800/60 border-crop-550 text-white'
                : 'bg-stone-100 border-stone-200 text-crop-800'
            }`}
          >
            {part.slice(1, -1)}
          </code>
        );
      }

      return part;
    });
  };

  return (
    <div
      dir={isUr ? 'rtl' : 'ltr'}
      className={`space-y-3 ${baseClasses} ${sizeClass} ${textColorClass}`}
    >
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (trimmed === '') {
          return <div key={idx} className="h-1" />;
        }

        const headerMatch = line.match(/^(#{1,6})\s+(.*)$/);
        if (headerMatch) {
          const level = headerMatch[1].length;
          const text = headerMatch[2];

          let hClass = 'font-black tracking-tight my-2 block';
          if (level === 1) hClass += ' text-base md:text-lg border-b pb-1';
          else if (level === 2)
            hClass += ' text-sm md:text-base border-b pb-0.5';
          else hClass += ' text-xs md:text-sm';

          const headerColor = isUser
            ? 'text-white border-white/10'
            : 'text-crop-900 border-stone-200';

          return (
            <span key={idx} className={`${hClass} ${headerColor}`}>
              {renderInlineStyles(text)}
            </span>
          );
        }

        if (trimmed.startsWith('>')) {
          const text = trimmed.substring(1).trim();
          const quoteBg = isUser
            ? 'bg-crop-800/30 border-white/20'
            : 'bg-stone-50 border-crop-200';
          return (
            <blockquote
              key={idx}
              className={`border-s-4 ps-3 py-1 my-2 rounded-e-md ${quoteBg} italic`}
            >
              {renderInlineStyles(text)}
            </blockquote>
          );
        }

        if (
          trimmed.startsWith('-') ||
          trimmed.startsWith('*') ||
          trimmed.startsWith('•')
        ) {
          const cleanText = trimmed.replace(/^[-*•]\s+/, '').trim();
          const bulletColor = isUser ? 'text-white' : 'text-crop-600';
          return (
            <div key={idx} className="flex items-start gap-2.5 ps-1 my-1">
              <span
                className={`text-[1.1em] leading-none select-none font-black ${bulletColor}`}
              >
                •
              </span>
              <div className="flex-1 leading-inherit">
                {renderInlineStyles(cleanText)}
              </div>
            </div>
          );
        }

        const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
          const num = numberedMatch[1];
          const cleanText = numberedMatch[2];
          const numBg = isUser
            ? 'bg-crop-800 text-white border-crop-700'
            : 'bg-crop-50 text-crop-800 border-crop-200';
          return (
            <div key={idx} className="flex items-start gap-2.5 ps-1 my-1">
              <span
                className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border select-none shrink-0 mt-0.5 ${numBg}`}
              >
                {num}
              </span>
              <div className="flex-1 leading-inherit">
                {renderInlineStyles(cleanText)}
              </div>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-inherit whitespace-pre-wrap">
            {renderInlineStyles(line)}
          </p>
        );
      })}
    </div>
  );
}
