import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#ebe7e7] via-[#f6f3f2] to-[#cbe3f5]/50 flex flex-col items-center justify-center p-6 text-center"
      >
        <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center text-[#0050cb] mb-2 shadow-xs">
          <Layers className="w-5 h-5" />
        </div>
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#424656] max-w-[200px] truncate">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
