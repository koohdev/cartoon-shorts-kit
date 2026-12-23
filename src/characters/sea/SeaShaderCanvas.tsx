import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";
import {
  SEA_HDRI_PRESETS,
  createSeaHdriTexture,
  type SeaHdriPresetId,
} from "./seaHdri";

export interface SeaShaderCanvasProps {
  hdriPreset: SeaHdriPresetId;
  waveIntensity: number; // 0.3 .. 1.6
  animate: boolean;
  silhouetteMode: boolean;
  className?: string;
}

export interface SeaShaderCanvasHandle {
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;
const STILL_TIME = 2.8;

const SEA_BG_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SEA_BG_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uHdriMap;
  uniform float uTime;
  uniform float uWaveIntensity;
  uniform float uSilhouette;
  uniform vec2 uSunPos;
  uniform vec3 uSunColor;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShadow;
  uniform vec3 uWaveDeep;
  uniform vec3 uWaveCrest;
  uniform vec3 uFoamColor;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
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
      p = p * 2.02 + vec2(11.3, 6.7);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float horizonY = 0.51;

    if (uv.y >= horizonY) {
      // ----- BRIGHT EARTH AFTERNOON HDRI SKY DOME -----
      float skyT = (uv.y - horizonY) / (1.0 - horizonY);
      vec2 hdriUv = vec2(fract(uv.x + uTime * 0.004), mix(0.47, 0.99, skyT));
      vec3 skyCol = texture2D(uHdriMap, hdriUv).rgb;

      // Soft sunlit afternoon Earth cumulus clouds drifting across the sky
      vec2 cloudUv = vec2(uv.x * 3.6 + uTime * 0.018, skyT * 2.8);
      float cBase = fbm(cloudUv);
      float cDetail = fbm(cloudUv * 2.3 + vec2(-uTime * 0.012, 1.9));
      float cDensity = cBase * 0.72 + cDetail * 0.28;
      float cloudHeightMask = smoothstep(0.06, 0.26, skyT) * (1.0 - smoothstep(0.68, 0.98, skyT));
      float cloudAlpha = smoothstep(0.46, 0.72, cDensity) * cloudHeightMask;

      // Sunlit bright white tops & cool sky-blue undersides on clouds
      float cSunSide = smoothstep(0.42, 0.78, fbm(cloudUv + vec2(0.08, 0.12)));
      vec3 cloudCol = mix(uCloudShadow, uCloudLit, clamp(cSunSide * 0.75 + 0.35, 0.0, 1.0));
      skyCol = mix(skyCol, cloudCol, cloudAlpha * 0.82);

      // Radiant warm afternoon sun disk + soft daylight atmospheric scattering
      vec2 aspectSun = vec2((uv.x - uSunPos.x) * (686.0 / 386.0), uv.y - uSunPos.y);
      float sunDist = length(aspectSun);
      float sunDisk = smoothstep(0.082, 0.064, sunDist);
      float sunHalo = exp(-sunDist * 4.5) * 0.42;
      skyCol += uSunColor * sunHalo;
      skyCol = mix(skyCol, vec3(1.0, 0.995, 0.94), sunDisk * 0.96);

      // Clean bright atmospheric coastal mist along the horizon
      float hGlow = exp(-abs(uv.y - horizonY) * 22.0);
      skyCol = mix(skyCol, mix(uSunColor, vec3(0.92, 0.98, 1.0), 0.55), hGlow * 0.38);

      // Slight cinematic dimming only when Silhouettes mode is toggled on
      skyCol = mix(skyCol, skyCol * vec3(0.74, 0.78, 0.88), uSilhouette * 0.45);
      gl_FragColor = vec4(skyCol, 1.0);
    } else {
      // ----- EARTH AFTERNOON GLSL + HDRI REFLECTIVE OCEAN -----
      float depth = clamp((horizonY - uv.y) / horizonY, 0.002, 1.0);
      float perspZ = 1.0 / (depth + 0.09);
      float worldX = (uv.x - 0.5) * perspZ * 1.48;
      float speed = 0.75 + uWaveIntensity * 0.65;

      // Rolling sunlit ocean swells + surface chop ripples
      float w1 = sin(worldX * 2.2 + perspZ * 2.5 - uTime * speed * 1.55);
      float w2 = cos(worldX * 5.0 - perspZ * 3.8 + uTime * speed * 2.0) * 0.48;
      float w3 = (fbm(vec2(worldX * 1.8 + uTime * 0.3, perspZ * 1.7 - uTime * speed * 0.75)) - 0.5) * 1.5;
      float waveHeight = (w1 * 0.48 + w2 * 0.28 + w3 * 0.54) * uWaveIntensity;

      // Perturbed surface normals for bright HDRI sky + cloud reflection
      float nx = cos(worldX * 2.2 + perspZ * 2.5 - uTime * speed * 1.55) * 0.08 * uWaveIntensity;
      float ny = (w2 * 0.055 + w3 * 0.075) * uWaveIntensity;

      vec2 reflUv = vec2(
        fract(uv.x + nx * 0.5 + uTime * 0.004),
        clamp(0.49 + depth * 0.4 + ny * 0.45, 0.48, 0.95)
      );
      vec3 envRefl = texture2D(uHdriMap, reflUv).rgb;

      // Rich Earth ocean turquoise-sapphire water + sunlit subsurface glow in crests
      float sss = smoothstep(0.12, 0.85, waveHeight * 0.65 + 0.45) * smoothstep(0.05, 0.7, depth);
      vec3 bodyWater = mix(uWaveDeep, uWaveCrest, sss * 0.58);
      bodyWater = mix(bodyWater, bodyWater * 0.55, uSilhouette * 0.45);

      // Fresnel grazing sky reflection (mirrors the bright blue sky & white clouds!)
      float fresnel = pow(1.0 - depth, 1.55) * 0.62 + 0.22;
      vec3 waterCol = mix(bodyWater, envRefl, fresnel);

      // Sparkling afternoon sun-path glitter dancing on the ocean waves
      float sunAlign = exp(-abs(uv.x - uSunPos.x + nx * 1.35) * mix(7.5, 19.0, 1.0 - depth));
      float glitter = smoothstep(0.24, 0.82, waveHeight * 0.65 + 0.48) * sunAlign;
      waterCol += uSunColor * glitter * (0.95 + 0.3 * sin(uTime * 3.8 + perspZ * 7.0));

      // Crisp white seafoam caps on rolling wave crests
      float crestFoam = smoothstep(0.58, 0.92, waveHeight * 0.62 + 0.36) * smoothstep(0.06, 0.8, depth);
      waterCol = mix(waterCol, uFoamColor, crestFoam * 0.34);

      // Bright sunlit sea-air horizon haze blending sky into ocean cleanly
      float hMist = exp(-depth * 13.0);
      vec3 horizonCol = texture2D(uHdriMap, vec2(uv.x, 0.49)).rgb;
      waterCol = mix(waterCol, horizonCol, hMist * 0.65);

      gl_FragColor = vec4(waterCol, 1.0);
    }
  }
