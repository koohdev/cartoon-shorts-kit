import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";
import { type ClockCameraMode, type ClockHazardMode } from "../../logic/clockState";

export interface ClockShaderCanvasProps {
  animate: boolean;
  cameraMode: ClockCameraMode;
  hazardMode: ClockHazardMode;
  hazardIntensity: number;
  mistIntensity: number;
  clockHour: number;
  showLightningTree?: boolean;
  className?: string;
}

export interface ClockShaderCanvasHandle {
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;
const STILL_TIME = 2.6;

const HAZARD_INDEX: Record<ClockHazardMode, number> = {
  lightning: 0,
  fog: 1,
  bloodrain: 2,
  tidal: 3,
};

const VERT_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uHazard;
  uniform float uHazardIntensity;
  uniform float uMistIntensity;
  uniform float uAerial;
  uniform float uTribute;
  uniform float uInterior;
  uniform float uShowLightning;
  uniform float uHourAngle;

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
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = p * 2.06 + vec2(7.3, 4.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // 1. Subtle drifting arena mist / spores over water & jungle
    if (uMistIntensity > 0.02) {
      float mNoise = fbm(vec2(uv.x * 4.5 + uTime * 0.06, uv.y * 3.0 - uTime * 0.02));
      float band = uAerial > 0.5
        ? smoothstep(0.0, 0.45, length((uv - 0.5) * vec2(1.2, 1.6)))
        : smoothstep(0.1, 0.46, uv.y) * (1.0 - smoothstep(0.55, 0.88, uv.y));
      float mistA = smoothstep(0.42, 0.85, mNoise) * band * uMistIntensity * 0.28;
      vec3 mistCol = uHazard > 0.5 && uHazard < 1.5
        ? vec3(0.68, 0.88, 0.46)
        : uHazard > 1.5 && uHazard < 2.5
          ? vec3(0.88, 0.34, 0.32)
          : vec3(0.92, 0.96, 1.0);
      col += mistCol * mistA;
      alpha += mistA;
    }

    // 2. Water shimmer sparkles across lagoon ellipse (framed to doorway in interior POV)
    vec2 lCenter = uAerial > 0.5
      ? vec2(0.5, 0.487)
      : uInterior > 0.5
        ? vec2(0.5, 0.345)
        : uTribute > 0.5
          ? vec2(0.5, 0.27)
          : vec2(0.5, 0.244);
    vec2 lRad = uAerial > 0.5
      ? vec2(0.326, 0.342)
      : uInterior > 0.5
        ? vec2(0.28, 0.1)
        : uTribute > 0.5
          ? vec2(0.54, 0.24)
          : vec2(0.46, 0.2);
    float lDist = length((uv - lCenter) / lRad);
    if (lDist < 1.0) {
      float spark = noise2(vec2(uv.x * 42.0 + uTime * 0.55, uv.y * 28.0 - uTime * 0.35));
      float glint = smoothstep(0.84, 0.98, spark) * (1.0 - lDist * 0.5) * 0.38;
      vec3 glintCol = uHazard > 1.5 && uHazard < 2.5
        ? vec3(1.0, 0.62, 0.58)
        : vec3(0.86, 0.97, 1.0);
      col += glintCol * glint;
      alpha += glint * 0.72;
    }

    // 3. Synchronized Quarter Quell Hazard VFX
    if (uHazardIntensity > 0.02) {
      if (uHazard < 0.5) {
        if (uShowLightning > 0.5) {
          // Lightning Tree bolt + pulsing cyan/white sky flash
          float strikePulse = pow(max(0.0, sin(uTime * 2.7) * sin(uTime * 5.1)), 3.0);
          float targetX = uAerial > 0.5
            ? 0.5 + cos(uHourAngle) * 0.28
            : uInterior > 0.5
              ? 0.609
              : 0.682;
          float targetY = uAerial > 0.5 ? 0.487 + sin(uHourAngle) * 0.28 : 0.68;
          float jag = (noise2(vec2(uv.y * 18.0, floor(uTime * 8.0))) - 0.5) * 0.045;
          float boltDist = abs(uv.x - (targetX + jag));
          float inHeight = uAerial > 0.5
            ? smoothstep(0.0, 0.22, 1.0 - length(uv - vec2(targetX, targetY)) * 3.0)
            : smoothstep(targetY - 0.14, targetY, uv.y) * smoothstep(1.02, 0.85, uv.y);
          float bolt = exp(-boltDist * 145.0) * inHeight * (0.45 + strikePulse * 1.4) * uHazardIntensity;
          float halo = exp(-length((uv - vec2(targetX, uAerial > 0.5 ? targetY : 0.72)) * vec2(2.2, 1.8)) * 7.5)
            * (0.28 + strikePulse * 0.75) * uHazardIntensity;
          vec3 boltCol = mix(vec3(0.45, 0.86, 1.0), vec3(1.0, 1.0, 1.0), clamp(bolt, 0.0, 1.0));
          col += boltCol * (bolt + halo * 0.48);
          alpha += clamp(bolt * 0.95 + halo * 0.42, 0.0, 0.92);
        }
      } else if (uHazard < 1.5) {
        // Rolling chartreuse-emerald poison fog bank
        float f = fbm(vec2(uv.x * 3.6 - uTime * 0.22, uv.y * 2.8 + sin(uv.x * 4.0) * 0.25));
        float bankMask = uAerial > 0.5
          ? smoothstep(1.1, 0.28, lDist)
          : smoothstep(0.68, 0.16, uv.y);
        float fogA = smoothstep(0.32, 0.78, f) * bankMask * 0.56 * uHazardIntensity;
        vec3 fogCol = mix(vec3(0.32, 0.58, 0.28), vec3(0.76, 0.96, 0.44), f);
        col += fogCol * fogA;
        alpha += fogA;
      } else if (uHazard < 2.5) {
        // Diagonal slanting crimson blood rain streaks + spray haze
        vec2 rainUv = vec2(uv.x * 36.0 + uv.y * 12.0, uv.y * 9.0 + uTime * 3.4);
        float streak = smoothstep(0.92, 0.995, noise2(floor(rainUv * vec2(1.0, 0.35)) + vec2(0.0, floor(rainUv.y))));
        float rainLine = smoothstep(0.78, 0.96, fract(rainUv.x)) * streak;
        float redA = rainLine * 0.52 * uHazardIntensity;
        vec3 redCol = vec3(1.0, 0.38, 0.36);
        col += redCol * redA;
        alpha += redA * 0.85;
      } else {
        // Tidal wave cyan sea-spray bursts hugging the lagoon rim
        float waveNoise = fbm(vec2(uv.x * 7.0 + uTime * 0.42, uv.y * 5.0 - uTime * 0.28));
        float rim = smoothstep(0.55, 0.95, lDist) * smoothstep(1.12, 0.92, lDist);
        float spray = smoothstep(0.38, 0.78, waveNoise) * rim * 0.75 * uHazardIntensity;
        vec3 sprayCol = mix(vec3(0.28, 0.82, 0.92), vec3(1.0, 1.0, 1.0), waveNoise);
        col += sprayCol * spray;
        alpha += spray * 0.8;
      }
    }

    if (uInterior > 0.5) {
      float doorX = smoothstep(0.18, 0.23, uv.x) * (1.0 - smoothstep(0.77, 0.82, uv.x));
      float doorY = smoothstep(0.24, 0.29, uv.y) * (1.0 - smoothstep(0.79, 0.84, uv.y));
      float doorMask = doorX * doorY;
      col *= doorMask;
      alpha *= doorMask;
    }

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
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

export const ClockShaderCanvas = forwardRef<ClockShaderCanvasHandle, ClockShaderCanvasProps>(
  (
    {
      animate,
      cameraMode,
      hazardMode,
      hazardIntensity,
      mistIntensity,
      clockHour,
      showLightningTree = true,
      className = "",
    },
    ref
  ) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef({
      animate,
      cameraMode,
      hazardMode,
      hazardIntensity,
      mistIntensity,
      clockHour,
      showLightningTree,
    });
    propsRef.current = {
      animate,
      cameraMode,
      hazardMode,
      hazardIntensity,
      mistIntensity,
      clockHour,
      showLightningTree,
    };

    const runtimeRef = useRef<{
      renderer: THREE.WebGLRenderer;
      scene: THREE.Scene;
      camera: THREE.OrthographicCamera;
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
          alpha: true,
          antialias: !isSoftwareGl,
          powerPreference: "high-performance",
          premultipliedAlpha: true,
        });
      } catch {
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(pixelRatio);

      const canvas = renderer.domElement;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.pointerEvents = "none";
      canvas.setAttribute("data-testid", "clock-shader-canvas");
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
      camera.position.z = 5;

      const uniforms = {
        uTime: { value: STILL_TIME },
        uHazard: { value: HAZARD_INDEX[propsRef.current.hazardMode] },
        uHazardIntensity: { value: propsRef.current.hazardIntensity },
        uMistIntensity: { value: propsRef.current.mistIntensity },
        uAerial: { value: propsRef.current.cameraMode === "aerial" ? 1.0 : 0.0 },
        uTribute: { value: propsRef.current.cameraMode === "tribute" ? 1.0 : 0.0 },
        uInterior: { value: propsRef.current.cameraMode === "interior" ? 1.0 : 0.0 },
        uShowLightning: { value: propsRef.current.showLightningTree ? 1.0 : 0.0 },
        uHourAngle: { value: ((propsRef.current.clockHour % 12) - 3) * (Math.PI / 6) },
      };

      const geom = new THREE.PlaneGeometry(SCENE_W, SCENE_H);
      const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(SCENE_W / 2, SCENE_H / 2, 0);
      scene.add(mesh);

      const updateSize = () => {
        renderer.setSize(
          Math.max(container.clientWidth, 1),
          Math.max(container.clientHeight, 1),
          false
        );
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

      const syncUniforms = (t: number) => {
        const p = propsRef.current;
        uniforms.uTime.value = t;
        uniforms.uHazard.value = HAZARD_INDEX[p.hazardMode];
        uniforms.uHazardIntensity.value = p.hazardIntensity;
        uniforms.uMistIntensity.value = p.mistIntensity;
        uniforms.uAerial.value = p.cameraMode === "aerial" ? 1.0 : 0.0;
        uniforms.uTribute.value = p.cameraMode === "tribute" ? 1.0 : 0.0;
        uniforms.uInterior.value = p.cameraMode === "interior" ? 1.0 : 0.0;
        uniforms.uShowLightning.value = p.showLightningTree ? 1.0 : 0.0;
        uniforms.uHourAngle.value = ((p.clockHour % 12) - 3) * (Math.PI / 6);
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
        elapsed += Math.min((now - lastNow) * 0.001, 0.1);
        lastNow = now;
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
        geom.dispose();
        mat.dispose();
        renderer.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    }, []);

    useEffect(() => {
      const rt = runtimeRef.current;
      if (!rt) return;
      rt.syncLoop();
      if (!animate) rt.requestStillRender();
    }, [animate, cameraMode, hazardMode, hazardIntensity, mistIntensity, clockHour, showLightningTree]);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      />
    );
  }
);

ClockShaderCanvas.displayName = "ClockShaderCanvas";
