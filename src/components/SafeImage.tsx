import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 via-slate-50 to-amber-50/40 text-emerald-900 p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-emerald-100/80 flex items-center justify-center mb-3 text-emerald-800">
          <Leaf className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-emerald-950 max-w-[20ch]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
