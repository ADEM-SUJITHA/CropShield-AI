import {
  Building2,
  Landmark,
  MapPin,
  Navigation,
  Phone,
  Search,
  User,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useMemo, useState } from 'react';
import { AP_DISTRICTS_EN, CENTERS } from '../../data/staticData';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';
import { Center } from '../../types';
import CenterDetailPanel from './CenterDetailPanel';

interface CenterFinderProps {
  language: LanguageKey;
}

const FINDER_COPY: Record<
  LanguageKey,
  {
    gpsTitle: string;
    gpsDesc: string;
    locating: string;
    updateLoc: string;
    useLoc: string;
    searchPlaceholder: string;
    matchesLabel: (count: number) => string;
    sortedByGps: string;
    clearFilters: string;
    contactsLink: string;
    geoUnsupported: string;
    geoFailed: string;
  }
> = {
  en: {
    gpsTitle: 'Find closest Rythu Bharosa Kendram (RBK) via GPS',
    gpsDesc:
      'Sorts centers dynamically in ascending order based on distance in kilometers from your coordinates.',
    locating: 'Locating...',
    updateLoc: 'Update Location 🔄',
    useLoc: 'Use My Location',
    searchPlaceholder: 'Search center, town, district...',
    matchesLabel: (count) => `Matches Found: ${count} Centers`,
    sortedByGps: '• Sorted by Shortest GPS Distance',
    clearFilters: 'Clear Filters & GPS',
    contactsLink: 'Contacts',
    geoUnsupported: 'Geolocation is not supported by your browser.',
    geoFailed: 'Unable to retrieve your location. Please check GPS permission.',
  },
  te: {
    gpsTitle: 'జీపీఎస్ ద్వారా సమీప రైతు భరోసా కేంద్రాన్ని (RBK) కనుగొనండి',
    gpsDesc:
      'మీ మొబైల్ జీపీఎస్ లోకేషన్ ఆధారంగా సమీప కేంద్రాలు కిలోమీటర్ల దూరం క్రమంలో చూపబడతాయి.',
    locating: 'గుర్తిస్తోంది...',
    updateLoc: 'స్థానం అప్‌డేట్ 🔄',
    useLoc: 'నా స్థానాన్ని ఉపయోగించండి',
    searchPlaceholder: 'కేంద్రం, గ్రామం లేదా జిల్లా పేరు...',
    matchesLabel: (count) => `లభించిన కేంద్రాలు: ${count}`,
    sortedByGps: '• జీపీఎస్ దూరం ప్రకారం',
    clearFilters: 'ఫిల్టర్లు తొలగించు',
    contactsLink: 'సంప్రదించండి',
    geoUnsupported: 'మీ బ్రౌజర్ జియోలొకేషన్‌కు మద్దతు ఇవ్వడం లేదు.',
    geoFailed:
      'స్థానాన్ని పొందడం సాధ్యం కాలేదు. దయచేసి GPS అనుమతిని తనిఖీ చేయండి.',
  },
  ur: {
    gpsTitle: 'جی پی ایس کے ذریعے قریب ترین ریتھو بھروسہ کیندرا تلاش کریں',
    gpsDesc:
      'آپ کے فون کے جی پی ایس مقام کی بنیاد پر قریبی مراکز خود کار طریقے سے دوری کے حساب سے ترتیب دیئے جائیں گے۔',
    locating: 'مقام تلاش ہو رہا ہے...',
    updateLoc: 'اپ ڈیٹ مقام 🔄',
    useLoc: 'میرا مقام استعمال کریں',
    searchPlaceholder: 'مرکز، قصبہ یا ضلع تلاش کریں...',
    matchesLabel: (count) => `دستیاب مراکز: ${count}`,
    sortedByGps: '• جی پی ایس دوری کے مطابق',
    clearFilters: 'فلٹرز صاف کریں',
    contactsLink: 'رابطہ',
    geoUnsupported: 'آپ کا براؤزر جغرافیائی پوزیشن کی حمایت نہیں کرتا ہے۔',
    geoFailed: 'مقام تلاش کرنے میں ناکامی۔ براہ کرم مقام کی اجازت چیک کریں۔',
  },
};

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function CenterFinder({ language }: CenterFinderProps) {
  const t = TRANSLATIONS[language];
  const copy = FINDER_COPY[language];

  const pSpacingClass =
    language === 'te'
      ? 'leading-[1.95] tracking-[0.035em]'
      : language === 'ur'
        ? 'leading-[1.95] tracking-[0.04em]'
        : 'leading-relaxed';

  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCenter, setActiveCenter] = useState<Center | null>(CENTERS[0]);

  const [userLocation, setUserLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [locationLoading, setLocationLoading] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError(copy.geoUnsupported);
      return;
    }

    setLocationLoading(true);
    setLocationError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationLoading(false);
      },
      (error) => {
        console.error('Error getting location:', error);
        setLocationLoading(false);
        setLocationError(copy.geoFailed);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const filteredCenters = useMemo(() => {
    const withDist = CENTERS.map((c) => ({
      ...c,
      distanceKm: userLocation
        ? calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            c.latitude,
            c.longitude
          )
        : null,
    }));

    const q = searchQuery.toLowerCase();
    const filtered = withDist.filter((c) => {
      const matchDistrict = selectedDistrict
        ? c.districtEn === selectedDistrict
        : true;
      const matchType = selectedType === 'all' ? true : c.type === selectedType;
      const textToSearch =
        `${c.nameEn} ${c.nameTe} ${c.nameUr} ${c.districtEn} ${c.addressEn} ${c.officerEn}`.toLowerCase();
      return matchDistrict && matchType && textToSearch.includes(q);
    });

    if (userLocation) {
      filtered.sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
    }

    return filtered;
  }, [selectedDistrict, selectedType, searchQuery, userLocation]);

  useEffect(() => {
    if (userLocation && filteredCenters.length > 0) {
      if (
        !activeCenter ||
        !filteredCenters.some((c) => c.id === activeCenter.id)
      ) {
        setActiveCenter(filteredCenters[0]);
      }
    }
  }, [userLocation, filteredCenters, activeCenter]);

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-transparent"
      id="center-finder-root"
    >
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-5 rounded-xl shadow-xs border border-earth-100">
          <h2 className="text-xl font-display font-bold text-crop-900 tracking-tight mb-2 flex items-center gap-2">
            <Landmark className="w-5 h-5 text-crop-600" />
            {t.nearestTitle}
          </h2>
          <p className={`text-xs text-stone-700 mb-4 ${pSpacingClass}`}>
            {t.nearestDesc}
          </p>

          <div className="mb-5 p-4 rounded-xl bg-emerald-50/70 border border-crop-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1 text-start">
              <h3 className="text-xs font-bold text-crop-900 flex items-center gap-1.5 font-sans">
                <MapPin className="w-4 h-4 text-emerald-700" />
                {copy.gpsTitle}
              </h3>
              <p
                className={`text-[11px] text-stone-700 font-sans ${pSpacingClass}`}
              >
                {copy.gpsDesc}
              </p>
              {userLocation && (
                <div className="text-[10px] font-mono text-emerald-900 font-bold bg-white px-2 py-0.5 rounded border border-emerald-200 inline-block mt-1">
                  📍 Lat: {userLocation.latitude.toFixed(4)}, Lng:{' '}
                  {userLocation.longitude.toFixed(4)}
                </div>
              )}
              {locationError && (
                <p className="text-[11px] font-semibold text-rose-700 mt-1">
                  ⚠️ {locationError}
                </p>
              )}
            </div>

            <button
              id="gps-sort-btn"
              type="button"
              onClick={handleGetLocation}
              disabled={locationLoading}
              className={`w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shadow-2xs cursor-pointer border min-h-[44px] ${
                userLocation
                  ? 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-800'
                  : 'bg-crop-600 hover:bg-crop-700 text-white border-crop-700'
              }`}
            >
              <Navigation
                className={`w-3.5 h-3.5 ${locationLoading ? 'animate-spin' : ''}`}
              />
              {locationLoading
                ? copy.locating
                : userLocation
                  ? copy.updateLoc
                  : copy.useLoc}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="relative">
              <span className="absolute inset-y-0 start-0 flex items-center ps-3">
                <Search className="w-4 h-4 text-stone-500" />
              </span>
              <input
                id="search-input"
                type="text"
                className="w-full bg-stone-50 border border-crop-200 rounded-lg py-2.5 ps-9 pe-4 min-h-[44px] text-xs font-sans text-stone-900 focus:outline-none focus:ring-2 focus:ring-crop-600 placeholder-stone-500"
                placeholder={copy.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              id="district-filter"
              value={selectedDistrict}
              onChange={(e) => {
                setSelectedDistrict(e.target.value);
                const matches = CENTERS.filter(
                  (c) => !e.target.value || c.districtEn === e.target.value
                );
                if (matches.length > 0) setActiveCenter(matches[0]);
              }}
              className="w-full bg-stone-50 border border-crop-200 rounded-lg py-2.5 px-3 min-h-[44px] text-xs font-sans text-stone-900 focus:outline-none focus:ring-2 focus:ring-crop-600"
            >
              <option value="">
                {t.filterDistrict} ({AP_DISTRICTS_EN.length})
              </option>
              {AP_DISTRICTS_EN.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>

            <select
              id="type-filter"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-stone-50 border border-crop-200 rounded-lg py-2.5 px-3 min-h-[44px] text-xs font-sans text-stone-900 focus:outline-none focus:ring-2 focus:ring-crop-600"
            >
              <option value="all">{t.typeAll}</option>
              <option value="KVK">{t.kvkOnly}</option>
              <option value="RBK">{t.vedikaOnly}</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <span className="text-[11px] font-mono font-medium text-stone-600 uppercase tracking-wider">
              {copy.matchesLabel(filteredCenters.length)}{' '}
              {userLocation ? copy.sortedByGps : ''}
            </span>
            {(selectedDistrict ||
              searchQuery ||
              selectedType !== 'all' ||
              userLocation) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDistrict('');
                  setSelectedType('all');
                  setSearchQuery('');
                  setUserLocation(null);
                  setLocationError(null);
                }}
                className="text-[11px] font-sans text-crop-700 hover:underline font-semibold cursor-pointer min-h-[44px] px-2"
              >
                {copy.clearFilters}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto custom-scrollbar pe-1">
            <AnimatePresence mode="popLayout">
              {filteredCenters.map((center, index) => {
                const isActive = activeCenter?.id === center.id;
                return (
                  <motion.div
                    key={center.id}
                    layoutId={`center-card-${center.id}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.25,
                      delay: Math.min(index * 0.05, 0.3),
                    }}
                    id={`center-${center.id}`}
                    onClick={() => setActiveCenter(center)}
                    className={`p-4 rounded-xl border text-start cursor-pointer transition-all duration-200 ${
                      isActive
                        ? 'bg-crop-50 border-crop-600 shadow-xs'
                        : 'bg-white hover:bg-stone-50 border-earth-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-stone-100 text-stone-800 text-[10px] font-mono font-medium uppercase tracking-wider mb-2 border border-stone-200">
                        {center.type === 'KVK' ? (
                          <Building2 className="w-3 h-3 text-crop-700" />
                        ) : (
                          <Landmark className="w-3 h-3 text-crop-700" />
                        )}
                        {center.type}
                      </div>

                      {center.distanceKm !== null && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-950 text-[10px] font-mono font-black border border-emerald-300 shrink-0">
                          📍 {center.distanceKm.toFixed(1)} km
                        </span>
                      )}

                      <span className="text-[11px] font-sans font-semibold text-crop-800">
                        {language === 'te'
                          ? center.districtTe
                          : language === 'ur'
                            ? center.districtUr
                            : center.districtEn}
                      </span>
                    </div>

                    <h3 className="text-sm font-display font-medium text-stone-900 leading-tight mb-2 line-clamp-1">
                      {language === 'te'
                        ? center.nameTe
                        : language === 'ur'
                          ? center.nameUr
                          : center.nameEn}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-stone-600 mb-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-stone-500" />
                      <span
                        className={`truncate text-[11px] text-stone-600 ${pSpacingClass}`}
                      >
                        {language === 'te'
                          ? center.addressTe
                          : language === 'ur'
                            ? center.addressUr
                            : center.addressEn}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-dashed border-stone-200 flex items-center justify-between text-xs font-sans text-stone-700 font-medium">
                      <div className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-stone-500" />
                        <span className="text-[11px] text-stone-700 truncate max-w-[125px]">
                          {language === 'te'
                            ? center.officerTe
                            : language === 'ur'
                              ? center.officerUr
                              : center.officerEn}
                        </span>
                      </div>
                      <span className="text-[10px] text-crop-700 font-mono flex items-center gap-0.5">
                        <Phone className="w-3 h-3 text-crop-600" />{' '}
                        {copy.contactsLink} &gt;
                      </span>
                    </div>
                  </motion.div>
                );
              })}

              {filteredCenters.length === 0 && (
                <div className="col-span-full py-12 text-center bg-white border border-earth-100 rounded-xl p-6">
                  <span className="inline-block text-stone-500 text-4xl mb-2">
                    🌾
                  </span>
                  <p
                    className={`text-xs font-sans text-stone-700 font-medium ${pSpacingClass}`}
                  >
                    {t.noCentersFound}
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <CenterDetailPanel
        center={activeCenter}
        language={language}
        pSpacingClass={pSpacingClass}
      />
    </div>
  );
}
