import { useEffect, useState } from 'react';
import { CameraOff, ExternalLink, Info } from 'lucide-react';
import type { VerifiedPhoto } from '../types';
import { useApp } from '../contexts/AppContext';

interface Props {
  photo: VerifiedPhoto;
  aspect?: 'video' | 'fourThree' | 'square';
  className?: string;
}

export function VerifiedPhotoCard({ photo, aspect = 'fourThree', className = '' }: Props) {
  const { lang } = useApp();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [photo.url]);

  const aspectClass =
    aspect === 'video' ? 'aspect-video' : aspect === 'square' ? 'aspect-square' : 'aspect-[4/3]';

  const showFallback = !photo.available || !photo.url || failed;

  return (
    <figure
      className={`overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${className}`}
    >
      <div className={`relative w-full ${aspectClass} bg-slate-100 dark:bg-slate-800/70`}>
        {showFallback ? (
          <div className="absolute inset-0 pcb-grid flex flex-col items-center justify-center p-6 text-center">
            <CameraOff className="w-7 h-7 text-slate-400 dark:text-slate-500 mb-3" />
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 max-w-xs leading-relaxed">
              {lang === 'ar'
                ? 'صورة فوتوغرافية حقيقية غير متاحة حالياً أو قيد التوثيق'
                : 'Verified Real Photograph Currently Unavailable'}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 max-w-sm leading-relaxed">
              {photo.unavailableReason
                ? photo.unavailableReason[lang]
                : lang === 'ar'
                  ? 'تعذر تحميل الصورة الموثقة من المصدر الخارجي؛ التزمنا بعدم استبدالها بصورة مولّدة أو غير مطابقة.'
                  : 'Unable to reach external Wikimedia source; no AI-generated or unrelated substitute is shown.'}
            </p>
          </div>
        ) : (
          <img
            src={photo.url}
            alt={photo.caption[lang]}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <figcaption className="p-3.5 space-y-2 border-t border-slate-200/80 dark:border-slate-800">
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          {photo.caption[lang]}
        </p>

        {photo.generalClassNotice && (
          <div className="flex items-start gap-2 text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/80 dark:bg-amber-950/40 rounded-lg px-2.5 py-2 border border-amber-200/70 dark:border-amber-900/60">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>{photo.generalClassNotice[lang]}</span>
          </div>
        )}

        {photo.sourceUrl && photo.sourceLabel && (
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="truncate">{photo.sourceLabel}</span>
            <a
              href={photo.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'المصدر الأصلي' : 'Source'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
