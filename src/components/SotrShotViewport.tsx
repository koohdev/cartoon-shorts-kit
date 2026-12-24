import React from "react";
import {
  HaymitchShot1Stage,
  type HaymitchShot1StageHandle,
} from "../characters/haymitch/HaymitchShot1Stage";
import {
  HaymitchShot0Stage,
  type HaymitchShot0StageHandle,
} from "../characters/sotr/HaymitchShot0Stage";
import {
  HaymitchShot2Stage,
  type HaymitchShot2StageHandle,
} from "../characters/sotr/HaymitchShot2Stage";
import {
  HaymitchShot3Stage,
  type HaymitchShot3StageHandle,
} from "../characters/sotr/HaymitchShot3Stage";
import {
  HaymitchShot4Stage,
  type HaymitchShot4StageHandle,
} from "../characters/sotr/HaymitchShot4Stage";
import {
  HaymitchShot5Stage,
  type HaymitchShot5StageHandle,
} from "../characters/sotr/HaymitchShot5Stage";
import {
  HaymitchShot6Stage,
  type HaymitchShot6StageHandle,
} from "../characters/sotr/HaymitchShot6Stage";
import {
  HaymitchShot7Stage,
  type HaymitchShot7StageHandle,
} from "../characters/sotr/HaymitchShot7Stage";
import {
  HaymitchShot8Stage,
  type HaymitchShot8StageHandle,
} from "../characters/sotr/HaymitchShot8Stage";
import {
  HaymitchShot9Stage,
  type HaymitchShot9StageHandle,
} from "../characters/sotr/HaymitchShot9Stage";
import {
  HaymitchShot10Stage,
  type HaymitchShot10StageHandle,
} from "../characters/sotr/HaymitchShot10Stage";
import {
  HaymitchShot11Stage,
  type HaymitchShot11StageHandle,
} from "../characters/sotr/HaymitchShot11Stage";
import {
  HaymitchShot12Stage,
  type HaymitchShot12StageHandle,
} from "../characters/sotr/HaymitchShot12Stage";
import { type HaymitchShot1Settings } from "../logic/haymitchShot1State";
import { type Shot2Settings } from "../logic/sotrShot2State";
import { type Shot3Settings } from "../logic/sotrShot3State";
import { type Shot4Settings } from "../logic/sotrShot4State";
import { type Shot5Settings } from "../logic/sotrShot5State";
import { type Shot6Settings } from "../logic/sotrShot6State";
import { type Shot7Settings } from "../logic/sotrShot7State";
import { type Shot8Settings } from "../logic/sotrShot8State";
import { type Shot9Settings } from "../logic/sotrShot9State";
import { type Shot10Settings } from "../logic/sotrShot10State";
import { type Shot11Settings } from "../logic/sotrShot11State";
import { type Shot12Settings } from "../logic/sotrShot12State";
import { type SotrShotTag } from "../library/sotrPropRegistry";

interface SotrShotViewportProps {
  activeShot: SotrShotTag;
  shot0Ref: React.MutableRefObject<HaymitchShot0StageHandle | null>;
  shot1Ref: React.MutableRefObject<HaymitchShot1StageHandle | null>;
  shot2Ref: React.MutableRefObject<HaymitchShot2StageHandle | null>;
  shot3Ref: React.MutableRefObject<HaymitchShot3StageHandle | null>;
  shot4Ref: React.MutableRefObject<HaymitchShot4StageHandle | null>;
  shot5Ref: React.MutableRefObject<HaymitchShot5StageHandle | null>;
  shot6Ref: React.MutableRefObject<HaymitchShot6StageHandle | null>;
  shot7Ref: React.MutableRefObject<HaymitchShot7StageHandle | null>;
  shot8Ref: React.MutableRefObject<HaymitchShot8StageHandle | null>;
  shot9Ref: React.MutableRefObject<HaymitchShot9StageHandle | null>;
  shot10Ref: React.MutableRefObject<HaymitchShot10StageHandle | null>;
  shot11Ref: React.MutableRefObject<HaymitchShot11StageHandle | null>;
  shot12Ref: React.MutableRefObject<HaymitchShot12StageHandle | null>;
  haymitch: HaymitchShot1Settings;
  shot2: Shot2Settings;
  shot3: Shot3Settings;
  shot4: Shot4Settings;
  shot5: Shot5Settings;
  shot6: Shot6Settings;
  shot7: Shot7Settings;
  shot8: Shot8Settings;
  shot9: Shot9Settings;
  shot10: Shot10Settings;
  shot11: Shot11Settings;
  shot12: Shot12Settings;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
  shot0Playing: boolean;
  shot0Tick: number;
  shot0ResetKey: number;
}

