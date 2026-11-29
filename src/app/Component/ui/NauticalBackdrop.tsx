import React from 'react';

export const NauticalBackdrop: React.FC = () => {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft atmospheric gradient pools */}
      <div className="absolute -top-28 right-0 w-[520px] h-[520px] rounded-full bg-gold-200/20 blur-3xl" />
      <div className="absolute top-1/3 -left-36 w-[450px] h-[450px] rounded-full bg-navy-200/20 blur-3xl" />

      {/* Cartographic lines & compass rose rings */}
      <svg
        className="absolute inset-0 w-full h-full opacity-15 stroke-navy-900"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="nautical-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeDasharray="2 4"
            />
          </pattern>
        </defs>

        {/* Hairline grid */}
        <rect width="100%" height="100%" fill="url(#nautical-grid)" />

        {/* Concentric compass distance rings & bearings */}
        <g transform="translate(860, 190)" stroke="currentColor" fill="none">
          <circle r="90" strokeWidth="0.75" strokeDasharray="3 3" />
          <circle r="180" strokeWidth="0.5" />
          <circle r="280" strokeWidth="0.75" strokeDasharray="4 6" />
          <line x1="-320" y1="0" x2="320" y2="0" strokeWidth="0.5" />
          <line x1="0" y1="-320" x2="0" y2="320" strokeWidth="0.5" />
        </g>

        {/* Subtle chart depth contours */}
        <path
          d="M -50,140 Q 200,100 450,160 T 950,130 T 1450,170"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <path
          d="M -50,230 Q 250,190 500,250 T 1000,220 T 1500,260"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Coordinates watermark */}
      <div className="hidden lg:block absolute bottom-4 left-8 text-[11px] font-mono tracking-widest text-navy-400/60 uppercase select-none">
        Jehanabad Navigation Station: 25° 13&apos; N • 84° 59&apos; E • Mallahchak More
      </div>
    </div>
  );
};
