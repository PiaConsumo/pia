import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#121518] via-[#0d1012] to-[#0a1410] border border-zinc-800/80 p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-zinc-200">{fallbackTitle}</p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-zinc-400">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#111315] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
        loading="lazy"
      />
    </div>
  );
}
