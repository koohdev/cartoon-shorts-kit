import React from "react";

export interface CampPropGradientsProps {
  idPrefix: string;
}

/**
 * Dedicated Doomstyle 2.5D lighting gradients for the 10 Winter Camp objects
 * (directional campfire-amber bounce <-> cool alpine moonlight shadow).
 */
export const CampPropGradients: React.FC<CampPropGradientsProps> = ({ idPrefix }) => (
  <>
    {/* Firelit-right wood (for left-side objects like signpost, bench, axe handle) */}
    <linearGradient id={`${idPrefix}-timber-r`} x1="0" y1="0.2" x2="1" y2="0.3">
      <stop offset="0%" stopColor="#2C2336" />
      <stop offset="48%" stopColor="#5E3C32" />
      <stop offset="86%" stopColor="#AD6839" />
      <stop offset="100%" stopColor="#EFA856" />
    </linearGradient>

    {/* Firelit-left wood (for right-side objects like sled, travel chest, tripod) */}
    <linearGradient id={`${idPrefix}-timber-l`} x1="0" y1="0.3" x2="1" y2="0.2">
      <stop offset="0%" stopColor="#ECA352" />
      <stop offset="22%" stopColor="#A65E35" />
      <stop offset="68%" stopColor="#583630" />
      <stop offset="100%" stopColor="#262034" />
    </linearGradient>

    {/* Forged steel blade catching warm campfire glint */}
    <linearGradient id={`${idPrefix}-steel`} x1="0" y1="0.2" x2="1" y2="0.6">
      <stop offset="0%" stopColor="#465373" />
      <stop offset="48%" stopColor="#8A9BB8" />
      <stop offset="84%" stopColor="#E4D6C8" />
      <stop offset="100%" stopColor="#FFD27D" />
    </linearGradient>

    {/* Antique polished brass (telescope tube, chest clasps, compass) */}
    <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" stopColor="#FFF0A8" />
      <stop offset="32%" stopColor="#E5A842" />
      <stop offset="72%" stopColor="#8F5724" />
      <stop offset="100%" stopColor="#3B241E" />
    </linearGradient>

    {/* Snowman directional snow sphere (warm campfire left -> twilight moonlight right) */}
    <linearGradient id={`${idPrefix}-snow-ball`} x1="0" y1="0.35" x2="1" y2="0.2">
      <stop offset="0%" stopColor="#FFE1B2" />
      <stop offset="28%" stopColor="#DCE6F7" />
      <stop offset="72%" stopColor="#93A6CC" />
      <stop offset="100%" stopColor="#4D5E86" />
    </linearGradient>

    {/* Warm folded crimson-pine wool blanket */}
    <linearGradient id={`${idPrefix}-wool-red`} x1="0" y1="0.2" x2="1" y2="0.3">
      <stop offset="0%" stopColor="#521E2A" />
      <stop offset="52%" stopColor="#9C3434" />
      <stop offset="88%" stopColor="#D6623E" />
      <stop offset="100%" stopColor="#F5A65B" />
    </linearGradient>

    {/* Wicker basket warm weave */}
    <linearGradient id={`${idPrefix}-wicker`} x1="0" y1="0.1" x2="1" y2="0.8">
      <stop offset="0%" stopColor="#F0AE5B" />
      <stop offset="45%" stopColor="#B8763C" />
      <stop offset="100%" stopColor="#593524" />
    </linearGradient>

    {/* Fur pelt & wool cloak hanging on drying rack */}
    <linearGradient id={`${idPrefix}-pelt`} x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stopColor="#5E4D58" />
      <stop offset="55%" stopColor="#8F6E58" />
      <stop offset="100%" stopColor="#D9985A" />
    </linearGradient>

    {/* Birch bark bright pale wood */}
    <linearGradient id={`${idPrefix}-birch`} x1="0" y1="0.2" x2="1" y2="0.3">
      <stop offset="0%" stopColor="#7C859C" />
      <stop offset="55%" stopColor="#C8C7CF" />
      <stop offset="88%" stopColor="#E8D2BE" />
      <stop offset="100%" stopColor="#FFD394" />
    </linearGradient>
  </>
);
