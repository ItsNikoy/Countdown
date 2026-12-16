import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import ReactDOM from 'react-dom';

const IconSparkles = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const IconCalendar = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const IconClock = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconHeart = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const IconGift = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zm0 0h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" />
  </svg>
);

const IconParty = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);

const IconTree = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L3 14h5l-3 6h14l-3-6h5L12 2zM12 20v2" />
  </svg>
);

const IconUtensils = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V2M6 6V2m12 4V2M4 10h16M6 10v12m12-12v12" />
  </svg>
);

const IconFlame = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const IconBell = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const IconCompass = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a10 10 0 100-20 10 10 0 000 20zm5-13l-3 7-7 3 3-7 7-3z" />
  </svg>
);

const IconSearch = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const IconVolume = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M11 5L6 9H2v6h4l5 4V5z" />
  </svg>
);

const IconVolumeOff = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
  </svg>
);

const IconPlay = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const IconPause = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const IconSkipBack = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
  </svg>
);

const IconSkipForward = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
  </svg>
);

const IconPower = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 11-12.728 0M12 3v9" />
  </svg>
);

const IconSun = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const IconSnowflake = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
    <g strokeLinecap="round" strokeLinejoin="round">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 12 12)`}>
          <line x1="12" y1="12" x2="12" y2="2" />
          <line x1="12" y1="6.4" x2="9.3" y2="3.7" />
          <line x1="12" y1="6.4" x2="14.7" y2="3.7" />
        </g>
      ))}
    </g>
  </svg>
);

const IconMoon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const IconMaximize = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
  </svg>
);

const IconMinimize = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const IconCheck = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const IconGlobe = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V7a2 2 0 00-2-2h-2c-.5 0-1-.2-1.414-.586L12 2.5M12 22a10 10 0 100-20 10 10 0 000 20z" />
  </svg>
);

const IconMusic = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
  </svg>
);

const IconChevronDown = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const IconKeyboard = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <rect x="2" y="4" width="20" height="16" rx="3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10" />
  </svg>
);

const IconSettings = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ICON_COMPONENTS = {
  Bell: IconBell,
  TreePine: IconTree,
  PartyPopper: IconParty,
  Flame: IconFlame,
  Sparkles: IconSparkles,
  Utensils: IconUtensils,
  Compass: IconCompass,
  Gift: IconGift,
  Heart: IconHeart,
  Globe: IconGlobe,
  Sun: IconSun,
  Snowflake: IconSnowflake
};

const IconMapper = React.memo(({ name, className = "w-5 h-5" }) => {
  const Component = ICON_COMPONENTS[name] || IconSparkles;
  return <Component className={className} />;
});

const getNthWeekdayOfMonth = (year, monthZeroIndexed, weekday, nth) => {
  const firstDay = new Date(year, monthZeroIndexed, 1).getDay();
  const offset = (weekday - firstDay + 7) % 7;
  return new Date(year, monthZeroIndexed, 1 + offset + (nth - 1) * 7, 0, 0, 0, 0);
};

const getEasterSunday = (year) => {
  // Jean Meeus, Astronomical Algorithms (Ch. 7, Gregorian Easter)
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month, day, 0, 0, 0, 0);
};

const jdeToLocalMidnightDate = (jde) => {
  // Convert Julian Ephemeris Day (JDE) to local calendar date (00:00:00.000)
  const utcMillis = (jde - 2440587.5) * 86400000;
  const d = new Date(utcMillis);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
};

const getMeeusSolsticeJDE = (year, isWinter) => {
  // Jean Meeus, Astronomical Algorithms (2nd ed., Ch. 27, Table 27.B for 1000 to 3000)
  const y = (year - 2000) / 1000;
  const y2 = y * y;
  const y3 = y2 * y;
  const y4 = y3 * y;

  const jde0 = isWinter
    ? 2451900.05952 + 365242.74049 * y - 0.06223 * y2 - 0.00823 * y3 + 0.00038 * y4
    : 2451716.56767 + 365241.62603 * y + 0.00325 * y2 + 0.00088 * y3 - 0.00002 * y4;

  const T = (jde0 - 2451545.0) / 36525;
  const rad = Math.PI / 180;
  const W = (35999.373 * T - 2.47) * rad;
  const deltaLambda = 1 + 0.0334 * Math.cos(W) + 0.0007 * Math.cos(2 * W);

  // Leading Meeus periodic terms for solstice corrections (0.00001 day precision)
  const S =
    485 * Math.cos((324.96 + 1934.136 * T) * rad) +
    203 * Math.cos((337.23 + 32964.467 * T) * rad) +
    199 * Math.cos((342.08 + 20.186 * T) * rad) +
    182 * Math.cos((27.85 + 445267.112 * T) * rad) +
    156 * Math.cos((73.14 + 45036.886 * T) * rad) +
    136 * Math.cos((171.52 + 22518.443 * T) * rad) +
    77 * Math.cos((222.54 + 65928.934 * T) * rad);

  return jde0 + (0.00001 * S) / deltaLambda;
};

const getAstronomicalSolsticeDate = (year, isWinter) => {
  return jdeToLocalMidnightDate(getMeeusSolsticeJDE(year, isWinter));
};

const getMeeusNewMoonJDE = (k) => {
  // Jean Meeus, Astronomical Algorithms (2nd ed., Ch. 49, Phases of the Moon)
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  const rad = Math.PI / 180;

  let JDE =
    2451550.09766 +
    29.530588861 * k +
    0.00015437 * T2 -
    0.000000150 * T3 +
    0.00000000073 * T4;

  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  const E2 = E * E;

  const M = (2.5534 + 29.10535670 * k - 0.0000014 * T2 - 0.00000011 * T3) * rad;
  const Mp = (201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4) * rad;
  const F = (160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4) * rad;
  const Omega = (124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3) * rad;

  const A1 = (299.77 + 0.107408 * k - 0.009173 * T2) * rad;
  const A2 = (251.88 + 0.016321 * k) * rad;
  const A3 = (251.18 + 26.651802 * k) * rad;
  const A4 = (349.2 + 36.412478 * k) * rad;
  const A5 = (140.4 + 14.179461 * k) * rad;
  const A6 = (15.8 + 13.817304 * k) * rad;
  const A7 = (125.2 + 1.014016 * k) * rad;
  const A8 = (182.7 + 0.224175 * k) * rad;
  const A9 = (14.2 + 0.712737 * k) * rad;
  const A10 = (273.3 + 1.993807 * k) * rad;
  const A11 = (194.8 + 0.361624 * k) * rad;
  const A12 = (335.6 + 0.873201 * k) * rad;
  const A13 = (210.9 + 0.843294 * k) * rad;
  const A14 = (119.9 + 0.114935 * k) * rad;

  JDE +=
    -0.40720 * Math.sin(Mp) +
    0.17241 * E * Math.sin(M) +
    0.01608 * Math.sin(2 * Mp) +
    0.01039 * Math.sin(2 * F) +
    0.00739 * E * Math.sin(Mp - M) -
    0.00514 * E * Math.sin(Mp + M) +
    0.00208 * E2 * Math.sin(2 * M) -
    0.00111 * Math.sin(Mp - 2 * F) -
    0.00057 * Math.sin(Mp + 2 * F) +
    0.00056 * E * Math.sin(2 * Mp + M) -
    0.00042 * Math.sin(3 * Mp) +
    0.00042 * E * Math.sin(M + 2 * F) +
    0.00038 * E * Math.sin(M - 2 * F) -
    0.00024 * E * Math.sin(2 * Mp - M) -
    0.00017 * Math.sin(Omega) -
    0.00007 * Math.sin(Mp + 2 * M) +
    0.00004 * Math.sin(2 * Mp - 2 * F) +
    0.00004 * Math.sin(3 * M) +
    0.00003 * Math.sin(Mp + M - 2 * F) +
    0.00003 * Math.sin(2 * Mp + 2 * F) -
    0.00003 * Math.sin(Mp + M + 2 * F) +
    0.00003 * Math.sin(Mp - M + 2 * F) -
    0.00002 * Math.sin(Mp - M - 2 * F) -
    0.00002 * Math.sin(3 * Mp + M) +
    0.00002 * Math.sin(4 * Mp);

  JDE +=
    0.000325 * Math.sin(A1) +
    0.000165 * Math.sin(A2) +
    0.000164 * Math.sin(A3) +
    0.000126 * Math.sin(A4) +
    0.000110 * Math.sin(A5) +
    0.000062 * Math.sin(A6) +
    0.000060 * Math.sin(A7) +
    0.000056 * Math.sin(A8) +
    0.000047 * Math.sin(A9) +
    0.000042 * Math.sin(A10) +
    0.000040 * Math.sin(A11) +
    0.000037 * Math.sin(A12) +
    0.000035 * Math.sin(A13) +
    0.000023 * Math.sin(A14);

  return JDE;
};

const getMeeusNewMoonUTC = (k) => {
  return new Date((getMeeusNewMoonJDE(k) - 2440587.5) * 86400000);
};

const getInfiniteLunarNewYear = (year) => {
  // Find the new moon after winter solstice and second new moon after solstice using Meeus Ch. 49 & Ch. 27
  const prevWinterSolsticeJDE = getMeeusSolsticeJDE(year - 1, true);
  const kApprox = Math.round((prevWinterSolsticeJDE - 2451550.09766) / 29.530588861);

  const newMoonsAfterSolstice = [];
  for (let dk = -2; dk <= 4; dk++) {
    const nmJDE = getMeeusNewMoonJDE(kApprox + dk);
    if (nmJDE > prevWinterSolsticeJDE) {
      newMoonsAfterSolstice.push(nmJDE);
    }
  }

  newMoonsAfterSolstice.sort((a, b) => a - b);
  const cnyJDE = newMoonsAfterSolstice[1] || newMoonsAfterSolstice[0];
  if (cnyJDE) {
    // Beijing Time (UTC+8) calendar day per Chinese astronomical lunisolar rule
    const cstDate = new Date((cnyJDE - 2440587.5) * 86400000 + 8 * 3600000);
    return new Date(cstDate.getUTCFullYear(), cstDate.getUTCMonth(), cstDate.getUTCDate(), 0, 0, 0, 0);
  }
  return new Date(year, 1, 10, 0, 0, 0, 0);
};

const getInfiniteDiwali = (year) => {
  // Search lunations around autumn/early winter aligned to evening Pradosh/sunset Amavasya in IST (UTC+5:30)
  const kApprox = Math.round((year + 0.82 - 2000) * 12.3685);
  for (let dk = -2; dk <= 2; dk++) {
    const nm = getMeeusNewMoonUTC(kApprox + dk);
    // Shift to IST (+5.5h) and subtract 6h so late-night/early-morning lunations align to evening Amavasya
    const istSunsetAligned = new Date(nm.getTime() + 5.5 * 3600000 - 6 * 3600000);
    const m = istSunsetAligned.getUTCMonth();
    const d = istSunsetAligned.getUTCDate();
    if (istSunsetAligned.getUTCFullYear() === year && ((m === 9 && d >= 10) || m === 10 || (m === 11 && d <= 5))) {
      return new Date(year, m, d, 0, 0, 0, 0);
    }
  }
  return new Date(year, 10, 1, 0, 0, 0, 0);
};

const getDynamicHolidayDateForYear = (eventObj, year) => {
  if (!eventObj) return new Date(year, 0, 1);

  switch (eventObj.rule) {
    case 'lunar-ny':
      return getInfiniteLunarNewYear(year);
    case 'family-day':
      return getNthWeekdayOfMonth(year, 1, 1, 3);
    case 'dst-start': {
      const d = getNthWeekdayOfMonth(year, 2, 0, 2);
      return new Date(new Date(year, 2, d.getDate(), 1, 59, 59, 999).getTime() + 1);
    }
    case 'easter':
      return getEasterSunday(year);
    case 'victoria-day': {
      const may25 = new Date(year, 4, 25, 0, 0, 0, 0);
      const dayOfWeek = may25.getDay();
      const diff = dayOfWeek === 1 ? 7 : (dayOfWeek + 6) % 7;
      return new Date(year, 4, 25 - diff, 0, 0, 0, 0);
    }
    case 'summer-solstice':
      return getAstronomicalSolsticeDate(year, false);
    case 'thanksgiving-ca':
      return getNthWeekdayOfMonth(year, 9, 1, 2);
    case 'thanksgiving-us':
      return getNthWeekdayOfMonth(year, 10, 4, 4);
    case 'dst-end': {
      const d = getNthWeekdayOfMonth(year, 10, 0, 1);
      return new Date(new Date(year, 10, d.getDate(), 1, 59, 59, 999).getTime() + 1);
    }
    case 'diwali':
      return getInfiniteDiwali(year);
    case 'winter-solstice':
      return getAstronomicalSolsticeDate(year, true);
    default: {
      if (typeof eventObj.month === 'number' && typeof eventObj.day === 'number') {
        return new Date(year, eventObj.month, eventObj.day, 0, 0, 0, 0);
      }
      return new Date(year, 0, 1);
    }
  }
};

const HOLIDAY_CATALOG = [
  {
    id: 'nye-day',
    title: "New Year's Day",
    category: 'global',
    month: 0,
    day: 1,
    icon: 'Bell',
    defaultTrack: 'song',
    defaultFx: 'fireworks',
    description: 'Fresh beginnings, new goals, and worldwide celebrations welcoming the new year.',
    quote: 'Tomorrow is the first blank page of a 365-page book. Write a good one.',
    themeBg: 'from-amber-950 via-slate-900 to-indigo-950'
  },
  {
    id: 'lunar-ny',
    title: 'Lunar New Year',
    category: 'global',
    rule: 'lunar-ny',
    icon: 'Flame',
    defaultTrack: 'ambient',
    defaultFx: 'embers',
    description: 'Spring Festival celebrating family reunions, red envelopes, lanterns, and good fortune.',
    quote: 'May prosperity and happiness follow you wherever you go.',
    themeBg: 'from-red-950 via-slate-900 to-amber-950'
  },
  {
    id: 'valentines',
    title: "Valentine's Day",
    category: 'global',
    month: 1,
    day: 14,
    icon: 'Heart',
    defaultTrack: 'ambient',
    defaultFx: 'hearts',
    description: 'A romantic day celebrating love, affection, chocolates, and appreciation.',
    quote: 'Where there is love there is life.',
    themeBg: 'from-rose-950 via-slate-900 to-pink-950'
  },
  {
    id: 'family-day',
    title: 'Family Day',
    category: 'global',
    rule: 'family-day',
    icon: 'Heart',
    defaultTrack: 'ambient',
    defaultFx: 'hearts',
    description: 'A dedicated holiday to celebrate togetherness, appreciation, and spending quality time with loved ones.',
    quote: 'Family is not an important thing. It’s everything.',
    themeBg: 'from-sky-950 via-slate-900 to-indigo-950'
  },
  {
    id: 'dst-start',
    title: 'Daylight Saving Time Begins',
    category: 'seasonal',
    rule: 'dst-start',
    isDST: true,
    icon: 'Compass',
    defaultTrack: 'ambient',
    defaultFx: 'petals',
    description: 'Spring forward 1 hour at 2:00 AM! Enjoy an extra hour of evening daylight as summer approaches.',
    quote: 'Spring forward, fall back — step into brighter longer days.',
    themeBg: 'from-amber-950 via-orange-950 to-slate-950'
  },
  {
    id: 'st-patricks',
    title: "St. Patrick's Day",
    category: 'global',
    month: 2,
    day: 17,
    icon: 'Sparkles',
    defaultTrack: 'ambient',
    defaultFx: 'shamrocks',
    description: 'Celebrating Irish culture, shamrocks, parades, and all things green.',
    quote: 'May your troubles be less and your blessings be more.',
    themeBg: 'from-emerald-950 via-slate-900 to-teal-950'
  },
  {
    id: 'easter-sunday',
    title: 'Easter Sunday',
    category: 'global',
    rule: 'easter',
    icon: 'Sparkles',
    defaultTrack: 'ambient',
    defaultFx: 'petals',
    description: 'A global celebration of renewal, spring, family gatherings, and egg hunts.',
    quote: 'Spring is nature’s way of saying, ‘Let’s party!’',
    themeBg: 'from-yellow-950 via-slate-900 to-emerald-950'
  },
  {
    id: 'april-fools',
    title: "April Fools' Day",
    category: 'global',
    month: 3,
    day: 1,
    icon: 'PartyPopper',
    defaultTrack: 'ambient',
    defaultFx: 'petals',
    description: 'A day filled with playful pranks, harmless jokes, laughter, and lighthearted trickery!',
    quote: 'Laughter is timeless, imagination has no age, and dreams are forever.',
    themeBg: 'from-purple-950 via-slate-900 to-amber-950'
  },
  {
    id: 'earth-day',
    title: 'Earth Day',
    category: 'global',
    month: 3,
    day: 22,
    icon: 'Globe',
    defaultTrack: 'ambient',
    defaultFx: 'petals',
    description: 'A global movement celebrating environmental protection and nature.',
    quote: 'The earth has music for those who listen.',
    themeBg: 'from-emerald-950 via-slate-900 to-blue-950'
  },
  {
    id: 'victoria-day',
    title: 'Victoria Day',
    category: 'global',
    rule: 'victoria-day',
    icon: 'PartyPopper',
    defaultTrack: 'ambient',
    defaultFx: 'fireworks',
    description: "Celebrating Sovereign Queen Victoria's birthday, marking the unofficial kickoff of summer with fireworks, outdoor gatherings, and long weekend festivities.",
    quote: 'May the sun shine warm upon your face and laughter light your holiday.',
    themeBg: 'from-indigo-950 via-purple-900 to-slate-950'
  },
  {
    id: 'midsummer',
    title: 'Midsummer Solstice',
    category: 'seasonal',
    rule: 'summer-solstice',
    icon: 'Sun',
    defaultTrack: 'ambient',
    defaultFx: 'embers',
    description: 'The longest day of the year celebrated with bonfires, music, and summer warmth.',
    quote: 'Live in the sunshine, swim the sea, drink the wild air.',
    themeBg: 'from-amber-950 via-slate-900 to-yellow-950'
  },
  {
    id: 'canada-day',
    title: 'Canada Day',
    category: 'global',
    month: 6,
    day: 1,
    icon: 'PartyPopper',
    defaultTrack: 'ambient',
    defaultFx: 'fireworks',
    description: 'Celebrating the anniversary of Confederation with national pride, parades, fireworks, and festivities across the nation.',
    quote: 'Canada is the linchpin of the English-speaking world.',
    themeBg: 'from-red-950 via-slate-900 to-rose-950'
  },
  {
    id: 'thanksgiving-canada',
    title: 'Canadian Thanksgiving',
    category: 'global',
    rule: 'thanksgiving-ca',
    icon: 'Utensils',
    defaultTrack: 'ambient',
    defaultFx: 'leaves',
    description: 'An autumn celebration giving thanks for the autumn harvest, family gatherings, and traditions across Canada.',
    quote: 'Gratitude turns what we have into enough.',
    themeBg: 'from-red-950 via-amber-900 to-slate-950'
  },
  {
    id: 'thanksgiving-us',
    title: 'US Thanksgiving',
    category: 'global',
    rule: 'thanksgiving-us',
    icon: 'Utensils',
    defaultTrack: 'ambient',
    defaultFx: 'leaves',
    description: 'An autumn harvest holiday celebrated on the fourth Thursday of November with family gatherings, feasts, and gratitude.',
    quote: 'Gratitude turns what we have into enough.',
    themeBg: 'from-amber-950 via-orange-950 to-slate-950'
  },
  {
    id: 'halloween',
    title: 'Halloween',
    category: 'seasonal',
    month: 9,
    day: 31,
    icon: 'Sparkles',
    defaultTrack: 'halloween',
    defaultFx: 'spooky',
    description: 'Spooky costumes, pumpkin carving, and trick-or-treating fun.',
    quote: 'Double, double toil and trouble; Fire burn and caldron bubble.',
    themeBg: 'from-orange-950 via-slate-900 to-purple-950'
  },
  {
    id: 'dst-end',
    title: 'Daylight Saving Time Ends',
    category: 'seasonal',
    rule: 'dst-end',
    isDST: true,
    icon: 'Compass',
    defaultTrack: 'ambient',
    defaultFx: 'leaves',
    description: 'Fall back 1 hour at 2:00 AM! Enjoy an extra hour of sleep as winter approaches.',
    quote: 'An extra hour of restful sleep as autumn settles in.',
    themeBg: 'from-slate-950 via-indigo-950 to-blue-950'
  },
  {
    id: 'diwali',
    title: 'Diwali',
    category: 'global',
    rule: 'diwali',
    icon: 'Flame',
    defaultTrack: 'ambient',
    defaultFx: 'embers',
    description: 'The festival of lights symbolizing victory of light over darkness.',
    quote: 'May the lights illuminate your life with happiness and prosperity.',
    themeBg: 'from-amber-900 via-rose-950 to-slate-900'
  },
  {
    id: 'remembrance-day',
    title: 'Remembrance Day',
    category: 'global',
    month: 10,
    day: 11,
    icon: 'Heart',
    defaultTrack: 'ambient',
    defaultFx: 'poppies',
    description: 'A solemn day of honor to remember and tribute all armed forces members who died in the line of duty.',
    quote: 'Lest we forget.',
    themeBg: 'from-slate-950 via-red-950 to-slate-900'
  },
  {
    id: 'solstice',
    title: 'Winter Solstice',
    category: 'seasonal',
    rule: 'winter-solstice',
    icon: 'Snowflake',
    defaultTrack: 'song',
    defaultFx: 'snow',
    description: 'The shortest day and longest night of the year, marking the return of light.',
    quote: 'In the depth of winter, I finally learned that within me there lay an invincible summer.',
    themeBg: 'from-blue-950 via-slate-900 to-indigo-950'
  },
  {
    id: 'xmas-eve',
    title: 'Christmas Eve',
    category: 'global',
    month: 11,
    day: 24,
    icon: 'TreePine',
    defaultTrack: 'song',
    defaultFx: 'snow',
    description: 'The magical night before Christmas filled with anticipation, family, carols, and cozy warmth.',
    quote: 'Twas the night before Christmas...',
    themeBg: 'from-emerald-950 via-slate-900 to-rose-950'
  },
  {
    id: 'xmas',
    title: 'Christmas Day',
    category: 'global',
    month: 11,
    day: 25,
    icon: 'TreePine',
    defaultTrack: 'song',
    defaultFx: 'snow',
    description: 'A global festival of joy, family gatherings, giving, and festive warmth.',
    quote: 'Peace on earth and goodwill to all.',
    themeBg: 'from-emerald-900 via-slate-900 to-rose-950'
  },
  {
    id: 'boxing-day',
    title: 'Boxing Day',
    category: 'global',
    month: 11,
    day: 26,
    icon: 'Gift',
    defaultTrack: 'song',
    defaultFx: 'snow',
    description: 'Post-Christmas tradition of shopping deals, relaxation, and sharing blessings.',
    quote: 'Generosity is the heart of every holiday.',
    themeBg: 'from-blue-950 via-slate-900 to-teal-950'
  },
  {
    id: 'nye-eve',
    title: "New Year's Eve",
    category: 'global',
    month: 11,
    day: 31,
    icon: 'Bell',
    defaultTrack: 'song',
    defaultFx: 'fireworks',
    description: 'Countdowns, fireworks, toasts, and celebrating memories of the passing year as midnight approaches.',
    quote: 'Cheers to a new year and another chance for us to get it right.',
    themeBg: 'from-purple-950 via-amber-950 to-slate-950'
  }
];

const FX_MODES = [
  'auto',
  'snow',
  'stars',
  'hearts',
  'leaves',
  'fireworks',
  'embers',
  'petals',
  'spooky',
  'shamrocks',
  'poppies',
  'off'
];

const FX_PRESET_LABELS = {
  auto: 'Auto (Holiday)',
  snow: 'Snow',
  stars: 'Stars',
  hearts: 'Hearts',
  leaves: 'Leaves',
  fireworks: 'Fireworks',
  embers: 'Embers',
  petals: 'Petals',
  spooky: 'Spooky Bats',
  shamrocks: 'Shamrocks',
  poppies: 'Poppies',
  off: 'Off'
};

const WINTER_EVENT_IDS = new Set([
  'nye-day',
  'lunar-ny',
  'valentines',
  'family-day',
  'solstice',
  'xmas-eve',
  'xmas',
  'boxing-day',
  'nye-eve'
]);

const CANADA_EVENT_IDS = new Set([
  'family-day',
  'victoria-day',
  'canada-day',
  'thanksgiving-canada',
  'remembrance-day',
  'boxing-day'
]);

const applyTargetTimeOfDay = (baseDate, eventObj, targetTimeMode) => {
  const target = new Date(baseDate.getTime());
  if (isNaN(target.getTime())) return new Date();

  const isDST = Boolean(
    eventObj &&
    (eventObj.isDST || eventObj.id === 'dst-start' || eventObj.id === 'dst-end' || eventObj.title?.includes('Daylight Saving'))
  );

  if (isDST) {
    return new Date(new Date(target.getFullYear(), target.getMonth(), target.getDate(), 1, 59, 59, 999).getTime() + 1);
  }

  if (targetTimeMode === 'PM') {
    target.setHours(12, 0, 0, 0);
    return target;
  }

  target.setHours(0, 0, 0, 0);
  return target;
};

const getNextTargetDate = (eventObj, now, targetTimeMode = 'AM') => {
  const currentYear = now.getFullYear();
  let candidate = applyTargetTimeOfDay(
    getDynamicHolidayDateForYear(eventObj, currentYear),
    eventObj,
    targetTimeMode
  );

  if (candidate.getTime() <= now.getTime()) {
    candidate = applyTargetTimeOfDay(
      getDynamicHolidayDateForYear(eventObj, currentYear + 1),
      eventObj,
      targetTimeMode
    );
  }
  return candidate;
};

const computeCountdown = (eventObj, now, targetTimeMode = 'AM') => {
  const currentYear = now.getFullYear();
  const baseDateThisYear = getDynamicHolidayDateForYear(eventObj, currentYear);
  const todayTarget = applyTargetTimeOfDay(baseDateThisYear, eventObj, targetTimeMode);
  const nowSecMs = Math.floor(now.getTime() / 1000) * 1000;

  if (
    now.getMonth() === baseDateThisYear.getMonth() &&
    now.getDate() === baseDateThisYear.getDate() &&
    nowSecMs >= todayTarget.getTime()
  ) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true, targetDate: todayTarget };
  }

  const nextTarget = getNextTargetDate(eventObj, now, targetTimeMode);
  const totalSecs = Math.round((nextTarget.getTime() - nowSecMs) / 1000);
  if (totalSecs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true, targetDate: nextTarget };
  }

  return {
    days: Math.floor(totalSecs / 86400),
    hours: Math.floor((totalSecs % 86400) / 3600),
    minutes: Math.floor((totalSecs % 3600) / 60),
    seconds: totalSecs % 60,
    isToday: false,
    targetDate: nextTarget
  };
};

let serverClockOffsetMs = 0;
let syncedBaseEpochMs = Date.now();
let syncedBasePerfMs = typeof performance !== 'undefined' ? performance.now() : 0;
let isTimeSyncInFlight = false;
let timeSyncGeneration = 0;

const setSyncedClockBaseline = (offsetMs) => {
  serverClockOffsetMs = offsetMs;
  syncedBaseEpochMs = Date.now() + offsetMs;
  syncedBasePerfMs = typeof performance !== 'undefined' ? performance.now() : 0;
};

const getSyncedNowMs = () => {
  if (typeof performance !== 'undefined') {
    const elapsedPerf = performance.now() - syncedBasePerfMs;
    const expectedEpoch = syncedBaseEpochMs + elapsedPerf;
    const currentWallEpoch = Date.now() + serverClockOffsetMs;
    // Re-anchor immediately if wall clock shifts (> 1s)
    if (Math.abs(currentWallEpoch - expectedEpoch) > 1000) {
      syncedBaseEpochMs = currentWallEpoch;
      syncedBasePerfMs = performance.now();
      return currentWallEpoch;
    }
    return expectedEpoch;
  }
  return Date.now() + serverClockOffsetMs;
};

const TIME_SERVER_ENDPOINTS = [
  {
    url: 'https://www.cloudflare.com/cdn-cgi/trace',
    isText: true,
    parse: (text) => {
      const match = String(text).match(/^ts=([0-9]+(?:\.[0-9]+)?)/m);
      if (!match) return null;
      const sec = parseFloat(match[1]);
      if (!Number.isFinite(sec) || sec <= 0) return null;
      return { serverMs: sec * 1000, hasSubSecond: match[1].includes('.') };
    }
  },
  {
    url: 'https://time.now/developer/api/timezone/Etc/UTC',
    parse: (data) => {
      if (data?.unixtime) {
        const u = Number(data.unixtime);
        if (Number.isFinite(u) && u > 0) return { serverMs: u * 1000, hasSubSecond: false };
      }
      if (data?.datetime && /(?:Z|[+-]\d{2}:?\d{2})$/i.test(String(data.datetime))) {
        const ms = Date.parse(String(data.datetime));
        if (Number.isFinite(ms)) return { serverMs: ms, hasSubSecond: /\.\d+/.test(String(data.datetime)) };
      }
      return null;
    }
  }
];

const syncWithTimeServers = async (forceReset = false) => {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    timeSyncGeneration += 1;
    isTimeSyncInFlight = false;
    if (serverClockOffsetMs !== 0) setSyncedClockBaseline(0);
    return false;
  }
  if (forceReset) {
    timeSyncGeneration += 1;
    isTimeSyncInFlight = false;
  } else if (isTimeSyncInFlight) {
    return false;
  }
  isTimeSyncInFlight = true;
  const requestGen = ++timeSyncGeneration;

  const probeEndpoint = async (endpoint) => {
    let best = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (requestGen !== timeSyncGeneration || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
        return null;
      }
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timeoutId = controller ? setTimeout(() => controller.abort(), 300) : null;
      try {
        const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
        const wallStart = Date.now();
        const sep = endpoint.url.includes('?') ? '&' : '?';
        const res = await fetch(`${endpoint.url}${sep}_t=${Math.floor(wallStart)}`, {
          cache: 'no-store',
          signal: controller ? controller.signal : undefined
        });
        if (timeoutId) clearTimeout(timeoutId);
        if (!res.ok) break;
        const payload = endpoint.isText ? await res.text() : await res.json();
        const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
        const parsed = endpoint.parse(payload);

        if (parsed && Number.isFinite(parsed.serverMs) && parsed.serverMs > 0) {
          const rtt = Math.max(0, t1 - t0);
          if (rtt > 280) continue;

          const estimatedLocalAtResponse = wallStart + rtt / 2;
          const correctedServerMs = parsed.hasSubSecond ? parsed.serverMs : parsed.serverMs + 500;
          const offset = Math.round(correctedServerMs - estimatedLocalAtResponse);

          // Reject any bogus/timezone-skewed server offset beyond +/- 5 seconds
          if (Math.abs(offset) > 5000) break;

          if (!best || rtt < best.rtt) {
            best = { rtt, offset };
          }
          if (rtt <= 140) break;
        } else {
          break;
        }
      } catch (e) {
        if (timeoutId) clearTimeout(timeoutId);
        break;
      }
    }
    return best;
  };

  try {
    // Resolve as soon as the first fast valid server responds so a slow secondary endpoint never blocks reconnects
    const validSample = await new Promise((resolve) => {
      let pending = TIME_SERVER_ENDPOINTS.length;
      let resolved = false;
      TIME_SERVER_ENDPOINTS.forEach((ep) => {
        probeEndpoint(ep).then((sample) => {
          if (resolved) return;
          if (sample) {
            resolved = true;
            resolve(sample);
            return;
          }
          pending -= 1;
          if (pending <= 0) {
            resolved = true;
            resolve(null);
          }
        });
      });
    });

    if (requestGen !== timeSyncGeneration || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      if (serverClockOffsetMs !== 0) setSyncedClockBaseline(0);
      return false;
    }

    if (validSample) {
      // Ignore sub-250ms network jitter so local clock stays steady unless genuinely drifted
      const cleanOffset = Math.abs(validSample.offset) < 250 ? 0 : validSample.offset;
      if (Math.abs(cleanOffset - serverClockOffsetMs) >= 250) {
        setSyncedClockBaseline(cleanOffset);
      }
      return true;
    }

    if (serverClockOffsetMs !== 0) {
      setSyncedClockBaseline(0);
    }
    return false;
  } finally {
    if (requestGen === timeSyncGeneration) {
      isTimeSyncInFlight = false;
    }
  }
};

const PLAYABLE_TRACKS = ['ambient', 'song', 'halloween', 'timed'];

const TRACK_LABELS = {
  ambient: 'Looping Chimes',
  song: 'We Wish You A Merry Christmas',
  halloween: 'Halloween Song (Piano)',
  timed: 'Timed Chimes',
  off: 'Festive Pulse (Muted)'
};

const MERRY_CHRISTMAS_MELODY = [
  { note: 392.00, duration: 0.4 }, { note: 523.25, duration: 0.4 }, { note: 523.25, duration: 0.2 }, { note: 587.33, duration: 0.2 },
  { note: 523.25, duration: 0.2 }, { note: 493.88, duration: 0.2 }, { note: 440.00, duration: 0.4 }, { note: 440.00, duration: 0.4 },
  { note: 440.00, duration: 0.4 }, { note: 587.33, duration: 0.4 }, { note: 587.33, duration: 0.2 }, { note: 659.25, duration: 0.2 },
  { note: 587.33, duration: 0.2 }, { note: 523.25, duration: 0.2 }, { note: 493.88, duration: 0.4 }, { note: 392.00, duration: 0.4 },
  { note: 392.00, duration: 0.4 }, { note: 659.25, duration: 0.4 }, { note: 659.25, duration: 0.2 }, { note: 698.46, duration: 0.2 },
  { note: 659.25, duration: 0.2 }, { note: 587.33, duration: 0.2 }, { note: 523.25, duration: 0.4 }, { note: 440.00, duration: 0.4 },
  { note: 392.00, duration: 0.2 }, { note: 392.00, duration: 0.2 }, { note: 440.00, duration: 0.4 }, { note: 587.33, duration: 0.4 },
  { note: 493.88, duration: 0.4 }, { note: 523.25, duration: 0.8 },
  { note: 392.00, duration: 0.4 }, { note: 523.25, duration: 0.4 }, { note: 523.25, duration: 0.4 }, { note: 523.25, duration: 0.4 },
  { note: 493.88, duration: 0.8 }, { note: 493.88, duration: 0.4 }, { note: 523.25, duration: 0.4 }, { note: 493.88, duration: 0.4 },
  { note: 440.00, duration: 0.4 }, { note: 392.00, duration: 0.8 },
  { note: 587.33, duration: 0.4 }, { note: 659.25, duration: 0.4 }, { note: 587.33, duration: 0.4 }, { note: 523.25, duration: 0.4 },
  { note: 783.99, duration: 0.4 },
  { note: 392.00, duration: 0.4 },
  { note: 392.00, duration: 0.2 }, { note: 392.00, duration: 0.2 },
  { note: 440.00, duration: 0.4 }, { note: 587.33, duration: 0.4 }, { note: 493.88, duration: 0.4 }, { note: 523.25, duration: 0.8 }
];

const SPOOKY_SKELETONS_MELODY = [
  { note: 392.00, duration: 0.22 }, { note: 392.00, duration: 0.22 },
  { note: 415.30, duration: 0.22 }, { note: 349.23, duration: 0.22 },
  { note: 392.00, duration: 0.28 }, { note: 311.13, duration: 0.28 },
  { note: 293.66, duration: 0.55 }, { note: 0.001,  duration: 0.15 },

  { note: 392.00, duration: 0.22 }, { note: 392.00, duration: 0.22 },
  { note: 415.30, duration: 0.22 }, { note: 349.23, duration: 0.22 },
  { note: 293.66, duration: 0.28 }, { note: 311.13, duration: 0.28 },
  { note: 261.63, duration: 0.55 }, { note: 0.001,  duration: 0.20 },

  { note: 392.00, duration: 0.22 }, { note: 392.00, duration: 0.22 },
  { note: 415.30, duration: 0.22 }, { note: 349.23, duration: 0.22 },
  { note: 392.00, duration: 0.28 }, { note: 311.13, duration: 0.28 },
  { note: 293.66, duration: 0.55 }, { note: 0.001,  duration: 0.15 },

  { note: 392.00, duration: 0.22 }, { note: 349.23, duration: 0.22 },
  { note: 311.13, duration: 0.22 }, { note: 293.66, duration: 0.28 },
  { note: 261.63, duration: 0.70 }, { note: 0.001,  duration: 0.35 }
];

const TIMED_CHIMES_MELODY = Array.from({ length: 60 }).map(() => ({
  note: 523.25,
  duration: 1.0
}));

const TRACK_DURATIONS = {
  ambient: 60.0,
  song: Number(MERRY_CHRISTMAS_MELODY.reduce((acc, n) => acc + n.duration, 0).toFixed(3)),
  halloween: Number(SPOOKY_SKELETONS_MELODY.reduce((acc, n) => acc + n.duration, 0).toFixed(3)),
  timed: 60.0,
  off: 10.0
};

const formatTrackTime = (secs) => {
  const safe = Math.max(0, Math.floor(secs || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

let cachedCarrierWavUrl = null;
const getSilentWavUrl = () => {
  if (cachedCarrierWavUrl) return cachedCarrierWavUrl;
  if (typeof Blob === 'undefined' || typeof URL === 'undefined') return '';
  try {
    const sampleRate = 48000;
    const numSamples = sampleRate * 10;
    const buffer = new ArrayBuffer(44 + numSamples);
    const view = new DataView(buffer);
    const writeString = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + numSamples, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true);
    writeString(36, 'data');
    view.setUint32(40, numSamples, true);

    new Uint8Array(buffer, 44).fill(128);
    cachedCarrierWavUrl = URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
  } catch (e) {}
  return cachedCarrierWavUrl || '';
};

const revokeSilentWavUrl = () => {
  if (cachedCarrierWavUrl && typeof URL !== 'undefined') {
    try {
      URL.revokeObjectURL(cachedCarrierWavUrl);
    } catch (e) {}
    cachedCarrierWavUrl = null;
  }
};

let cachedPngArtwork = null;
const getPngArtworkUrl = () => {
  if (cachedPngArtwork) return cachedPngArtwork;
  if (typeof document === 'undefined') return '';
  try {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (ctx) {
      // Dark background so OS media players don't crop into the squircle
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, 512, 512);

      // Zoomed-out super-rounded squircle matching the reference icon
      const pad = 64;
      const boxSize = 512 - pad * 2;
      const radius = 152;
      ctx.save();
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(pad, pad, boxSize, boxSize, radius);
      } else {
        ctx.moveTo(pad + radius, pad);
        ctx.arcTo(pad + boxSize, pad, pad + boxSize, pad + boxSize, radius);
        ctx.arcTo(pad + boxSize, pad + boxSize, pad, pad + boxSize, radius);
        ctx.arcTo(pad, pad + boxSize, pad, pad, radius);
        ctx.arcTo(pad, pad, pad + boxSize, pad, radius);
        ctx.closePath();
      }
      ctx.clip();

      const logoGrad = ctx.createLinearGradient(pad, pad + boxSize, pad + boxSize, pad);
      logoGrad.addColorStop(0, '#f59e0b');
      logoGrad.addColorStop(0.5, '#f43f5e');
      logoGrad.addColorStop(1, '#10b981');
      ctx.fillStyle = logoGrad;
      ctx.fillRect(pad, pad, boxSize, boxSize);

      // Zoomed-out IconSparkles vector path centered inside the squircle
      const iconScale = 190 / 24;
      ctx.translate(256, 256);
      ctx.scale(iconScale, iconScale);
      ctx.translate(-12, -12);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (typeof Path2D !== 'undefined') {
        const sparklesPath = new Path2D(
          'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
        );
        ctx.stroke(sparklesPath);
      } else {
        ctx.beginPath();
        ctx.moveTo(5, 3);
        ctx.lineTo(5, 7);
        ctx.moveTo(3, 5);
        ctx.lineTo(7, 5);
        ctx.moveTo(6, 17);
        ctx.lineTo(6, 21);
        ctx.moveTo(4, 19);
        ctx.lineTo(8, 19);
        ctx.moveTo(13, 3);
        ctx.lineTo(15.286, 9.857);
        ctx.lineTo(21, 12);
        ctx.lineTo(15.286, 14.143);
        ctx.lineTo(13, 21);
        ctx.lineTo(10.714, 14.143);
        ctx.lineTo(5, 12);
        ctx.lineTo(10.714, 9.857);
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      cachedPngArtwork = c.toDataURL('image/png');
    }
  } catch (e) {}
  return cachedPngArtwork || '';
};

function useFestiveAudioEngine(onNotify, spotlightTrack = 'ambient') {
  const [activeTrack, setActiveTrack] = useState('off');
  const [isAudioActuallyPlaying, setIsAudioActuallyPlaying] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const activeTrackRef = useRef('off');
  const spotlightTrackRef = useRef(spotlightTrack);
  spotlightTrackRef.current = spotlightTrack;
  const lastPlayTrackRef = useRef(spotlightTrack);
  const manualTrackOverrideRef = useRef(false);
  const hasUserInteractedRef = useRef(false);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const mediaDestRef = useRef(null);
  const bgAudioElRef = useRef(null);
  const carrierAudioElRef = useRef(null);
  const activeNodesRef = useRef([]);
  const chimeTimerRef = useRef(null);
  const loopAnchorCtxTimeRef = useRef(null);
  const pausedElapsedRef = useRef(0);
  const firstNoteRemainingRef = useRef(null);
  const loopStartTimesRef = useRef([]);
  const nextNoteTimeRef = useRef(0);
  const songStepRef = useRef(0);
  const loopIdRef = useRef(0);
  const mediaSessionInitializedRef = useRef(false);
  const lastMetadataTitleRef = useRef('');

  useEffect(() => {
    if (activeTrackRef.current === 'off' && !manualTrackOverrideRef.current) {
      lastPlayTrackRef.current = spotlightTrack;
    }
  }, [spotlightTrack]);

  const getCurrentPosition = useCallback((trackId) => {
    const fallback = spotlightTrackRef.current || 'ambient';
    const effectiveId = trackId === 'off' ? (lastPlayTrackRef.current || fallback) : trackId;
    const duration = TRACK_DURATIONS[effectiveId] || 60;
    if (effectiveId === 'timed' && audioCtxRef.current) {
      const nowEpochMs = getSyncedNowMs();
      const currentSecond = Math.floor((nowEpochMs % 60000) / 1000);
      const fractionalPart = (nowEpochMs % 1000) / 1000;
      return currentSecond + fractionalPart;
    }
    if (trackId === 'off') {
      return Math.min(pausedElapsedRef.current, Math.max(0, duration - 0.05));
    }
    if (audioCtxRef.current && loopAnchorCtxTimeRef.current !== null) {
      const elapsed = Math.max(0, audioCtxRef.current.currentTime - loopAnchorCtxTimeRef.current);
      const pos = elapsed >= duration ? elapsed % duration : elapsed;
      return Math.min(pos, Math.max(0, duration - 0.05));
    }
    return 0;
  }, []);

  const updateMediaPositionState = useCallback((trackId, resetToZero = false) => {
    if (!('mediaSession' in navigator) || typeof navigator.mediaSession.setPositionState !== 'function') return;
    if (trackId === 'off') return;
    try {
      const duration = TRACK_DURATIONS[trackId] || 60;
      const rawPos = resetToZero ? 0 : getCurrentPosition(trackId);
      const safePos = Math.max(0, Math.min(rawPos, Math.max(0, duration - 0.05)));
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate: 1.0,
        position: safePos
      });
    } catch (e) {}
  }, [getCurrentPosition]);

  const syncMediaMetadata = useCallback((trackId, resetPosition = false) => {
    const fallback = spotlightTrackRef.current || 'ambient';
    const displayId = trackId === 'off' ? (lastPlayTrackRef.current || fallback) : trackId;
    const label = TRACK_LABELS[displayId] || 'Festive Pulse';
    if (typeof document !== 'undefined') {
      document.title = trackId === 'off' ? 'Festive Pulse — Holiday Dashboard' : `${label} — Festive Pulse`;
    }
    if ('mediaSession' in navigator) {
      try {
        if (typeof window !== 'undefined' && 'MediaMetadata' in window && lastMetadataTitleRef.current !== label) {
          const artUrl = getPngArtworkUrl();
          const artwork = artUrl
            ? [
                { src: artUrl, sizes: '96x96', type: 'image/png' },
                { src: artUrl, sizes: '256x256', type: 'image/png' },
                { src: artUrl, sizes: '512x512', type: 'image/png' }
              ]
            : [];
          navigator.mediaSession.metadata = new window.MediaMetadata({
            title: label,
            artist: 'Festive Pulse',
            album: 'Holiday Chimes & Melodies',
            artwork
          });
          lastMetadataTitleRef.current = label;
        }
        if (trackId !== 'off') {
          navigator.mediaSession.playbackState = 'playing';
          updateMediaPositionState(trackId, resetPosition);
        } else if (mediaSessionInitializedRef.current) {
          navigator.mediaSession.playbackState = 'paused';
          try {
            if (typeof navigator.mediaSession.setPositionState === 'function') {
              navigator.mediaSession.setPositionState(null);
            }
          } catch (e) {}
        }
      } catch (e) {}
    }

    if (typeof Audio !== 'undefined') {
      try {
        if (!carrierAudioElRef.current) {
          const carrierEl = new Audio();
          carrierEl.setAttribute('playsinline', 'true');
          carrierEl.loop = true;
          carrierEl.volume = 0.01;
          carrierEl.src = getSilentWavUrl();
          carrierAudioElRef.current = carrierEl;
        }
        if (trackId !== 'off' && hasUserInteractedRef.current) {
          if (carrierAudioElRef.current.paused) {
            carrierAudioElRef.current.play().catch(() => {});
          }
        } else if (!carrierAudioElRef.current.paused) {
          carrierAudioElRef.current.pause();
        }
      } catch (e) {}
    }
  }, [updateMediaPositionState]);

  const stopAudioLoop = useCallback(() => {
    loopIdRef.current += 1;
    if (chimeTimerRef.current) {
      clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }

    const ctx = audioCtxRef.current;
    if (ctx && masterGainRef.current) {
      try {
        masterGainRef.current.gain.cancelScheduledValues(ctx.currentTime);
        masterGainRef.current.gain.setValueAtTime(0, ctx.currentTime);
      } catch (e) {}
    }

    activeNodesRef.current.forEach(({ osc, gain, filter }) => {
      try { osc.stop(); } catch (e) {}
      try { osc.disconnect(); } catch (e) {}
      try { gain?.disconnect(); } catch (e) {}
      try { filter?.disconnect(); } catch (e) {}
    });
    activeNodesRef.current = [];

    if (activeTrackRef.current === 'off') {
      bgAudioElRef.current?.pause();
      carrierAudioElRef.current?.pause();
      if ('mediaSession' in navigator && mediaSessionInitializedRef.current) {
        try {
          navigator.mediaSession.playbackState = 'paused';
        } catch (e) {}
      }
      setIsAudioActuallyPlaying(false);
    }
  }, []);

  const selectTrack = useCallback((trackId, toastMsg, isAutoSwitch = false, keepAutoSwitch = false) => {
    if (!isAutoSwitch) {
      hasUserInteractedRef.current = true;
      if (!keepAutoSwitch) {
        manualTrackOverrideRef.current = true;
      }
    }
    if (isAutoSwitch && (!hasUserInteractedRef.current || (manualTrackOverrideRef.current && !keepAutoSwitch) || activeTrackRef.current === 'off')) {
      return;
    }
    if (activeTrackRef.current === trackId && trackId !== 'off') {
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      return;
    }
    stopAudioLoop();
    if (trackId !== 'off') {
      lastPlayTrackRef.current = trackId;
    }
    pausedElapsedRef.current = 0;
    firstNoteRemainingRef.current = null;
    songStepRef.current = 0;
    loopStartTimesRef.current = [];
    setPlaybackTime(0);
    activeTrackRef.current = trackId;
    syncMediaMetadata(trackId, true);
    if (trackId === 'off') {
      setIsAudioActuallyPlaying(false);
    } else {
      const ctx = audioCtxRef.current;
      if (ctx && ctx.state === 'running') {
        setIsAudioActuallyPlaying(true);
      } else {
        setIsAudioActuallyPlaying(false);
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().then(() => {
            if (activeTrackRef.current !== 'off' && audioCtxRef.current?.state === 'running') {
              setIsAudioActuallyPlaying(true);
            }
          }).catch(() => {});
        }
      }
    }
    setActiveTrack(trackId);
    if (toastMsg && onNotify) onNotify(toastMsg);
  }, [onNotify, stopAudioLoop, syncMediaMetadata]);

  const pauseTrack = useCallback((toastMsg = null) => {
    hasUserInteractedRef.current = true;
    manualTrackOverrideRef.current = true;
    if (activeTrackRef.current !== 'off') {
      const pos = getCurrentPosition(activeTrackRef.current);
      pausedElapsedRef.current = pos;
      setPlaybackTime(pos);
      lastPlayTrackRef.current = activeTrackRef.current;

      const currentId = activeTrackRef.current;
      if (currentId === 'song' || currentId === 'halloween' || currentId === 'timed') {
        const melody = currentId === 'song'
          ? MERRY_CHRISTMAS_MELODY
          : currentId === 'halloween'
          ? SPOOKY_SKELETONS_MELODY
          : TIMED_CHIMES_MELODY;
        let acc = 0;
        for (let i = 0; i < melody.length; i++) {
          if (acc + melody[i].duration > pos) {
            const rem = (acc + melody[i].duration) - pos;
            if (rem < 0.12) {
              songStepRef.current = (i + 1) % melody.length;
              firstNoteRemainingRef.current = null;
            } else {
              songStepRef.current = i;
              firstNoteRemainingRef.current = rem;
            }
            break;
          }
          acc += melody[i].duration;
        }
      }
    }
    activeTrackRef.current = 'off';
    stopAudioLoop();
    syncMediaMetadata('off', false);
    setActiveTrack('off');
    if (toastMsg && onNotify) onNotify(toastMsg);
  }, [getCurrentPosition, onNotify, stopAudioLoop, syncMediaMetadata]);

  const resumeTrack = useCallback((toastMsg = null) => {
    hasUserInteractedRef.current = true;
    manualTrackOverrideRef.current = true;
    const target = lastPlayTrackRef.current || spotlightTrackRef.current || 'ambient';
    activeTrackRef.current = target;
    syncMediaMetadata(target, false);
    if (audioCtxRef.current?.state === 'running') {
      setIsAudioActuallyPlaying(true);
    }
    setActiveTrack(target);
    if (toastMsg && onNotify) onNotify(toastMsg);
  }, [onNotify, syncMediaMetadata]);

  const togglePlayPause = useCallback(() => {
    if (activeTrackRef.current === 'off') {
      const target = lastPlayTrackRef.current || spotlightTrackRef.current || 'ambient';
      resumeTrack(`Playing ${TRACK_LABELS[target]}`);
    } else {
      pauseTrack('Chimes Paused');
    }
  }, [pauseTrack, resumeTrack]);

  const seekTrackRef = useRef(null);
  const startLookaheadAudioLoopRef = useRef(null);
  const resumeTrackRef = useRef(resumeTrack);
  resumeTrackRef.current = resumeTrack;
  const pauseTrackRef = useRef(pauseTrack);
  pauseTrackRef.current = pauseTrack;
  const selectTrackRef = useRef(selectTrack);
  selectTrackRef.current = selectTrack;
  const cycleTrackRef = useRef(null);

  const seekTrack = useCallback((targetSeconds) => {
    hasUserInteractedRef.current = true;
    manualTrackOverrideRef.current = true;
    const fallbackTrack = spotlightTrackRef.current || 'ambient';
    const currentId = activeTrackRef.current === 'off'
      ? (lastPlayTrackRef.current || fallbackTrack)
      : activeTrackRef.current;
    const dur = TRACK_DURATIONS[currentId] || 60;
    const clamped = Math.min(Math.max(0, targetSeconds), Math.max(0, dur - 0.15));

    pausedElapsedRef.current = clamped;
    setPlaybackTime(clamped);

    if (currentId === 'song' || currentId === 'halloween' || currentId === 'timed') {
      const melody = currentId === 'song'
        ? MERRY_CHRISTMAS_MELODY
        : currentId === 'halloween'
        ? SPOOKY_SKELETONS_MELODY
        : TIMED_CHIMES_MELODY;
      let acc = 0;
      let targetIdx = 0;
      let rem = null;
      for (let i = 0; i < melody.length; i++) {
        if (acc + melody[i].duration > clamped) {
          const left = (acc + melody[i].duration) - clamped;
          if (left < 0.12) {
            targetIdx = (i + 1) % melody.length;
            rem = null;
          } else {
            targetIdx = i;
            rem = left;
          }
          break;
        }
        acc += melody[i].duration;
      }
      songStepRef.current = targetIdx;
      firstNoteRemainingRef.current = rem;
    } else {
      firstNoteRemainingRef.current = null;
    }

    if (audioCtxRef.current) {
      loopAnchorCtxTimeRef.current = audioCtxRef.current.currentTime - clamped;
      loopStartTimesRef.current = [];
    }

    updateMediaPositionState(activeTrackRef.current, false);

    if (activeTrackRef.current !== 'off' && startLookaheadAudioLoopRef.current) {
      startLookaheadAudioLoopRef.current(activeTrackRef.current, clamped);
    }
  }, [updateMediaPositionState]);

  seekTrackRef.current = seekTrack;

  const cycleTrack = useCallback((direction = 1) => {
    const fallback = spotlightTrackRef.current || 'ambient';
    const current = activeTrackRef.current === 'off'
      ? (lastPlayTrackRef.current || fallback)
      : activeTrackRef.current;
    const currentIdx = PLAYABLE_TRACKS.indexOf(current);
    const nextIdx = currentIdx === -1
      ? 0
      : (currentIdx + direction + PLAYABLE_TRACKS.length) % PLAYABLE_TRACKS.length;
    const nextTrack = PLAYABLE_TRACKS[nextIdx];
    selectTrack(nextTrack, `${TRACK_LABELS[nextTrack]} Active`);
  }, [selectTrack]);

  cycleTrackRef.current = cycleTrack;

  const ensureAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtxRef.current = new AudioContext();
      }
    }
    const ctx = audioCtxRef.current;
    if (ctx && !masterGainRef.current) {
      const mGain = ctx.createGain();
      mGain.gain.setValueAtTime(0, ctx.currentTime);
      mGain.connect(ctx.destination);

      if (typeof ctx.createMediaStreamDestination === 'function') {
        try {
          const dest = ctx.createMediaStreamDestination();
          const silentBridgeGain = ctx.createGain();
          silentBridgeGain.gain.setValueAtTime(0.00001, ctx.currentTime);
          mGain.connect(silentBridgeGain);
          silentBridgeGain.connect(dest);
          mediaDestRef.current = dest;

          if (!bgAudioElRef.current) {
            const audioEl = new Audio();
            audioEl.setAttribute('playsinline', 'true');
            audioEl.loop = true;
            audioEl.muted = true;
            audioEl.addEventListener('play', () => syncMediaMetadata(activeTrackRef.current));
            bgAudioElRef.current = audioEl;
          }
          if (bgAudioElRef.current.srcObject !== dest.stream) {
            bgAudioElRef.current.srcObject = dest.stream;
          }
          if (activeTrackRef.current !== 'off') {
            bgAudioElRef.current.play().then(() => syncMediaMetadata(activeTrackRef.current)).catch(() => {});
          }
        } catch (e) {}
      }
      masterGainRef.current = mGain;
    }

    if (ctx && masterGainRef.current && activeTrackRef.current !== 'off') {
      const rampMasterIn = () => {
        if (!masterGainRef.current || !audioCtxRef.current || activeTrackRef.current === 'off') return;
        const nowT = audioCtxRef.current.currentTime;
        masterGainRef.current.gain.cancelScheduledValues(nowT);
        masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, nowT);
        masterGainRef.current.gain.linearRampToValueAtTime(1, nowT + 0.25);
      };

      if (ctx.state !== 'running') {
        ctx.resume().then(() => {
          if (activeTrackRef.current !== 'off') {
            rampMasterIn();
            setIsAudioActuallyPlaying(true);
          }
        }).catch(() => {});
      } else {
        rampMasterIn();
        setIsAudioActuallyPlaying(true);
      }
      if (bgAudioElRef.current && bgAudioElRef.current.paused && hasUserInteractedRef.current) {
        bgAudioElRef.current.play().catch(() => {});
      }
    }

    if ('mediaSession' in navigator && !mediaSessionInitializedRef.current) {
      mediaSessionInitializedRef.current = true;
      try {
        navigator.mediaSession.setActionHandler('play', () => {
          const fallback = spotlightTrackRef.current || 'ambient';
          const target = lastPlayTrackRef.current || fallback;
          resumeTrackRef.current?.(`Playing ${TRACK_LABELS[target]}`);
        });
        navigator.mediaSession.setActionHandler('pause', () => pauseTrackRef.current?.('Chimes Paused'));
        navigator.mediaSession.setActionHandler('stop', () => selectTrackRef.current?.('off', 'Chimes Muted'));
        navigator.mediaSession.setActionHandler('seekto', (details) => {
          if (details && typeof details.seekTime === 'number' && seekTrackRef.current) {
            seekTrackRef.current(details.seekTime);
          }
        });
        navigator.mediaSession.setActionHandler('nexttrack', () => cycleTrackRef.current?.(1));
        navigator.mediaSession.setActionHandler('previoustrack', () => cycleTrackRef.current?.(-1));
      } catch (e) {}
    }

    return ctx;
  }, [syncMediaMetadata]);

  const scheduleVoice = useCallback((freq, startTime, duration, vol, useLowpass = false) => {
    const ctx = audioCtxRef.current;
    const dest = masterGainRef.current || ctx?.destination;
    if (!ctx || !dest || freq <= 0.01) return;

    const safeStart = Math.max(startTime, ctx.currentTime + 0.015);

    const filterNode = ctx.createBiquadFilter();
    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(useLowpass ? Math.min(freq * 3.0, 2000) : Math.min(freq * 3.2, 2200), safeStart);
    filterNode.Q.setValueAtTime(0.5, safeStart);
    filterNode.connect(dest);

    const oscMain = ctx.createOscillator();
    const gainMain = ctx.createGain();
    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(freq, safeStart);

    gainMain.gain.setValueAtTime(0, safeStart);
    gainMain.gain.linearRampToValueAtTime(vol, safeStart + 0.035);
    gainMain.gain.exponentialRampToValueAtTime(0.0001, safeStart + duration * 1.9);

    oscMain.connect(gainMain);
    gainMain.connect(filterNode);

    const mainEntry = { osc: oscMain, gain: gainMain, filter: filterNode };
    activeNodesRef.current.push(mainEntry);
    oscMain.onended = () => {
      activeNodesRef.current = activeNodesRef.current.filter(n => n !== mainEntry);
      try { oscMain.disconnect(); } catch (e) {}
      try { gainMain.disconnect(); } catch (e) {}
      try { filterNode.disconnect(); } catch (e) {}
    };

    oscMain.start(safeStart);
    oscMain.stop(safeStart + duration * 1.9);
  }, []);

  const startLookaheadAudioLoop = useCallback((trackType, customOffset = null) => {
    stopAudioLoop();
    const currentLoopId = loopIdRef.current;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const resumeOffset = customOffset !== null ? customOffset : (pausedElapsedRef.current || 0);
    if (resumeOffset === 0) {
      songStepRef.current = 0;
      firstNoteRemainingRef.current = null;
    }

    const beginScheduling = () => {
      if (activeTrackRef.current !== trackType || loopIdRef.current !== currentLoopId) return;
      if (ctx.state !== 'running') {
        setIsAudioActuallyPlaying(false);
        return;
      }
      setIsAudioActuallyPlaying(true);

      const startCtxTime = ctx.currentTime + 0.35;
      nextNoteTimeRef.current = startCtxTime;
      loopAnchorCtxTimeRef.current = startCtxTime - resumeOffset;
      loopStartTimesRef.current = [];
      let isFirstScheduledStep = true;
      const ambientNotes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];

      const scheduler = () => {
        if (activeTrackRef.current !== trackType || loopIdRef.current !== currentLoopId) return;
        if (ctx.state !== 'running') return;

        if (trackType === 'timed') {
          const nowEpochMs = getSyncedNowMs();
          const currentSecond = Math.floor((nowEpochMs % 60000) / 1000);
          const msIntoSecond = nowEpochMs % 1000;
          const expectedStep = currentSecond % 60;

          if (songStepRef.current !== expectedStep) {
            songStepRef.current = expectedStep;
            // Only strike if we are right on the second boundary (< 140ms) so late tab-switches never sound off-beat
            if (msIntoSecond < 140) {
              scheduleVoice(523.25, ctx.currentTime + 0.015, 0.75, 0.18, false);
            }
          }
          return;
        }

        if (nextNoteTimeRef.current < ctx.currentTime - 0.1) {
          nextNoteTimeRef.current = ctx.currentTime + 0.05;
        }

        const scheduleAheadTime = 2.0;
        while (nextNoteTimeRef.current < ctx.currentTime + scheduleAheadTime) {
          if (trackType === 'ambient') {
            const freq = ambientNotes[Math.floor(Math.random() * ambientNotes.length)];
            scheduleVoice(freq, nextNoteTimeRef.current, 1.4, 0.16, false);
            nextNoteTimeRef.current += 0.65;
            if (ctx.currentTime - loopAnchorCtxTimeRef.current >= TRACK_DURATIONS.ambient) {
              loopAnchorCtxTimeRef.current = loopAnchorCtxTimeRef.current + TRACK_DURATIONS.ambient;
              updateMediaPositionState('ambient', false);
            }
          } else if (trackType === 'song') {
            const item = MERRY_CHRISTMAS_MELODY[songStepRef.current];
            if (item) {
              if (songStepRef.current === 0 && (!isFirstScheduledStep || resumeOffset === 0)) {
                if (isFirstScheduledStep && resumeOffset === 0) {
                  loopAnchorCtxTimeRef.current = nextNoteTimeRef.current;
                } else {
                  loopStartTimesRef.current.push(nextNoteTimeRef.current);
                }
              }
              const stepDur = (isFirstScheduledStep && firstNoteRemainingRef.current !== null)
                ? firstNoteRemainingRef.current
                : item.duration;
              isFirstScheduledStep = false;
              firstNoteRemainingRef.current = null;

              if (item.note > 10) {
                const voiceDur = Math.max(stepDur, (item.sustain || stepDur)) * 1.35;
                scheduleVoice(item.note, nextNoteTimeRef.current, voiceDur, item.vol || 0.2, false);
              }
              nextNoteTimeRef.current += stepDur;
              songStepRef.current = (songStepRef.current + 1) % MERRY_CHRISTMAS_MELODY.length;
            }
          } else if (trackType === 'halloween') {
            const item = SPOOKY_SKELETONS_MELODY[songStepRef.current];
            if (item) {
              if (songStepRef.current === 0 && (!isFirstScheduledStep || resumeOffset === 0)) {
                if (isFirstScheduledStep && resumeOffset === 0) {
                  loopAnchorCtxTimeRef.current = nextNoteTimeRef.current;
                } else {
                  loopStartTimesRef.current.push(nextNoteTimeRef.current);
                }
              }
              const stepDur = (isFirstScheduledStep && firstNoteRemainingRef.current !== null)
                ? firstNoteRemainingRef.current
                : item.duration;
              isFirstScheduledStep = false;
              firstNoteRemainingRef.current = null;

              if (item.note > 10) {
                scheduleVoice(item.note, nextNoteTimeRef.current, stepDur * 1.35, 0.26, true);
              }
              nextNoteTimeRef.current += stepDur;
              songStepRef.current = (songStepRef.current + 1) % SPOOKY_SKELETONS_MELODY.length;
            }
          }
        }
      };

      scheduler();
      chimeTimerRef.current = setInterval(scheduler, trackType === 'timed' ? 40 : 250);
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(beginScheduling).catch(() => {
        if (activeTrackRef.current === trackType) {
          setIsAudioActuallyPlaying(false);
        }
      });
    } else if (ctx.state === 'running') {
      beginScheduling();
    } else {
      setIsAudioActuallyPlaying(false);
    }
  }, [ensureAudioCtx, scheduleVoice, stopAudioLoop, updateMediaPositionState]);

  startLookaheadAudioLoopRef.current = startLookaheadAudioLoop;

  useEffect(() => {
    activeTrackRef.current = activeTrack;
    if (activeTrack !== 'off') {
      startLookaheadAudioLoopRef.current?.(activeTrack);
      syncMediaMetadata(activeTrack, pausedElapsedRef.current === 0);
    } else {
      stopAudioLoop();
      syncMediaMetadata('off', false);
    }
    return () => stopAudioLoop();
  }, [activeTrack, stopAudioLoop, syncMediaMetadata]);

  useEffect(() => {
    const keepAudioAlive = (e) => {
      if (e && e.type === 'pointerdown' && !hasUserInteractedRef.current) {
        hasUserInteractedRef.current = true;
        if (activeTrackRef.current === 'off') {
          selectTrackRef.current?.(spotlightTrackRef.current || 'ambient', null, false, true);
          return;
        }
      }
      if (activeTrackRef.current !== 'off' && hasUserInteractedRef.current) {
        const ctx = ensureAudioCtx();
        if (ctx && ctx.state !== 'running') {
          setIsAudioActuallyPlaying(false);
          ctx.resume().then(() => {
            if (activeTrackRef.current !== 'off' && audioCtxRef.current?.state === 'running') {
              setIsAudioActuallyPlaying(true);
              if (!chimeTimerRef.current) startLookaheadAudioLoopRef.current?.(activeTrackRef.current);
            }
          }).catch(() => {});
        } else if (ctx && ctx.state === 'running') {
          setIsAudioActuallyPlaying(true);
          if (!chimeTimerRef.current) startLookaheadAudioLoopRef.current?.(activeTrackRef.current);
        }
      }
    };

    const watchdog = setInterval(() => {
      if (activeTrackRef.current !== 'off') {
        const ctx = audioCtxRef.current;
        if (ctx && ctx.state !== 'running') {
          setIsAudioActuallyPlaying(false);
          if (hasUserInteractedRef.current) {
            ctx.resume().catch(() => {});
          }
        } else if (ctx?.state === 'running') {
          setIsAudioActuallyPlaying(true);
          if (!chimeTimerRef.current) {
            startLookaheadAudioLoopRef.current?.(activeTrackRef.current);
          }
        }
        if (ctx && activeTrackRef.current !== 'timed' && loopStartTimesRef.current.length > 0 && ctx.currentTime >= loopStartTimesRef.current[0]) {
          loopAnchorCtxTimeRef.current = loopStartTimesRef.current.shift();
          updateMediaPositionState(activeTrackRef.current, true);
        }
        setPlaybackTime(getCurrentPosition(activeTrackRef.current));
      } else {
        setIsAudioActuallyPlaying(false);
      }
    }, activeTrack === 'off' ? 2000 : 120);

    document.addEventListener('visibilitychange', keepAudioAlive);
    window.addEventListener('focus', keepAudioAlive);
    window.addEventListener('pointerdown', keepAudioAlive);
    window.addEventListener('keydown', keepAudioAlive);

    return () => {
      clearInterval(watchdog);
      document.removeEventListener('visibilitychange', keepAudioAlive);
      window.removeEventListener('focus', keepAudioAlive);
      window.removeEventListener('pointerdown', keepAudioAlive);
      window.removeEventListener('keydown', keepAudioAlive);
    };
  }, [ensureAudioCtx, getCurrentPosition, updateMediaPositionState]);

  useEffect(() => {
    return () => {
      stopAudioLoop();
      if (bgAudioElRef.current) {
        try { bgAudioElRef.current.pause(); } catch (e) {}
        try { bgAudioElRef.current.srcObject = null; } catch (e) {}
        bgAudioElRef.current = null;
      }
      if (carrierAudioElRef.current) {
        try { carrierAudioElRef.current.pause(); } catch (e) {}
        try { carrierAudioElRef.current.src = ''; } catch (e) {}
        carrierAudioElRef.current = null;
      }
      revokeSilentWavUrl();
      if (audioCtxRef.current) {
        try { audioCtxRef.current.close(); } catch (e) {}
        audioCtxRef.current = null;
      }
    };
  }, [stopAudioLoop]);

  const displayTrackId = activeTrack === 'off' ? (lastPlayTrackRef.current || spotlightTrack || 'ambient') : activeTrack;
  const trackDuration = TRACK_DURATIONS[displayTrackId] || 60;

  return {
    activeTrack,
    isAudioActuallyPlaying,
    playbackTime,
    trackDuration,
    displayTrackId,
    selectTrack,
    togglePlayPause,
    seekTrack,
    cycleTrack
  };
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Dashboard Error Caught:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="p-4 rounded-full bg-rose-500/20 text-rose-400 mb-4">
            <IconSparkles className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Display Reset Required</h2>
          <p className="text-slate-400 text-sm max-w-md mb-6">
            A state conflict caused the render tree to pause. Click below to refresh.
          </p>
          <button
            onClick={this.handleReset}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-lg transition"
          >
            Reset Dashboard State
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const ToastPortal = React.memo(({ message }) => {
  if (!message || typeof document === 'undefined') return null;
  return ReactDOM.createPortal(
    <div
      style={{ zIndex: 2147483647 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 max-w-[calc(100vw-2rem)] bg-slate-900 text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl shadow-2xl flex items-center space-x-3 border border-slate-700 animate-in fade-in slide-in-from-bottom-5 duration-200"
    >
      <div className="p-1.5 rounded-full bg-amber-500/20 text-amber-400 shrink-0">
        <IconCheck className="w-4 h-4" />
      </div>
      <span className="text-xs sm:text-sm font-semibold">{message}</span>
    </div>,
    document.body
  );
});

const MobileScrollWheel = React.memo(({ isDarkMode, navHeight = 84, scrollContainerRef, isFullscreen = false }) => {
  const [scrollState, setScrollState] = useState({
    progress: 0,
    thumbRatio: 0.25,
    isScrollable: false,
    isActive: false
  });
  const trackRef = useRef(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    let cleanupFns = [];
    let pollTimer = null;
    let scrollGlowTimer = null;

    const attachToElement = (el) => {
      const updateMetrics = (fromScroll = false) => {
        if (!el || !document.body.contains(el)) return;
        const scrollTop = el.scrollTop || 0;
        const clientHeight = el.clientHeight || 0;
        const scrollHeight = el.scrollHeight || 0;
        const maxScroll = scrollHeight - clientHeight;

        if (maxScroll <= 2) {
          setScrollState((prev) =>
            prev.isScrollable ? { ...prev, isScrollable: false, isActive: false } : prev
          );
          return;
        }

        const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
        const baseThumbRatio = Math.min(0.55, Math.max(0.14, clientHeight / scrollHeight));

        const overscroll = scrollTop < 0 ? scrollTop : scrollTop > maxScroll ? scrollTop - maxScroll : 0;
        const stretchFactor = Math.min(0.55, Math.abs(overscroll) / Math.max(120, clientHeight * 0.45));
        const thumbHeightPercent = Math.max(6, baseThumbRatio * (1 - stretchFactor) * 100);

        if (fromScroll) {
          if (scrollGlowTimer) clearTimeout(scrollGlowTimer);
          scrollGlowTimer = setTimeout(() => {
            if (!isDraggingRef.current) {
              setScrollState((prev) => (prev.isActive ? { ...prev, isActive: false } : prev));
            }
          }, 180);
        }

        setScrollState((prev) => ({
          progress,
          thumbRatio: thumbHeightPercent / 100,
          isScrollable: true,
          isActive: isDraggingRef.current || fromScroll || prev.isActive
        }));
      };

      const onScroll = () => updateMetrics(true);
      const onMeasure = () => {
        if (!el || !document.body.contains(el)) return;
        updateMetrics(false);
        requestAnimationFrame(() => {
          if (el && document.body.contains(el)) updateMetrics(false);
        });
      };

      onMeasure();
      const rafId = requestAnimationFrame(onMeasure);
      const settleTimer1 = setTimeout(onMeasure, 120);
      const settleTimer2 = setTimeout(onMeasure, 400);

      el.addEventListener('scroll', onScroll, { passive: true });
      el.addEventListener('wheel', onMeasure, { passive: true });
      window.addEventListener('resize', onMeasure, { passive: true });

      const observedNodes = new WeakSet();
      let ro;
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(onMeasure);
        ro.observe(el);
        observedNodes.add(el);
        Array.from(el.children).forEach((child) => {
          ro.observe(child);
          observedNodes.add(child);
        });
      }

      let mo;
      if (typeof MutationObserver !== 'undefined') {
        mo = new MutationObserver(() => {
          if (ro) {
            Array.from(el.children).forEach((child) => {
              if (!observedNodes.has(child)) {
                ro.observe(child);
                observedNodes.add(child);
              }
            });
          }
          onMeasure();
        });
        mo.observe(el, { childList: true, subtree: true, attributes: true });
      }

      cleanupFns.push(() => {
        cancelAnimationFrame(rafId);
        clearTimeout(settleTimer1);
        clearTimeout(settleTimer2);
        if (scrollGlowTimer) clearTimeout(scrollGlowTimer);
        el.removeEventListener('scroll', onScroll);
        el.removeEventListener('wheel', onMeasure);
        window.removeEventListener('resize', onMeasure);
        if (ro) ro.disconnect();
        if (mo) mo.disconnect();
      });
    };

    if (scrollContainerRef?.current) {
      attachToElement(scrollContainerRef.current);
    } else {
      pollTimer = setInterval(() => {
        if (scrollContainerRef?.current) {
          clearInterval(pollTimer);
          pollTimer = null;
          attachToElement(scrollContainerRef.current);
        }
      }, 30);
    }

    return () => {
      if (pollTimer) clearInterval(pollTimer);
      if (scrollGlowTimer) clearTimeout(scrollGlowTimer);
      cleanupFns.forEach((fn) => fn());
      cleanupFns = [];
    };
  }, [scrollContainerRef, isFullscreen]);

  const scrollToClientY = useCallback((clientY) => {
    const el = scrollContainerRef?.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    if (rect.height <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    el.scrollTop = ratio * maxScroll;
  }, [scrollContainerRef]);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!isDraggingRef.current) return;
      scrollToClientY(e.clientY);
    };
    const handlePointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setScrollState((prev) => ({ ...prev, isActive: false }));
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [scrollToClientY]);

  if (!scrollState.isScrollable || typeof document === 'undefined') return null;

  const topOffset = isFullscreen ? 54 : navHeight + 6;
  const bottomOffset = 8;
  const thumbHeightPercent = scrollState.thumbRatio * 100;
  const thumbTopPercent = scrollState.progress * (100 - thumbHeightPercent);

  return ReactDOM.createPortal(
    <div
      ref={trackRef}
      aria-hidden="true"
      onPointerDown={(e) => {
        e.preventDefault();
        isDraggingRef.current = true;
        setScrollState((prev) => ({ ...prev, isActive: true }));
        scrollToClientY(e.clientY);
      }}
      style={{ top: `${topOffset}px`, bottom: `${bottomOffset}px`, zIndex: isFullscreen ? 130 : 35 }}
      className={`fixed right-0 rounded-l-full cursor-pointer select-none touch-none opacity-100 transition-[width] duration-150 ${
        scrollState.isActive ? 'w-3.5' : 'w-3'
      } ${
        isDarkMode || isFullscreen
          ? 'bg-slate-950/90 border-y border-l border-amber-500/40'
          : 'bg-slate-900/85 border-y border-l border-amber-500/50'
      }`}
    >
      <div
        style={{
          height: `${thumbHeightPercent}%`,
          top: `${thumbTopPercent}%`,
          backgroundImage: 'linear-gradient(180deg, #38bdf8 0%, #f59e0b 33%, #f43f5e 66%, #10b981 100%)',
          backgroundSize: '100% 300%',
          animation: 'fpFourColorScrollFlow 6s ease-in-out infinite',
          boxShadow: scrollState.isActive
            ? '0 0 12px rgba(245, 158, 11, 0.9)'
            : '0 0 8px rgba(245, 158, 11, 0.65)'
        }}
        className="fp-four-color-thumb absolute inset-x-[1.5px] rounded-full pointer-events-none"
      />
    </div>,
    document.body
  );
});

const ChimePopover = React.memo(({ activeTrack, isDarkMode, onSelectTrack, isFullscreen = false }) => (
  <div
    role="menu"
    aria-label="Audio track selection"
    className={`fixed inset-x-3 ${
      isFullscreen ? 'top-14' : 'top-20'
    } sm:inset-auto sm:absolute sm:right-0 sm:top-auto sm:mt-2 w-auto sm:w-80 max-h-[80vh] overflow-y-auto rounded-2xl p-3 shadow-2xl border backdrop-blur-xl z-[9999] animate-in fade-in zoom-in-95 duration-150 ${
      isDarkMode ? 'bg-slate-900/95 border-slate-700 text-slate-100' : 'bg-white/95 border-slate-200 text-slate-800'
    }`}
  >
    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5 mb-1">
      Select Audio Track
    </div>

    <div className="space-y-1.5">
      <button
        role="menuitemradio"
        aria-checked={activeTrack === 'ambient'}
        onClick={() => onSelectTrack('ambient', 'Looping Ambient Chimes Active')}
        className={`w-full p-3 rounded-xl text-left transition flex items-center justify-between border ${
          activeTrack === 'ambient'
            ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 font-bold'
            : isDarkMode ? 'border-slate-800 hover:bg-slate-800/80' : 'border-slate-100 hover:bg-slate-100'
        }`}
      >
        <div className="flex items-center space-x-3 min-w-0 pr-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            activeTrack === 'ambient' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
          }`}>
            <IconBell className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate">Looping Chimes</div>
            <div className="text-[10px] text-slate-400 font-normal truncate">Ambient relaxation synth chords</div>
          </div>
        </div>
        {activeTrack === 'ambient' && <IconCheck className="w-4 h-4 text-amber-400 shrink-0" />}
      </button>

      <button
        role="menuitemradio"
        aria-checked={activeTrack === 'song'}
        onClick={() => onSelectTrack('song', 'Merry Christmas Melody Active')}
        className={`w-full p-3 rounded-xl text-left transition flex items-center justify-between border ${
          activeTrack === 'song'
            ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 font-bold'
            : isDarkMode ? 'border-slate-800 hover:bg-slate-800/80' : 'border-slate-100 hover:bg-slate-100'
        }`}
      >
        <div className="flex items-center space-x-3 min-w-0 pr-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            activeTrack === 'song' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
          }`}>
            <IconMusic className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate">We Wish You A Merry Christmas</div>
            <div className="text-[10px] text-slate-400 font-normal truncate">Full holiday melody synth loop</div>
          </div>
        </div>
        {activeTrack === 'song' && <IconCheck className="w-4 h-4 text-amber-400 shrink-0" />}
      </button>

      <button
        role="menuitemradio"
        aria-checked={activeTrack === 'halloween'}
        onClick={() => onSelectTrack('halloween', 'Halloween Piano Active')}
        className={`w-full p-3 rounded-xl text-left transition flex items-center justify-between border ${
          activeTrack === 'halloween'
            ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 font-bold'
            : isDarkMode ? 'border-slate-800 hover:bg-slate-800/80' : 'border-slate-100 hover:bg-slate-100'
        }`}
      >
        <div className="flex items-center space-x-3 min-w-0 pr-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            activeTrack === 'halloween' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
          }`}>
            <IconSparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate">Halloween Song (Piano)</div>
            <div className="text-[10px] text-slate-400 font-normal truncate">"Spooky, Scary Skeletons" synth motif</div>
          </div>
        </div>
        {activeTrack === 'halloween' && <IconCheck className="w-4 h-4 text-amber-400 shrink-0" />}
      </button>

      <button
        role="menuitemradio"
        aria-checked={activeTrack === 'timed'}
        onClick={() => onSelectTrack('timed', 'Timed Chimes Active')}
        className={`w-full p-3 rounded-xl text-left transition flex items-center justify-between border ${
          activeTrack === 'timed'
            ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 font-bold'
            : isDarkMode ? 'border-slate-800 hover:bg-slate-800/80' : 'border-slate-100 hover:bg-slate-100'
        }`}
      >
        <div className="flex items-center space-x-3 min-w-0 pr-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            activeTrack === 'timed' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
          }`}>
            <IconClock className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold truncate">Timed Chimes</div>
            <div className="text-[10px] text-slate-400 font-normal truncate">Clock-synced 1 note per second for 60s</div>
          </div>
        </div>
        {activeTrack === 'timed' && <IconCheck className="w-4 h-4 text-amber-400 shrink-0" />}
      </button>

      <button
        role="menuitemradio"
        aria-checked={activeTrack === 'off'}
        onClick={() => onSelectTrack('off', 'Chimes Muted')}
        className={`w-full p-2.5 rounded-xl text-left transition flex items-center justify-between border ${
          activeTrack === 'off'
            ? 'bg-rose-500/15 border-rose-500/40 text-rose-400 font-bold'
            : isDarkMode ? 'border-slate-800 hover:bg-slate-800/80' : 'border-slate-100 hover:bg-slate-100'
        }`}
      >
        <div className="flex items-center space-x-3 min-w-0 pr-2">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            activeTrack === 'off' ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
          }`}>
            <IconVolumeOff className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold truncate">Mute / Off</span>
        </div>
        {activeTrack === 'off' && <IconCheck className="w-4 h-4 text-rose-400 shrink-0" />}
      </button>
    </div>
  </div>
));

