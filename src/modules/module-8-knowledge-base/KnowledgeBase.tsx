import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle,
  Database,
  FilePlus,
  RefreshCcw,
  Trash2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { LanguageKey, TRANSLATIONS } from '../../data/translations';
import { UploadedDoc } from '../../types';

interface KnowledgeBaseProps {
  language: LanguageKey;
  onDocumentAdded: () => void;
}

const KB_COPY: Record<
  LanguageKey,
  {
    editorTitle: string;
    editorDesc: string;
    resetForm: string;
    titlePlaceholder: string;
    dropHint: string;
    dropSubHint: string;
    contentPlaceholder: string;
    submitting: string;
    cacheBadge: string;
    loadingDocs: string;
    activeBadge: string;
    charsUnit: string;
    emptyCache: string;
    ragTitle: string;
    ragInfo: string;
  }
> = {
  en: {
    editorTitle: 'Loaded Circular Editor',
    editorDesc:
      "You are viewing or modifying an active G.O. policy. Click 'Reset Form' to add a new circular.",
    resetForm: 'Reset Form ✕',
    titlePlaceholder: 'e.g. AP Annadata Sukhibhava / e-Crop Guidelines GO 103',
    dropHint: 'Drag / Upload reference text circular (.txt)',
    dropSubHint: 'Will auto-populate title and circular content below',
    contentPlaceholder:
      'Paste the official administrative text, circular terms, and guidelines here...',
    submitting: 'Parsing Circular Guidelines...',
    cacheBadge: 'Policy Knowledge Cache (RAG)',
    loadingDocs: 'Loading state orders...',
    activeBadge: 'Active',
    charsUnit: 'chars',
    emptyCache: 'Empty knowledge base cache.',
    ragTitle: 'RAG Intelligence Feature',
    ragInfo:
      'Uploading any G.O. details automatically appends it into the Rythu Sethu AI context so farmers can query it immediately in the Chat tab.',
  },
  te: {
    editorTitle: 'లోడ్ చేసిన జీవో సవరణ',
    editorDesc:
      "మీరు ఇప్పటికే ఉన్న ప్రభుత్వ ఉత్తర్వును చూస్తున్నారు/మారుస్తున్నారు. కొత్త జీవో జోడించడానికి 'రీసెట్' నొక్కండి.",
    resetForm: 'రీసెట్ ✕',
    titlePlaceholder: 'ఉదా: AP అన్నదాత సుఖీభవ / ఈ-పంట మార్గదర్శకాలు GO 103',
    dropHint: 'టెక్స్ట్ సర్క్యులర్ ఫైల్ (.txt) అప్‌లోడ్ చేయండి',
    dropSubHint: 'ఫైల్ పేరు మరియు సమాచారం క్రింద స్వయంచాలకంగా నింపబడతాయి',
    contentPlaceholder:
      'అధికారిక జీవో వివరాలు మరియు నిబంధనలను ఇక్కడ పేస్ట్ చేయండి...',
    submitting: 'సమాచారం లోడ్ అవుతోంది...',
    cacheBadge: 'పాలసీ నాలెడ్జ్ క్యాష్ (RAG)',
    loadingDocs: 'ప్రభుత్వ ఉత్తర్వులు లోడ్ అవుతున్నాయి...',
    activeBadge: 'సక్రియం',
    charsUnit: 'అక్షరాలు',
    emptyCache: 'ప్రస్తుతం ఎటువంటి జీవోలు లేవు.',
    ragTitle: 'RAG పాలసీ అనుసంధానం',
    ragInfo:
      'మీరు జోడించిన జీవో వివరాలు వెంటనే AI సలహాదారుకు అందుతాయి. రైతులు చాట్ ద్వారా వాటి గురించి ప్రశ్నలు అడగవచ్చు.',
  },
  ur: {
    editorTitle: 'لوڈ شدہ سرکلر ایڈیٹر',
    editorDesc:
      'آپ موجودہ سرکاری حکم دیکھ یا تبدیل کر رہے ہیں۔ نیا سرکلر شامل کرنے کے لیے ری سیٹ دبائیں۔',
    resetForm: 'ری سیٹ ✕',
    titlePlaceholder: 'مثال: AP ان داتا سکھی بھوا / ای-کراپ رہنما خطوط GO 103',
    dropHint: 'ٹیکسٹ سرکلر فائل (.txt) اپ لوڈ کریں',
    dropSubHint: 'فائل کا عنوان اور متن خود بخود نیچے بھر جائیں گے',
    contentPlaceholder: 'سرکاری سرکلر کا متن اور ہدایات یہاں پیسٹ کریں...',
    submitting: 'دستاویز لوڈ ہو رہی ہے...',
    cacheBadge: 'پالیسی نالج کیش (RAG)',
    loadingDocs: 'سرکاری احکامات لوڈ ہو رہے ہیں...',
    activeBadge: 'فعال',
    charsUnit: 'حروف',
    emptyCache: 'نالج بیس فی الحال خالی ہے۔',
    ragTitle: 'RAG ذہانت کی خصوصیت',
    ragInfo:
      'کوئی بھی G.O. تفصیل اپ لوڈ کرنے سے وہ فوری طور پر AI مشیر کے سیاق و سباق میں شامل ہو جاتی ہے۔',
  },
};

