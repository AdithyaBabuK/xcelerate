import React, { useState } from 'react';

/**
 * DefaultAvatarIcon Component
 * Renders the vector avatar silhouette (head circle + curved torso) matching Image 2.
 * Supports theme-based color styling.
 */
export const DefaultAvatarIcon = ({ className = "w-full h-full", isLight = false }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    {/* Head Circle */}
    <circle cx="50" cy="33" r="22" />
    {/* Curved Bust / Torso Silhouette */}
    <path d="M 6 92 C 6 62, 26 52, 50 52 C 74 52, 94 62, 94 92 Z" />
  </svg>
);

/**
 * UserAvatar Component
 * Renders custom profile picture if available, or defaults to the theme-based vector silhouette (Image 2).
 */
export const UserAvatar = ({
  src,
  name = 'User',
  size = 'md', // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  isLight = false,
  className = '',
  statusDot = null // 'emerald' | 'amber' | null
}) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-20 h-20'
  };

  const currentSizeClass = sizeClasses[size] || size;
  const hasCustomImage = Boolean(src) && !imgError;

  const dotSizeClasses = {
    xs: 'w-2 h-2',
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-3.5 h-3.5',
    xl: 'w-4 h-4'
  };
  const currentDotSize = dotSizeClasses[size] || 'w-2.5 h-2.5';

  return (
    <div className={`relative rounded-full overflow-hidden shrink-0 flex items-center justify-center border transition-colors ${
      isLight
        ? 'bg-[#dce4ec] border-purple-200/80 text-[#829ab1]'
        : 'bg-[#1a0f44] border-purple-400/40 text-[#a0aec0]'
    } ${currentSizeClass} ${className}`}>
      {hasCustomImage ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <DefaultAvatarIcon
          isLight={isLight}
          className={`w-full h-full p-1.5 transition-colors ${
            isLight ? 'text-[#8ba2b5]' : 'text-[#a2b4c7]'
          }`}
        />
      )}

      {statusDot && (
        <span className={`absolute bottom-0 right-0 rounded-full border-2 border-slate-900 ${currentDotSize} ${
          statusDot === 'amber' ? 'bg-amber-400' : 'bg-emerald-500'
        }`} />
      )}
    </div>
  );
};

