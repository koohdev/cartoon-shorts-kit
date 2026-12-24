import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";

export interface SubAShaderCanvasProps {
  animate: boolean;
  blastIntensity: number;
  waterIntensity: number;
  blastFlash: number;
  progress: number;
  className?: string;
}

export interface SubAShaderCanvasHandle {
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;

const VERT_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uBlast;
  uniform float uWater;
  uniform float uFlash;
  uniform float uProgress;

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
      p = p * 2.04 + vec2(5.1, 3.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    // Tank rupture origin aligned to SVG (444, 206) -> GL y = 386 - 206 = 180
    vec2 origin = vec2(444.0 / 686.0, 180.0 / 386.0);
    vec2 delta = (uv - origin) * vec2(686.0 / 386.0, 1.0);
    float dist = length(delta);

    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // 1. Volumetric orange explosion core & turbulent firebillow
    float fireNoise = fbm(delta * 5.2 - vec2(uTime * 0.45, -uTime * 0.65));
    float coreFalloff = exp(-dist * 3.1) * (0.48 + uFlash * 0.95) * uBlast;
    float billow = smoothstep(0.55, 0.12, dist - fireNoise * 0.22) * (0.35 + uFlash * 0.65) * uBlast;
    vec3 fireCol = mix(vec3(0.95, 0.30, 0.06), vec3(1.0, 0.90, 0.52), clamp(coreFalloff * 1.15, 0.0, 1.0));
    col += fireCol * (coreFalloff * 0.62 + billow * 0.48);
    alpha += coreFalloff * 0.46 + billow * 0.38;

    // 2. Expanding orange shockwave pressure ring
    float ringR = 0.14 + fract(uProgress * 1.35 + uTime * 0.18) * 0.72;
    float ringBand = exp(-pow((dist - ringR) * 18.0, 2.0)) * (1.0 - ringR * 0.8) * (0.35 + uFlash * 0.75) * uBlast;
    col += vec3(1.0, 0.74, 0.32) * ringBand * 0.8;
    alpha += ringBand * 0.48;

    // 3. Swirling pressurized white-cyan water mist shooting diagonally leftward
    vec2 waterUv = vec2(uv.x - origin.x, uv.y - origin.y);
    float coneX = smoothstep(0.05, -0.58, waterUv.x);
    float spread = 0.06 + max(0.0, -waterUv.x) * 0.36;
    float coneY = smoothstep(spread, spread * 0.18, abs(waterUv.y + waterUv.x * 0.09));
    float wNoise = fbm(vec2(uv.x * 9.0 + uTime * 2.2, uv.y * 7.5 - uTime * 0.4));
    float mist = coneX * coneY * smoothstep(0.32, 0.86, wNoise) * 0.52 * uWater;
    vec3 mistCol = mix(vec3(0.30, 0.78, 0.94), vec3(0.94, 0.99, 1.0), wNoise);
    col += mistCol * mist;
    alpha += mist * 0.65;

    // 4. Drifting dark smoke haze curling along top vault
    float smokeN = fbm(vec2(uv.x * 3.8 + uTime * 0.14, uv.y * 3.2 - uTime * 0.16));
    float smokeMask = smoothstep(0.45, 0.96, uv.y) * smoothstep(0.36, 0.84, smokeN) * 0.24;
    col += mix(vec3(0.16, 0.12, 0.14), vec3(0.62, 0.30, 0.12), exp(-dist * 2.4)) * smokeMask;
    alpha += smokeMask * 0.72;

    // 5. Fine glowing airborne spark specks streaking outward from blast
    vec2 spCell = floor(vec2(uv.x * 46.0 + uTime * 2.5, uv.y * 28.0 - uTime * 1.4));
    vec2 spFrac = fract(vec2(uv.x * 46.0 + uTime * 2.5, uv.y * 28.0 - uTime * 1.4)) - 0.5;
    float spRand = hash21(spCell);
    float spDot = smoothstep(0.19, 0.03, length(spFrac)) * step(0.955, spRand) * smoothstep(1.05, 0.08, dist);
    col += vec3(1.0, 0.82, 0.36) * spDot * (0.9 + uFlash * 0.8) * uBlast;
    alpha += spDot * 0.82;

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

/**
 * Software-WebGL safe Three.js Orthographic GLSL shader layer aligned 1:1 to 686x386.
 * Renders volumetric orange blast glow, shockwave rings, roaring cyan-white water mist,
 * smoke haze, and flying airborne embers between the tank backdrop and foreground hero.
 */
export const SubAShaderCanvas = forwardRef<SubAShaderCanvasHandle, SubAShaderCanvasProps>(
  ({ animate, blastIntensity, waterIntensity, blastFlash, progress, className = "" }, ref) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef({ animate, blastIntensity, waterIntensity, blastFlash, progress });
    propsRef.current = { animate, blastIntensity, waterIntensity, blastFlash, progress };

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
      canvas.setAttribute("data-testid", "suba-shader-canvas");
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
      camera.position.z = 5;

      const uniforms = {
        uTime: { value: 1.8 },
        uBlast: { value: propsRef.current.blastIntensity },
        uWater: { value: propsRef.current.waterIntensity },
        uFlash: { value: propsRef.current.blastFlash },
        uProgress: { value: propsRef.current.progress },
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
      let elapsed = 1.8;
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
        uniforms.uBlast.value = p.blastIntensity;
        uniforms.uWater.value = p.waterIntensity;
        uniforms.uFlash.value = p.blastFlash;
        uniforms.uProgress.value = p.progress;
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
          timerId = window.setTimeout(tick, 105);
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
    }, [animate, blastIntensity, waterIntensity, blastFlash, progress]);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      />
    );
  }
);

SubAShaderCanvas.displayName = "SubAShaderCanvas";
