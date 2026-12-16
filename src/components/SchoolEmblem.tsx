import React, { useState } from 'react';

interface SchoolEmblemProps {
  className?: string;
  size?: number;
}

export const SchoolEmblem: React.FC<SchoolEmblemProps> = ({ className = '', size = 56 }) => {
  const [imgError, setImgError] = useState(false);
  const logoUrl = '/assets/aistudio/780140058_1556926993114487_7701321597276588735_n_46edca1f.jpg';

  if (!imgError) {
    return (
      <div 
        className={`relative shrink-0 rounded-full overflow-hidden shadow-md bg-white border-2 border-amber-400 ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src={logoUrl}
          alt="Logo chính thức Trường Tiểu học số 1 Bình Sơn"
          className="w-full h-full object-cover rounded-full"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  // Resilient SVG fallback
  return (
    <div 
      className={`relative flex items-center justify-center shrink-0 rounded-full shadow-md ${className}`} 
      style={{ width: size, height: size }}
      aria-label="Huy hiệu Trường Tiểu học số 1 Bình Sơn"
    >
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full drop-shadow" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="50" cy="50" r="48" fill="#1e3a8a" stroke="#f59e0b" strokeWidth="3.5" />
        <circle cx="50" cy="50" r="34" fill="#fbbf24" opacity="0.9" />
        <path d="M 50 18 L 52.4 24.5 L 59 24.5 L 53.6 28.5 L 55.7 35 L 50 31 L 44.3 35 L 46.4 28.5 L 41 24.5 L 47.6 24.5 Z" fill="#ef4444" stroke="#fef08a" strokeWidth="0.8" />
        <path d="M 28 54 C 36 50, 46 51, 50 55 C 54 51, 64 50, 72 54 L 72 68 C 64 64, 54 65, 50 69 C 46 65, 36 64, 28 68 Z" fill="#ffffff" stroke="#1e3a8a" strokeWidth="1.5" />
        <line x1="50" y1="55" x2="50" y2="69" stroke="#1e3a8a" strokeWidth="1.5" />
        <path d="M 48 38 C 47 34, 50 32, 50 30 C 50 32, 53 34, 52 38 C 53 43, 47 43, 48 38 Z" fill="#dc2626" />
        <text x="50" y="80" textAnchor="middle" fill="#ffffff" fontSize="6" fontWeight="bold" fontFamily="sans-serif">
          TH SỐ 1 BÌNH SƠN
        </text>
      </svg>
    </div>
  );
};
