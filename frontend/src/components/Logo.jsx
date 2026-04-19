import React from 'react';

const Logo = ({ className = "w-8 h-8" }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="currentColor"
        className="text-cyan-500"
      />

      {/* Delivery truck icon */}
      <g transform="translate(20, 25)">
        {/* Truck body */}
        <rect
          x="5"
          y="15"
          width="45"
          height="20"
          rx="3"
          fill="white"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-slate-900"
        />

        {/* Truck cabin */}
        <rect
          x="0"
          y="10"
          width="15"
          height="15"
          rx="2"
          fill="white"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-slate-900"
        />

        {/* Wheels */}
        <circle cx="15" cy="40" r="4" fill="currentColor" className="text-slate-700" />
        <circle cx="40" cy="40" r="4" fill="currentColor" className="text-slate-700" />

        {/* Package on truck */}
        <rect
          x="25"
          y="8"
          width="8"
          height="6"
          rx="1"
          fill="currentColor"
          className="text-cyan-600"
        />

        {/* Road line */}
        <line
          x1="0"
          y1="45"
          x2="60"
          y2="45"
          stroke="currentColor"
          strokeWidth="1"
          className="text-slate-400"
        />
      </g>

      {/* Letter V overlay */}
      <text
        x="50"
        y="75"
        textAnchor="middle"
        fontSize="24"
        fontWeight="bold"
        fill="white"
        fontFamily="Arial, sans-serif"
      >
        V
      </text>
    </svg>
  );
};

export default Logo;