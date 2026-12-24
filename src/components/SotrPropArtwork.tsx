import React from "react";
import {
  ArenaAxeProp,
  BrassFlintStrikerProp,
  BrassOilLampProp,
  ChippedGlassProp,
  GoldenSquirrelMutt,
  LiquorBottleProp,
  SunflowerBombProp,
} from "../characters/sotr/props/SotrSharedProps";
import { QuarterQuellBanner } from "../characters/sotr/Shot4BannersAndCrowd";
import { SILKA_SHARP_RIG_DEF, YOUNG_HAYMITCH_RIG_DEF } from "../characters/sotr/sotrCharacterDefs";
import { DISTRICT_12_NPC_DEFS } from "../characters/sotr/sotrDistrictNpcs";
import { CAPITOL_NPC_DEFS } from "../characters/system/npcRoster";
import { CharacterRig, NEUTRAL_CUTOUT_FRAME } from "../characters/system";
import { renderShot5PreviewArtwork } from "./SotrShot5PreviewArtwork";
import { renderShot6PreviewArtwork } from "./SotrShot6PreviewArtwork";
import { renderShot7PreviewArtwork } from "./SotrShot7PreviewArtwork";
import { renderShot8PreviewArtwork } from "./SotrShot8PreviewArtwork";
import { renderShot9PreviewArtwork } from "./SotrShot9PreviewArtwork";
import { renderShot11PreviewArtwork } from "./SotrShot11PreviewArtwork";
import { renderShot12PreviewArtwork } from "./SotrShot12PreviewArtwork";
import { renderShot10PreviewArtwork } from "./SotrShot10PreviewArtwork";

/**
 * Renders any registered `sotrLibrary.json` asset individually centered in a 240x180
 * preview stage so users can inspect every prop, mutt, character, weapon, and reused object.
 */
