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
import { HaymitchShot14Stage } from "../characters/sotr/HaymitchShot14Stage";
import { HaymitchShot13Stage } from "../characters/sotr/HaymitchShot13Stage";
import { HaymitchShot15Stage } from "../characters/sotr/HaymitchShot15Stage";
import {
  HaymitchShot16Stage,
  type HaymitchShot16StageHandle,
} from "../characters/sotr/HaymitchShot16Stage";
import {
  HaymitchShot17Stage,
  type HaymitchShot17StageHandle,
} from "../characters/sotr/HaymitchShot17Stage";
import {
  HaymitchShot18Stage,
  type HaymitchShot18StageHandle,
} from "../characters/sotr/HaymitchShot18Stage";
import {
  HaymitchShot19Stage,
  type HaymitchShot19StageHandle,
} from "../characters/sotr/HaymitchShot19Stage";
import {
  HaymitchShot20Stage,
  type HaymitchShot20StageHandle,
} from "../characters/sotr/HaymitchShot20Stage";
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
import { type Shot16Settings } from "../logic/sotrShot16State";
import { type Shot17Settings } from "../logic/sotrShot17State";
import { type Shot18Settings } from "../logic/sotrShot18State";
import { type Shot19Settings } from "../logic/sotrShot19State";
import { type Shot20Settings } from "../logic/sotrShot20State";
import { type SotrShotTag } from "../library/sotrPropRegistry";
import { SotrShotViewport21To26 } from "./SotrShotViewport21To26";
import { SotrShotViewport27To32 } from "./SotrShotViewport27To32";
import { SotrShotViewport33To40 } from "./SotrShotViewport33To40";
import { SotrShotViewport41To50 } from "./SotrShotViewport41To50";
import { SotrShotViewport55To60 } from "./SotrShotViewport55To60";
import { SotrShotViewport61To66 } from "./SotrShotViewport61To66";
import { SotrShotViewport67To82 } from "./SotrShotViewport67To82";
import { type SotrShot14Bundle } from "./useSotrShot14State";
import { type SotrShot13Bundle } from "./useSotrShot13State";
import { type SotrShot15Bundle } from "./useSotrShot15State";
import { type SotrShot21To26Bundle } from "./useSotrShot21To26States";
import { type SotrShot27To32Bundle } from "./useSotrShot27To32States";
import { type SotrShot33To40Bundle } from "./useSotrShot33To40States";
import { type SotrShot41To50Bundle } from "./useSotrShot41To50States";
import { type SotrShot55To60Bundle } from "./useSotrShot55To60States";
import { type SotrShot61To66Bundle } from "./useSotrShot61To66States";
import { type SotrShot67To82Bundle } from "./useSotrShot67To82States";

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
  shot16Ref: React.MutableRefObject<HaymitchShot16StageHandle | null>;
  shot17Ref: React.MutableRefObject<HaymitchShot17StageHandle | null>;
  shot18Ref: React.MutableRefObject<HaymitchShot18StageHandle | null>;
  shot19Ref: React.MutableRefObject<HaymitchShot19StageHandle | null>;
  shot20Ref: React.MutableRefObject<HaymitchShot20StageHandle | null>;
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
  shot16: Shot16Settings;
  shot17: Shot17Settings;
  shot18: Shot18Settings;
  shot19: Shot19Settings;
  shot20: Shot20Settings;
  silhouetteMode: boolean;
  grainEnabled: boolean;
  grainIntensity: number;
  shot0Playing: boolean;
  shot0Tick: number;
  shot0ResetKey: number;
  s14: SotrShot14Bundle;
  s13: SotrShot13Bundle;
  s15: SotrShot15Bundle;
  s21To26: SotrShot21To26Bundle;
  s27To32: SotrShot27To32Bundle;
  s33To40: SotrShot33To40Bundle;
  s41To50: SotrShot41To50Bundle; s55To60: SotrShot55To60Bundle; s61To66: SotrShot61To66Bundle; s67To82: SotrShot67To82Bundle;
}
export const SotrShotViewport: React.FC<SotrShotViewportProps> = ({
  activeShot, shot0Ref, shot1Ref, shot2Ref, shot3Ref, shot4Ref, shot5Ref, shot6Ref, shot7Ref, shot8Ref, shot9Ref, shot10Ref, shot11Ref, shot12Ref, shot16Ref, shot17Ref, shot18Ref, shot19Ref, shot20Ref,
  haymitch, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12, shot16, shot17, shot18, shot19, shot20,
  silhouetteMode, grainEnabled, grainIntensity, shot0Playing, shot0Tick, shot0ResetKey,
  s14, s13, s15, s21To26, s27To32, s33To40, s41To50, s55To60, s61To66, s67To82,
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

      {activeShot === "shot14" && (
        <HaymitchShot14Stage
          ref={s14.shot14Ref}
          phaseMode={s14.shot14.phaseMode}
          playbackTick={s14.shot14.playbackTick}
          smokeDensity={s14.shot14.smokeDensity}
          lanternWarmth={s14.shot14.lanternWarmth}
          showCaptions={s14.shot14.showCaptions}
          showHeroes={s14.shot14.showHeroes}
          showPassersby={s14.shot14.showPassersby}
          showStalls={s14.shot14.showStalls}
          showClotheslines={s14.shot14.showClotheslines}
          showAlleyFx={s14.shot14.showAlleyFx}
          animate={s14.shot14.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot14"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot13" && (
        <HaymitchShot13Stage
          ref={s13.shot13Ref}
          phaseMode={s13.shot13.phaseMode}
          playbackTick={s13.shot13.playbackTick}
          steamDensity={s13.shot13.steamDensity}
          lanternWarmth={s13.shot13.lanternWarmth}
          showCaptions={s13.shot13.showCaptions}
          showCastAndSatchel={s13.shot13.showCastAndSatchel}
          showStillAndBarrels={s13.shot13.showStillAndBarrels}
          showAlleyAndMiners={s13.shot13.showAlleyAndMiners}
          showForegroundWeeds={s13.shot13.showForegroundWeeds}
          showStillShaderFx={s13.shot13.showStillShaderFx}
          animate={s13.shot13.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot13"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot15" && (
        <HaymitchShot15Stage
          ref={s15.shot15Ref}
          {...s15.shot15}
          animate={s15.shot15.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot15"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot16" && (
        <HaymitchShot16Stage
          ref={shot16Ref}
          phaseMode={shot16.phaseMode}
          playbackTick={shot16.playbackTick}
          sunbeamIntensity={shot16.sunbeamIntensity}
          rhythmSpeed={shot16.rhythmSpeed}
          showCaptions={shot16.showCaptions}
          showBandAndLenore={shot16.showBandAndLenore}
          showNeighbors={shot16.showNeighbors}
          showRibbonsAndFg={shot16.showRibbonsAndFg}
          showPorchClutter={shot16.showPorchClutter}
          showGoldenFx={shot16.showGoldenFx}
          animate={shot16.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot16"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot17" && (
        <HaymitchShot17Stage
          ref={shot17Ref}
          phaseMode={shot17.phaseMode}
          playbackTick={shot17.playbackTick}
          dustIntensity={shot17.dustIntensity}
          overcastDepth={shot17.overcastDepth}
          showCaptions={shot17.showCaptions}
          showHeroes={shot17.showHeroes}
          showCrowd={shot17.showCrowd}
          showForegroundPassers={shot17.showForegroundPassers}
          showStreetClutter={shot17.showStreetClutter}
          showDustFx={shot17.showDustFx}
          animate={shot17.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot17"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot18" && (
        <HaymitchShot18Stage
          ref={shot18Ref}
          phaseMode={shot18.phaseMode}
          playbackTick={shot18.playbackTick}
          windStrength={shot18.windStrength}
          flashIntensity={shot18.flashIntensity}
          showCaptions={shot18.showCaptions}
          showDrusilla={shot18.showDrusilla}
          showPeacekeepers={shot18.showPeacekeepers}
          showBowlsAndCameras={shot18.showBowlsAndCameras}
          showForegroundMic={shot18.showForegroundMic}
          showStageFx={shot18.showStageFx}
          animate={shot18.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot18"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot19" && (
        <HaymitchShot19Stage
          ref={shot19Ref}
          phaseMode={shot19.phaseMode}
          playbackTick={shot19.playbackTick}
          crowdTension={shot19.crowdTension}
          showCaptions={shot19.showCaptions}
          showHeroes={shot19.showHeroes}
          showCrowd={shot19.showCrowd}
          showPeacekeepers={shot19.showPeacekeepers}
          showAtmosphere={shot19.showAtmosphere}
          animate={shot19.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot19"
          className="h-full w-full"
        />
      )}

      {activeShot === "shot20" && (
        <HaymitchShot20Stage
          ref={shot20Ref}
          phaseMode={shot20.phaseMode}
          playbackTick={shot20.playbackTick}
          tensionLevel={shot20.tensionLevel}
          showCaptions={shot20.showCaptions}
          showHeroes={shot20.showHeroes}
          showBoysCrowd={shot20.showBoysCrowd}
          showPeacekeepers={shot20.showPeacekeepers}
          showRopeBarrier={shot20.showRopeBarrier}
          animate={shot20.playing}
          silhouetteMode={silhouetteMode}
          grainEnabled={grainEnabled}
          grainIntensity={grainIntensity}
          idPrefix="haymitch-shot20"
          className="h-full w-full"
        />
      )}

      <SotrShotViewport21To26 activeShot={activeShot} bundle={s21To26} silhouetteMode={silhouetteMode} grainEnabled={grainEnabled} grainIntensity={grainIntensity} />
      <SotrShotViewport27To32 activeShot={activeShot} bundle={s27To32} silhouetteMode={silhouetteMode} grainEnabled={grainEnabled} grainIntensity={grainIntensity} />
      <SotrShotViewport33To40 activeShot={activeShot} bundle={s33To40} silhouetteMode={silhouetteMode} grainEnabled={grainEnabled} grainIntensity={grainIntensity} />
      <SotrShotViewport41To50 activeShot={activeShot} bundle={s41To50} silhouetteMode={silhouetteMode} grainEnabled={grainEnabled} grainIntensity={grainIntensity} />
      <SotrShotViewport55To60 activeShot={activeShot} bundle={s55To60} silhouetteMode={silhouetteMode} grainEnabled={grainEnabled} grainIntensity={grainIntensity} />
      <SotrShotViewport61To66 activeShot={activeShot} bundle={s61To66} silhouetteMode={silhouetteMode} grainEnabled={grainEnabled} grainIntensity={grainIntensity} />
      <SotrShotViewport67To82 activeShot={activeShot} bundle={s67To82} silhouetteMode={silhouetteMode} grainEnabled={grainEnabled} grainIntensity={grainIntensity} />
    </div>
  </div>
);
