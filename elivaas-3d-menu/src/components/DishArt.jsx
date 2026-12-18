import React from "react";

// Hand-crafted inline SVG food illustrations for each dish family
export default function DishArt({ type }) {
  const stroke = "#1e1b18";
  switch (type) {
    case "curry":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <defs>
            <linearGradient id="curryGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff7b3b" />
              <stop offset="100%" stopColor="#d9381e" />
            </linearGradient>
          </defs>
          <path d="M14 38 Q40 22 66 38" fill="url(#curryGrad)" stroke={stroke} strokeWidth="2.5" />
          <path d="M11 38 H69 C67 59 54 67 40 67 C26 67 13 59 11 38 Z" fill="#f7b733" stroke={stroke} strokeWidth="2.5" />
          <path d="M28 22 Q26 14 31 10 M40 20 Q38 12 43 8 M52 22 Q50 14 55 10" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="32" cy="35" r="3" fill="#fff3c4" />
          <circle cx="48" cy="36" r="2.5" fill="#4ade80" />
        </svg>
      );
    case "roti":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <ellipse cx="40" cy="52" rx="28" ry="12" fill="#d9a05b" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="40" cy="43" rx="28" ry="12" fill="#e8b874" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="40" cy="34" rx="27" ry="11" fill="#f7ca82" stroke={stroke} strokeWidth="2.5" />
          <circle cx="31" cy="32" r="2" fill="#9c5a25" />
          <circle cx="48" cy="35" r="2.5" fill="#9c5a25" />
          <rect x="34" y="25" width="12" height="7" rx="2" fill="#fff7d6" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case "rice":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <path d="M16 40 C18 16 62 16 64 40 Z" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <path d="M11 40 H69 C66 60 54 66 40 66 C26 66 14 60 11 40 Z" fill="#34d399" stroke={stroke} strokeWidth="2.5" />
          <circle cx="34" cy="27" r="2.2" fill="#16a34a" />
          <circle cx="44" cy="29" r="2.2" fill="#f59e0b" />
          <circle cx="40" cy="22" r="2" fill="#16a34a" />
        </svg>
      );
    case "idli":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <ellipse cx="28" cy="46" rx="16" ry="13" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="52" cy="46" rx="16" ry="13" fill="#f8fafc" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="26" r="11" fill="#ff5a36" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="26" r="5" fill="#fbbf24" />
        </svg>
      );
    case "puri":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <circle cx="30" cy="39" r="17" fill="#fbbf24" stroke={stroke} strokeWidth="2.5" />
          <circle cx="51" cy="45" r="16" fill="#f59e0b" stroke={stroke} strokeWidth="2.5" />
          <path d="M23 32 Q30 27 36 32" fill="none" stroke="#fff7d6" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "sandwich":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <polygon points="14,54 66,54 50,20 20,24" fill="#fbbf24" stroke={stroke} strokeWidth="2.5" />
          <path d="M17 42 H60" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 48 H62" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "oats":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <path d="M13 38 H67 C65 59 53 66 40 66 C27 66 15 59 13 38 Z" fill="#fef3c7" stroke={stroke} strokeWidth="2.5" />
          <circle cx="28" cy="34" r="5.5" fill="#ef4444" stroke={stroke} strokeWidth="2" />
          <circle cx="40" cy="31" r="5.5" fill="#3b82f6" stroke={stroke} strokeWidth="2" />
          <circle cx="52" cy="34" r="5.5" fill="#ef4444" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case "egg":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <path d="M18 45 C10 28 25 14 43 16 C62 18 68 35 59 50 C51 64 23 61 18 45 Z" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="40" r="13" fill="#fbbf24" stroke={stroke} strokeWidth="2.5" />
          <circle cx="36" cy="36" r="3.5" fill="#fff7d6" />
        </svg>
      );
    case "pancake":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <ellipse cx="40" cy="56" rx="25" ry="9" fill="#d9822b" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="40" cy="46" rx="25" ry="9" fill="#ea9a3e" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="40" cy="36" rx="24" ry="9" fill="#fbbf24" stroke={stroke} strokeWidth="2.5" />
          <rect x="33" y="25" width="14" height="8" rx="2" fill="#fffbeb" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case "salad":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <circle cx="28" cy="32" r="12" fill="#4ade80" stroke={stroke} strokeWidth="2.2" />
          <circle cx="52" cy="32" r="12" fill="#22c55e" stroke={stroke} strokeWidth="2.2" />
          <circle cx="40" cy="28" r="12" fill="#86efac" stroke={stroke} strokeWidth="2.2" />
          <circle cx="34" cy="33" r="4" fill="#ef4444" />
          <circle cx="48" cy="34" r="4" fill="#fbbf24" />
          <path d="M13 40 H67 C64 60 52 66 40 66 C28 66 16 60 13 40 Z" fill="#ffffff" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case "papad":
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <circle cx="40" cy="40" r="26" fill="#fde047" stroke={stroke} strokeWidth="2.5" />
          <circle cx="28" cy="32" r="2" fill="#92400e" />
          <circle cx="49" cy="30" r="2.2" fill="#92400e" />
          <circle cx="44" cy="48" r="2" fill="#92400e" />
          <circle cx="30" cy="49" r="1.8" fill="#92400e" />
        </svg>
      );
    default: // dessert / gulab jamun
      return (
        <svg viewBox="0 0 80 80" className="dish-svg" aria-hidden="true">
          <circle cx="30" cy="35" r="11" fill="#8b3e1b" stroke={stroke} strokeWidth="2.5" />
          <circle cx="50" cy="35" r="11" fill="#78350f" stroke={stroke} strokeWidth="2.5" />
          <circle cx="40" cy="28" r="10" fill="#9a4822" stroke={stroke} strokeWidth="2.5" />
          <path d="M13 42 H67 C64 61 52 66 40 66 C28 66 16 61 13 42 Z" fill="#ff5a36" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
  }
}
