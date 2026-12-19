import { useState } from 'react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F2F2EE] border border-[#E2E2DC] text-[#555550] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-8 h-8 border border-[#0A0A0A] mb-3 flex items-center justify-center">
          <span className="font-mono text-[10px] tracking-widest uppercase">IT</span>
        </div>
        <span className="font-display text-xs uppercase tracking-[0.14em] text-[#0A0A0A]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F5F5F2] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-center ${className}`}
      />
    </div>
  );
}