const HolidayCard = React.memo(({ item, days, hours, minutes, seconds, isToday, targetMs, isDarkMode, onOpenFullscreen }) => {
  const formattedDateStr = useMemo(
    () =>
      new Date(targetMs).toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
    [targetMs]
  );

  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-6 border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${
        isDarkMode
          ? 'bg-slate-900/90 border-white/15 hover:border-amber-400/50 text-slate-100'
          : 'bg-white/95 border-slate-200/90 hover:border-amber-500/50 text-slate-800'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br ${
          item.themeBg || 'from-amber-950 via-slate-900 to-rose-950'
        } ${
          isDarkMode ? 'opacity-45 group-hover:opacity-65' : 'opacity-15 group-hover:opacity-25'
        } transition-opacity duration-300 pointer-events-none`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border ${
            isDarkMode
              ? 'bg-amber-500/15 border-amber-400/30 text-amber-300'
              : 'bg-amber-500/15 border-amber-500/30 text-amber-600'
          }`}>
            <IconMapper name={item.icon} className="w-5 h-5" />
          </div>
          <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border ${
            isDarkMode
              ? 'bg-slate-950/60 border-white/10 text-slate-300'
              : 'bg-white/80 border-slate-200 text-slate-600'
          }`}>
            {item.category}
          </span>
        </div>

        <h3 className={`font-serif font-bold text-xl mb-1 transition-colors group-hover:text-amber-400 ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}>
          {item.title}
        </h3>
        <p className={`text-xs leading-relaxed mb-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          {item.description}
        </p>
      </div>

      <div className="relative z-10">
        {isToday ? (
          <div className="py-4 text-center rounded-2xl border border-amber-400/50 bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-emerald-500/20">
            <span className="font-serif font-bold text-lg text-amber-400 block">
              Happy {item.title}! 🎉
            </span>
          </div>
        ) : (
          <div className={`grid grid-cols-4 gap-1.5 text-center py-3 px-2 rounded-2xl border ${
            isDarkMode
              ? 'bg-slate-950/75 border-white/10'
              : 'bg-white/80 border-slate-200/80'
          }`}>
            <div>
              <span className={`font-serif font-bold text-lg block ${isDarkMode ? 'text-sky-300' : 'text-sky-600'}`}>
                {String(days).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Days</span>
            </div>
            <div>
              <span className={`font-serif font-bold text-lg block ${isDarkMode ? 'text-emerald-300' : 'text-emerald-600'}`}>
                {String(hours).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Hrs</span>
            </div>
            <div>
              <span className={`font-serif font-bold text-lg block ${isDarkMode ? 'text-rose-300' : 'text-rose-600'}`}>
                {String(minutes).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Mins</span>
            </div>
            <div>
              <span className={`font-serif font-bold text-lg block ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                {String(seconds).padStart(2, '0')}
              </span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Secs</span>
            </div>
          </div>
        )}

        <div className={`mt-4 flex items-center justify-between text-xs pt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          <span className="font-medium flex items-center space-x-1">
            <IconClock className="w-3.5 h-3.5" />
            <span>{formattedDateStr}</span>
          </span>

          <button
            onClick={() => onOpenFullscreen(item)}
            className={`px-3 py-1 rounded-xl border font-semibold text-xs transition flex items-center space-x-1 ${
              isDarkMode
                ? 'border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300'
                : 'border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 text-amber-700'
            }`}
          >
            <IconMaximize className="w-3 h-3" />
            <span>Fullscreen</span>
          </button>
        </div>
      </div>
    </div>
  );
});

function MainApp() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('earliest');
  const [targetTimeMode, setTargetTimeMode] = useState(() => {
    try {
      const saved = localStorage.getItem('festive_pulse_target_time_mode');
      return saved === 'PM' ? 'PM' : 'AM';
    } catch (e) {
      return 'AM';
    }
  });
  const [is24HourTime, setIs24HourTime] = useState(() => {
    try {
      return localStorage.getItem('festive_pulse_24h_time') === 'true';
    } catch (e) {
      return false;
    }
  });
  const [fullscreenEventId, setFullscreenEventId] = useState(null);
  const [isExitingFullscreen, setIsExitingFullscreen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('festive_pulse_dark_mode');
      return saved === null ? true : saved === 'true';
    } catch (e) {
      return true;
    }
  });
  const [fxMode, setFxMode] = useState(() => {
    try {
      const saved = localStorage.getItem('festive_pulse_fx_mode');
      return FX_MODES.includes(saved) ? saved : 'auto';
    } catch (e) {
      return 'auto';
    }
  });
  const [openChimeMenuLocation, setOpenChimeMenuLocation] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isKilled, setIsKilled] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [now, setNow] = useState(() => new Date(getSyncedNowMs()));
  const [isConfettiActive, setIsConfettiActive] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('festive_pulse_target_time_mode', targetTimeMode);
      localStorage.setItem('festive_pulse_24h_time', String(is24HourTime));
      localStorage.setItem('festive_pulse_dark_mode', String(isDarkMode));
      localStorage.setItem('festive_pulse_fx_mode', fxMode);
    } catch (e) {}
  }, [targetTimeMode, is24HourTime, isDarkMode, fxMode]);

  const confettiEndTimeRef = useRef(0);
  const confettiFadeOutStartRef = useRef(0);
  const isConfettiActiveRef = useRef(false);
  isConfettiActiveRef.current = isConfettiActive;
  const resetConfettiPositionsRef = useRef(null);
  const nowRef = useRef(now);
  nowRef.current = now;
  const targetTimeModeRef = useRef(targetTimeMode);
  targetTimeModeRef.current = targetTimeMode;
  const isDarkModeRef = useRef(isDarkMode);
  isDarkModeRef.current = isDarkMode;
  const isFullscreenRef = useRef(false);
  isFullscreenRef.current = Boolean(fullscreenEventId);
  const effectiveFxModeRef = useRef('snow');
  const dismissedHolidayWindowRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsMenuRef = useRef(null);
  const navChimeMenuRef = useRef(null);
  const fsChimeMenuRef = useRef(null);
  const navBarRef = useRef(null);
  const dashboardScrollRef = useRef(null);
  const fullscreenScrollRef = useRef(null);
  const [navHeight, setNavHeight] = useState(84);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 120, isDown: false });
  const toastTimeoutRef = useRef(null);
  const exitFullscreenTimerRef = useRef(null);

  useEffect(() => {
    const navEl = navBarRef.current;
    if (!navEl) return;
    const updateHeight = () => {
      const h = navEl.getBoundingClientRect().height;
      if (h > 0) setNavHeight(Math.ceil(h));
    };
    updateHeight();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateHeight);
      ro.observe(navEl);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
      if (exitFullscreenTimerRef.current) clearTimeout(exitFullscreenTimerRef.current);
    };
  }, []);

  const triggerToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToastMessage(''), 3000);
  }, []);

  const dayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  const hourBucket = `${dayKey}-${now.getHours()}`;

  const sortedCatalog = useMemo(() => {
    const refDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), 0, 0, 0);
    return [...HOLIDAY_CATALOG].sort((a, b) => {
      if (sortOrder === 'alphabetical') return a.title.localeCompare(b.title);
      const baseA = getDynamicHolidayDateForYear(a, refDate.getFullYear());
      const baseB = getDynamicHolidayDateForYear(b, refDate.getFullYear());
      const aIsToday = refDate.getMonth() === baseA.getMonth() && refDate.getDate() === baseA.getDate();
      const bIsToday = refDate.getMonth() === baseB.getMonth() && refDate.getDate() === baseB.getDate();
      if (sortOrder === 'earliest') {
        if (aIsToday && !bIsToday) return -1;
        if (!aIsToday && bIsToday) return 1;
      }
      const diffA = getNextTargetDate(a, refDate, targetTimeMode) - refDate;
      const diffB = getNextTargetDate(b, refDate, targetTimeMode) - refDate;
      return sortOrder === 'earliest' ? diffA - diffB : diffB - diffA;
    });
  }, [hourBucket, targetTimeMode, sortOrder]);
  const spotlightDefaultTrack = useMemo(() => {
    const todayEvent = HOLIDAY_CATALOG.find((e) => {
      const d = getDynamicHolidayDateForYear(e, now.getFullYear());
      return now.getMonth() === d.getMonth() && now.getDate() === d.getDate();
    });
    if (todayEvent) return todayEvent.defaultTrack || 'ambient';
    return sortedCatalog[0]?.defaultTrack || 'ambient';
  }, [dayKey, sortedCatalog]);

  const {
    activeTrack,
    isAudioActuallyPlaying,
    playbackTime,
    trackDuration,
    displayTrackId,
    selectTrack,
    togglePlayPause,
    seekTrack,
    cycleTrack
  } = useFestiveAudioEngine(triggerToast, spotlightDefaultTrack);

  const handleSelectTrack = useCallback((trackId, msg) => {
    selectTrack(trackId, msg, false, false);
    setOpenChimeMenuLocation(null);
  }, [selectTrack]);

  const handleActivateKillSwitch = useCallback(() => {
    selectTrack('off', null, false, false);
    setIsConfettiActive(false);
    setIsSettingsOpen(false);
    setOpenChimeMenuLocation(null);
    setFullscreenEventId(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    setIsKilled(true);
  }, [selectTrack]);

  const toggleConfettiWaterfall = useCallback((customToastMsg = null) => {
    setIsConfettiActive((prev) => {
      const nowMs = getSyncedNowMs();
      const isAlreadyFadingOut = prev && confettiFadeOutStartRef.current > 0 && nowMs >= confettiFadeOutStartRef.current;
      if (prev && !isAlreadyFadingOut) {
        confettiFadeOutStartRef.current = nowMs;
        confettiEndTimeRef.current = nowMs + 900;
        const curNow = nowRef.current;
        const curMode = targetTimeModeRef.current;
        const activeWindow = HOLIDAY_CATALOG.find((ev) => {
          const base = getDynamicHolidayDateForYear(ev, curNow.getFullYear());
          if (curNow.getMonth() !== base.getMonth() || curNow.getDate() !== base.getDate()) return false;
          const startHour = ev.isDST ? 2 : curMode === 'PM' ? 12 : 0;
          return curNow.getHours() >= startHour && curNow.getHours() < 15;
        });
        if (activeWindow) {
          dismissedHolidayWindowRef.current = `${activeWindow.id}-${curNow.getFullYear()}-${curNow.getMonth()}-${curNow.getDate()}`;
        }
        triggerToast('Confetti stopping...');
        return prev;
      }
      dismissedHolidayWindowRef.current = null;
      resetConfettiPositionsRef.current?.();
      confettiFadeOutStartRef.current = nowMs + 8500;
      confettiEndTimeRef.current = nowMs + 10000;
      if (customToastMsg) triggerToast(customToastMsg);
      return true;
    });
  }, [triggerToast]);

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return sortedCatalog.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' ||
        (activeCategory === 'winter'
          ? WINTER_EVENT_IDS.has(item.id)
          : activeCategory === 'canada'
          ? CANADA_EVENT_IDS.has(item.id)
          : item.category === activeCategory);
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [sortedCatalog, activeCategory, searchQuery]);

  const heroEvent = useMemo(() => {
    const categoryEvents = activeCategory === 'all'
      ? sortedCatalog
      : sortedCatalog.filter(e =>
          activeCategory === 'winter'
            ? WINTER_EVENT_IDS.has(e.id)
            : activeCategory === 'canada'
            ? CANADA_EVENT_IDS.has(e.id)
            : e.category === activeCategory
        );

    if (categoryEvents.length === 0) return HOLIDAY_CATALOG[0];

    const todayCategoryEvent = categoryEvents.find(e => {
      const d = getDynamicHolidayDateForYear(e, now.getFullYear());
      return now.getMonth() === d.getMonth() && now.getDate() === d.getDate();
    });
    if (todayCategoryEvent) return todayCategoryEvent;

    return categoryEvents[0] || HOLIDAY_CATALOG[0];
  }, [sortedCatalog, activeCategory, dayKey]);

  const fullscreenEvent = useMemo(() => {
    if (!fullscreenEventId) return null;
    return HOLIDAY_CATALOG.find(e => e.id === fullscreenEventId) || null;
  }, [fullscreenEventId]);

  const effectiveFxMode = useMemo(() => {
    if (fxMode === 'off') return 'off';
    if (fxMode !== 'auto') return fxMode;
    const activeHoliday = fullscreenEvent || heroEvent;
    return activeHoliday?.defaultFx || 'snow';
  }, [fxMode, fullscreenEvent, heroEvent]);
  effectiveFxModeRef.current = effectiveFxMode;

  useEffect(() => {
    const endHour = 15;

    const matchingHoliday = HOLIDAY_CATALOG.find((ev) => {
      const base = getDynamicHolidayDateForYear(ev, now.getFullYear());
      if (now.getMonth() !== base.getMonth() || now.getDate() !== base.getDate()) return false;
      const startHour = ev.isDST ? 2 : targetTimeMode === 'PM' ? 12 : 0;
      const currentHour = now.getHours();
      return currentHour >= startHour && currentHour < endHour;
    });

    if (matchingHoliday) {
      const windowKey = `${matchingHoliday.id}-${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
      if (dismissedHolidayWindowRef.current !== windowKey) {
        if (!isConfettiActiveRef.current) {
          resetConfettiPositionsRef.current?.();
          const nowMs = getSyncedNowMs();
          confettiFadeOutStartRef.current = nowMs + 8500;
          confettiEndTimeRef.current = nowMs + 10000;
          setIsConfettiActive(true);
        } else if (getSyncedNowMs() >= confettiEndTimeRef.current) {
          confettiFadeOutStartRef.current = 0;
          confettiEndTimeRef.current = 0;
          setIsConfettiActive(false);
        }
      }
    } else if (isConfettiActiveRef.current && getSyncedNowMs() >= confettiEndTimeRef.current) {
      confettiFadeOutStartRef.current = 0;
      confettiEndTimeRef.current = 0;
      setIsConfettiActive(false);
    }
  }, [dayKey, now.getHours(), targetTimeMode]);

  const countdownMap = useMemo(() => {
    const map = {};
    HOLIDAY_CATALOG.forEach((item) => {
      map[item.id] = computeCountdown(item, now, targetTimeMode);
    });
    return map;
  }, [now, targetTimeMode]);

  const heroTime = useMemo(
    () => (heroEvent ? countdownMap[heroEvent.id] : null),
    [heroEvent, countdownMap]
  );

  const fullscreenTime = useMemo(
    () => (fullscreenEvent ? countdownMap[fullscreenEvent.id] : null),
    [fullscreenEvent, countdownMap]
  );

  const handleCloseFullscreen = useCallback(() => {
    if (!fullscreenEventId || isExitingFullscreen) return;
    setOpenChimeMenuLocation(null);
    setIsExitingFullscreen(true);
    if (exitFullscreenTimerRef.current) clearTimeout(exitFullscreenTimerRef.current);
    exitFullscreenTimerRef.current = setTimeout(() => {
      setFullscreenEventId(null);
      setIsExitingFullscreen(false);
    }, 580);
  }, [fullscreenEventId, isExitingFullscreen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const inSettings = settingsMenuRef.current && settingsMenuRef.current.contains(e.target);
      const inNavChime = navChimeMenuRef.current && navChimeMenuRef.current.contains(e.target);
      const inFs = fsChimeMenuRef.current && fsChimeMenuRef.current.contains(e.target);
      if (!inSettings) setIsSettingsOpen(false);
      if (!inNavChime && !inFs) setOpenChimeMenuLocation(null);
    };

    const handleKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'Escape') {
        if (openChimeMenuLocation) {
          setOpenChimeMenuLocation(null);
        } else if (isSettingsOpen) {
          setIsSettingsOpen(false);
        } else if (fullscreenEventId) {
          handleCloseFullscreen();
        }
      } else if (e.key.toLowerCase() === 'm') {
        togglePlayPause();
      } else if (e.key.toLowerCase() === 'c') {
        toggleConfettiWaterfall('Celebration Confetti!');
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [togglePlayPause, toggleConfettiWaterfall, openChimeMenuLocation, isSettingsOpen, fullscreenEventId, handleCloseFullscreen]);

  // Exact wall-clock second-boundary aligned tick loop (synced with time servers, local clock fallback offline)
  useEffect(() => {
    let timeoutId;
    let heartbeatId;
    let reconnectTimers = [];
    let isCancelled = false;
    let lastEmittedSec = Math.floor(getSyncedNowMs() / 1000);

    const emitCurrentSecond = (force = false) => {
      const syncedMs = getSyncedNowMs();
      const currentSec = Math.floor(syncedMs / 1000);
      if (force || currentSec !== lastEmittedSec) {
        lastEmittedSec = currentSec;
        setNow(new Date(currentSec * 1000));
      }
    };

    const scheduleNextTick = () => {
      clearTimeout(timeoutId);
      const syncedMs = getSyncedNowMs();
      const msUntilNextSecond = 1000 - (syncedMs % 1000);
      timeoutId = setTimeout(() => {
        if (isCancelled) return;
        emitCurrentSecond(false);
        scheduleNextTick();
      }, msUntilNextSecond + 2);
    };

    const refreshTimeSync = (forceReset = false) => {
      return syncWithTimeServers(forceReset).then((ok) => {
        if (isCancelled) return false;
        emitCurrentSecond(true);
        scheduleNextTick();
        return ok;
      });
    };

    emitCurrentSecond(true);
    scheduleNextTick();
    refreshTimeSync(true);

    // Fast 100ms watchdog ensures zero delay on second rollovers or offline/online clock resets
    heartbeatId = setInterval(() => {
      if (!isCancelled) emitCurrentSecond(false);
    }, 100);

    const resyncIntervalId = setInterval(() => refreshTimeSync(false), 10 * 1000);

    const handleVisibilitySync = () => {
      if (document.visibilityState === 'visible') {
        emitCurrentSecond(true);
        scheduleNextTick();
        refreshTimeSync(true);
      }
    };

    const handleOnline = () => {
      reconnectTimers.forEach((id) => clearTimeout(id));
      reconnectTimers = [];
      // Immediately align to local wall clock on reconnect so UI updates in 0ms while server probe completes
      setSyncedClockBaseline(serverClockOffsetMs);
      emitCurrentSecond(true);
      scheduleNextTick();

      refreshTimeSync(true).then((ok) => {
        if (ok || isCancelled) return;
        [150, 500, 1200].forEach((delay) => {
          const id = setTimeout(() => {
            if (!isCancelled) refreshTimeSync(true);
          }, delay);
          reconnectTimers.push(id);
        });
      });
    };

    const handleOffline = () => {
      reconnectTimers.forEach((id) => clearTimeout(id));
      reconnectTimers = [];
      timeSyncGeneration += 1;
      isTimeSyncInFlight = false;
      setSyncedClockBaseline(0);
      emitCurrentSecond(true);
      scheduleNextTick();
    };

    const conn = typeof navigator !== 'undefined' ? navigator.connection : null;
    const handleConnectionChange = () => {
      if (typeof navigator !== 'undefined' && navigator.onLine !== false) {
        handleOnline();
      } else {
        handleOffline();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilitySync);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    if (conn && typeof conn.addEventListener === 'function') {
      conn.addEventListener('change', handleConnectionChange);
    }

    return () => {
      isCancelled = true;
      clearTimeout(timeoutId);
      clearInterval(heartbeatId);
      reconnectTimers.forEach((id) => clearTimeout(id));
      clearInterval(resyncIntervalId);
      document.removeEventListener('visibilitychange', handleVisibilitySync);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (conn && typeof conn.removeEventListener === 'function') {
        conn.removeEventListener('change', handleConnectionChange);
      }
    };
  }, []);

  // Sync html & body background color with theme & lock background scroll during fullscreen
  useEffect(() => {
    const bgHex = isDarkMode ? '#020617' : '#f8fafc';
    document.documentElement.style.backgroundColor = bgHex;
    document.body.style.backgroundColor = bgHex;
  }, [isDarkMode]);

  // Interactive Particle & Confetti Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    const extraBurstParticles = [];
    const burstSparks = [];
    const MAX_BURST_PARTICLES = 160;
    const confettiColors = ['#f59e0b', '#f43f5e', '#22c55e', '#10b981', '#3b82f6', '#38bdf8', '#a855f7', '#fbbf24'];

    let activeDrawMode = effectiveFxModeRef.current;
    let prevDrawMode = null;
    let modeAlpha = activeDrawMode === 'off' ? 0 : 1;
    let prevModeAlpha = 0;
    let snowLightBlend = (isDarkModeRef.current || isFullscreenRef.current) ? 1 : 0;

    const initWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const initHeight = typeof window !== 'undefined' ? window.innerHeight : 768;

    const particles = Array.from({ length: 60 }).map((_, idx) => ({
      x: Math.random() * initWidth,
      y: Math.random() * initHeight,
      radius: Math.random() * 2.5 + 1,
      speedY: Math.random() * 0.8 + 0.4,
      speedX: (Math.random() - 0.5) * 0.5,
      vx: 0,
      vy: 0,
      phase: Math.random() * Math.PI * 2,
      flip: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.05,
      swayOffset: Math.random() * Math.PI * 2,
      colorIndex: idx % 3
    }));

    const resize = () => {
      const prevW = canvas.width || window.innerWidth;
      const prevH = canvas.height || window.innerHeight;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (prevW > 0 && prevH > 0) {
        const scaleX = canvas.width / prevW;
        const scaleY = canvas.height / prevH;
        particles.forEach((p) => {
          p.x = Math.min(canvas.width, Math.max(0, p.x * scaleX));
          p.y = Math.min(canvas.height, Math.max(0, p.y * scaleY));
        });
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const confettiShapes = ['ribbon', 'streamer', 'star', 'circle'];
    const confettiParticles = Array.from({ length: 135 }).map((_, idx) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      w: Math.random() * 11 + 6,
      h: Math.random() * 6 + 4,
      speedY: Math.random() * 3.2 + 1.8,
      speedX: (Math.random() - 0.5) * 1.6,
      oscillation: Math.random() * Math.PI * 2,
      oscSpeed: Math.random() * 0.08 + 0.03,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      tiltAngle: Math.random() * Math.PI * 2,
      tiltSpeed: Math.random() * 0.14 + 0.06,
      shimmerPhase: Math.random() * Math.PI * 2,
      shape: confettiShapes[idx % confettiShapes.length],
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)]
    }));

    const resetConfetti = () => {
      confettiParticles.forEach((c) => {
        c.x = Math.random() * canvas.width;
        c.y = Math.random() * -canvas.height - 20;
        c.tiltAngle = Math.random() * Math.PI * 2;
      });
    };
    resetConfettiPositionsRef.current = resetConfetti;

    const drawConfettiStar = (size, fill) => {
      ctx.beginPath();
      const spikes = 4;
      const outerR = size * 0.72;
      const innerR = size * 0.28;
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / spikes;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    };

    const drawConfettiStreamer = (w, h, phase, fill) => {
      ctx.beginPath();
      ctx.strokeStyle = fill;
      ctx.lineWidth = Math.max(2.4, h * 0.55);
      ctx.lineCap = 'round';
      const len = w * 1.9;
      const wave = Math.sin(phase * 1.6) * 4.5;
      ctx.moveTo(-len / 2, 0);
      ctx.bezierCurveTo(-len / 6, -wave, len / 6, wave, len / 2, 0);
      ctx.stroke();
    };

    const spawnFireworkBurst = (bx, by) => {
      const burstColors = ['#f59e0b', '#f43f5e', '#38bdf8', '#a855f7', '#34d399', '#fbbf24'];
      const count = 28;
      for (let i = 0; i < count; i++) {
        if (burstSparks.length >= MAX_BURST_PARTICLES) {
          burstSparks.shift();
        }
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = Math.random() * 3.8 + 1.5;
        burstSparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: burstColors[(i + Math.floor(Math.random() * 3)) % burstColors.length]
        });
      }
    };

    const drawHeart = (x, y, size, scaleX, scaleY, fill) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scaleX, scaleY);
      ctx.beginPath();
      const s = size * 0.55;
      ctx.moveTo(0, s * 0.45);
      ctx.bezierCurveTo(-s * 1.1, -s * 0.45, -s * 1.1, -s * 1.35, 0, -s * 0.55);
      ctx.bezierCurveTo(s * 1.1, -s * 1.35, s * 1.1, -s * 0.45, 0, s * 0.45);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    };

    const drawLeaf = (x, y, size, rot, fill) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 1.15, size * 0.58, 0, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-size * 1.15, 0);
      ctx.lineTo(size * 1.15, 0);
      ctx.strokeStyle = 'rgba(0,0,0,0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    const drawPetal = (x, y, size, rot, flipScale, fill) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(1, Math.max(0.22, Math.abs(flipScale)));
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(size * 0.9, -size * 0.2, 0, size);
      ctx.quadraticCurveTo(-size * 0.9, -size * 0.2, 0, -size);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    };

    const drawBat = (x, y, flapPhase, fill) => {
      const wingY = Math.sin(flapPhase) * 6;
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.quadraticCurveTo(-6, -4 + wingY, -12, wingY);
      ctx.quadraticCurveTo(-7, 4 + wingY * 0.5, -3, 3);
      ctx.lineTo(0, 5);
      ctx.lineTo(3, 3);
      ctx.quadraticCurveTo(7, 4 + wingY * 0.5, 12, wingY);
      ctx.quadraticCurveTo(6, -4 + wingY, 0, 2);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.restore();
    };

    const drawShamrockSparkle = (x, y, size, rot, alpha, fill) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha *= Math.max(0.08, Math.min(1, alpha));
      const r = size * 0.52;
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 2) * i);
        ctx.beginPath();
        ctx.arc(0, -r * 0.75, r * 0.52, 0, Math.PI * 2);
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    };

    const drawPoppy = (x, y, size, rot, fill) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.85, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = '#1e1b18';
      ctx.fill();
      ctx.restore();
    };

    const drawSnowflake = (x, y, size, rot, fill) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = fill;
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(1.5, size * 0.14);

      const armLen = size;
      const branchLen = size * 0.42;
      const branchPos = size * 0.56;

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * i);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -armLen);
        ctx.moveTo(0, -branchPos);
        ctx.lineTo(-branchLen * 0.65, -branchPos - branchLen * 0.65);
        ctx.moveTo(0, -branchPos);
        ctx.lineTo(branchLen * 0.65, -branchPos - branchLen * 0.65);
        ctx.stroke();
        ctx.restore();
      }

      ctx.restore();
    };

    const spawnBurst = (clientX, clientY) => {
      for (let i = 0; i < 20; i++) {
        if (extraBurstParticles.length >= MAX_BURST_PARTICLES) {
          extraBurstParticles.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        extraBurstParticles.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 4 + 2,
          life: 1,
          decay: Math.random() * 0.015 + 0.008,
          color: confettiColors[Math.floor(Math.random() * confettiColors.length)]
        });
      }
    };

    const isInteractiveTarget = (target) => {
      if (!target || typeof target.closest !== 'function') return false;
      return Boolean(target.closest('button, input, select, a, [role="dialog"], [role="menu"], nav'));
    };

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseDown = (e) => {
      if (isInteractiveTarget(e.target)) return;
      mouseRef.current.isDown = true;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      spawnBurst(e.clientX, e.clientY);
    };

    const handleMouseUp = () => {
      mouseRef.current.isDown = false;
    };

    const handleTouchStart = (e) => {
      if (isInteractiveTarget(e.target)) return;
      const touch = e.touches?.[0];
      if (!touch) return;
      mouseRef.current.isDown = true;
      mouseRef.current.x = touch.clientX;
      mouseRef.current.y = touch.clientY;
      spawnBurst(touch.clientX, touch.clientY);
    };

    const handleTouchMove = (e) => {
      const touch = e.touches?.[0];
      if (!touch) return;
      mouseRef.current.x = touch.clientX;
      mouseRef.current.y = touch.clientY;
    };

    const handleTouchEnd = () => {
      mouseRef.current.isDown = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('blur', handleMouseUp);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const currentFrameMs = getSyncedNowMs();
      if (currentFrameMs < confettiEndTimeRef.current) {
        const fadeStart = confettiFadeOutStartRef.current;
        const fadeEnd = confettiEndTimeRef.current;
        let confettiAlpha = 1;
        if (fadeStart > 0 && currentFrameMs >= fadeStart && fadeEnd > fadeStart) {
          confettiAlpha = Math.max(0, Math.min(1, (fadeEnd - currentFrameMs) / (fadeEnd - fadeStart)));
        }

        const gust = Math.sin(currentFrameMs * 0.0012) * 0.65;

        confettiParticles.forEach((c) => {
          c.y += c.speedY;
          c.oscillation += c.oscSpeed;
          c.tiltAngle += c.tiltSpeed;
          c.shimmerPhase += 0.12;
          c.x += c.speedX + gust + Math.sin(c.oscillation) * 1.65;
          c.rotation += c.rotSpeed;

          if (c.y > canvas.height + 24 && confettiAlpha > 0.25) {
            c.y = -24;
            c.x = Math.random() * canvas.width;
          }

          const flipScaleY = Math.cos(c.tiltAngle);
          const shimmerBoost = Math.max(0, Math.sin(c.shimmerPhase)) * 0.35;

          ctx.save();
          ctx.globalAlpha = confettiAlpha;
          ctx.translate(c.x, c.y);
          ctx.rotate((c.rotation * Math.PI) / 180);

          if (c.shape === 'streamer') {
            drawConfettiStreamer(c.w, c.h, c.oscillation, c.color);
          } else if (c.shape === 'star') {
            ctx.scale(1, Math.max(0.35, Math.abs(flipScaleY)));
            drawConfettiStar(c.w, c.color);
          } else if (c.shape === 'circle') {
            ctx.scale(1, Math.max(0.25, Math.abs(flipScaleY)));
            ctx.beginPath();
            ctx.arc(0, 0, c.w * 0.42, 0, Math.PI * 2);
            ctx.fillStyle = c.color;
            ctx.fill();
            if (shimmerBoost > 0.08) {
              ctx.fillStyle = `rgba(255, 255, 255, ${shimmerBoost})`;
              ctx.fill();
            }
          } else {
            ctx.scale(1, Math.max(0.2, Math.abs(flipScaleY)));
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            if (shimmerBoost > 0.08) {
              ctx.fillStyle = `rgba(255, 255, 255, ${shimmerBoost})`;
              ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
            }
          }

          ctx.restore();
        });
      } else if (isConfettiActiveRef.current) {
        setIsConfettiActive(false);
      }

      const targetMode = effectiveFxModeRef.current;
      if (targetMode !== activeDrawMode) {
        if (activeDrawMode !== 'off' && modeAlpha > 0.05) {
          prevDrawMode = activeDrawMode;
          prevModeAlpha = modeAlpha;
        }
        activeDrawMode = targetMode;
        modeAlpha = targetMode === 'off' ? 0 : 0.01;
      }

      if (activeDrawMode !== 'off' && modeAlpha < 1) {
        modeAlpha = Math.min(1, modeAlpha + 0.035);
      }
      if (prevDrawMode) {
        prevModeAlpha = Math.max(0, prevModeAlpha - 0.04);
        if (prevModeAlpha === 0) {
          prevDrawMode = null;
        }
      }

      const targetSnowBlend = (isDarkModeRef.current || isFullscreenRef.current) ? 1 : 0;
      if (Math.abs(targetSnowBlend - snowLightBlend) > 0.001) {
        snowLightBlend += (targetSnowBlend - snowLightBlend) * 0.04;
      } else {
        snowLightBlend = targetSnowBlend;
      }

      const drawParticleForMode = (mode, p, idx, t, alphaMul) => {
        ctx.save();
        ctx.globalAlpha = alphaMul;

        if (mode === 'hearts') {
          const heartColors = ['#f43f5e', '#ec4899', '#fb7185'];
          const pulse = 1 + Math.sin(p.phase * 2) * 0.1;
          drawHeart(p.x, p.y, 13 + p.radius * 3, pulse, pulse, heartColors[p.colorIndex]);
        } else if (mode === 'leaves') {
          const leafColors = ['#d97706', '#ea580c', '#b91c1c'];
          drawLeaf(p.x, p.y, 7 + p.radius * 1.8, p.rotation, leafColors[p.colorIndex]);
        } else if (mode === 'fireworks') {
          const rocketColors = ['#fbbf24', '#f43f5e', '#38bdf8'];
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 1.2, 0, Math.PI * 2);
          ctx.fillStyle = rocketColors[p.colorIndex];
          ctx.fill();
        } else if (mode === 'embers') {
          const emberColors = ['#f59e0b', '#fb923c', '#ef4444'];
          const glowR = (p.radius + 2.5) * 2.4;
          const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, glowR);
          grad.addColorStop(0, emberColors[p.colorIndex]);
          grad.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else if (mode === 'petals') {
          const petalColors = ['#fbcfe8', '#f9a8d4', '#fdf2f8'];
          drawPetal(p.x, p.y, 6.5 + p.radius * 1.5, p.rotation, Math.cos(p.flip), petalColors[p.colorIndex]);
        } else if (mode === 'spooky') {
          if (idx % 3 === 0) {
            drawBat(p.x, p.y, p.phase * 2.6, '#1e1b4b');
          } else {
            const mistColors = ['rgba(168, 85, 247, 0.22)', 'rgba(249, 115, 22, 0.2)', 'rgba(139, 92, 246, 0.22)'];
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 5.5, 0, Math.PI * 2);
            ctx.fillStyle = mistColors[p.colorIndex];
            ctx.fill();
          }
        } else if (mode === 'shamrocks') {
          const twinkle = 0.45 + Math.sin(p.phase * 2.2) * 0.5;
          drawShamrockSparkle(p.x, p.y, 9 + p.radius * 2, p.rotation, twinkle, '#10b981');
        } else if (mode === 'poppies') {
          drawPoppy(p.x, p.y, 6.5 + p.radius * 1.4, p.rotation, '#dc2626');
        } else if (mode === 'stars') {
          const twinkle = 0.55 + Math.sin(p.phase * 2) * 0.45;
          ctx.save();
          ctx.globalAlpha *= twinkle;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 0.8, 0, Math.PI * 2);
          ctx.fillStyle = isDarkModeRef.current ? 'rgba(251, 191, 36, 0.92)' : 'rgba(217, 119, 6, 0.85)';
          ctx.fill();
          ctx.restore();
        } else {
          const r = Math.round(30 + (255 - 30) * snowLightBlend);
          const g = Math.round(41 + (255 - 41) * snowLightBlend);
          const b = Math.round(59 + (255 - 59) * snowLightBlend);
          const a = (0.78 + (0.88 - 0.78) * snowLightBlend).toFixed(3);
          drawSnowflake(p.x, p.y, 8 + p.radius * 3.2, p.rotation, `rgba(${r}, ${g}, ${b}, ${a})`);
        }

        ctx.restore();
      };

      if ((activeDrawMode !== 'off' && modeAlpha > 0) || (prevDrawMode && prevModeAlpha > 0)) {
        const motionMode = activeDrawMode !== 'off' ? activeDrawMode : prevDrawMode;
        const mouse = mouseRef.current;
        const t = performance.now() * 0.002;

        if (activeDrawMode === 'fireworks' || prevDrawMode === 'fireworks' || burstSparks.length > 0) {
          const sparkFade = activeDrawMode === 'fireworks' ? modeAlpha : prevDrawMode === 'fireworks' ? prevModeAlpha : 1;
          for (let i = burstSparks.length - 1; i >= 0; i--) {
            const sp = burstSparks[i];
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vy += 0.055;
            sp.vx *= 0.99;
            sp.alpha -= 0.016;
            if (sp.alpha <= 0) {
              burstSparks.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = Math.max(0, sp.alpha * sparkFade);
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 2.6, 0, Math.PI * 2);
            ctx.fillStyle = sp.color;
            ctx.fill();
            ctx.restore();
          }
        }

        particles.forEach((p, idx) => {
          p.phase += 0.04;
          p.flip += 0.045;
          p.rotation += p.rotSpeed;

          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            if (motionMode === 'spooky') {
              p.vx -= Math.cos(angle) * force * 0.9;
              p.vy -= Math.sin(angle) * force * 0.9;
            } else if (mouse.isDown) {
              p.vx += Math.cos(angle) * force * 0.8;
              p.vy += Math.sin(angle) * force * 0.8;
            } else {
              p.vx -= Math.cos(angle) * force * 0.4;
              p.vy -= Math.sin(angle) * force * 0.4;
            }
          }

          p.vx *= 0.95;
          p.vy *= 0.95;

          if (motionMode === 'hearts') {
            p.y += -0.7 + p.vy;
            p.x += Math.sin(t + p.swayOffset) * 0.65 + p.vx;
            if (p.y < -20) {
              p.y = canvas.height + 20;
              p.x = Math.random() * canvas.width;
            }
          } else if (motionMode === 'leaves') {
            p.y += Math.max(0.65, p.speedY * 1.2) + p.vy;
            p.x += Math.sin(t * 1.3 + p.swayOffset) * 1.45 + p.speedX + p.vx;
            if (p.y > canvas.height + 24) {
              p.y = -24;
              p.x = Math.random() * canvas.width;
            }
          } else if (motionMode === 'fireworks') {
            p.y += -(Math.abs(p.speedY) * 1.6 + 1.2) + p.vy;
            p.x += p.speedX + p.vx;
            if (p.y < canvas.height * 0.25 + (idx % 4) * canvas.height * 0.12) {
              if (activeDrawMode === 'fireworks') {
                spawnFireworkBurst(p.x, p.y);
              }
              p.y = canvas.height + 16;
              p.x = Math.random() * canvas.width;
            }
          } else if (motionMode === 'embers') {
            p.y += -0.55 + p.vy;
            p.x += Math.sin(t * 0.9 + p.swayOffset) * 0.55 + p.vx;
            if (p.y < -24) {
              p.y = canvas.height + 24;
              p.x = Math.random() * canvas.width;
            }
          } else if (motionMode === 'petals') {
            p.y += Math.max(0.65, p.speedY * 1.05) + p.vy;
            p.x += 0.45 + Math.sin(t + p.swayOffset) * 0.7 + p.vx;
            if (p.y > canvas.height + 20) {
              p.y = -20;
              p.x = Math.random() * canvas.width;
            }
          } else if (motionMode === 'spooky') {
            p.y += Math.sin(t + p.swayOffset) * 0.45 + p.vy;
            p.x += (p.speedX >= 0 ? 0.65 : -0.65) + p.vx;
            if (p.x > canvas.width + 24) p.x = -24;
            if (p.x < -24) p.x = canvas.width + 24;
            if (p.y > canvas.height + 24) p.y = -24;
            if (p.y < -24) p.y = canvas.height + 24;
          } else if (motionMode === 'shamrocks') {
            p.y += p.speedY * 0.75 + p.vy;
            p.x += Math.sin(t + p.swayOffset) * 0.5 + p.vx;
            if (p.y > canvas.height + 20) {
              p.y = -20;
              p.x = Math.random() * canvas.width;
            }
          } else if (motionMode === 'poppies') {
            p.y += (0.35 + p.speedY * 0.45) + p.vy * 0.4;
            p.x += Math.sin(t * 0.7 + p.swayOffset) * 0.45 + p.vx * 0.4;
            if (p.y > canvas.height + 20) {
              p.y = -20;
              p.x = Math.random() * canvas.width;
            }
          } else if (motionMode === 'stars') {
            p.y += p.speedY + p.vy;
            p.x += p.speedX + p.vx;
            if (p.y > canvas.height + 10) {
              p.y = -10;
              p.x = Math.random() * canvas.width;
            }
            if (p.x > canvas.width + 10) p.x = -10;
            if (p.x < -10) p.x = canvas.width + 10;
          } else {
            p.y += p.speedY + p.vy;
            p.x += p.speedX + p.vx;
            if (p.y > canvas.height + 24) {
              p.y = -24;
              p.x = Math.random() * canvas.width;
            }
            if (p.x > canvas.width + 24) p.x = -24;
            if (p.x < -24) p.x = canvas.width + 24;
          }

          if (prevDrawMode && prevModeAlpha > 0) {
            drawParticleForMode(prevDrawMode, p, idx, t, prevModeAlpha);
          }
          if (activeDrawMode !== 'off' && modeAlpha > 0) {
            drawParticleForMode(activeDrawMode, p, idx, t, modeAlpha);
          }
        });
      }

      for (let i = extraBurstParticles.length - 1; i >= 0; i--) {
        const bp = extraBurstParticles[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.life -= bp.decay;

        if (bp.life <= 0) {
          extraBurstParticles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(bp.x, bp.y, Math.max(0, bp.radius * bp.life), 0, Math.PI * 2);
        ctx.fillStyle = bp.color;
        ctx.globalAlpha = bp.life;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      resetConfettiPositionsRef.current = null;
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('blur', handleMouseUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleOpenFullscreen = useCallback((item) => {
    if (exitFullscreenTimerRef.current) clearTimeout(exitFullscreenTimerRef.current);
    setIsExitingFullscreen(false);
    setIsSettingsOpen(false);
    setOpenChimeMenuLocation(null);
    setFullscreenEventId(item.id);
    if (item.defaultTrack) {
      selectTrack(item.defaultTrack, null, false, true);
    }
  }, [selectTrack]);

  const formattedLiveTime = useMemo(() => {
    const hours24 = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    if (is24HourTime) {
      return `${String(hours24).padStart(2, '0')}:${minutes}:${seconds}`;
    }

    const period = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 || 12;
    return `${hours12}:${minutes}:${seconds} ${period}`;
  }, [now, is24HourTime]);

  const handleBlockClipboard = useCallback((e) => {
    e.preventDefault();
  }, []);

  if (isKilled) {
    throw new Error('Dashboard manually halted via Kill Switch');
  }

  return (
    <div className={`h-screen h-dvh overflow-hidden transition-colors duration-500 font-sans relative ${
      isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
    }`}>
      <div
        aria-hidden="true"
        className={`fixed inset-0 bg-gradient-to-br ${
          heroEvent?.themeBg || 'from-emerald-950 via-slate-900 to-rose-950'
        } ${
          isDarkMode ? 'opacity-70' : 'opacity-15'
        } transition-all duration-700 pointer-events-none z-0`}
      />
      <style>{`
        html, body {
          background-color: ${isDarkMode ? '#020617' : '#f8fafc'};
          overflow: hidden;
          overscroll-behavior: none;
          height: 100%;
        }
        .fp-dashboard-scroll {
          overscroll-behavior-y: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .fp-dashboard-scroll::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }
        @keyframes fpFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fpZoomIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fpSlideUp {
          from { opacity: 0; transform: translateY(0.75rem); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fpModalFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fpModalFadeOut {
          from { opacity: 1; transform: scale(1); }
          to { opacity: 0; transform: scale(0.95); }
        }
        @keyframes fpStageItemIn {
          from { opacity: 0; transform: translateY(18px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fpAmbientFloat {
          0%, 100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); }
          50% { transform: translate(-50%, -52%) scale(1.06) rotate(4deg); }
        }
        @keyframes fpAuraPulse {
          0%, 100% { opacity: 0.35; transform: scale(0.95); }
          50% { opacity: 0.65; transform: scale(1.08); }
        }
        @keyframes fpFourColorGradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes fpFourColorScrollFlow {
          0% { background-position: 50% 0%; }
          50% { background-position: 50% 100%; }
          100% { background-position: 50% 0%; }
        }
        .fp-four-color-clock {
          background-image: linear-gradient(90deg, #38bdf8, #f59e0b, #f43f5e, #10b981);
          background-size: 250% 250%;
          animation: fpFourColorGradientFlow 6s ease-in-out infinite;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .animate-fullscreen-in {
          animation: fpModalFadeIn 0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
          will-change: opacity, transform;
        }
        .animate-fullscreen-out {
          animation: fpModalFadeOut 0.6s cubic-bezier(0.4, 0, 1, 1) both;
          will-change: opacity, transform;
          pointer-events: none;
        }
        .animate-fs-stage-1 {
          animation: fpStageItemIn 0.95s cubic-bezier(0.16, 1, 0.3, 1) 0.15s both;
        }
        .animate-fs-stage-2 {
          animation: fpStageItemIn 1.05s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
        }
        .animate-fs-stage-3 {
          animation: fpStageItemIn 1.15s cubic-bezier(0.16, 1, 0.3, 1) 0.45s both;
        }
        .animate-fs-stage-4 {
          animation: fpStageItemIn 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both;
        }
        .animate-fs-watermark {
          animation: fpAmbientFloat 14s ease-in-out infinite;
        }
        .animate-fs-aura {
          animation: fpAuraPulse 10s ease-in-out infinite;
        }
        .animate-in.fade-in {
          animation: fpFadeIn 0.18s ease-out both;
        }
        .animate-in.zoom-in-95 {
          animation: fpZoomIn 0.16s ease-out both;
        }
        .animate-in.slide-in-from-bottom-5 {
          animation: fpSlideUp 0.2s ease-out both;
        }
        input[type="range"].fp-scrubber {
          -webkit-appearance: none;
          appearance: none;
          height: 10px;
          border-radius: 9999px;
          touch-action: none;
        }
        input[type="range"].fp-scrubber::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #f59e0b;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
          cursor: pointer;
        }
        input[type="range"].fp-scrubber::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 9999px;
          background: #f59e0b;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
          cursor: pointer;
        }
        @media (orientation: landscape) and (max-height: 520px) {
          .fs-modal-root {
            padding: 0.4rem 1rem !important;
            justify-content: center !important;
          }
          .fs-toolbar {
            position: absolute !important;
            top: 0.45rem !important;
            right: 0.75rem !important;
            gap: 0.35rem !important;
          }
          .fs-toolbar-time-top {
            display: flex !important;
            padding: 0.25rem 0.55rem !important;
            font-size: 0.65rem !important;
            border-radius: 0.6rem !important;
          }
          .fs-bottom-time-mobile {
            display: none !important;
          }
          .fs-toolbar button {
            padding: 0.25rem 0.55rem !important;
            font-size: 0.65rem !important;
            border-radius: 0.6rem !important;
          }
          .fs-content-wrap {
            padding-top: 1.5rem !important;
            padding-bottom: 0.25rem !important;
            gap: 0.35rem !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .fs-content-wrap > * + * {
            margin-top: 0.3rem !important;
          }
          .fs-badge {
            padding: 0.15rem 0.6rem !important;
            font-size: 0.6rem !important;
          }
          .fs-title {
            font-size: 1.45rem !important;
            line-height: 1.15 !important;
          }
          .fs-grid {
            gap: 0.45rem !important;
            max-width: 24rem !important;
            width: 100% !important;
          }
          .fs-tile {
            padding: 0.35rem 0.4rem !important;
            border-radius: 0.75rem !important;
          }
          .fs-digit {
            font-size: 1.25rem !important;
            line-height: 1.15 !important;
          }
          .fs-unit {
            font-size: 0.55rem !important;
            margin-top: 0.1rem !important;
          }
          .fs-desc {
            font-size: 0.7rem !important;
            line-height: 1.25 !important;
            max-width: 34rem !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 1 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
          }
          .fs-quote {
            font-size: 0.65rem !important;
            line-height: 1.2 !important;
            max-width: 32rem !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 1 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
          }
          .fs-target {
            font-size: 0.6rem !important;
            padding-top: 0 !important;
          }
        }
      `}</style>

      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[150]" />

      {/* Nav Header */}
      <nav
        ref={navBarRef}
        className={`fixed top-0 inset-x-0 z-40 backdrop-blur-xl border-b px-4 lg:px-8 py-3.5 transition-colors ${
        isDarkMode ? 'border-slate-800/80 bg-slate-950/85 text-slate-100' : 'border-slate-200/60 bg-white/80 text-slate-900'
      }`}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-emerald-500 flex items-center justify-center text-white shadow-lg">
              <IconSparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-serif font-bold text-lg md:text-xl tracking-tight bg-gradient-to-r from-amber-500 via-rose-500 to-emerald-500 bg-clip-text text-transparent">
                Festive Pulse
              </h1>
              <p className="text-[11px] text-slate-400 font-medium">Holiday Countdown Dashboard</p>
            </div>
            <div
              aria-label="Current local time"
              className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-xl border text-xs font-mono font-semibold tabular-nums ${
                isDarkMode
                  ? 'bg-slate-900/80 border-slate-800'
                  : 'bg-slate-100 border-slate-200'
              }`}
            >
              <IconClock className="w-3.5 h-3.5 shrink-0 text-amber-400" />
              <span className="fp-four-color-clock">{formattedLiveTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center space-x-2 sm:space-x-3">
            {/* Chimes Button */}
            <div className="relative" ref={navChimeMenuRef}>
              <button
                aria-expanded={openChimeMenuLocation === 'nav'}
                aria-haspopup="menu"
                onClick={() => {
                  const next = openChimeMenuLocation === 'nav' ? null : 'nav';
                  if (next) setIsSettingsOpen(false);
                  setOpenChimeMenuLocation(next);
                }}
                className={`p-2.5 rounded-xl transition flex items-center space-x-2 text-xs font-semibold border ${
                  activeTrack !== 'off'
                    ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                    : isDarkMode ? 'bg-slate-800/80 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                {activeTrack !== 'off' ? (
                  <IconVolume className={`w-4 h-4 text-amber-500 ${isAudioActuallyPlaying ? 'animate-bounce' : ''}`} />
                ) : (
                  <IconVolumeOff className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">Chimes</span>
                <IconChevronDown className={`w-3.5 h-3.5 transition-transform ${openChimeMenuLocation === 'nav' ? 'rotate-180' : ''}`} />
              </button>

              {openChimeMenuLocation === 'nav' && (
                <ChimePopover
                  activeTrack={activeTrack}
                  isDarkMode={isDarkMode}
                  onSelectTrack={handleSelectTrack}
                />
              )}
            </div>

            {/* Settings Button */}
            <div className="relative" ref={settingsMenuRef}>
              <button
                type="button"
                aria-expanded={isSettingsOpen}
                aria-haspopup="dialog"
                onClick={() => {
                  setIsSettingsOpen((prev) => {
                    const next = !prev;
                    if (next) setOpenChimeMenuLocation(null);
                    return next;
                  });
                }}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center space-x-2 transition shadow-sm ${
                  isSettingsOpen
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                    : isDarkMode
                    ? 'bg-slate-900 border-slate-700 text-slate-100 hover:border-slate-600'
                    : 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200'
                }`}
              >
                <IconSettings className={`w-4 h-4 text-amber-400 transition-transform duration-300 ${isSettingsOpen ? 'rotate-90' : ''}`} />
                <span>Settings</span>
                <IconChevronDown className={`w-3.5 h-3.5 transition-transform ${isSettingsOpen ? 'rotate-180' : ''}`} />
              </button>

              {isSettingsOpen && (
                <div
                  role="dialog"
                  aria-label="Dashboard settings"
                  className={`fixed inset-x-3 top-20 sm:inset-auto sm:absolute sm:right-0 sm:top-auto sm:mt-2 w-auto sm:w-96 max-h-[82vh] overflow-y-auto rounded-2xl p-4 shadow-2xl border backdrop-blur-xl z-[9999] space-y-4 animate-in fade-in zoom-in-95 duration-150 ${
                    isDarkMode
                      ? 'bg-slate-900/95 border-slate-700 text-slate-100'
                      : 'bg-white/95 border-slate-200 text-slate-800'
                  }`}
                >
                  {/* Appearance & Clock Format */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Display & Time
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIsDarkMode(!isDarkMode);
                          triggerToast(`Theme switched to ${!isDarkMode ? 'Dark' : 'Light'} Mode`);
                        }}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${
                          isDarkMode
                            ? 'bg-slate-800/80 border-slate-700 text-slate-100 hover:border-amber-500/40'
                            : 'bg-slate-100 border-slate-200 text-slate-800 hover:border-amber-500/40'
                        }`}
                      >
                        <span>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</span>
                        {isDarkMode ? <IconSun className="w-4 h-4 text-amber-400" /> : <IconMoon className="w-4 h-4 text-slate-700" />}
                      </button>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={is24HourTime}
                        onClick={() => {
                          const next = !is24HourTime;
                          setIs24HourTime(next);
                          triggerToast(`Clock format: ${next ? '24-Hour' : '12-Hour'}`);
                        }}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${
                          isDarkMode
                            ? 'bg-slate-800/80 border-slate-700 text-slate-100 hover:border-amber-500/40'
                            : 'bg-slate-100 border-slate-200 text-slate-800 hover:border-amber-500/40'
                        }`}
                      >
                        <span>24H Clock</span>
                        <span
                          className={`relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors ${
                            is24HourTime ? 'bg-amber-500' : isDarkMode ? 'bg-slate-700' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform ${
                              is24HourTime ? 'translate-x-3.5' : 'translate-x-0.5'
                            }`}
                          />
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Finish Countdown Target */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Countdown Finish Time
                    </div>
                    <div className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border text-xs font-semibold ${
                      isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'
                    }`}>
                      <button
                        type="button"
                        onClick={() => {
                          setTargetTimeMode('AM');
                          triggerToast('Finish Countdown set to 12:00 AM (Midnight)');
                        }}
                        className={`py-1.5 rounded-lg transition ${
                          targetTimeMode === 'AM'
                            ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                            : isDarkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        12:00 AM
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTargetTimeMode('PM');
                          triggerToast('Finish Countdown set to 12:00 PM (Noon)');
                        }}
                        className={`py-1.5 rounded-lg transition ${
                          targetTimeMode === 'PM'
                            ? 'bg-amber-500 text-slate-950 font-bold shadow-sm'
                            : isDarkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        12:00 PM
                      </button>
                    </div>
                  </div>

                  {/* Particles & Confetti */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <span>Particles & Celebration</span>
                      <span className="text-amber-400">{FX_PRESET_LABELS[effectiveFxMode] || effectiveFxMode}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label="Particle mode preset"
                        value={fxMode}
                        onChange={(e) => {
                          const nextMode = e.target.value;
                          setFxMode(nextMode);
                          triggerToast(`Particles: ${FX_PRESET_LABELS[nextMode] || nextMode.toUpperCase()}`);
                        }}
                        className={`px-3 py-2 rounded-xl border text-xs font-semibold flex-1 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                          isDarkMode ? 'bg-slate-950/80 border-slate-800 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                        }`}
                      >
                        <option value="auto">Auto (Holiday Preset)</option>
                        <option value="snow">Snowflakes</option>
                        <option value="stars">Golden Stars</option>
                        <option value="hearts">Floating Hearts</option>
                        <option value="leaves">Autumn Leaves</option>
                        <option value="fireworks">Firework Bursts</option>
                        <option value="embers">Lanterns & Embers</option>
                        <option value="petals">Spring Petals</option>
                        <option value="spooky">Spooky Mist & Bats</option>
                        <option value="shamrocks">Emerald Shamrocks</option>
                        <option value="poppies">Falling Poppies</option>
                        <option value="off">Off</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => toggleConfettiWaterfall("Test Celebration!")}
                        className={`px-3 py-2 rounded-xl text-white font-bold text-xs shadow-md transition flex items-center space-x-1.5 shrink-0 ${
                          isConfettiActive
                            ? 'bg-rose-500 hover:bg-rose-600 animate-pulse'
                            : 'bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 hover:from-amber-600 hover:to-purple-600'
                        }`}
                      >
                        <IconParty className="w-3.5 h-3.5 text-white" />
                        <span>{isConfettiActive ? 'Stop' : 'Confetti 🎉'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Kill Switch */}
                  <div className={`space-y-2 pt-3 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                    <div className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                      isDarkMode ? 'bg-rose-950/30 border-rose-500/30' : 'bg-rose-50 border-rose-200'
                    }`}>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-rose-400">Kill Switch</div>
                        <div className="text-[10px] text-slate-400">Just in case of a performance drop</div>
                      </div>
                      <button
                        type="button"
                        onClick={handleActivateKillSwitch}
                        className="px-3 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs shadow-md transition flex items-center space-x-1.5 shrink-0"
                      >
                        <IconPower className="w-3.5 h-3.5" />
                        <span>Kill Switch</span>
                      </button>
                    </div>
                  </div>

                  {/* Media Player */}
                  <div className={`space-y-2.5 pt-3 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Media Player
                      </span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isAudioActuallyPlaying
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : isDarkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {isAudioActuallyPlaying ? 'Playing' : 'Paused'}
                      </span>
                    </div>

                    <div className={`p-3 rounded-xl border space-y-2.5 ${
                      isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100/90 border-slate-200'
                    }`}>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-emerald-500 flex items-center justify-center text-white shrink-0 shadow-lg">
                          <IconSparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold truncate">
                            {TRACK_LABELS[displayTrackId] || 'Looping Chimes'}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            Festive Pulse • Chimes & Melodies
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="py-2 flex items-center">
                          <input
                            type="range"
                            aria-label="Track timeline scrubber"
                            min={0}
                            max={trackDuration}
                            step={0.1}
                            value={Math.min(playbackTime, trackDuration)}
                            onChange={(e) => seekTrack(parseFloat(e.target.value))}
                            className="fp-scrubber w-full cursor-pointer accent-amber-500 bg-slate-700/60"
                          />
                        </div>
                        <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-slate-400">
                          <span>{formatTrackTime(playbackTime)}</span>
                          <span>{formatTrackTime(trackDuration)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-center space-x-3 pt-0.5">
                        <button
                          type="button"
                          aria-label="Previous track"
                          onClick={() => cycleTrack(-1)}
                          className={`p-2 rounded-xl border transition ${
                            isDarkMode
                              ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-500/40'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-amber-500/40'
                          }`}
                        >
                          <IconSkipBack className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          aria-label={isAudioActuallyPlaying ? 'Pause' : 'Play'}
                          onClick={togglePlayPause}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow transition flex items-center space-x-1.5"
                        >
                          {isAudioActuallyPlaying ? <IconPause className="w-4 h-4" /> : <IconPlay className="w-4 h-4" />}
                          <span>{isAudioActuallyPlaying ? 'Pause' : 'Play'}</span>
                        </button>

                        <button
                          type="button"
                          aria-label="Next track"
                          onClick={() => cycleTrack(1)}
                          className={`p-2 rounded-xl border transition ${
                            isDarkMode
                              ? 'bg-slate-900 border-slate-700 text-slate-200 hover:border-amber-500/40'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-amber-500/40'
                          }`}
                        >
                          <IconSkipForward className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Shortcut Tips */}
                  <div className={`space-y-2 pt-3 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                    <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <IconKeyboard className="w-3.5 h-3.5 text-amber-400" />
                      <span>Shortcut Tips</span>
                    </div>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-center justify-between py-0.5">
                        <span>Toggle Confetti</span>
                        <kbd className={`px-2 py-0.5 rounded-md font-mono font-bold text-[11px] border ${
                          isDarkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-slate-100 border-slate-300 text-amber-600'
                        }`}>C</kbd>
                      </div>
                      <div className="flex items-center justify-between py-0.5">
                        <span>Mute / Unmute Chimes</span>
                        <kbd className={`px-2 py-0.5 rounded-md font-mono font-bold text-[11px] border ${
                          isDarkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-slate-100 border-slate-300 text-amber-600'
                        }`}>M</kbd>
                      </div>
                      <div className="flex items-center justify-between py-0.5">
                        <span>Close Fullscreen / Menus</span>
                        <kbd className={`px-2 py-0.5 rounded-md font-mono font-bold text-[11px] border ${
                          isDarkMode ? 'bg-slate-800 border-slate-700 text-amber-400' : 'bg-slate-100 border-slate-300 text-amber-600'
                        }`}>Esc</kbd>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main
        ref={dashboardScrollRef}
        style={{ top: `${navHeight}px`, height: `calc(100% - ${navHeight}px)` }}
        className="fp-dashboard-scroll fixed inset-x-0 bottom-0 pt-6 overflow-y-auto overflow-x-hidden z-10"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 pb-8 space-y-10">
        {/* Spotlight Banner */}
        {heroEvent && (
          <section className={`relative rounded-3xl overflow-hidden p-6 sm:p-10 border border-amber-500/20 shadow-2xl bg-gradient-to-br ${heroEvent.themeBg || 'from-emerald-950 via-slate-900 to-rose-950'} text-white transition-all duration-500`}>
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <IconMapper name={heroEvent.icon} className="w-80 h-80" />
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-4 text-center lg:text-left max-w-xl">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-bold uppercase tracking-wider border border-white/20">
                  <IconSparkles className="w-3.5 h-3.5" />
                  <span>Upcoming Spotlight</span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-serif font-extrabold tracking-tight drop-shadow-md">
                  {heroEvent.title}
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {heroEvent.description}
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                  <button
                    onClick={() => handleOpenFullscreen(heroEvent)}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm shadow-lg transition flex items-center space-x-2"
                  >
                    <IconMaximize className="w-4 h-4" />
                    <span>Fullscreen View</span>
                  </button>
                </div>
              </div>

              {heroTime.isToday ? (
                <div className="bg-slate-900/80 backdrop-blur-md p-6 rounded-3xl border border-amber-500/40 text-center w-full lg:w-auto shadow-2xl animate-pulse">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block mb-1">
                    IT'S TODAY! 🎉
                  </span>
                  <h3 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
                    Happy {heroEvent.title}!
                  </h3>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center w-full lg:w-auto">
                  {[
                    { label: 'Days', value: heroTime.days, colorClass: 'text-sky-300' },
                    { label: 'Hours', value: heroTime.hours, colorClass: 'text-emerald-300' },
                    { label: 'Mins', value: heroTime.minutes, colorClass: 'text-rose-300' },
                    { label: 'Secs', value: heroTime.seconds, colorClass: 'text-amber-400' }
                  ].map((unit, i) => (
                    <div key={i} className="bg-slate-900/60 backdrop-blur-md p-3 sm:p-6 rounded-2xl min-w-[70px] sm:min-w-[105px] border border-white/10 shadow-inner">
                      <span className={`block font-serif text-3xl sm:text-5xl font-extrabold ${unit.colorClass}`}>
                        {String(unit.value).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mt-1 block">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className={`flex items-center space-x-1.5 sm:space-x-2 p-1.5 rounded-2xl w-full md:w-auto overflow-x-auto ${
            isDarkMode ? 'bg-slate-900/90 border border-slate-800' : 'bg-slate-200/60'
          }`}>
            {[
              { id: 'all', label: 'All Events' },
              { id: 'global', label: 'Global' },
              { id: 'seasonal', label: 'Seasonal' },
              { id: 'winter', label: 'Winter' },
              { id: 'canada', label: 'Canada' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  triggerToast(`Filter: ${cat.label}`);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition whitespace-nowrap ${
                  activeCategory === cat.id
                    ? (isDarkMode ? 'bg-slate-800 text-white shadow-sm' : 'bg-white text-slate-900 shadow-sm')
                    : (isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900')
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <IconSearch className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search holiday..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-slate-800 text-slate-100 placeholder-slate-500'
                    : 'bg-white/90 border-slate-200 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>

            <select
              aria-label="Sort holidays"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={`px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-100'
                  : 'bg-white border-slate-200 text-slate-900'
              }`}
            >
              <option value="earliest">Earliest First</option>
              <option value="latest">Latest First</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>
        </div>

        {/* Holiday Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.length === 0 ? (
            <div className="col-span-full py-16 text-center text-slate-400">
              <IconCalendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-base font-medium">No holiday events found matching your search.</p>
            </div>
          ) : (
            filteredEvents.map((item) => {
              const cd = countdownMap[item.id];
              return (
                <HolidayCard
                  key={item.id}
                  item={item}
                  days={cd.days}
                  hours={cd.hours}
                  minutes={cd.minutes}
                  seconds={cd.seconds}
                  isToday={cd.isToday}
                  targetMs={cd.targetDate.getTime()}
                  isDarkMode={isDarkMode}
                  onOpenFullscreen={handleOpenFullscreen}
                />
              );
            })
          )}
        </section>
        </div>
      </main>

      {/* Fullscreen Modal View */}
      {fullscreenEvent && fullscreenTime && (
        <div
          ref={fullscreenScrollRef}
          onCopy={handleBlockClipboard}
          onCut={handleBlockClipboard}
          onPaste={handleBlockClipboard}
          onContextMenu={handleBlockClipboard}
          className={`fs-modal-root fp-dashboard-scroll select-none fixed inset-0 z-[100] flex flex-col items-center justify-between px-4 py-3 sm:p-6 bg-gradient-to-br ${fullscreenEvent.themeBg || 'from-emerald-950 via-slate-900 to-rose-950'} text-white overflow-y-auto overflow-x-hidden ${
            isExitingFullscreen ? 'animate-fullscreen-out' : 'animate-fullscreen-in'
          }`}
        >
          {/* Ambient radial glow */}
          <div className="animate-fs-aura absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.16),transparent_65%)]" />

          {/* Floating background watermark icon */}
          <div className="animate-fs-watermark absolute top-1/2 left-1/2 opacity-10 pointer-events-none">
            <IconMapper name={fullscreenEvent.icon} className="w-[16rem] h-[16rem] sm:w-[30rem] sm:h-[30rem] md:w-[40rem] md:h-[40rem]" />
          </div>

          <div className="fs-toolbar w-full flex items-center justify-end space-x-1.5 sm:space-x-3 z-[110] shrink-0">
            <div
              aria-label="Current local time"
              className="fs-toolbar-time-top hidden sm:flex px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-mono font-semibold tabular-nums items-center space-x-2 shadow-lg"
            >
              <IconClock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-amber-300" />
              <span className="fp-four-color-clock">{formattedLiveTime}</span>
            </div>

            <button
              onClick={() => {
                const next = FX_MODES[(FX_MODES.indexOf(fxMode) + 1) % FX_MODES.length];
                setFxMode(next);
                triggerToast(`Particles: ${FX_PRESET_LABELS[next] || next.toUpperCase()}`);
              }}
              className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl sm:rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-semibold flex items-center space-x-1 sm:space-x-1.5 transition shadow-lg"
            >
              <IconSparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
              <span className="capitalize">{FX_PRESET_LABELS[effectiveFxMode] || effectiveFxMode}</span>
            </button>

            <button
              onClick={() => toggleConfettiWaterfall(`Celebration for ${fullscreenEvent.title}!`)}
              className={`px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl sm:rounded-2xl text-white font-bold text-[11px] sm:text-xs shadow-lg transition flex items-center space-x-1 sm:space-x-1.5 ${
                isConfettiActive
                  ? 'bg-rose-500 hover:bg-rose-600 animate-pulse'
                  : 'bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 hover:from-amber-600 hover:to-purple-600'
              }`}
            >
              <IconParty className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-white ${!isConfettiActive ? 'animate-bounce' : ''}`} />
              <span>{isConfettiActive ? 'Stop' : 'Confetti 🎉'}</span>
            </button>

            <div className="relative" ref={fsChimeMenuRef}>
              <button
                aria-expanded={openChimeMenuLocation === 'fullscreen'}
                aria-haspopup="menu"
                onClick={() => {
                  const next = openChimeMenuLocation === 'fullscreen' ? null : 'fullscreen';
                  if (next) setIsSettingsOpen(false);
                  setOpenChimeMenuLocation(next);
                }}
                className="px-2.5 py-1.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-semibold flex items-center space-x-1.5 sm:space-x-2 transition shadow-lg"
              >
                {activeTrack !== 'off' ? (
                  <IconVolume className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 ${isAudioActuallyPlaying ? 'animate-bounce' : ''}`} />
                ) : (
                  <IconVolumeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
                <span>Chimes</span>
                <IconChevronDown className={`w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform ${openChimeMenuLocation === 'fullscreen' ? 'rotate-180' : ''}`} />
              </button>

              {openChimeMenuLocation === 'fullscreen' && (
                <ChimePopover
                  activeTrack={activeTrack}
                  isDarkMode={true}
                  onSelectTrack={handleSelectTrack}
                  isFullscreen={true}
                />
              )}
            </div>

            <button
              aria-label="Exit fullscreen"
              onClick={handleCloseFullscreen}
              className="p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition shadow-lg"
            >
              <IconMinimize className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>
          </div>

          <div className="fs-content-wrap max-w-4xl w-full text-center space-y-2.5 sm:space-y-5 relative z-10 my-auto py-1 sm:py-2">
            <div className="animate-fs-stage-1 fs-badge inline-flex items-center space-x-1.5 sm:space-x-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-[10px] sm:text-sm font-bold uppercase tracking-widest border border-white/20">
              <IconMapper name={fullscreenEvent.icon} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>{fullscreenEvent.category} Celebration</span>
            </div>

            <h2 className="animate-fs-stage-2 fs-title text-3xl sm:text-5xl md:text-7xl font-serif font-extrabold tracking-tight drop-shadow-2xl leading-tight">
              {fullscreenEvent.title}
            </h2>

            {fullscreenTime.isToday ? (
              <div className="animate-fs-stage-3 fs-tile py-4 px-4 sm:py-8 sm:px-6 rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-xl border border-amber-400/40 shadow-2xl animate-pulse">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-amber-300 block mb-1 sm:mb-2">
                  CELEBRATING TODAY 🎉
                </span>
                <p className="fs-digit font-serif text-2xl sm:text-5xl md:text-6xl font-extrabold text-white">
                  Happy {fullscreenEvent.title}!
                </p>
              </div>
            ) : (
              <div className="animate-fs-stage-3 fs-grid grid grid-cols-4 gap-2 sm:gap-5 max-w-3xl mx-auto">
                {[
                  { label: 'Days', shortLabel: 'Days', value: fullscreenTime.days, colorClass: 'text-sky-300' },
                  { label: 'Hours', shortLabel: 'Hrs', value: fullscreenTime.hours, colorClass: 'text-emerald-300' },
                  { label: 'Minutes', shortLabel: 'Mins', value: fullscreenTime.minutes, colorClass: 'text-rose-300' },
                  { label: 'Seconds', shortLabel: 'Secs', value: fullscreenTime.seconds, colorClass: 'text-amber-400' }
                ].map((unit, idx) => (
                  <div key={idx} className="fs-tile bg-slate-950/60 backdrop-blur-xl py-2.5 px-2 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/15 shadow-2xl">
                    <span className={`fs-digit block font-serif text-2xl sm:text-5xl md:text-6xl font-extrabold ${unit.colorClass}`}>
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="fs-unit text-[10px] sm:text-sm font-bold text-slate-300 uppercase tracking-wider sm:tracking-widest mt-1 sm:mt-1.5 block">
                      <span className="sm:hidden">{unit.shortLabel}</span>
                      <span className="hidden sm:inline">{unit.label}</span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="animate-fs-stage-4 space-y-2.5 sm:space-y-4">
              <p className="fs-desc text-slate-200 text-xs sm:text-lg max-w-2xl mx-auto leading-relaxed px-2">
                {fullscreenEvent.description}
              </p>

              {fullscreenEvent.quote && (
                <blockquote className="fs-quote italic text-amber-200/85 text-xs sm:text-base font-serif max-w-xl mx-auto px-2">
                  “{fullscreenEvent.quote}”
                </blockquote>
              )}

              <div className="pt-0.5 sm:pt-1">
                <div className="fs-target inline-flex items-center space-x-1.5 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/15 text-[11px] sm:text-sm font-semibold text-amber-200 tracking-wide shadow-md">
                  <IconCalendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                  <span>
                    Target Date: {fullscreenTime.targetDate.toLocaleDateString(undefined, {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            aria-label="Current local time"
            className="fs-bottom-time-mobile sm:hidden shrink-0 z-[110] mb-1 px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md border border-white/20 text-xs font-mono font-semibold tabular-nums flex items-center space-x-1.5 shadow-lg"
          >
            <IconClock className="w-3.5 h-3.5 shrink-0 text-amber-300" />
            <span className="fp-four-color-clock">{formattedLiveTime}</span>
          </div>
        </div>
      )}

      <ToastPortal message={toastMessage} />
      {!fullscreenEvent && !isExitingFullscreen && (
        <MobileScrollWheel
          key="dashboard"
          isDarkMode={isDarkMode}
          navHeight={navHeight}
          scrollContainerRef={dashboardScrollRef}
        />
      )}
      {fullscreenEvent && !isExitingFullscreen && (
        <MobileScrollWheel
          key="fullscreen"
          isDarkMode={true}
          navHeight={navHeight}
          scrollContainerRef={fullscreenScrollRef}
          isFullscreen={true}
        />
      )}
    </div>
  );
}

export default function App() {
  const [resetKey, setResetKey] = useState(0);
  const handleReset = useCallback(() => {
    setResetKey((k) => k + 1);
  }, []);

  return (
    <ErrorBoundary onReset={handleReset}>
      <MainApp key={resetKey} />
    </ErrorBoundary>
  );
}
