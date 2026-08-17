import { useEffect, useState, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';

type Props = {
  title: string;
  screenshots: string[];
  open: boolean;
  onClose: () => void;
};

export default function ScreenshotGallery({ title, screenshots, open, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  const total = screenshots.length;
  const hasMultiple = total > 1;

  const goPrev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const goNext = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  useEffect(() => {
    if (!open) return;
    setIndex(0);
    setFailed({});
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && hasMultiple) goPrev();
      else if (e.key === 'ArrowRight' && hasMultiple) goNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, hasMultiple, onClose, goPrev, goNext]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink-950/90 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col glass-card overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/5">
          <div className="min-w-0">
            <h3 className="text-white font-bold text-base sm:text-lg truncate">{title}</h3>
            <p className="text-xs text-slate-500 font-mono mt-0.5">
              Screenshot {index + 1} of {total}
            </p>
          </div>
          <button
            onClick={onClose}
            className="grid place-items-center w-10 h-10 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>
        </div>

        {/* Image stage */}
        <div className="relative flex-1 min-h-0 flex items-center justify-center bg-ink-950/60 p-3 sm:p-5">
          {failed[index] ? (
            <div className="flex flex-col items-center justify-center gap-3 text-slate-500 py-16">
              <ImageIcon size={40} className="opacity-50" />
              <p className="text-sm font-mono">Screenshot unavailable</p>
            </div>
          ) : (
            <img
              src={screenshots[index]}
              alt={`${title} screenshot ${index + 1}`}
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl"
              onError={() => setFailed((f) => ({ ...f, [index]: true }))}
            />
          )}

          {/* Prev / Next */}
          {hasMultiple && (
            <>
              <button
                onClick={goPrev}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-accent-600/80 border border-white/10 transition-all"
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={goNext}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-accent-600/80 border border-white/10 transition-all"
                aria-label="Next screenshot"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {hasMultiple && (
          <div className="flex items-center justify-center gap-2 px-5 sm:px-6 py-4 border-t border-white/5 overflow-x-auto">
            {screenshots.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setIndex(i)}
                className={`relative shrink-0 w-16 h-10 sm:w-20 sm:h-12 rounded-md overflow-hidden border-2 transition-all ${
                  i === index
                    ? 'border-accent-500 opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-80'
                }`}
                aria-label={`View screenshot ${i + 1}`}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget.parentElement as HTMLElement).style.display = 'none';
                  }}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
