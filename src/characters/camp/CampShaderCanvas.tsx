import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";
import {
  CAMP_EMBER_FRAGMENT_SHADER,
  CAMP_EMBER_VERTEX_SHADER,
  CAMP_FIRE_FRAGMENT_SHADER,
  CAMP_FIRE_VERTEX_SHADER,
  CAMP_SNOW_FRAGMENT_SHADER,
  CAMP_SNOW_VERTEX_SHADER,
} from "../../shaders/campGlsl";
import {
  buildCampEmberGeometry,
  buildCampFireInstancedGeometry,
  buildCampSnowGeometry,
} from "../../shaders/campEmitters";
import { type FireStyleMode } from "../../logic/studioState";

export interface CampShaderCanvasProps {
  animate: boolean;
  fireIntensity: number;
  snowIntensity: number;
  fireMode: FireStyleMode;
  className?: string;
}

export interface CampShaderCanvasHandle {
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;
const STILL_TIME = 3.85;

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

export const CampShaderCanvas = forwardRef<CampShaderCanvasHandle, CampShaderCanvasProps>(
  ({ animate, fireIntensity, snowIntensity, fireMode, className = "" }, ref) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef({ animate, fireIntensity, snowIntensity, fireMode });
    propsRef.current = { animate, fireIntensity, snowIntensity, fireMode };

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
      canvas.setAttribute("data-testid", "camp-shader-canvas");
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
      camera.position.z = 5;

      // 1. Campfire & Lantern GLSL flames (single instanced draw call)
      const fireUniforms = {
        uTime: { value: STILL_TIME },
        uIntensity: { value: propsRef.current.fireIntensity },
        uStyle: { value: propsRef.current.fireMode === "realistic" ? 1.0 : 0.0 },
      };
      const fireGeom = buildCampFireInstancedGeometry();
      const fireMat = new THREE.ShaderMaterial({
        uniforms: fireUniforms,
        vertexShader: CAMP_FIRE_VERTEX_SHADER,
        fragmentShader: CAMP_FIRE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        side: THREE.DoubleSide,
      });
      const fireMesh = new THREE.Mesh(fireGeom, fireMat);
      fireMesh.frustumCulled = false;
      fireMesh.renderOrder = 1;
      scene.add(fireMesh);

      // 2. Rising golden ember sparks
      const emberUniforms = {
        uTime: { value: STILL_TIME },
        uPixelRatio: { value: pixelRatio },
        uIntensity: { value: propsRef.current.fireIntensity },
        uScaleY: { value: 1.0 },
      };
      const emberGeom = buildCampEmberGeometry(36);
      const emberMat = new THREE.ShaderMaterial({
        uniforms: emberUniforms,
        vertexShader: CAMP_EMBER_VERTEX_SHADER,
        fragmentShader: CAMP_EMBER_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      });
      const emberPoints = new THREE.Points(emberGeom, emberMat);
      emberPoints.frustumCulled = false;
      emberPoints.renderOrder = 2;
      scene.add(emberPoints);

      // 3. Drifting winter snow particles
      const snowUniforms = {
        uTime: { value: STILL_TIME },
        uPixelRatio: { value: pixelRatio },
        uSnowIntensity: { value: propsRef.current.snowIntensity },
        uScaleY: { value: 1.0 },
      };
      const snowGeom = buildCampSnowGeometry(135);
      const snowMat = new THREE.ShaderMaterial({
        uniforms: snowUniforms,
        vertexShader: CAMP_SNOW_VERTEX_SHADER,
        fragmentShader: CAMP_SNOW_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        depthTest: false,
      });
      const snowPoints = new THREE.Points(snowGeom, snowMat);
      snowPoints.frustumCulled = false;
      snowPoints.renderOrder = 3;
      scene.add(snowPoints);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const updateSize = () => {
        const w = Math.max(container.clientWidth, 1);
        const h = Math.max(container.clientHeight, 1);
        renderer.setSize(w, h, false);
        const sy = h / SCENE_H;
        emberUniforms.uScaleY.value = sy;
        snowUniforms.uScaleY.value = sy;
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
        const { fireIntensity: heat, snowIntensity: snow, fireMode: mode } = propsRef.current;
        const showShaderFire = mode !== "vector";
        fireMesh.visible = showShaderFire;
        emberPoints.visible = showShaderFire;
        snowPoints.visible = snow > 0.02;

        fireUniforms.uTime.value = t;
        fireUniforms.uIntensity.value = heat;
        fireUniforms.uStyle.value = mode === "realistic" ? 1.0 : 0.0;
        emberUniforms.uTime.value = t;
        emberUniforms.uIntensity.value = heat;
        snowUniforms.uTime.value = t;
        snowUniforms.uSnowIntensity.value = snow;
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
        snowGeom.dispose();
        snowMat.dispose();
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
      if (!animate) {
        rt.requestStillRender();
      }
    }, [animate, fireIntensity, snowIntensity, fireMode]);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      />
    );
  }
);

CampShaderCanvas.displayName = "CampShaderCanvas";
