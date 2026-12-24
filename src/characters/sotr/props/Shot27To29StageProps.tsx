import React from "react";

export const GiantBanner50Prop: React.FC<{
  x: number;
  y: number;
  swayDeg?: number;
  scale?: number;
  idPrefix: string;
}> = ({ x, y, swayDeg = 0, scale = 1, idPrefix }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <rect x="-26" y="-4" width="52" height="4.5" rx="2" fill="#2A2622" stroke="#100E0C" strokeWidth="0.9" />
    <circle cx="-27" cy="-1.8" r="3.4" fill="#E3B34C" stroke="#4F380A" strokeWidth="0.8" />
    <circle cx="27" cy="-1.8" r="3.4" fill="#E3B34C" stroke="#4F380A" strokeWidth="0.8" />
    <g transform={`rotate(${swayDeg.toFixed(2)})`}>
      <defs>
        <linearGradient id={`${idPrefix}-ban-grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C2452" />
          <stop offset="50%" stopColor="#3B1536" />
          <stop offset="100%" stopColor="#210B1F" />
        </linearGradient>
      </defs>
      <polygon points="-20,2 24,2 24,114 2,128 -20,114" fill="#0E0A0E" opacity="0.45" />
      <polygon points="-22,0 22,0 22,110 0,124 -22,110" fill={`url(#${idPrefix}-ban-grad)`} stroke="#E3B34C" strokeWidth="2.4" />
      <polygon points="-17,5 17,5 17,104 0,115 -17,104" fill="none" stroke="#F5D37A" strokeWidth="0.9" opacity="0.72" />
      <circle cx="0" cy="48" r="14" fill="none" stroke="#E3B34C" strokeWidth="1.2" opacity="0.85" />
      <text x="0" y="53.5" textAnchor="middle" fill="#FFE394" fontSize="16" fontWeight="900" fontFamily="'Plus Jakarta Sans', sans-serif">50</text>
      <text x="0" y="76" textAnchor="middle" fill="#E3B34C" fontSize="5.6" fontWeight="700" letterSpacing="1.2" fontFamily="'Plus Jakarta Sans', sans-serif">D · 12</text>
      {[-14, 0, 14].map((tx) => (
        <g key={tx} transform={`translate(${tx}, ${tx === 0 ? 124 : 112})`}>
          <line x1="0" y1="0" x2={swayDeg * 0.4} y2="12" stroke="#E3B34C" strokeWidth="1.5" />
          <circle cx={swayDeg * 0.4} cy="13.5" r="2.6" fill="#FFE082" stroke="#543A0A" strokeWidth="0.7" />
        </g>
      ))}
    </g>
  </g>
);

export const TimberStageStepsProp: React.FC<{
  x: number;
  y: number;
  stepCount?: number;
  flip?: boolean;
}> = ({ x, y, stepCount = 6, flip = false }) => {
  const stepW = 148;
  const riserH = 16;
  const treadShiftX = 24;
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -1 : 1}, 1)`}>
      <polygon points={`-26,${stepCount * riserH + 14} ${stepW + 40},${stepCount * riserH + 14} ${stepW + 24},${stepCount * riserH - 12} -14,${stepCount * riserH - 12}`} fill="#0F0C0A" opacity="0.52" />
      <polygon points={`-12,-6 ${stepCount * treadShiftX - 10},${stepCount * riserH + 10} ${stepCount * treadShiftX - 24},${stepCount * riserH + 14} -26,4`} fill="#2A1D14" stroke="#100B07" strokeWidth="1.4" />
      {Array.from({ length: stepCount }).map((_, i) => {
        const sy = i * riserH;
        const sx = i * treadShiftX;
        return (
          <g key={i}>
            <rect x={sx} y={sy} width={stepW} height={riserH} fill={i % 2 === 0 ? "#38261B" : "#302016"} stroke="#120C08" strokeWidth="1.2" />
            <line x1={sx + 4} y1={sy + riserH * 0.5} x2={sx + stepW - 4} y2={sy + riserH * 0.5} stroke="#1B120C" strokeWidth="0.9" opacity="0.65" />
            <circle cx={sx + 10} cy={sy + 6} r="1.2" fill="#6E665E" />
            <circle cx={sx + stepW - 10} cy={sy + 6} r="1.2" fill="#6E665E" />
            <polygon points={`${sx - 6},${sy - 5} ${sx + stepW - 6},${sy - 5} ${sx + stepW},${sy + 1} ${sx},${sy + 1}`} fill="#6E523D" stroke="#1A110C" strokeWidth="1.1" />
            <line x1={sx - 2} y1={sy - 2.5} x2={sx + stepW - 10} y2={sy - 2.5} stroke="#9C7A5C" strokeWidth="0.9" opacity="0.52" />
          </g>
        );
      })}
      <g stroke="#181C22" strokeWidth="4" strokeLinecap="round">
        <line x1="6" y1="-44" x2="6" y2="2" />
        <line x1={stepCount * treadShiftX * 0.5} y1={stepCount * riserH * 0.5 - 40} x2={stepCount * treadShiftX * 0.5} y2={stepCount * riserH * 0.5 + 2} />
        <line x1={stepCount * treadShiftX - 10} y1={stepCount * riserH - 36} x2={stepCount * treadShiftX - 10} y2={stepCount * riserH + 6} />
        <line x1="2" y1="-44" x2={stepCount * treadShiftX - 4} y2={stepCount * riserH - 36} strokeWidth="5.2" />
      </g>
      <line x1="2" y1="-45.2" x2={stepCount * treadShiftX - 4} y2={stepCount * riserH - 37.2} stroke="#5F6978" strokeWidth="1.3" opacity="0.7" />
    </g>
  );
};

export const SteelHandcuffsProp: React.FC<{
  x: number;
  y: number;
  swingDeg?: number;
  scale?: number;
}> = ({ x, y, swingDeg = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${swingDeg.toFixed(1)})`} pointerEvents="none">
    <ellipse cx="-6.5" cy="0" rx="5.6" ry="4.4" fill="none" stroke="#9AA5B4" strokeWidth="2.4" />
    <ellipse cx="-6.5" cy="0" rx="5.6" ry="4.4" fill="none" stroke="#222831" strokeWidth="0.9" />
    <ellipse cx="6.5" cy="0" rx="5.6" ry="4.4" fill="none" stroke="#B8C2CF" strokeWidth="2.4" />
    <ellipse cx="6.5" cy="0" rx="5.6" ry="4.4" fill="none" stroke="#222831" strokeWidth="0.9" />
    <line x1="-1.5" y1="0" x2="1.5" y2="0" stroke="#758090" strokeWidth="2.2" />
    <circle cx="0" cy="0" r="1.5" fill="#DCE4EE" />
  </g>
);

