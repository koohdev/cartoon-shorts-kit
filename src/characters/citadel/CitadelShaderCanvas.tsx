import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";
import { type CitadelTimelineMode } from "../../logic/studioState";

export interface CitadelShaderCanvasProps {
  animate: boolean;
  timelineMode: CitadelTimelineMode;
  glowIntensity: number;
  className?: string;
}

export interface CitadelShaderCanvasHandle {
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;
const STILL_TIME = 4.2;

const DUST_VERTEX_SHADER = /* glsl */ `
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSize;
  attribute float aKind;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScaleY;
  uniform float uIntensity;

  varying float vAlpha;
  varying float vKind;

  void main() {
    vec3 p = position;
    float t = uTime * aSpeed + aPhase;

    if (aKind < 0.5) {
      // Drifting temporal dust motes gliding through cathedral god-rays
      p.x += sin(t * 0.72 + aPhase * 3.1) * 14.0;
      p.y = mod(p.y - uTime * (4.0 + aSpeed * 4.5) + 386.0, 386.0);
      vAlpha = (0.35 + 0.55 * sin(t * 1.6)) * uIntensity;
    } else if (aKind < 1.5) {
      // Sacred Timeline cosmic sparks orbiting along the upper arch
      float u = fract(aPhase + uTime * aSpeed * 0.045);
      float x = mix(56.0, 630.0, u);
      float arc = 1.0 - pow((u - 0.5) * 2.0, 2.0);
      float y = 200.0 - arc * 124.0 + sin(t * 2.2 + aPhase * 9.0) * 11.0;
      p.x = x;
      p.y = y;
      vAlpha = (0.45 + 0.55 * sin(t * 3.1)) * sin(u * 3.14159) * uIntensity;
    } else {
      // Warm embers rising from the left kintsugi hearth
      float life = fract(aPhase + uTime * aSpeed * 0.22);
      p.x = 132.0 + sin(life * 7.5 + aPhase * 12.0) * 14.0;
      p.y = 262.0 - life * 88.0;
      vAlpha = (1.0 - life) * smoothstep(0.0, 0.15, life) * 0.92;
    }

    vKind = aKind;
    vec4 mvPos = modelViewMatrix * vec4(p.x, 386.0 - p.y, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = max(1.5, aSize * uPixelRatio * uScaleY);
  }
`;

const DUST_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorMain;
  uniform vec3 uColorAccent;
  varying float vAlpha;
  varying float vKind;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;

    float core = exp(-d * d * 4.5);
    float halo = pow(max(0.0, 1.0 - d), 2.0) * 0.55;
    float a = clamp((core + halo) * vAlpha, 0.0, 1.0);

    vec3 col = vKind > 1.5
      ? vec3(1.0, 0.68, 0.26)
      : mix(uColorMain, uColorAccent, step(0.5, vKind) * 0.55);
    col = mix(col, vec3(1.0, 0.98, 0.9), core * 0.65);

    gl_FragColor = vec4(col * a, a);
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

function buildCitadelParticles(): THREE.BufferGeometry {
  const dustCount = 64;
  const sparkCount = 46;
  const emberCount = 18;
  const total = dustCount + sparkCount + emberCount;

  const positions = new Float32Array(total * 3);
  const phases = new Float32Array(total);
  const speeds = new Float32Array(total);
  const sizes = new Float32Array(total);
  const kinds = new Float32Array(total);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let idx = 0;
  for (let i = 0; i < dustCount; i++, idx++) {
    positions[idx * 3] = 72 + rand() * 542;
    positions[idx * 3 + 1] = rand() * SCENE_H;
    positions[idx * 3 + 2] = 0;
    phases[idx] = rand() * 6.283;
    speeds[idx] = 0.45 + rand() * 0.85;
    sizes[idx] = 2.4 + rand() * 3.8;
    kinds[idx] = 0;
  }

  for (let i = 0; i < sparkCount; i++, idx++) {
    positions[idx * 3] = 343;
    positions[idx * 3 + 1] = 120;
    positions[idx * 3 + 2] = 0;
    phases[idx] = rand();
    speeds[idx] = 0.55 + rand() * 0.9;
    sizes[idx] = 2.8 + rand() * 4.4;
    kinds[idx] = 1;
  }

  for (let i = 0; i < emberCount; i++, idx++) {
    positions[idx * 3] = 132;
    positions[idx * 3 + 1] = 256;
    positions[idx * 3 + 2] = 0;
    phases[idx] = rand();
    speeds[idx] = 0.7 + rand() * 0.9;
    sizes[idx] = 2.2 + rand() * 3.0;
    kinds[idx] = 2;
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  geom.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
  geom.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geom.setAttribute("aKind", new THREE.BufferAttribute(kinds, 1));
  return geom;
}

function getTimelineColors(mode: CitadelTimelineMode): [THREE.Color, THREE.Color] {
  if (mode === "shattered") {
    return [new THREE.Color("#6EE8FF"), new THREE.Color("#C27CFF")];
  }
  if (mode === "branching") {
    return [new THREE.Color("#F5C35E"), new THREE.Color("#B46CFF")];
  }
  return [new THREE.Color("#FFE28A"), new THREE.Color("#F0B446")];
}

export const CitadelShaderCanvas = forwardRef<
  CitadelShaderCanvasHandle,
  CitadelShaderCanvasProps
>(({ animate, timelineMode, glowIntensity, className = "" }, ref) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const propsRef = useRef({ animate, timelineMode, glowIntensity });
  propsRef.current = { animate, timelineMode, glowIntensity };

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
    canvas.setAttribute("data-testid", "citadel-shader-canvas");
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
    camera.position.z = 5;

    const [cMain, cAccent] = getTimelineColors(propsRef.current.timelineMode);
    const uniforms = {
      uTime: { value: STILL_TIME },
      uPixelRatio: { value: pixelRatio },
      uScaleY: { value: 1.0 },
      uIntensity: { value: propsRef.current.glowIntensity },
      uColorMain: { value: cMain },
      uColorAccent: { value: cAccent },
    };

    const geom = buildCitadelParticles();
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geom, mat);
    points.frustumCulled = false;
    scene.add(points);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const updateSize = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h, false);
      uniforms.uScaleY.value = h / SCENE_H;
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

    const syncUniforms = (t: number) => {
      const { timelineMode: mode, glowIntensity: glow } = propsRef.current;
      const [m, a] = getTimelineColors(mode);
      uniforms.uTime.value = t;
      uniforms.uIntensity.value = Math.min(1.5, 0.35 + glow * 0.72);
      uniforms.uColorMain.value.copy(m);
      uniforms.uColorAccent.value.copy(a);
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
  }, [animate, timelineMode, glowIntensity]);

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
});

CitadelShaderCanvas.displayName = "CitadelShaderCanvas";
