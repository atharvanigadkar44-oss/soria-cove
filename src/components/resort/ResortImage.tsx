import { useState } from 'react';

interface ResortImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResortImage({ src, alt, className = '' }: ResortImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#172D29] via-[#1E3B35] to-[#292725] text-[#C5A477] p-6 text-center ${className}`}
      >
        <div>
          <p className="font-serif text-xl tracking-wide">Soraia Cove Sanctuary</p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#F3EFE7]/70">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}
