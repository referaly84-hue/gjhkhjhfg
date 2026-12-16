import React, { useState } from 'react';

interface VisualStageImageProps {
  src: string;
  alt: string;
  caption?: string;
  fallbackTitle?: string;
  className?: string;
}

export const VisualStageImage: React.FC<VisualStageImageProps> = ({
  src,
  alt,
  caption,
  fallbackTitle,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`overflow-hidden rounded-xl border border-[#d4e0d8] bg-[#0d2f21] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover block"
        />
      ) : (
        <div className="flex h-full min-h-[180px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0d2f21] to-[#164b33] p-6 text-center text-white">
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f0c419"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="mb-2"
          >
            <circle cx="12" cy="12" r="9.5" />
            <polygon points="12,7 16,10 14.5,14.5 9.5,14.5 8,10" />
          </svg>
          <span className="text-sm font-semibold">{fallbackTitle || alt}</span>
        </div>
      )}
      {caption ? (
        <figcaption className="border-t border-[#d4e0d8] bg-[#edf3ef] px-3.5 py-2 text-xs font-medium text-[#44594d]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
};
