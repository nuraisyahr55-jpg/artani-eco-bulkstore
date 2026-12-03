import React, { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fallbackText?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackSrc = '/src/assets/images/category_tisane_flowers_1794039354124.jpg',
  fallbackText,
  ...props
}) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden bg-[#ECE4D4]/50 ${className}`}>
      {loading && (
        <div className="absolute inset-0 bg-[#ECE4D4]/40 animate-pulse flex items-center justify-center">
          <span className="text-xs text-[#263F32]/50 font-serif">Artani Botanical</span>
        </div>
      )}
      <img
        src={error ? fallbackSrc : src}
        alt={alt || 'Artani Botanical Product'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoading(false)}
        onError={() => {
          if (!error) {
            setError(true);
            setLoading(false);
          }
        }}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
        {...props}
      />
      {error && fallbackText && (
        <div className="absolute bottom-2 left-2 bg-[#263F32]/80 text-[#F5F1E8] text-[11px] px-2 py-0.5 rounded backdrop-blur-xs">
          {fallbackText}
        </div>
      )}
    </div>
  );
};