export default function KnowledgeBase({
  language,
  onDocumentAdded,
}: KnowledgeBaseProps) {
  const t = TRANSLATIONS[language];
  const copy = KB_COPY[language];

  const pSpacingClass =
    language === 'te'
      ? 'leading-[1.95] tracking-[0.035em]'
      : language === 'ur'
        ? 'leading-[1.95] tracking-[0.04em]'
        : 'leading-relaxed';

  const [documents, setDocuments] = useState<UploadedDoc[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<UploadedDoc | null>(null);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);

  const handleDocClick = (doc: UploadedDoc) => {
    setSelectedDoc(doc);
    setTitle(doc.title);
    setContent(doc.content);
  };

  const handleClearSelection = () => {
    setSelectedDoc(null);
    setTitle('');
    setContent('');
  };

  const fetchDocuments = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/documents');
      if (!response.ok) {
        throw new Error('Failed to retrieve policy G.O. circulars database');
      }
      const data = await response.json();
      setDocuments(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Connecting to server failed.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setSubmitting(true);
    setUploadSuccess(false);
    setError(null);

    try {
      const response = await fetch('/api/documents/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: selectedDoc?.id, title, content }),
      });

      if (!response.ok) {
        throw new Error('Failed to load document into context memory.');
      }

      setTitle('');
      setContent('');
      setSelectedDoc(null);
      setUploadSuccess(true);

      await fetchDocuments();
      onDocumentAdded();

      setTimeout(() => setUploadSuccess(false), 4000);
    } catch (err: any) {
      setError(err.message || 'Server upload failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
        setContent(text);
      }
    };
    reader.readAsText(file);
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setError(null);
    try {
      const response = await fetch(`/api/documents/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Could not delete circular.');
      }
      if (selectedDoc?.id === id) {
        handleClearSelection();
      }
      fetchDocuments();
      onDocumentAdded();
    } catch (err: any) {
      setError(err.message || 'Failed to remove document.');
    }
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-transparent"
      id="kb-root"
    >
      <div className="lg:col-span-7">
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-xs border border-earth-100 space-y-6">
          <div className="flex justify-between items-start flex-wrap gap-3 border-b border-stone-200 pb-3 mb-4">
            <div className="space-y-1 text-start flex-1 min-w-[200px]">
              <h2 className="text-lg md:text-xl font-display font-bold text-crop-900 tracking-tight flex items-center gap-2">
                <FilePlus className="w-5 h-5 text-crop-600 shrink-0" />
                {selectedDoc ? `✏️ ${copy.editorTitle}` : t.ragHeader}
              </h2>
              <p className={`text-xs text-stone-700 ${pSpacingClass}`}>
                {selectedDoc ? copy.editorDesc : t.ragDesc}
              </p>
            </div>
            {selectedDoc && (
              <button
                type="button"
                onClick={handleClearSelection}
                className="px-3 py-1 text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-200 rounded text-[11px] font-mono font-bold tracking-tight uppercase cursor-pointer shrink-0 min-h-[44px] flex items-center justify-center"
              >
                {copy.resetForm}
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-start">
            <div className="space-y-1.5">
              <label
                htmlFor="doc-title-in"
                className="text-[11px] font-mono font-bold text-stone-700 uppercase tracking-wider ps-1"
              >
                {t.docTitle}
              </label>
              <input
                id="doc-title-in"
                type="text"
                className="w-full bg-stone-50 border border-crop-200 rounded-lg py-2.5 px-4 text-xs text-stone-900 focus:ring-2 focus:ring-crop-600 focus:outline-none min-h-[44px]"
                placeholder={copy.titlePlaceholder}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="p-4 border-2 border-dashed border-crop-200 hover:border-crop-600 rounded-lg bg-stone-50 text-center transition-colors relative cursor-pointer group">
              <input
                id="file-upload-input"
                type="file"
                accept=".txt,.json,.csv"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
              />
              <div className="space-y-1">
                <p
                  className={`text-xs font-sans text-stone-700 font-medium group-hover:text-crop-800 transition-colors ${pSpacingClass}`}
                >
                  📎 {copy.dropHint}
                </p>
                <p className="text-[10px] text-stone-500">{copy.dropSubHint}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="doc-content-in"
                className="text-[11px] font-mono font-bold text-stone-700 uppercase tracking-wider ps-1"
              >
                {t.docContent}
              </label>
              <textarea
                id="doc-content-in"
                rows={6}
                className="w-full bg-stone-50 border border-crop-200 rounded-lg p-4 text-xs text-stone-900 focus:ring-2 focus:ring-crop-600 focus:outline-none leading-relaxed font-sans"
                placeholder={copy.contentPlaceholder}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-3 bg-rose-50 text-rose-800 rounded-lg text-xs flex items-center gap-2 border border-rose-200"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}

              {uploadSuccess && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-3 bg-crop-50 text-crop-800 rounded-lg text-xs flex items-center gap-2 border border-crop-200 font-medium"
                >
                  <CheckCircle className="w-4 h-4 shrink-0 text-crop-600" />
                  <span>{t.docAdded}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              id="btn-upload-doc"
              type="submit"
              disabled={submitting || !title || !content}
              className="w-full bg-crop-600 hover:bg-crop-700 active:bg-crop-800 disabled:bg-stone-200 disabled:text-stone-400 text-white font-sans font-bold py-3.5 px-6 rounded-lg text-xs transition-all shadow-sm flex items-center justify-center gap-2 tracking-wider border-b-2 border-crop-800 uppercase cursor-pointer min-h-[44px]"
            >
              {submitting ? (
                <>
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                  {copy.submitting}
                </>
              ) : (
                <>
                  <Database className="w-4 h-4" />
                  {t.uploadDoc}
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-5 h-full flex flex-col justify-start">
        <div className="bg-crop-900 text-white p-6 rounded-xl shadow-md border border-crop-900 space-y-4 min-h-[440px] flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-medium tracking-widest text-crop-200 uppercase bg-crop-800/60 px-3 py-1 rounded-full border border-crop-700/40 inline-block">
              📂 {copy.cacheBadge}
            </h3>

            <h2 className="text-lg font-display font-medium text-white ps-1 text-start">
              {t.currentDocs}
            </h2>

            <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pe-1">
              {isLoading ? (
                <div className="text-center py-12 text-xs text-stone-200">
                  <RefreshCcw className="w-6 h-6 animate-spin mx-auto mb-2 text-crop-200" />
                  {copy.loadingDocs}
                </div>
              ) : documents.length > 0 ? (
                documents.map((doc) => (
                  <div
                    key={doc.id}
                    id={`doc-card-${doc.id}`}
                    onClick={() => handleDocClick(doc)}
                    className={`p-3.5 rounded-lg border transition-all text-start flex items-start gap-3 relative group cursor-pointer ${
                      selectedDoc?.id === doc.id
                        ? 'bg-crop-800 border-crop-200 shadow-md ring-1 ring-crop-200'
                        : 'bg-crop-800/40 hover:bg-crop-800/70 border-white/10'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-md bg-crop-700/40 border border-crop-600/40 flex items-center justify-center text-crop-200 shrink-0 mt-0.5">
                      <BookOpen className="w-4 h-4" />
                    </div>

                    <div className="space-y-1.5 flex-1 pe-10">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-xs font-display font-bold text-white leading-snug line-clamp-2 flex-1">
                          {doc.title}
                        </h4>
                        {selectedDoc?.id === doc.id && (
                          <span className="shrink-0 bg-crop-510 text-crop-900 font-mono font-black text-[9px] px-1.5 py-0.5 rounded tracking-wider uppercase">
                            {copy.activeBadge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 text-[10px] font-mono text-stone-200">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-stone-300" />
                          {new Date(doc.uploadDate).toLocaleDateString()}
                        </span>
                        <span>•</span>
                        <span>
                          {doc.charCount} {copy.charsUnit}
                        </span>
                      </div>
                    </div>

                    {!['go_1', 'go_2'].includes(doc.id) && (
                      <button
                        type="button"
                        onClick={(e) => handleDelete(e, doc.id)}
                        className="absolute end-2 top-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-stone-300 hover:text-rose-300 hover:bg-crop-900 transition-colors cursor-pointer"
                        title={t.deleteDoc}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-stone-300 text-xs font-medium">
                  {copy.emptyCache}
                </div>
              )}
            </div>
          </div>

          <div className="bg-crop-800/50 p-4 rounded-lg border border-white/10 text-start space-y-1">
            <p className="text-[10px] font-mono text-crop-200 uppercase tracking-wider">
              💡 {copy.ragTitle}
            </p>
            <p
              className={`text-[11px] text-stone-100 font-sans ${pSpacingClass}`}
            >
              {copy.ragInfo}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