export const ScarletGlovePointerProp: React.FC<{
  x: number;
  y: number;
  jabT: number;
  scale?: number;
}> = ({ x, y, jabT, scale = 1 }) => {
  const push = Math.max(0, Math.min(1, jabT));
  const angle = -24 + push * 34;
  return (
    <g transform={`translate(${(x + push * 26).toFixed(1)}, ${(y + push * 18).toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scale})`} pointerEvents="none">
      <polygon points="-90,-22 -24,-15 -24,15 -90,26" fill="#6E131D" stroke="#210508" strokeWidth="1.8" />
      <rect x="-32" y="-16" width="9" height="32" rx="1.5" fill="#E3B34C" stroke="#4D350A" strokeWidth="1.1" />
      <path d="M-23,-14 L18,-10 Q30,-8 32,2 Q32,13 18,16 L-23,14 Z" fill="#B5202E" stroke="#30060A" strokeWidth="1.5" />
      <path d="M8,6 Q22,6 22,12 Q22,17 8,17 Z" fill="#911723" stroke="#30060A" strokeWidth="1.1" />
      <path d="M3,9 Q16,9 16,15 Q16,19 3,19 Z" fill="#7D131D" stroke="#30060A" strokeWidth="1.0" />
      <path d="M12,-10 L68,-5 Q74,-4 74,0 Q74,4 67,5 L14,4 Z" fill="#C92938" stroke="#30060A" strokeWidth="1.4" />
      <polygon points="65,-3.6 74,0 65,3.2" fill="#FFE08A" stroke="#5E410C" strokeWidth="0.7" />
      <line x1="-18" y1="-7" x2="62" y2="-2.2" stroke="#F7949E" strokeWidth="1.6" opacity="0.52" strokeLinecap="round" />
    </g>
  );
};

export const WeatheredTimberStageDeck: React.FC<{
  idPrefix: string;
  deckTopY?: number;
  deckBotY?: number;
  showRailing?: boolean;
}> = ({ idPrefix, deckTopY = 236, deckBotY = 344, showRailing = true }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}-stage-deck`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#4A3628" />
        <stop offset="48%" stopColor="#6B503B" />
        <stop offset="100%" stopColor="#3B2A1E" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-stage-riser`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#36261B" />
        <stop offset="100%" stopColor="#1A110C" />
      </linearGradient>
    </defs>
    {showRailing && (
      <g>
        <line x1="-100" y1={deckTopY - 22} x2="786" y2={deckTopY - 22} stroke="#2B1E15" strokeWidth="4.8" />
        <line x1="-100" y1={deckTopY - 23.5} x2="786" y2={deckTopY - 23.5} stroke="#735842" strokeWidth="1.1" opacity="0.65" />
        {[-40, 88, 214, 343, 472, 598, 724].map((sx) => (
          <g key={sx} transform={`translate(${sx}, ${deckTopY + 4})`}>
            <rect x="-3" y="-30" width="6" height="32" fill="#291C14" stroke="#100A07" strokeWidth="1" />
            <circle cx="0" cy="-31" r="3.4" fill="#E3B34C" stroke="#4D350A" strokeWidth="0.7" />
          </g>
        ))}
      </g>
    )}
    <polygon points={`-120,${deckTopY} 806,${deckTopY} 868,${deckBotY} -182,${deckBotY}`} fill={`url(#${idPrefix}-stage-deck)`} stroke="#1A110B" strokeWidth="2" />
    {[0.2, 0.42, 0.64, 0.84].map((t) => {
      const py = deckTopY + (deckBotY - deckTopY) * t;
      return <line key={t} x1={-120 - t * 60} y1={py} x2={806 + t * 60} y2={py} stroke="#1E140E" strokeWidth="1.25" opacity="0.6" />;
    })}
    {Array.from({ length: 16 }).map((_, i) => {
      const topX = -90 + i * 56;
      const botX = 343 + (topX - 343) * 1.44;
      return <line key={i} x1={topX} y1={deckTopY} x2={botX} y2={deckBotY} stroke="#1B120C" strokeWidth="1.1" opacity="0.45" />;
    })}
    <rect x="-182" y={deckBotY} width="1050" height="46" fill={`url(#${idPrefix}-stage-riser)`} stroke="#120B07" strokeWidth="2" />
    <rect x="-182" y={deckBotY} width="1050" height="5.5" fill="#7D5F46" opacity="0.62" />
  </g>
);
