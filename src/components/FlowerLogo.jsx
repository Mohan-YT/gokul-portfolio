import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const MASCOT_WARM_SRC = '/assets/mascot_anime_boy_transparent.png';
const MASCOT_OCEAN_SRC = '/assets/mascot_anime_boy_ocean_transparent.png?v=2';

/**
 * Cute original anime adventure boy mascot cutout (true transparent PNG)
 * that seamlessly cross-fades between Warm White and Ocean Blue gradient themes.
 */
export default function FlowerLogo({
  size = 44,
  className = '',
  spin = false,
}) {
  const { isOcean } = useTheme();
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size }}
        className={`inline-flex items-center justify-center rounded-full border-2 font-display text-lg select-none transition-colors duration-300 ${
          isOcean
            ? 'border-[#AFD0ED] bg-[#054377] text-[#FFFFFF]'
            : 'border-[#F5F1E8] bg-[#171717] text-[#F5F1E8]'
        } ${className}`}
      >
        G
      </span>
    );
  }

  const hasCustomSize = /\b(w|h)-/.test(className);

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${
        spin ? 'animate-slow-spin' : ''
      } ${className}`}
      style={hasCustomSize ? undefined : { width: size, height: size }}
    >
      <img
        src={MASCOT_WARM_SRC}
        alt={isOcean ? '' : 'Cute smiling anime boy mascot'}
        aria-hidden={isOcean}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        draggable={false}
        className={`absolute inset-0 w-full h-full object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOcean ? 'opacity-0 scale-90 rotate-6' : 'opacity-100 scale-100 rotate-0'
        }`}
      />
      <img
        src={MASCOT_OCEAN_SRC}
        alt={isOcean ? 'Cute smiling anime boy mascot in ocean blue theme' : ''}
        aria-hidden={!isOcean}
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        draggable={false}
        className={`absolute inset-0 w-full h-full object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOcean ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 -rotate-6'
        }`}
      />
    </span>
  );
}