`;

const SPRAY_VERTEX_SHADER = /* glsl */ `
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aKind;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScaleY;
  uniform float uWaveIntensity;

  varying float vAlpha;
  varying float vKind;

  void main() {
    vec3 p = position;
    float life = fract(aPhase + uTime * aSpeed * (0.32 + uWaveIntensity * 0.16));

    if (aKind < 0.5) {
      // Sunlit whitewater sea spray bursting off Silver Surfer's carving rail & tail
      p.x = 328.0 - life * (148.0 + aSpeed * 78.0);
      p.y = 282.0 - sin(life * 3.14159) * (32.0 + aSpeed * 28.0 * uWaveIntensity) + (aPhase - 0.5) * 14.0;
      vAlpha = (1.0 - life) * smoothstep(0.0, 0.1, life) * 0.95;
    } else {
      // Sunlit ocean sparkles & coastal sea-mist drifting over the swells
      p.x = mod(p.x - uTime * (18.0 + aSpeed * 20.0) + 686.0, 686.0);
      p.y += sin(uTime * 2.1 + aPhase * 8.0) * 4.0;
      vAlpha = (0.35 + 0.55 * sin(uTime * 3.1 + aPhase * 12.0)) * 0.72;
    }

    vKind = aKind;
    vec4 mvPos = modelViewMatrix * vec4(p.x, 386.0 - p.y, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = max(1.8, aSize * uPixelRatio * uScaleY);
  }
`;

const SPRAY_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uSprayColor;
  uniform vec3 uRimColor;
  varying float vAlpha;
  varying float vKind;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;
    float core = exp(-d * d * 4.5);
    float a = clamp((core + pow(max(0.0, 1.0 - d), 2.2) * 0.42) * vAlpha, 0.0, 1.0);
    vec3 col = mix(uSprayColor, uRimColor, step(0.5, vKind) * 0.35);
    col = mix(col, vec3(1.0), core * 0.75);
    gl_FragColor = vec4(col, a);
  }
`;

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

function buildSprayGeometry(): THREE.BufferGeometry {
  const sprayCount = 72;
  const mistCount = 38;
  const total = sprayCount + mistCount;

  const positions = new Float32Array(total * 3);
  const phases = new Float32Array(total);
  const speeds = new Float32Array(total);
  const sizes = new Float32Array(total);
  const kinds = new Float32Array(total);

  let seed = 8841;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let idx = 0;
  for (let i = 0; i < sprayCount; i++, idx++) {
    positions[idx * 3] = 328;
    positions[idx * 3 + 1] = 282;
    positions[idx * 3 + 2] = 1;
    phases[idx] = rand();
    speeds[idx] = 0.65 + rand() * 1.15;
    sizes[idx] = 2.6 + rand() * 4.4;
    kinds[idx] = 0;
  }

  for (let i = 0; i < mistCount; i++, idx++) {
    positions[idx * 3] = rand() * SCENE_W;
    positions[idx * 3 + 1] = 198 + rand() * 170;
    positions[idx * 3 + 2] = 1;
    phases[idx] = rand();
    speeds[idx] = 0.4 + rand() * 0.85;
    sizes[idx] = 1.8 + rand() * 3.0;
    kinds[idx] = 1;
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geom.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
  geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geom.setAttribute("aKind", new THREE.BufferAttribute(kinds, 1));
  return geom;
}

export const SeaShaderCanvas = forwardRef<SeaShaderCanvasHandle, SeaShaderCanvasProps>(
  ({ hdriPreset, waveIntensity, animate, silhouetteMode, className = "" }, ref) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef({ hdriPreset, waveIntensity, animate, silhouetteMode });
    propsRef.current = { hdriPreset, waveIntensity, animate, silhouetteMode };

    const runtimeRef = useRef<{
      renderer: THREE.WebGLRenderer;
      scene: THREE.Scene;
      camera: THREE.OrthographicCamera;
      setPreset: (id: SeaHdriPresetId) => void;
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
      canvas.setAttribute("data-testid", "sea-shader-canvas");
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
      camera.position.z = 5;

      const hdriMapCache: Record<SeaHdriPresetId, THREE.DataTexture> = {
        "afternoon-earth": createSeaHdriTexture("afternoon-earth"),
        "golden-hour": createSeaHdriTexture("golden-hour"),
        "coastal-breeze": createSeaHdriTexture("coastal-breeze"),
      };

      const initialPalette = SEA_HDRI_PRESETS[propsRef.current.hdriPreset];
      const bgUniforms = {
        uHdriMap: { value: hdriMapCache[propsRef.current.hdriPreset] },
        uTime: { value: STILL_TIME },
        uWaveIntensity: { value: propsRef.current.waveIntensity },
        uSilhouette: { value: propsRef.current.silhouetteMode ? 1.0 : 0.0 },
        uSunPos: { value: new THREE.Vector2(initialPalette.sunX, initialPalette.sunY) },
        uSunColor: { value: new THREE.Color(initialPalette.sunColor) },
        uCloudLit: { value: new THREE.Color(initialPalette.cloudHighlight) },
        uCloudShadow: { value: new THREE.Color(initialPalette.cloudShadow) },
        uWaveDeep: { value: new THREE.Color(initialPalette.waveDeep) },
        uWaveCrest: { value: new THREE.Color(initialPalette.waveCrest) },
        uFoamColor: { value: new THREE.Color(initialPalette.foamColor) },
      };

      const quadGeom = new THREE.PlaneGeometry(SCENE_W, SCENE_H);
      const bgMat = new THREE.ShaderMaterial({
        uniforms: bgUniforms,
        vertexShader: SEA_BG_VERTEX_SHADER,
        fragmentShader: SEA_BG_FRAGMENT_SHADER,
        depthWrite: false,
        depthTest: false,
      });
      const bgMesh = new THREE.Mesh(quadGeom, bgMat);
      bgMesh.position.set(SCENE_W / 2, SCENE_H / 2, 0);
      scene.add(bgMesh);

      const sprayUniforms = {
        uTime: { value: STILL_TIME },
        uPixelRatio: { value: pixelRatio },
        uScaleY: { value: 1.0 },
        uWaveIntensity: { value: propsRef.current.waveIntensity },
        uSprayColor: { value: new THREE.Color(initialPalette.sprayColor) },
        uRimColor: { value: new THREE.Color(initialPalette.rimColor) },
      };

      const sprayGeom = buildSprayGeometry();
      const sprayMat = new THREE.ShaderMaterial({
        uniforms: sprayUniforms,
        vertexShader: SPRAY_VERTEX_SHADER,
        fragmentShader: SPRAY_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.NormalBlending,
      });
      const sprayPoints = new THREE.Points(sprayGeom, sprayMat);
      sprayPoints.frustumCulled = false;
      scene.add(sprayPoints);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const updateSize = () => {
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        renderer.setSize(w, h, false);
        sprayUniforms.uScaleY.value = h / SCENE_H;
      };
      updateSize();

      let disposed = false;
      let frameId = 0;
      let timerId = 0;
      let runningLoop = false;
      let elapsed = STILL_TIME;
      let lastNow = performance.now();
      let renderBusy = false;
      let renderDirty = false;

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

      const afterDraw = (cb: () => void) => {
        if (disposed) return;
        const gl = renderer.getContext();
        if (typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext) {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (disposed) {
              if (sync) gl.deleteSync(sync);
              return;
            }
            const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
            if (state === gl.UNSIGNALED) {
              timerId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              timerId = window.setTimeout(cb, 85);
            }
          };
          timerId = window.setTimeout(poll, 5);
        } else {
          timerId = window.setTimeout(cb, 95);
        }
      };

      const applyPreset = (id: SeaHdriPresetId) => {
        const pal = SEA_HDRI_PRESETS[id];
        bgUniforms.uHdriMap.value = hdriMapCache[id];
        bgUniforms.uSunPos.value.set(pal.sunX, pal.sunY);
        bgUniforms.uSunColor.value.set(pal.sunColor);
        bgUniforms.uCloudLit.value.set(pal.cloudHighlight);
        bgUniforms.uCloudShadow.value.set(pal.cloudShadow);
        bgUniforms.uWaveDeep.value.set(pal.waveDeep);
        bgUniforms.uWaveCrest.value.set(pal.waveCrest);
        bgUniforms.uFoamColor.value.set(pal.foamColor);
        sprayUniforms.uSprayColor.value.set(pal.sprayColor);
        sprayUniforms.uRimColor.value.set(pal.rimColor);
      };

      const syncUniforms = (t: number) => {
        bgUniforms.uTime.value = t;
        bgUniforms.uWaveIntensity.value = propsRef.current.waveIntensity;
        bgUniforms.uSilhouette.value = propsRef.current.silhouetteMode ? 1.0 : 0.0;
        sprayUniforms.uTime.value = t;
        sprayUniforms.uWaveIntensity.value = propsRef.current.waveIntensity;
      };

      const requestStillRender = () => {
        if (disposed || runningLoop) return;
        if (renderBusy) {
          renderDirty = true;
          return;
        }
        renderBusy = true;
        frameId = requestAnimationFrame(() => {
          frameId = 0;
          if (disposed) return;
          renderDirty = false;
          syncUniforms(elapsed);
          renderer.render(scene, camera);
          const done = () => {
            renderBusy = false;
            if (renderDirty && !disposed && !runningLoop) {
              requestStillRender();
            }
          };
          if (isSoftwareGl) afterDraw(done);
          else done();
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
        if (isSoftwareGl) afterDraw(tick);
        else frameId = requestAnimationFrame(tick);
      };

      const syncLoop = () => {
        if (disposed) return;
        if (propsRef.current.animate) {
          if (!runningLoop) {
            clearScheduled();
            renderBusy = false;
            renderDirty = false;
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
        bgMat.dispose();
        sprayGeom.dispose();
        sprayMat.dispose();
        Object.values(hdriMapCache).forEach((tex) => tex.dispose());
        renderer.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    }, []);

    useEffect(() => {
      const rt = runtimeRef.current;
      if (!rt) return;
      rt.setPreset(hdriPreset);
      rt.syncLoop();
      if (!animate) rt.requestStillRender();
    }, [hdriPreset, waveIntensity, animate, silhouetteMode]);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      />
    );
  }
);

SeaShaderCanvas.displayName = "SeaShaderCanvas";
