import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFE7F8] via-[#FAF8FC] to-[#CBB2E8]/40 p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#CBB2E8] bg-white/85 text-[#3B185F]">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-serif text-base font-medium text-[#3B185F]">
            {fallbackTitle}
          </p>
        )}
        <p className="mt-1 max-w-xs text-xs text-[#232632]/70">{alt}</p>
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
