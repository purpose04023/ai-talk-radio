import React from 'react';

interface NanoBananaLogoProps {
  className?: string;
}

export default function NanoBananaLogo({ className = "w-6 h-6" }: NanoBananaLogoProps) {
  return (
    <div className="relative flex items-center justify-center">
      <svg 
        viewBox="0 0 100 100" 
        className={`${className} text-white fill-current transition-all duration-300 hover:scale-105 filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]`} 
        xmlns="http://www.w3.org/2000/svg"
        id="nano-banana-logo-svg"
      >
        {/* A single, sweeping, elegant banana crescent curve designed with flawless modern geometry */}
        <path 
          d="M 80,20 
             C 74,16 54,19 36,37 
             C 18,55 14,75 18,82 
             C 19,84 21,84 23,82 
             C 31,74 54,54 72,36 
             C 90,18 84,22 80,20 Z" 
        />
        {/* Minimalist tip/stem accent that defines the aesthetic of the curve */}
        <circle cx="81" cy="19" r="2.5" />
      </svg>
    </div>
  );
}