/**
 * Renders the active 16:9 2.5D theatrical stage (Shots 0–9) inside 50th Studio.
 */
export const SotrShotViewport: React.FC<SotrShotViewportProps> = ({
  activeShot,
  shot0Ref,
  shot1Ref,
  shot2Ref,
  shot3Ref,
  shot4Ref,
  shot5Ref,
  shot6Ref,
  shot7Ref,
  shot8Ref,
  shot9Ref,
  shot10Ref,
  shot11Ref,
  shot12Ref,
  haymitch,
  shot2,
  shot3,
  shot4,
  shot5,
  shot6,
  shot7,
  shot8,
  shot9,
  shot10,
  shot11,
  shot12,
  silhouetteMode,
  grainEnabled,
  grainIntensity,
  shot0Playing,
  shot0Tick,
  shot0ResetKey,
}) => (
  <div className="stage-viewport-wrap relative flex h-full w-full items-center justify-center">
    <div className="stage-viewport-frame relative overflow-hidden rounded-2xl border border-white/[0.11] bg-[#0B0C18] shadow-[0_24px_80px_rgba(0,0,0,0.68)]">
      {activeShot === "shot0" && (
        <HaymitchShot0Stage
          ref={shot0Ref}
          playbackTick={shot0Tick}
          resetKey={shot0ResetKey}
          showCaptions={haymitch.showCaptions}
          animate={shot0Playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot0"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot1" && (
        <HaymitchShot1Stage
          ref={shot1Ref}
          cameraPhase={haymitch.cameraPhase}
          playbackTick={haymitch.playbackTick}
          blastIntensity={haymitch.blastIntensity}
          waterIntensity={haymitch.waterIntensity}
          showCaptions={haymitch.showCaptions}
          showDebris={haymitch.showDebris}
          showBatMutts={haymitch.showBatMutts}
          showCables={haymitch.showCables}
          animate={haymitch.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot1"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot2" && (
        <HaymitchShot2Stage
          ref={shot2Ref}
          cutMode={shot2.cutMode}
          playbackTick={shot2.playbackTick}
          fxIntensity={shot2.fxIntensity}
          showCaptions={shot2.showCaptions}
          showSparks={shot2.showSparks}
          showPetals={shot2.showPetals}
          showSquirrels={shot2.showSquirrels}
          showForceField={shot2.showForceField}
          animate={shot2.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot2"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot3" && (
        <HaymitchShot3Stage
          ref={shot3Ref}
          phaseMode={shot3.phaseMode}
          playbackTick={shot3.playbackTick}
          rainIntensity={shot3.rainIntensity}
          lampWarmth={shot3.lampWarmth}
          showCaptions={shot3.showCaptions}
          showBottles={shot3.showBottles}
          showFlint={shot3.showFlint}
          showWindowRain={shot3.showWindowRain}
          showShelves={shot3.showShelves}
          animate={shot3.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot3"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot4" && (
        <HaymitchShot4Stage
          ref={shot4Ref}
          phaseMode={shot4.phaseMode}
          playbackTick={shot4.playbackTick}
          windStrength={shot4.windStrength}
          smokeDensity={shot4.smokeDensity}
          showCaptions={shot4.showCaptions}
          showBanners={shot4.showBanners}
          showCrowd={shot4.showCrowd}
          showRoofs={shot4.showRoofs}
          showSmoke={shot4.showSmoke}
          showLeaves={shot4.showLeaves}
          animate={shot4.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot4"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot5" && (
        <HaymitchShot5Stage
          ref={shot5Ref}
          phaseMode={shot5.phaseMode}
          playbackTick={shot5.playbackTick}
          sunbeamIntensity={shot5.sunbeamIntensity}
          drawerDepth={shot5.drawerDepth}
          showCaptions={shot5.showCaptions}
          showHands={shot5.showHands}
          showWaxFlakes={shot5.showWaxFlakes}
          showAirships={shot5.showAirships}
          showDustMotes={shot5.showDustMotes}
          animate={shot5.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot5"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot6" && (
        <HaymitchShot6Stage
          ref={shot6Ref}
          phaseMode={shot6.phaseMode}
          playbackTick={shot6.playbackTick}
          flashIntensity={shot6.flashIntensity}
          spotlightIntensity={shot6.spotlightIntensity}
          showCaptions={shot6.showCaptions}
          showMics={shot6.showMics}
          showCrew={shot6.showCrew}
          showElites={shot6.showElites}
          showFlares={shot6.showFlares}
          animate={shot6.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot6"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot7" && (
        <HaymitchShot7Stage
          ref={shot7Ref}
          phaseMode={shot7.phaseMode}
          playbackTick={shot7.playbackTick}
          staticIntensity={shot7.staticIntensity}
          screenGlow={shot7.screenGlow}
          showCaptions={shot7.showCaptions}
          showRail={shot7.showRail}
          showScreen={shot7.showScreen}
          showCrowd={shot7.showCrowd}
          showShacks={shot7.showShacks}
          showSmoke={shot7.showSmoke}
          animate={shot7.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot7"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot8" && (
        <HaymitchShot8Stage
          ref={shot8Ref}
          phaseMode={shot8.phaseMode}
          playbackTick={shot8.playbackTick}
          windStrength={shot8.windStrength}
          slipDensity={shot8.slipDensity}
          showCaptions={shot8.showCaptions}
          showBowls={shot8.showBowls}
          showPeacekeepers={shot8.showPeacekeepers}
          showStage={shot8.showStage}
          showWarmWindows={shot8.showWarmWindows}
          showWhipFx={shot8.showWhipFx}
          animate={shot8.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot8"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot9" && (
        <HaymitchShot9Stage
          ref={shot9Ref}
          phaseMode={shot9.phaseMode}
          playbackTick={shot9.playbackTick}
          windStrength={shot9.windStrength}
          flowerVibrance={shot9.flowerVibrance}
          showCaptions={shot9.showCaptions}
          showTributes={shot9.showTributes}
          showCornucopia={shot9.showCornucopia}
          showFlowers={shot9.showFlowers}
          showLandscape={shot9.showLandscape}
          showCloudPollen={shot9.showCloudPollen}
          animate={shot9.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot9"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot10" && (
        <HaymitchShot10Stage
          ref={shot10Ref}
          phaseMode={shot10.phaseMode}
          playbackTick={shot10.playbackTick}
          dawnStrength={shot10.dawnStrength}
          draftStrength={shot10.draftStrength}
          showCaptions={shot10.showCaptions}
          showHerbs={shot10.showHerbs}
          showHaymitchAndBed={shot10.showHaymitchAndBed}
          showRoom={shot10.showRoom}
          showWindow={shot10.showWindow}
          showSunbeamFx={shot10.showSunbeamFx}
          animate={shot10.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot10"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot11" && (
        <HaymitchShot11Stage
          ref={shot11Ref}
          phaseMode={shot11.phaseMode}
          playbackTick={shot11.playbackTick}
          fireIntensity={shot11.fireIntensity}
          steamIntensity={shot11.steamIntensity}
          showCaptions={shot11.showCaptions}
          showFamilyCast={shot11.showFamilyCast}
          showHearthAndPot={shot11.showHearthAndPot}
          showMugsCutlery={shot11.showMugsCutlery}
          showWindowAndLaundry={shot11.showWindowAndLaundry}
          showHearthFx={shot11.showHearthFx}
          animate={shot11.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot11"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot12" && (
        <HaymitchShot12Stage
          ref={shot12Ref}
          phaseMode={shot12.phaseMode}
          playbackTick={shot12.playbackTick}
          fireIntensity={shot12.fireIntensity}
          smokeDensity={shot12.smokeDensity}
          showCaptions={shot12.showCaptions}
          showRescueMiners={shot12.showRescueMiners}
          showWheelAndBell={shot12.showWheelAndBell}
          showSootSplinters={shot12.showSootSplinters}
          showUphillFamilies={shot12.showUphillFamilies}
          showMineFireFx={shot12.showMineFireFx}
          animate={shot12.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot12"
          className="h-full w-full"
        />
      )}
    </div>
  </div>
);
