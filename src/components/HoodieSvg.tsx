"use client";

import React from "react";

interface HoodieSvgProps {
  color?: string;
  ribColor?: string;
  pocketColor?: string;
  hoodLeftColor?: string;
  hoodRightColor?: string;
  customText?: string;
  textColor?: string;
  className?: string;
  style?: React.CSSProperties;
  badgeText?: string;
}

export default function HoodieSvg({
  color = "#1b1b1f",
  ribColor,
  pocketColor,
  hoodLeftColor,
  hoodRightColor,
  customText = "EZZE",
  textColor = "#f59e0b",
  className = "",
  style = {},
  badgeText = "PREMIUM",
}: HoodieSvgProps) {
  // Generate harmonious shades if not explicitly provided
  const rColor = ribColor || darkenColor(color, -15);
  const pColor = pocketColor || darkenColor(color, -5);
  const hlColor = hoodLeftColor || darkenColor(color, 10);
  const hrColor = hoodRightColor || darkenColor(color, -10);

  // Helper function to darken/lighten hex colors slightly for 3D depth
  function darkenColor(hex: string, percent: number): string {
    // Basic hex color shading
    if (!hex.startsWith("#")) return hex;
    let R = parseInt(hex.substring(1, 3), 16);
    let G = parseInt(hex.substring(3, 5), 16);
    let B = parseInt(hex.substring(5, 7), 16);

    R = Math.max(0, Math.min(255, R + percent));
    G = Math.max(0, Math.min(255, G + percent));
    B = Math.max(0, Math.min(255, B + percent));

    const rHex = R.toString(16).padStart(2, "0");
    const gHex = G.toString(16).padStart(2, "0");
    const bHex = B.toString(16).padStart(2, "0");

    return `#${rHex}${gHex}${bHex}`;
  }

  return (
    <svg
      className={`hoodie-svg ${className}`}
      viewBox="0 0 100 100"
      style={{ width: "100%", height: "100%", display: "block", ...style }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="hoodieShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#000" floodOpacity="0.6" />
        </filter>
        <linearGradient id="hoodShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Left Sleeve */}
      <path d="M 20 28 Q 12 38 5 55 Q 3 60 8 63 Q 15 65 24 45 Z" fill={color} />
      
      {/* Right Sleeve */}
      <path d="M 80 28 Q 88 38 95 55 Q 97 60 92 63 Q 85 65 76 45 Z" fill={color} />
      
      {/* Body Base */}
      <path d="M 25 32 Q 50 28 75 32 L 72 75 Q 50 78 28 75 Z" fill={color} filter="url(#hoodieShadow)" />
      
      {/* Bottom Rib */}
      <path d="M 28 75 Q 50 78 72 75 L 71 80 Q 50 83 29 80 Z" fill={rColor} />
      
      {/* Pocket */}
      <path d="M 35 60 Q 50 56 65 60 L 62 72 Q 50 75 38 72 Z" fill={pColor} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
      
      {/* Left Pocket Entry */}
      <path d="M 35 60 L 38 67" stroke="rgba(0,0,0,0.15)" strokeWidth="0.75" />
      {/* Right Pocket Entry */}
      <path d="M 65 60 L 62 67" stroke="rgba(0,0,0,0.15)" strokeWidth="0.75" />
      
      {/* Neck Joint */}
      <path d="M 38 30 Q 50 36 62 30 Q 50 24 38 30 Z" fill={rColor} />
      
      {/* Hood Left */}
      <path d="M 38 30 Q 25 20 35 5 Q 48 2 50 15 Z" fill={hlColor} />
      
      {/* Hood Right */}
      <path d="M 62 30 Q 75 20 65 5 Q 52 2 50 15 Z" fill={hrColor} />
      
      {/* Hood Shadow Overlay */}
      <path d="M 38 30 Q 50 38 62 30 Q 50 22 38 30 Z" fill="url(#hoodShadowGrad)" opacity="0.7" />

      {/* Drawstrings */}
      <path d="M 46 28 Q 45 42 43 45" stroke="#a1a1aa" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M 54 28 Q 55 40 57 43" stroke="#a1a1aa" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      
      {/* Custom chest text - the word EZZE or customized */}
      {customText && (
        <g>
          <text
            x="50"
            y="44"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="900"
            fontSize="7"
            fill={textColor}
            textAnchor="middle"
            letterSpacing="0.8"
            style={{ textTransform: "uppercase" }}
          >
            {customText}
          </text>
          {badgeText && (
            <text
              x="50"
              y="49"
              fontFamily="'Inter', sans-serif"
              fontWeight="600"
              fontSize="2"
              fill="rgba(255, 255, 255, 0.45)"
              textAnchor="middle"
              letterSpacing="2.5"
              style={{ textTransform: "uppercase" }}
            >
              {badgeText}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