export const SotrPropArtwork: React.FC<{ itemId: string; idPrefix?: string; tick?: number }> = ({
  itemId,
  idPrefix = "preview",
  tick = 0,
}) => {
  const shot5Preview = renderShot5PreviewArtwork(itemId, idPrefix);
  if (shot5Preview) return shot5Preview;
  const shot6Preview = renderShot6PreviewArtwork(itemId, idPrefix);
  if (shot6Preview) return shot6Preview;
  const shot7Preview = renderShot7PreviewArtwork(itemId, idPrefix);
  if (shot7Preview) return shot7Preview;
  const shot8Preview = renderShot8PreviewArtwork(itemId, idPrefix);
  if (shot8Preview) return shot8Preview;
  const shot9Preview = renderShot9PreviewArtwork(itemId, idPrefix);
  if (shot9Preview) return shot9Preview;
  const shot11Preview = renderShot11PreviewArtwork(itemId, idPrefix);
  if (shot11Preview) return shot11Preview;
  const shot12Preview = renderShot12PreviewArtwork(itemId, idPrefix);
  if (shot12Preview) return shot12Preview;
  const shot10Preview = renderShot10PreviewArtwork(itemId, idPrefix);
  if (shot10Preview) return shot10Preview;

  switch (itemId) {
    case "sotr_arena_axe":
      return (
        <g transform="translate(120, 108)">
          <ArenaAxeProp idPrefix={idPrefix} scale={1.72} rotateDeg={-24} />
        </g>
      );
    case "sotr_sunflower_bomb":
      return (
        <g transform="translate(110, 96)">
          <SunflowerBombProp idPrefix={idPrefix} fuseBurn={0.35 + (tick % 6) * 0.08} sparkBurst={0.85} scale={1.55} />
        </g>
      );
    case "sotr_brass_flint_striker":
      return (
        <g transform="translate(120, 98)">
          <BrassFlintStrikerProp idPrefix={idPrefix} tapOffset={(tick % 2) * 3} scale={2.4} />
        </g>
      );
    case "sotr_golden_squirrel_mutt":
      return (
        <g transform="translate(126, 98)">
          <GoldenSquirrelMutt idPrefix={idPrefix} scale={1.65} pose="snarl" tick={tick} />
        </g>
      );
    case "sotr_silka_silhouette":
      return (
        <CharacterRig
          characterId="katniss"
          definitionOverride={SILKA_SHARP_RIG_DEF}
          pose="center"
          heldProp="axe"
          side="left"
          x={120}
          y={158}
          scale={1.18}
          animate={false}
          silhouetteMode
          idPrefix={`${idPrefix}-silka`}
          frameOverride={NEUTRAL_CUTOUT_FRAME}
        />
      );
    case "sotr_chipped_glass":
      return (
        <g transform="translate(120, 94)">
          <ChippedGlassProp idPrefix={idPrefix} fillLevel={0.58} scale={2.2} />
        </g>
      );
    case "sotr_liquor_bottles":
      return (
        <g transform="translate(120, 106)">
          <g transform="translate(-44, 0)">
            <LiquorBottleProp idPrefix={`${idPrefix}-g`} tint="green" scale={1.2} labelText="D12" />
          </g>
          <g transform="translate(0, 6)">
            <LiquorBottleProp idPrefix={`${idPrefix}-a`} tint="amber" scale={1.1} labelText="50" />
          </g>
          <g transform="translate(46, 2)">
            <LiquorBottleProp idPrefix={`${idPrefix}-c`} tint="clear" scale={1.16} labelText="12" />
          </g>
        </g>
      );
    case "sotr_oil_lamp":
      return (
        <g transform="translate(120, 112)">
          <BrassOilLampProp idPrefix={idPrefix} flicker={1 + Math.sin(tick) * 0.08} scale={1.8} />
        </g>
      );
    case "sotr_hex_forcefield":
      return (
        <g transform="translate(120, 90)">
          {[
            [-32, -24], [0, -40], [32, -24],
            [-32, 16], [0, 0], [32, 16],
            [0, 40],
          ].map(([hx, hy], idx) => (
            <polygon
              key={idx}
              points={`${hx - 18},${hy - 10} ${hx},${hy - 20} ${hx + 18},${hy - 10} ${hx + 18},${hy + 10} ${hx},${hy + 20} ${hx - 18},${hy + 10}`}
              fill="#3CC4FF"
              fillOpacity={idx === 4 ? "0.42" : "0.18"}
              stroke="#B5F2FF"
              strokeWidth={idx === 4 ? "2.4" : "1.4"}
            />
          ))}
          <circle r={24 + (tick % 4) * 6} fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.7" />
        </g>
      );
    case "sotr_haymitch_young":
      return (
        <CharacterRig
          characterId="beetee"
          definitionOverride={YOUNG_HAYMITCH_RIG_DEF}
          pose="center"
          heldProp="axe"
          side="left"
          x={124}
          y={158}
          scale={1.18}
          animate={false}
          idPrefix={`${idPrefix}-hayy`}
          frameOverride={{
            ...NEUTRAL_CUTOUT_FRAME,
            armPose: "down",
            handSwap: "mitten",
            rightArmAngleDelta: -26,
            leftArmAngleDelta: 12,
            weaponAngleOffset: 18,
            mouthShape: "open",
            eyeState: "angry",
          }}
        />
      );
    case "sotr_haymitch_older":
      return (
        <g transform="translate(120, 152) scale(1.22)">
          <rect x="-12" y="-64" width="24" height="14" rx="4" fill="#8C6350" />
          <path d="M-19.6,-58 L19.6,-58 L17.6,-34 L18.2,-6 L-18.2,-6 L-17.6,-34 Z" fill="#2A282B" stroke="#0E0D11" strokeWidth="1.2" />
          <polygon points="-9.5,-58 9.5,-58 4,-34 -4,-34" fill="#C9BC9E" />
          <rect x="-18.6" y="-15" width="37.2" height="5" rx="1" fill="#472A18" />
          <rect x="-4.4" y="-16" width="8.8" height="7" rx="1" fill="#C9963A" />
          <rect x="-21" y="-50" width="9.8" height="24" rx="4.9" fill="#B5A891" stroke="#241B16" strokeWidth="0.9" transform="rotate(10 -16 -50)" />
          <rect x="11.2" y="-50" width="9.8" height="24" rx="4.9" fill="#B5A891" stroke="#241B16" strokeWidth="0.9" transform="rotate(-10 16 -50)" />
          <g transform="translate(0, -61)">
            <g fill="#1D1715" stroke="#0C0908" strokeWidth="0.85">
              <circle cx="-18" cy="-21" r="7.5" />
              <circle cx="18" cy="-21" r="7.2" />
              <circle cx="0" cy="-38" r="8" />
            </g>
            <path d="M0,-40 C13.5,-40 21.5,-32 21.5,-19.5 C21.5,-7 13.5,2 0,2 C-13.5,2 -21.5,-7 -21.5,-19.5 C-21.5,-32 -13.5,-40 0,-40 Z" fill="#D4A37E" stroke="#2B1C16" strokeWidth="1" />
            <path d="M-19,-13 C-15,-1 -8,2 0,2 C8,2 15,-1 19,-13 C12,-7 6,-5 0,-5 C-6,-5 -12,-7 -19,-13 Z" fill="#2B2424" opacity="0.48" />
            <path d="M-14,-26 L-3,-24 M14,-26 L3,-24" stroke="#231A16" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M-22,-22 C-24,-39 -12,-46 0,-45 C12,-46 24,-39 22,-22 C16,-31 8,-33 0,-30 C-8,-33 -16,-31 -22,-22 Z" fill="#2B221E" stroke="#0F0B0A" strokeWidth="0.95" />
            <path d="M12,-35 Q20,-27 19,-18" stroke="#B5BDC7" strokeWidth="1.7" fill="none" opacity="0.72" />
          </g>
        </g>
      );
    case "sotr_kitchen_shelves":
      return (
        <g transform="translate(36, 86)">
          <rect x="0" y="0" width="168" height="10" rx="1.5" fill="#473020" stroke="#1A100A" strokeWidth="1.2" />
          <polygon points="18,10 26,10 18,26" fill="#1F2229" />
          <polygon points="142,10 150,10 150,26" fill="#1F2229" />
          <ellipse cx="36" cy="-4" rx="16" ry="3.5" fill="#CFC6B5" />
          <ellipse cx="36" cy="-8" rx="15" ry="3" fill="#E3DACA" />
          <g transform="translate(86, -16)">
            <ellipse cx="0" cy="2" rx="15" ry="12" fill="#24313D" stroke="#0D1218" strokeWidth="1.2" />
            <path d="M-10,-6 C-10,-18 10,-18 10,-6" fill="none" stroke="#1B2129" strokeWidth="2.2" />
            <path d="M12,0 L22,-8" stroke="#2D3B47" strokeWidth="4" strokeLinecap="round" />
          </g>
          <rect x="128" y="-22" width="16" height="22" rx="2" fill="#6E8278" fillOpacity="0.8" stroke="#1B2420" strokeWidth="1" />
          <g transform="translate(120, 10)">
            <line x1="0" y1="0" x2="0" y2="20" stroke="#1C1C22" strokeWidth="4" />
            <circle cx="0" cy="34" r="15" fill="#1C1C22" stroke="#0C0C0F" strokeWidth="1.4" />
          </g>
        </g>
      );
    case "sotr_rain_window":
      return (
        <g transform="translate(66, 22)">
          <rect x="0" y="0" width="108" height="128" fill="#1D3247" stroke="#2D231C" strokeWidth="8" rx="2" />
          <polygon points="24,122 10,82 38,82" fill="#0D1921" />
          <polygon points="78,122 60,72 96,72" fill="#0B151D" />
          <line x1="54" y1="0" x2="54" y2="128" stroke="#241C17" strokeWidth="5" />
          <line x1="0" y1="64" x2="108" y2="64" stroke="#241C17" strokeWidth="5" />
          <line x1="22" y1="16" x2="16" y2="42" stroke="#9ED2F5" strokeWidth="1.6" opacity="0.7" />
          <line x1="76" y1="22" x2="70" y2="54" stroke="#9ED2F5" strokeWidth="1.6" opacity="0.7" />
          <circle cx="40" cy="90" r="2.5" fill="#FFCE6B" />
          <rect x="-8" y="126" width="124" height="10" rx="2" fill="#3D2C20" />
        </g>
      );
    case "sotr_fern_cluster":
      return (
        <g transform="translate(120, 146)">
          <path d="M-86,0 C-56,-54 -14,-74 22,-78 C-10,-48 -32,-24 -48,0 Z" fill="#1F452E" stroke="#0C1C12" strokeWidth="1.2" />
          <path d="M84,0 C58,-52 18,-68 -18,-72 C14,-44 36,-22 50,0 Z" fill="#2A5E3D" stroke="#0C1C12" strokeWidth="1.2" />
          <ellipse cx="-24" cy="-78" rx="9" ry="4.5" fill="#E8384F" transform="rotate(-24 -24 -78)" />
          <ellipse cx="18" cy="-94" rx="9" ry="4.5" fill="#F5C438" transform="rotate(32 18 -94)" />
          <ellipse cx="42" cy="-66" rx="8" ry="4" fill="#9D4EDD" transform="rotate(-12 42 -66)" />
        </g>
      );
    case "sotr_sub_a_hatch":
      return (
        <g transform="translate(56, 36) rotate(-4)">
          <rect x="0" y="0" width="128" height="106" rx="8" fill="#2A394A" stroke="#0C1118" strokeWidth="2.2" />
          <rect x="10" y="10" width="108" height="86" rx="4" fill="#384A5E" stroke="#18222F" strokeWidth="1.5" />
          <rect x="16" y="16" width="14" height="74" fill="#DFA230" opacity="0.72" />
          <text x="72" y="58" textAnchor="middle" fill="#D8B67A" fontSize="14" fontWeight="800" letterSpacing="2">
            SUB-A
          </text>
        </g>
      );
    case "sotr_iron_ladder":
      return (
        <g transform="translate(94, 18)">
          <rect x="0" y="0" width="8" height="146" fill="#2B384A" stroke="#0C1118" strokeWidth="1.2" />
          <rect x="44" y="0" width="8" height="146" fill="#3B3135" stroke="#0C1118" strokeWidth="1.2" />
          {[22, 48, 74, 100, 126].map((ry, i) => (
            <g key={ry}>
              <rect x="7" y={ry} width="38" height="6" rx="1.5" fill="#222C3A" stroke="#0C1118" strokeWidth="1" />
              {i % 2 === 0 && <rect x="12" y={ry + 1} width="26" height="2" fill="#D9A02E" opacity="0.75" />}
            </g>
          ))}
        </g>
      );
    case "sotr_bat_mutt":
      return (
        <g transform="translate(120, 92) scale(1.75)">
          <path d="M-4,-4 C-18,-22 -36,-16 -46,0 C-32,-2 -20,4 -10,12 Z" fill="#181C26" stroke="#FF8D3A" strokeWidth="0.9" />
          <path d="M4,-4 C18,-22 36,-16 46,0 C32,-2 20,4 10,12 Z" fill="#181C26" stroke="#FF8D3A" strokeWidth="0.9" />
          <ellipse cx="0" cy="4" rx="8" ry="12" fill="#242936" stroke="#0C0F16" strokeWidth="1" />
          <polygon points="-5,-6 -8,-16 -1,-9" fill="#242936" />
          <polygon points="5,-6 8,-16 1,-9" fill="#242936" />
          <circle cx="-3" cy="-2" r="1.4" fill="#FFCE38" />
          <circle cx="3" cy="-2" r="1.4" fill="#FFCE38" />
        </g>
      );
    case "sotr_justice_building":
      return (
        <g transform="translate(120, 114)">
          <rect x="-78" y="-36" width="156" height="82" fill="#5D372E" stroke="#241512" strokeWidth="1.6" />
          <polygon points="-86,-36 0,-66 86,-36" fill="#6F675E" stroke="#292420" strokeWidth="1.4" />
          <rect x="-14" y="-88" width="28" height="24" fill="#686058" stroke="#26221F" strokeWidth="1.2" />
          <circle cx="0" cy="-76" r="7" fill="#D4CFC4" stroke="#2E2A26" strokeWidth="1.1" />
          {[-56, -24, 24, 56].map((cx) => (
            <rect key={cx} x={cx - 6} y="-30" width="12" height="72" fill="#8C857B" stroke="#2A2622" strokeWidth="1.1" />
          ))}
          {[-40, 0, 40].map((wx) => (
            <g key={wx}>
              <path d={`M${wx - 9},8 L${wx - 9},-16 A9,9 0 0,1 ${wx + 9},-16 L${wx + 9},8 Z`} fill="#1A222C" stroke="#857C70" strokeWidth="1.2" />
              <line x1={wx} y1="-25" x2={wx} y2="8" stroke="#857C70" strokeWidth="0.9" />
            </g>
          ))}
          <rect x="-86" y="42" width="172" height="10" fill="#7D766D" stroke="#292522" strokeWidth="1" />
        </g>
      );
    case "sotr_quarter_quell_banner":
      return (
        <QuarterQuellBanner
          idPrefix={`${idPrefix}-qbn`}
          x={120}
          y={20}
          unfurl={0.96}
          wavePhase={tick * 0.65}
          snapOvershoot={0.04}
          scale={0.96}
        />
      );
    case "sotr_reaping_crowd":
      return (
        <g>
          <CharacterRig
            characterId="beetee"
            definitionOverride={DISTRICT_12_NPC_DEFS[0]}
            pose="center"
            side="left"
            x={54}
            y={156}
            scale={0.95}
            animate={false}
            idPrefix={`${idPrefix}-prev-d12-l`}
            frameOverride={NEUTRAL_CUTOUT_FRAME}
          />
          <CharacterRig
            characterId="beetee"
            definitionOverride={DISTRICT_12_NPC_DEFS[1]}
            pose="center"
            side="right"
            x={186}
            y={156}
            scale={0.95}
            animate={false}
            idPrefix={`${idPrefix}-prev-d12-r`}
            frameOverride={NEUTRAL_CUTOUT_FRAME}
          />
          <CharacterRig
            characterId="katniss"
            definitionOverride={CAPITOL_NPC_DEFS.peacekeeper}
            pose="center"
            side="left"
            x={120}
            y={158}
            scale={1.06}
            animate={false}
            idPrefix={`${idPrefix}-prev-pk`}
            frameOverride={NEUTRAL_CUTOUT_FRAME}
          />
        </g>
      );
    case "sotr_district_rooftops":
      return (
        <g transform="translate(120, 126)">
          <polygon points="-98,42 -98,-6 -34,-44 26,-4 26,42" fill="#2A2E35" stroke="#14171C" strokeWidth="1.6" />
          <polygon points="-104,-6 -34,-48 32,-4 24,2 -34,-38 -96,2" fill="#3B4049" stroke="#16191F" strokeWidth="1.2" />
          <rect x="-12" y="-58" width="16" height="34" fill="#46322B" stroke="#1E1411" strokeWidth="1.2" />
          <polygon points="10,42 10,2 66,-34 102,4 102,42" fill="#23272D" stroke="#111419" strokeWidth="1.6" />
          <polygon points="6,2 66,-38 106,4 98,8 66,-28 12,8" fill="#343942" stroke="#14171D" strokeWidth="1.2" />
          <rect x="64" y="-52" width="14" height="28" fill="#402C26" stroke="#1A110E" strokeWidth="1.2" />
        </g>
      );
    case "sotr_smoke_and_leaves":
      return (
        <g transform="translate(120, 96)">
          <path d="M-92,38 Q-46,4 0,24 T96,-14" fill="none" stroke="#9AA1AA" strokeWidth="20" strokeLinecap="round" opacity="0.32" />
          <path d="M-76,12 Q-26,-26 24,-2 T98,-32" fill="none" stroke="#B6BDC6" strokeWidth="14" strokeLinecap="round" opacity="0.28" />
          <ellipse cx="-44" cy="-24" rx="10" ry="4.5" fill="#A8652B" transform="rotate(-26 -44 -24)" />
          <ellipse cx="14" cy="18" rx="9" ry="4" fill="#8C4B26" transform="rotate(34 14 18)" />
          <ellipse cx="52" cy="-16" rx="10" ry="4.2" fill="#C48B36" transform="rotate(-18 52 -16)" />
          <ellipse cx="-12" cy="40" rx="8" ry="3.6" fill="#7D4A28" transform="rotate(14 -12 40)" />
        </g>
      );
    case "sotr_reaping_podium_bowls":
      return (
        <g transform="translate(120, 128) scale(1.58)">
          <defs>
            <linearGradient id={`${idPrefix}-pv-mahog`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#261710" />
              <stop offset="35%" stopColor="#5C3A28" />
              <stop offset="68%" stopColor="#42291C" />
              <stop offset="100%" stopColor="#1E120C" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-pv-brass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE8A3" />
              <stop offset="48%" stopColor="#C9963A" />
              <stop offset="100%" stopColor="#694612" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-pv-stone`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#54504A" />
              <stop offset="35%" stopColor="#A6A096" />
              <stop offset="72%" stopColor="#7A756D" />
              <stop offset="100%" stopColor="#423F3A" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-pv-glass`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="40%" stopColor="#B8DDF0" stopOpacity="0.34" />
              <stop offset="80%" stopColor="#5B869E" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#2B4657" stopOpacity="0.62" />
            </radialGradient>
          </defs>
          <ellipse cx="0" cy="4" rx="52" ry="4.2" fill="#0B0D12" opacity="0.48" />
          <polygon points="-11,-20 11,-20 14,2 -14,2" fill={`url(#${idPrefix}-pv-mahog)`} stroke="#140C08" strokeWidth="1" />
          <rect x="-15.5" y="0" width="31" height="4" rx="0.8" fill="#2E1C13" stroke="#120B07" strokeWidth="0.8" />
          <polygon points="-7.5,-16 7.5,-16 9,-2 -9,-2" fill="#3B2318" stroke={`url(#${idPrefix}-pv-brass)`} strokeWidth="0.9" />
          <circle cx="0" cy="-9.5" r="3.4" fill="none" stroke={`url(#${idPrefix}-pv-brass)`} strokeWidth="1.1" />
          <text y="-7.6" textAnchor="middle" fill="#FFE696" fontSize="4.6" fontWeight="800">50</text>
          <polygon points="-15.5,-22 15.5,-22 13,-18.5 -13,-18.5" fill="#6E4731" stroke="#160D08" strokeWidth="0.9" />
          <path d="M4,-21 Q9,-14 7,-5 Q6,1 12,3" fill="none" stroke="#1A1818" strokeWidth="0.9" opacity="0.85" />
          <ellipse cx="0" cy="-21.5" rx="3.8" ry="1.2" fill="#242220" stroke="#0C0B0A" strokeWidth="0.5" />
          <line x1="0" y1="-21.5" x2="0" y2="-33.5" stroke={`url(#${idPrefix}-pv-brass)`} strokeWidth="1.25" />
          <rect x="-1.6" y="-29" width="3.2" height="2" rx="0.5" fill="#1C1B1A" />
          <ellipse cx="0" cy="-35.8" rx="2.5" ry="3.4" fill="#D9C89A" stroke="#362A14" strokeWidth="0.6" />
          <line x1="-2.2" y1="-35.8" x2="2.2" y2="-35.8" stroke="#5E4D2B" strokeWidth="0.5" />
          <line x1="-2.1" y1="-34.4" x2="2.1" y2="-34.4" stroke="#5E4D2B" strokeWidth="0.5" />
          {[-32, 32].map((bx, i) => (
            <g key={bx} transform={`translate(${bx}, 0)`}>
              <rect x="-10.5" y="0" width="21" height="3.8" rx="0.7" fill="#5E5850" stroke="#26221F" strokeWidth="0.7" />
              <rect x="-8.2" y="-2.5" width="16.4" height="2.8" fill="#8C857A" stroke="#26221F" strokeWidth="0.6" />
              <polygon points="-6.4,-17.5 6.4,-17.5 7.4,-2.5 -7.4,-2.5" fill={`url(#${idPrefix}-pv-stone)`} stroke="#2B2723" strokeWidth="0.75" />
              <line x1="-2.6" y1="-16.5" x2="-3.1" y2="-3.5" stroke="#423E38" strokeWidth="0.7" opacity="0.7" />
              <line x1="2.6" y1="-16.5" x2="3.1" y2="-3.5" stroke="#CFC8BD" strokeWidth="0.6" opacity="0.6" />
              <rect x="-9.4" y="-20" width="18.8" height="3" rx="0.8" fill={`url(#${idPrefix}-pv-brass)`} stroke="#3B260A" strokeWidth="0.6" />
              <ellipse cx="0" cy="-29" rx="10" ry="8.4" fill={`url(#${idPrefix}-pv-glass)`} stroke="#E8F6FF" strokeWidth="1.15" />
              <ellipse cx="0" cy="-35.8" rx="6.8" ry="1.8" fill="#D4EEFA" fillOpacity="0.45" stroke="#FFFFFF" strokeWidth="0.65" />
              {[-4.5, -1.5, 1.5, 4.5, -3, 0, 3].map((sx, si) => (
                <rect
                  key={si}
                  x={sx - 1.9}
                  y={-29.5 + (si % 3) * 2.4 - (i === 0 ? 0.5 : 0)}
                  width="3.8"
                  height="2.1"
                  fill={si % 2 === 0 ? "#FBF6E8" : "#E6DAC0"}
                  stroke="#8F826A"
                  strokeWidth="0.35"
                  transform={`rotate(${(si * 31 - 24) % 42} ${sx} ${-28.5 + (si % 3) * 2})`}
                />
              ))}
              <path d="M-7,-32 A8,6.5 0 0,1 -1.5,-36.2" fill="none" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.72" />
            </g>
          ))}
        </g>
      );
    default:
      return (
        <g transform="translate(120, 86)">
          <line x1="0" y1="-68" x2="0" y2="-22" stroke="#2D3645" strokeWidth="3.5" />
          <ellipse cx="0" cy="-22" rx="18" ry="6" fill="#465266" stroke="#11161E" strokeWidth="1.2" />
          <circle cx="0" cy="-4" r="14" fill="#FFE69E" stroke="#594218" strokeWidth="2" />
          <circle cx="0" cy="-4" r="24" fill="#FFAE38" opacity="0.22" />
          <circle cx="0" cy="46" r="16" fill="none" stroke="#A63428" strokeWidth="4" />
          <line x1="-16" y1="46" x2="16" y2="46" stroke="#A63428" strokeWidth="3" />
          <line x1="0" y1="30" x2="0" y2="62" stroke="#A63428" strokeWidth="3" />
        </g>
      );
  }
};
