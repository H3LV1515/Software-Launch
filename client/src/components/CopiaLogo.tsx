import React from 'react';
// @ts-ignore
import logoImg from '../import/ICONE CGC.jpg';

interface CopiaLogoProps {
  className?: string;
  size?: number;
  showTextSides?: boolean;
}

export default function CopiaLogo({ className = '', size = 120, showTextSides = true }: CopiaLogoProps) {
  return (
    <div 
      className={`relative inline-block overflow-hidden rounded-xl border border-amber-500/30 shadow-lg bg-white p-0.5 transition-all duration-300 ${className}`} 
      style={{ width: size, height: size }}
    >
      <img
        src={logoImg}
        alt="COPIA Logo"
        className="w-full h-full object-cover rounded-[10px]"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

