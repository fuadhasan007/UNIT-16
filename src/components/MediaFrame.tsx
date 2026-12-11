import React, { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`w-full ${className}`}>
      <div className={`relative w-full overflow-hidden border border-[#2C2C2E] bg-[#111111] ${aspectClass}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="block w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center w-full h-full p-6 text-center bg-[#111111] text-[#98989D]">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" />
              <path d="M3 14l5-5 4 4 3-3 6 6" />
            </svg>
            <span className="mt-3 text-xs font-mono-tab">{alt}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-mono-tab text-[#98989D] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
