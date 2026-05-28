import React from "react";

interface YasinLogoProps {
  className?: string;
  size?: number | string;
}

export default function YasinLogo({ className = "", size = "100%" }: YasinLogoProps) {
  // Symmetrical Sun Ray Angles (11 rays from left to right)
  const angles = [195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345];

  return (
    <svg
      id="yasin-brand-logo"
      viewBox="0 0 500 500"
      width={size}
      height={size}
      className={`select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Sun Gradient (Vibrant Red-Orange-Yellow) */}
        <radialGradient id="sun-gradient" cx="50%" cy="100%" r="90%">
          <stop offset="0%" stopColor="#ffea00" />
          <stop offset="40%" stopColor="#f57c00" />
          <stop offset="100%" stopColor="#d81b60" />
        </radialGradient>

        {/* Sun Ray Gradient */}
        <linearGradient id="sun-ray-gradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ffb300" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffd54f" stopOpacity="1" />
        </linearGradient>

        {/* Dense Green Leaf Gradient */}
        <linearGradient id="leaf-gradient-main" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2e7d32" />
          <stop offset="50%" stopColor="#4caf50" />
          <stop offset="100%" stopColor="#81c784" />
        </linearGradient>

        {/* Outer Curved Banner Path for Text alignment */}
        <path
          id="text-path-top"
          d="M 98 190 A 188 188 0 0 1 402 190"
          fill="none"
        />
      </defs>

      {/* --- LAYER 1: RISING SUN & RAYS --- */}
      {/* Radiant Sun Rays */}
      <g id="logo-sun-rays">
        {angles.map((angle, index) => {
          const rad = (angle * Math.PI) / 180;
          const radLeft = ((angle - 3) * Math.PI) / 180;
          const radRight = ((angle + 3) * Math.PI) / 180;
          const innerR = 70;
          const outerR = 195;

          const x1 = 250 + innerR * Math.cos(radLeft);
          const y1 = 265 + innerR * Math.sin(radLeft);
          const x2 = 250 + innerR * Math.cos(radRight);
          const y2 = 265 + innerR * Math.sin(radRight);
          const xTip = 250 + outerR * Math.cos(rad);
          const yTip = 265 + outerR * Math.sin(rad);

          return (
            <polygon
              key={index}
              points={`${x1},${y1} ${x2},${y2} ${xTip},${yTip}`}
              fill="url(#sun-ray-gradient)"
            />
          );
        })}
      </g>

      {/* Central Red-Orange Sun */}
      <path
        d="M 165 265 A 85 85 0 0 1 335 265 Z"
        fill="url(#sun-gradient)"
      />

      {/* --- LAYER 2: TOP RED BANNER --- */}
      {/* Background Ribbon Red Banner (Thick Arch) */}
      <path
        d="M 72.5 167.5 A 205 205 0 0 1 427.5 167.5"
        fill="none"
        stroke="#cf2a27"
        strokeWidth="56"
        strokeLinecap="butt"
      />

      {/* Ribbon Fold Sidelugs / Wings (Left and Right) */}
      {/* Left wing banner fold */}
      <path
        d="M 64 162 L 77.5 140 L 77.5 195 L 48 185 Z"
        fill="#a31d1b"
      />
      {/* Right wing banner fold */}
      <path
        d="M 436 162 L 422.5 140 L 422.5 195 L 452 185 Z"
        fill="#a31d1b"
      />

      {/* Arched Text "Yasin Crop Care" */}
      <text
        dy="12"
        fill="#ffffff"
        fontSize="34"
        fontWeight="bold"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        textAnchor="middle"
      >
        <textPath href="#text-path-top" startOffset="50%">
          Yasin Crop Care
        </textPath>
      </text>

      {/* --- LAYER 3: SYMMETRICAL LUSH GREEN LEAVES --- */}
      <g id="logo-lush-leaves">
        {/* Left Lower Leaf (fanning out wide) */}
        <path
          d="M 250 380 C 180 370, 95 330, 60 280 C 110 260, 200 300, 250 380 Z"
          fill="url(#leaf-gradient-main)"
          stroke="#1b5e20"
          strokeWidth="2.5"
        />
        {/* Left Lower Leaf Vein */}
        <path
          d="M 250 380 Q 155 325, 65 285"
          fill="none"
          stroke="#e8f5e9"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Right Lower Leaf (mirrored) */}
        <path
          d="M 250 380 C 320 370, 405 330, 440 280 C 390 260, 300 300, 250 380 Z"
          fill="url(#leaf-gradient-main)"
          stroke="#1b5e20"
          strokeWidth="2.5"
        />
        {/* Right Lower Leaf Vein */}
        <path
          d="M 250 380 Q 345 325, 435 285"
          fill="none"
          stroke="#e8f5e9"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Left Upper Leaf */}
        <path
          d="M 250 370 C 190 330, 140 280, 125 195 C 180 205, 230 280, 250 370 Z"
          fill="url(#leaf-gradient-main)"
          stroke="#1b5e20"
          strokeWidth="2.5"
        />
        {/* Left Upper Leaf Vein */}
        <path
          d="M 250 370 Q 185 282, 128 201"
          fill="none"
          stroke="#e8f5e9"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Right Upper Leaf (mirrored) */}
        <path
          d="M 250 370 C 310 330, 360 280, 375 195 C 320 205, 270 280, 250 370 Z"
          fill="url(#leaf-gradient-main)"
          stroke="#1b5e20"
          strokeWidth="2.5"
        />
        {/* Right Upper Leaf Vein */}
        <path
          d="M 250 370 Q 315 282, 372 201"
          fill="none"
          stroke="#e8f5e9"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.95"
        />

        {/* Central Vertical Leaf */}
        <path
          d="M 250 395 C 200 345, 205 260, 250 178 C 295 260, 300 345, 250 395 Z"
          fill="url(#leaf-gradient-main)"
          stroke="#1b5e20"
          strokeWidth="3"
        />
        {/* Central Leaf Vein */}
        <path
          d="M 250 395 Q 250 285, 250 183"
          fill="none"
          stroke="#e8f5e9"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.95"
        />
      </g>

      {/* --- LAYER 4: DARK GREEN CRESCENT BASE RING --- */}
      <path
        d="M 85 295 A 185 185 0 0 0 415 295"
        fill="none"
        stroke="#0c562c"
        strokeWidth="28"
        strokeLinecap="round"
      />

      {/* --- LAYER 5: SLOGAN AT THE BOTTOM --- */}
      <text
        x="250"
        y="468"
        fill="#045124"
        fontSize="21"
        fontWeight="bold"
        fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
        textAnchor="middle"
        letterSpacing="0.11em"
      >
        PROTECTING YOUR HARVEST
      </text>
    </svg>
  );
}
