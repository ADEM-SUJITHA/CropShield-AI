import { MapPin, Navigation, Phone, User } from 'lucide-react';
import React from 'react';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';
import { Center } from '../../types';

interface CenterDetailPanelProps {
  center: Center | null;
  language: LanguageKey;
  pSpacingClass: string;
}

const PANEL_COPY: Record<
  LanguageKey,
  {
    badge: string;
    stationSuffix: string;
    helplineLabel: string;
    coordsLabel: string;
    emptyText: string;
  }
> = {
  en: {
    badge: 'Interactive Coordinator',
    stationSuffix: 'STATION',
    helplineLabel: 'Helpline',
    coordsLabel: 'Coords:',
    emptyText: 'Select a center to see location details',
  },
  te: {
    badge: 'కేంద్ర సమన్వయ వివరాలు',
    stationSuffix: 'కేంద్రం',
    helplineLabel: 'హెల్ప్‌లైన్',
    coordsLabel: 'కోఆర్డినేట్స్:',
    emptyText: 'వివరాలు చూడటానికి ఒక కేంద్రాన్ని ఎంచుకోండి',
  },
  ur: {
    badge: 'مرکز کوآرڈینیٹر تفصیلات',
    stationSuffix: 'اسٹیشن',
    helplineLabel: 'ہیلپ لائن',
    coordsLabel: 'نقاط:',
    emptyText: 'تفصیلات دیکھنے کے لیے کسی مرکز کا انتخاب کریں',
  },
};

export default function CenterDetailPanel({
  center,
  language,
  pSpacingClass,
}: CenterDetailPanelProps) {
  const t = TRANSLATIONS[language];
  const copy = PANEL_COPY[language];

  const centerName = center
    ? language === 'te'
      ? center.nameTe
      : language === 'ur'
        ? center.nameUr
        : center.nameEn
    : '';
  const centerAddress = center
    ? language === 'te'
      ? center.addressTe
      : language === 'ur'
        ? center.addressUr
        : center.addressEn
    : '';
  const centerOfficer = center
    ? language === 'te'
      ? center.officerTe
      : language === 'ur'
        ? center.officerUr
        : center.officerEn
    : '';

  return (
    <div className="lg:col-span-4 space-y-6">
      <div className="bg-crop-900 text-white rounded-xl p-6 shadow-md border border-crop-900 relative overflow-hidden h-full flex flex-col justify-between min-h-[480px]">
        <div className="relative z-10 space-y-5">
          <span className="text-[10px] font-mono tracking-widest text-crop-200 uppercase bg-crop-800/60 px-3 py-1 rounded-full border border-crop-700/40 inline-block">
            🗺️ {copy.badge}
          </span>

          {center ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-mono font-medium text-crop-200 tracking-wider uppercase mb-1">
                  {center.type} {copy.stationSuffix}
                </h3>
                <h2 className="text-xl font-display font-medium text-white tracking-tight leading-snug">
                  {centerName}
                </h2>
              </div>

              <div className="p-3.5 rounded-lg bg-crop-800/40 text-xs border border-white/10 space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 text-crop-200" />
                  <div>
                    <p className="font-semibold text-white">{t.address}</p>
                    <p
                      className={`text-stone-200 text-[11px] mt-0.5 ${pSpacingClass}`}
                    >
                      {centerAddress}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-crop-200 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-crop-200 uppercase tracking-wide">
                      {t.officer}
                    </p>
                    <p className="text-sm font-sans text-white">
                      {centerOfficer}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-crop-200 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-crop-200 uppercase tracking-wide">
                      {copy.helplineLabel}
                    </p>
                    <p className="text-sm font-mono text-white">
                      {center.contact}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-crop-800/40 p-2.5 rounded-lg border border-white/10 text-[11px] font-mono text-stone-200">
                  <span className="text-stone-300">{copy.coordsLabel}</span>
                  <span>Lat: {center.latitude.toFixed(4)}</span>
                  <span className="text-crop-200">|</span>
                  <span>Lng: {center.longitude.toFixed(4)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-40 flex items-center justify-center text-center text-stone-300 text-xs">
              {copy.emptyText}
            </div>
          )}
        </div>

        {center && (
          <div className="relative z-10 grid grid-cols-2 gap-3 pt-6 mt-6 border-t border-crop-800">
            <a
              href={`tel:${center.contact}`}
              className="flex items-center justify-center gap-2 bg-crop-510 hover:bg-crop-510/90 text-crop-900 py-3 px-4 rounded-lg text-xs font-sans font-bold transition-all text-center cursor-pointer min-h-[44px]"
            >
              <Phone className="w-4 h-4" />
              {t.contactFarmer}
            </a>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${center.latitude},${center.longitude}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-crop-800 hover:bg-crop-700 text-white py-3 px-4 rounded-lg text-xs font-sans font-bold transition-all text-center border border-white/15 cursor-pointer min-h-[44px]"
            >
              <Navigation className="w-4 h-4 text-crop-200" />
              {t.getDirections}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
