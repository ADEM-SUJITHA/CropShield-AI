import { Trash2, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useRef, useState } from 'react';
import { SoilCopy, SoilValues } from './soilTranslations';

interface SoilCardUploaderProps {
  cur: SoilCopy;
  soilValues: SoilValues;
  selectedFile: File | null;
  imagePreview: string | null;
  pSpacingClass: string;
  onValuesChange: React.Dispatch<React.SetStateAction<SoilValues>>;
  onFileSelected: (file: File, dataUrl: string) => void;
  onRemoveImage: () => void;
}

export default function SoilCardUploader({
  cur,
  soilValues,
  selectedFile,
  imagePreview,
  pSpacingClass,
  onValuesChange,
  onFileSelected,
  onRemoveImage,
}: SoilCardUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const readImageFile = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      onFileSelected(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const cropOptions: Array<SoilValues['crop']> = [
    'paddy',
    'cotton',
    'chilli',
    'maize',
  ];

  return (
    <motion.div
      key="image-upload-block"
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      className="space-y-4"
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-stone-700">
            {cur.cropSelect}
          </label>
          <select
            value={soilValues.crop}
            onChange={(e) =>
              onValuesChange((prev) => ({
                ...prev,
                crop: e.target.value as SoilValues['crop'],
              }))
            }
            className="w-full px-2 py-2 border border-stone-200 rounded-lg text-xs font-bold text-stone-900 bg-white min-h-[44px]"
          >
            {cropOptions.map((cropId) => (
              <option key={cropId} value={cropId}>
                {cur.crops[cropId]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-stone-700">
            {cur.acresLabel}
          </label>
          <input
            type="number"
            min={1}
            max={50}
            value={soilValues.acres}
            onChange={(e) =>
              onValuesChange((prev) => ({
                ...prev,
                acres: Math.max(1, Number.parseInt(e.target.value) || 1),
              }))
            }
            className="w-full px-3 py-2 border border-stone-200 rounded-lg text-xs font-mono font-bold text-stone-900 focus:outline-none min-h-[44px]"
          />
        </div>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragActive(true);
        }}
        onDragLeave={() => setIsDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragActive(false);
          const file = e.dataTransfer.files?.[0];
          if (file && file.type.startsWith('image/')) {
            readImageFile(file);
          }
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all min-h-[160px] flex flex-col justify-center items-center gap-3 ${
          isDragActive
            ? 'border-crop-600 bg-crop-50/50 scale-[0.99]'
            : 'border-stone-300 hover:border-crop-600 bg-stone-50/50'
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) readImageFile(file);
          }}
          accept="image/png, image/jpeg, image/jpg"
          className="hidden"
        />
        <div className="p-3 rounded-full bg-white shadow-2xs border border-stone-200 text-crop-600">
          <Upload className="w-6 h-6 animate-pulse" />
        </div>
        <div className="space-y-1">
          <p className={`text-xs font-bold text-stone-800 ${pSpacingClass}`}>
            {cur.dropText}
          </p>
          <p className="text-[10px] text-stone-500 font-medium">{cur.orText}</p>
        </div>
      </div>

      {imagePreview && (
        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-2.5">
          <div className="flex justify-between items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-stone-600 truncate">
              🖼️ {cur.cardSelected} {selectedFile?.name}
            </span>
            <button
              type="button"
              onClick={() => {
                if (fileInputRef.current) fileInputRef.current.value = '';
                onRemoveImage();
              }}
              className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer flex items-center gap-0.5 min-h-[44px] px-2 shrink-0"
            >
              <Trash2 className="w-3 h-3" />
              {cur.removeBtn}
            </button>
          </div>
          <div className="aspect-[3/2] w-full rounded-lg overflow-hidden border border-stone-200 shadow-2xs bg-black flex items-center justify-center">
            <img
              src={imagePreview}
              alt="Soil analysis candidate"
              referrerPolicy="no-referrer"
              className="max-h-full object-contain"
            />
          </div>
        </div>
      )}
    </motion.div>
  );
}
