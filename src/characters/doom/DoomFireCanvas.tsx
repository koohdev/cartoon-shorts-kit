import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";
import {
  EMBER_FRAGMENT_SHADER,
  EMBER_VERTEX_SHADER,
  FIRE_FRAGMENT_SHADER,
  FIRE_VERTEX_SHADER,
} from "../../shaders/fireGlsl";
import { buildEmberGeometry, buildFireInstancedGeometry } from "../../shaders/fireEmitters";

export type DoomFireMode = "painterly" | "realistic" | "vector";

export interface DoomFireCanvasProps {
  animate: boolean;
  intensity: number;
  styleMode: Exclude<DoomFireMode, "vector">;
  className?: string;
}

export interface DoomFireCanvasHandle {
  /** Renders the latest shader frame synchronously and returns the WebGL canvas for PNG compositing */
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;
const STILL_TIME = 4.35;

/** Detects software WebGL rasterizers (SwiftShader, llvmpipe, etc.) from GPU renderer string */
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

export const DoomFireCanvas = forwardRef<DoomFireCanvasHandle, DoomFireCanvasProps>(
  ({ animate, intensity, styleMode, className = "" }, ref) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef({ animate, intensity, styleMode });
    propsRef.current = { animate, intensity, styleMode };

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

    // Single stable WebGL lifecycle initialized once per mount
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
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
      camera.position.z = 5;

      // Fire ShaderMaterial (single instanced draw call for all 12 Doomstadt blazes)
      const fireUniforms = {
        uTime: { value: STILL_TIME },
        uIntensity: { value: propsRef.current.intensity },
        uStyle: { value: propsRef.current.styleMode === "realistic" ? 1.0 : 0.0 },
      };

      const fireGeom = buildFireInstancedGeometry();
      const fireMat = new THREE.ShaderMaterial({
        uniforms: fireUniforms,
        vertexShader: FIRE_VERTEX_SHADER,
        fragmentShader: FIRE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        side: THREE.DoubleSide,
      });

      const fireMesh = new THREE.Mesh(fireGeom, fireMat);
      fireMesh.frustumCulled = false;
      fireMesh.renderOrder = 1;
      scene.add(fireMesh);

      // Rising wind-blown ember spark particles
      const emberUniforms = {
        uTime: { value: STILL_TIME },
        uPixelRatio: { value: pixelRatio },
        uIntensity: { value: propsRef.current.intensity },
        uScaleY: { value: 1.0 },
      };

      const emberGeom = buildEmberGeometry(44);
      const emberMat = new THREE.ShaderMaterial({
        uniforms: emberUniforms,
        vertexShader: EMBER_VERTEX_SHADER,
        fragmentShader: EMBER_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      });

      const emberPoints = new THREE.Points(emberGeom, emberMat);
      emberPoints.frustumCulled = false;
      emberPoints.renderOrder = 2;
      scene.add(emberPoints);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const updateSize = () => {
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        renderer.setSize(w, h, false);
        emberUniforms.uScaleY.value = h / SCENE_H;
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
              timerId = window.setTimeout(cb, 80);
            }
          };
          timerId = window.setTimeout(poll, 5);
        } else {
          timerId = window.setTimeout(cb, 90);
        }
      };

      const syncUniforms = (t: number) => {
        const { intensity: heat, styleMode: mode } = propsRef.current;
        fireUniforms.uTime.value = t;
        fireUniforms.uIntensity.value = heat;
        fireUniforms.uStyle.value = mode === "realistic" ? 1.0 : 0.0;
        emberUniforms.uTime.value = t;
        emberUniforms.uIntensity.value = heat;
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

        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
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
        if (!propsRef.current.animate) {
          requestStillRender();
        }
      });
      resizeObserver.observe(container);

      syncLoop();

      return () => {
        disposed = true;
        runningLoop = false;
        clearScheduled();
        resizeObserver.disconnect();
        runtimeRef.current = null;
        fireGeom.dispose();
        fireMat.dispose();
        emberGeom.dispose();
        emberMat.dispose();
        renderer.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    }, []);

    // React to prop updates without recreating WebGL context
    useEffect(() => {
      const rt = runtimeRef.current;
      if (!rt) return;
      rt.syncLoop();
      if (!animate) {
        rt.requestStillRender();
      }
    }, [animate, intensity, styleMode]);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      />
    );
  }
);

DoomFireCanvas.displayName = "DoomFireCanvas";
