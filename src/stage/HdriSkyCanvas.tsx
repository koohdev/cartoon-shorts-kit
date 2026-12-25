import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";

export type HdriSkyPresetId = "alpine-afternoon" | "golden-afternoon" | "clear-night";

export interface HdriSkyPalette {
  id: HdriSkyPresetId;
  zenith: string;
  midSky: string;
  horizon: string;
  sunColor: string;
  sunX: number; // 0..1
  sunY: number; // 0..1
  cloudLit: string;
  cloudShadow: string;
  hazeColor: string;
}

export const HDRI_SKY_PRESETS: Record<HdriSkyPresetId, HdriSkyPalette> = {
  "alpine-afternoon": {
    id: "alpine-afternoon",
    zenith: "#2578D9",
    midSky: "#68BCF2",
    horizon: "#E4F4FF",
    sunColor: "#FFF7D4",
    sunX: 0.78,
    sunY: 0.81,
    cloudLit: "#FFFFFF",
    cloudShadow: "#B8D7F0",
    hazeColor: "#DCEEFF",
  },
  "golden-afternoon": {
    id: "golden-afternoon",
    zenith: "#3566B3",
    midSky: "#B89CC2",
    horizon: "#FFC782",
    sunColor: "#FFE29A",
    sunX: 0.74,
    sunY: 0.66,
    cloudLit: "#FFF1CF",
    cloudShadow: "#C2959B",
    hazeColor: "#FFD7A3",
  },
  "clear-night": {
    id: "clear-night",
    zenith: "#070B1E",
    midSky: "#191E45",
    horizon: "#4E2B5C",
    sunColor: "#C8DEFF",
    sunX: 0.82,
    sunY: 0.78,
    cloudLit: "#3F4B7A",
    cloudShadow: "#13172E",
    hazeColor: "#3D2652",
  },
};

export interface HdriSkyCanvasProps {
  preset: HdriSkyPresetId;
  showClouds?: boolean;
  animate: boolean;
  silhouetteMode?: boolean;
  className?: string;
}

export interface HdriSkyCanvasHandle {
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;
const STILL_TIME = 3.2;

const SKY_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform sampler2D uHdriMap;
  uniform float uTime;
  uniform float uShowClouds;
  uniform float uSilhouette;
  uniform vec2 uSunPos;
  uniform vec3 uSunColor;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShadow;
  uniform vec3 uHazeColor;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise2(p);
      p = p * 2.04 + vec2(9.2, 5.4);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    // Map upper sky (y: 0.34 .. 1.0) into equirectangular upper hemisphere
    float skyT = clamp((uv.y - 0.30) / 0.70, 0.0, 1.0);
    vec2 hdriUv = vec2(fract(uv.x + uTime * 0.003), mix(0.47, 0.99, skyT));
    vec3 skyCol = texture2D(uHdriMap, hdriUv).rgb;

    // Soft drifting afternoon cumulus cloud layers (boosted density & puffiness)
    if (uShowClouds > 0.5) {
      vec2 cloudUvA = vec2(uv.x * 3.4 + uTime * 0.015, skyT * 2.5);
      float cA = fbm(cloudUvA) * 0.72 + fbm(cloudUvA * 2.2 - vec2(uTime * 0.01, 1.3)) * 0.28;
      float bandA = smoothstep(0.06, 0.26, skyT) * (1.0 - smoothstep(0.74, 0.99, skyT));
      float alphaA = smoothstep(0.32, 0.62, cA) * bandA;
      float sunSideA = smoothstep(0.36, 0.74, fbm(cloudUvA + vec2(0.07, 0.11)));
      vec3 colA = mix(uCloudShadow, uCloudLit, clamp(sunSideA * 0.80 + 0.32, 0.0, 1.0));
      skyCol = mix(skyCol, colA, alphaA * 0.92);

      // High altitude cirrus wisps
      vec2 cloudUvB = vec2(uv.x * 5.6 + uTime * 0.008, skyT * 4.2 + 2.1);
      float cB = fbm(cloudUvB);
      float bandB = smoothstep(0.42, 0.68, skyT) * (1.0 - smoothstep(0.92, 1.0, skyT));
      float alphaB = smoothstep(0.46, 0.74, cB) * bandB;
      skyCol = mix(skyCol, uCloudLit, alphaB * 0.52);
    }

    // Afternoon sun disk + soft Mie halo + warm sunbeam rays
    vec2 aspectSun = vec2((uv.x - uSunPos.x) * (686.0 / 386.0), uv.y - uSunPos.y);
    float sunDist = length(aspectSun);
    float sunDisk = smoothstep(0.072, 0.054, sunDist);
    float sunHalo = exp(-sunDist * 4.2) * 0.44;
    float rayAngle = atan(aspectSun.y, aspectSun.x);
    float rays = (0.5 + 0.5 * sin(rayAngle * 7.0 + uTime * 0.25)) * exp(-sunDist * 3.0) * 0.12;
    skyCol += uSunColor * (sunHalo + rays);
    skyCol = mix(skyCol, vec3(1.0, 0.995, 0.94), sunDisk * 0.95);

    // Alpine horizon mist
    float horizonGlow = exp(-abs(uv.y - 0.42) * 10.5);
    skyCol = mix(skyCol, uHazeColor, horizonGlow * 0.38);

    // Softly ground the sub-horizon band behind the snowfield to prevent bright warm fringe
    float belowHorizon = 1.0 - smoothstep(0.24, 0.39, uv.y);
    skyCol = mix(skyCol, vec3(0.18, 0.22, 0.32), belowHorizon * 0.72);

    // Dim gracefully in Silhouette mode
    skyCol = mix(skyCol, skyCol * vec3(0.72, 0.76, 0.88), uSilhouette * 0.48);

    gl_FragColor = vec4(skyCol, 1.0);
  }
`;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hexToRgb01(hex: string): { r: number; g: number; b: number } {
  const num = parseInt(hex.replace("#", ""), 16);
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

function createSkyHdriTexture(presetId: HdriSkyPresetId): THREE.DataTexture {
  const p = HDRI_SKY_PRESETS[presetId];
  const width = 256;
  const height = 128;
  const data = new Uint8Array(width * height * 4);

  const cZenith = hexToRgb01(p.zenith);
  const cMid = hexToRgb01(p.midSky);
  const cHorizon = hexToRgb01(p.horizon);
  const cSun = hexToRgb01(p.sunColor);
  const cCloud = hexToRgb01(p.cloudLit);

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const idx = (y * width + x) * 4;

      const skyT = clamp01((v - 0.44) / 0.56);
      const t1 = smoothstep(0.0, 0.36, skyT);
      const t2 = smoothstep(0.24, 1.0, skyT);
      let r = lerp(lerp(cHorizon.r, cMid.r, t1), cZenith.r, t2);
      let g = lerp(lerp(cHorizon.g, cMid.g, t1), cZenith.g, t2);
      let b = lerp(lerp(cHorizon.b, cMid.b, t1), cZenith.b, t2);

      const puff =
        Math.sin(u * Math.PI * 6.0 + v * 3.0) * 0.5 +
        Math.cos(u * Math.PI * 10.0 - v * 4.5) * 0.5;
      const band = smoothstep(0.06, 0.28, skyT) * (1.0 - smoothstep(0.58, 0.9, skyT));
      const cloudMask = clamp01((puff * 0.5 + 0.5) * band * 0.38);
      r = lerp(r, cCloud.r, cloudMask);
      g = lerp(g, cCloud.g, cloudMask);
      b = lerp(b, cCloud.b, cloudMask);

      const dx = (u - p.sunX) * 2.0;
      const dy = (v - p.sunY) * 1.35;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const scatter = Math.exp(-dist * 3.0) * 0.5;
      const corona = Math.exp(-dist * 11.0) * 0.85;
      r += cSun.r * (scatter + corona);
      g += cSun.g * (scatter + corona);
      b += cSun.b * (scatter + corona);

      data[idx] = Math.round(clamp01(r) * 255);
      data[idx + 1] = Math.round(clamp01(g) * 255);
      data[idx + 2] = Math.round(clamp01(b) * 255);
      data[idx + 3] = 255;
    }
  }

  const texture = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") || probe.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Reusable Three.js WebGL Equirectangular HDRI Sky Dome + Volumetric Afternoon Clouds.
 * Sits behind SVG landscape layers (mountains, forests, architecture) to deliver
 * sunlit afternoon skies with live atmospheric drift and crisp PNG export support.
 */
export const HdriSkyCanvas = forwardRef<HdriSkyCanvasHandle, HdriSkyCanvasProps>(
  ({ preset, showClouds = true, animate, silhouetteMode = false, className = "" }, ref) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef({ preset, showClouds, animate, silhouetteMode });
    propsRef.current = { preset, showClouds, animate, silhouetteMode };

    const runtimeRef = useRef<{
      renderer: THREE.WebGLRenderer;
      scene: THREE.Scene;
      camera: THREE.OrthographicCamera;
      setPreset: (id: HdriSkyPresetId) => void;
      requestStillRender: () => void;
      syncLoop: () => void;
    } | null>(null);

    useImperativeHandle(ref, () => ({
      captureCanvas: () => {
        const rt = runtimeRef.current;
        if (!rt) return null;
        rt.renderer.render(rt.scene, rt.camera);
        return rt.renderer.domElement;
      },
    }));

    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const isSoftwareGl = detectSoftwareWebGL();
      const pixelRatio = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: false,
          antialias: !isSoftwareGl,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(pixelRatio);

      const canvas = renderer.domElement;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.pointerEvents = "none";
      canvas.setAttribute("data-testid", "hdri-sky-canvas");
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
      camera.position.z = 5;

      const hdriCache: Record<HdriSkyPresetId, THREE.DataTexture> = {
        "alpine-afternoon": createSkyHdriTexture("alpine-afternoon"),
        "golden-afternoon": createSkyHdriTexture("golden-afternoon"),
        "clear-night": createSkyHdriTexture("clear-night"),
      };

      const initPal = HDRI_SKY_PRESETS[propsRef.current.preset];
      const uniforms = {
        uHdriMap: { value: hdriCache[propsRef.current.preset] },
        uTime: { value: STILL_TIME },
        uShowClouds: { value: propsRef.current.showClouds ? 1.0 : 0.0 },
        uSilhouette: { value: propsRef.current.silhouetteMode ? 1.0 : 0.0 },
        uSunPos: { value: new THREE.Vector2(initPal.sunX, initPal.sunY) },
        uSunColor: { value: new THREE.Color(initPal.sunColor) },
        uCloudLit: { value: new THREE.Color(initPal.cloudLit) },
        uCloudShadow: { value: new THREE.Color(initPal.cloudShadow) },
        uHazeColor: { value: new THREE.Color(initPal.hazeColor) },
      };

      const quadGeom = new THREE.PlaneGeometry(SCENE_W, SCENE_H);
      const skyMat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        depthWrite: false,
        depthTest: false,
      });
      const mesh = new THREE.Mesh(quadGeom, skyMat);
      mesh.position.set(SCENE_W / 2, SCENE_H / 2, 0);
      scene.add(mesh);

      const updateSize = () => {
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        renderer.setSize(w, h, false);
      };
      updateSize();

      let disposed = false;
      let frameId = 0;
      let timerId = 0;
      let runningLoop = false;
      let elapsed = STILL_TIME;
      let lastNow = performance.now();

      const clearScheduled = () => {
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
        if (timerId) {
          window.clearTimeout(timerId);
          timerId = 0;
        }
      };

      const applyPreset = (id: HdriSkyPresetId) => {
        const pal = HDRI_SKY_PRESETS[id];
        uniforms.uHdriMap.value = hdriCache[id];
        uniforms.uSunPos.value.set(pal.sunX, pal.sunY);
        uniforms.uSunColor.value.set(pal.sunColor);
        uniforms.uCloudLit.value.set(pal.cloudLit);
        uniforms.uCloudShadow.value.set(pal.cloudShadow);
        uniforms.uHazeColor.value.set(pal.hazeColor);
      };

      const syncUniforms = (t: number) => {
        uniforms.uTime.value = t;
        uniforms.uShowClouds.value = propsRef.current.showClouds ? 1.0 : 0.0;
        uniforms.uSilhouette.value = propsRef.current.silhouetteMode ? 1.0 : 0.0;
      };

      const requestStillRender = () => {
        if (disposed || runningLoop) return;
        clearScheduled();
        frameId = requestAnimationFrame(() => {
          frameId = 0;
          if (disposed) return;
          syncUniforms(elapsed);
          renderer.render(scene, camera);
        });
      };

      const tick = () => {
        if (disposed || !propsRef.current.animate) {
          runningLoop = false;
          return;
        }
        const now = performance.now();
        const dt = Math.min((now - lastNow) * 0.001, 0.1);
        lastNow = now;
        elapsed += dt;
        syncUniforms(elapsed);
        renderer.render(scene, camera);
        if (isSoftwareGl) {
          timerId = window.setTimeout(tick, 95);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const syncLoop = () => {
        if (disposed) return;
        if (propsRef.current.animate) {
          if (!runningLoop) {
            clearScheduled();
            runningLoop = true;
            lastNow = performance.now();
            tick();
          }
        } else {
          runningLoop = false;
          clearScheduled();
          requestStillRender();
        }
      };

      runtimeRef.current = {
        renderer,
        scene,
        camera,
        setPreset: applyPreset,
        requestStillRender,
        syncLoop,
      };

      const resizeObserver = new ResizeObserver(() => {
        if (disposed) return;
        updateSize();
        if (!propsRef.current.animate) requestStillRender();
      });
      resizeObserver.observe(container);

      syncLoop();

      return () => {
        disposed = true;
        runningLoop = false;
        clearScheduled();
        resizeObserver.disconnect();
        runtimeRef.current = null;
        quadGeom.dispose();
        skyMat.dispose();
        Object.values(hdriCache).forEach((tex) => tex.dispose());
        renderer.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    }, []);

    useEffect(() => {
      const rt = runtimeRef.current;
      if (!rt) return;
      rt.setPreset(preset);
      rt.syncLoop();
      if (!animate) rt.requestStillRender();
    }, [preset, showClouds, animate, silhouetteMode]);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      />
    );
  }
);

HdriSkyCanvas.displayName = "HdriSkyCanvas";
