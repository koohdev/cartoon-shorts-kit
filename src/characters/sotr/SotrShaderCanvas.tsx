import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";
import { SOTR_QUAD_VERT, detectSoftwareWebGL } from "../../shaders/sotrGlsl";

export interface SotrShaderCanvasProps {
  fragmentShader: string;
  uniforms: Record<string, number>;
  animate: boolean;
  testId?: string;
  className?: string;
}

export interface SotrShaderCanvasHandle {
  captureCanvas: () => HTMLCanvasElement | null;
}

const SCENE_W = 686;
const SCENE_H = 386;

/**
 * Reusable OOP-safe Three.js Orthographic GLSL Shader Canvas aligned 1:1 to 686x386.
 * Uses hardware/software WebGL detection and paced frame scheduling so headless
 * verification never stalls.
 */
export const SotrShaderCanvas = forwardRef<SotrShaderCanvasHandle, SotrShaderCanvasProps>(
  ({ fragmentShader, uniforms: propUniforms, animate, testId = "sotr-shader-canvas", className = "" }, ref) => {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const propsRef = useRef({ animate, propUniforms });
    propsRef.current = { animate, propUniforms };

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
      canvas.setAttribute("data-testid", testId);
      container.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, SCENE_W, SCENE_H, 0, -10, 10);
      camera.position.z = 5;

      const shaderUniforms: Record<string, THREE.IUniform> = {
        uTime: { value: 2.2 },
      };
      Object.entries(propsRef.current.propUniforms).forEach(([k, v]) => {
        shaderUniforms[k] = { value: v };
      });

      const geom = new THREE.PlaneGeometry(SCENE_W, SCENE_H);
      const mat = new THREE.ShaderMaterial({
        uniforms: shaderUniforms,
        vertexShader: SOTR_QUAD_VERT,
        fragmentShader,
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
      let elapsed = 2.2;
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
        shaderUniforms.uTime.value = t;
        Object.entries(propsRef.current.propUniforms).forEach(([k, v]) => {
          if (shaderUniforms[k]) {
            shaderUniforms[k].value = v;
          }
        });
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
          timerId = window.setTimeout(tick, 110);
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
    }, [fragmentShader, testId]);

    const uniformSig = Object.values(propUniforms)
      .map((n) => n.toFixed(2))
      .join(",");

    useEffect(() => {
      const rt = runtimeRef.current;
      if (!rt) return;
      rt.syncLoop();
      if (!animate) rt.requestStillRender();
    }, [animate, uniformSig]);

    return (
      <div
        ref={mountRef}
        className={`pointer-events-none ${className}`}
        aria-hidden="true"
      />
    );
  }
);

SotrShaderCanvas.displayName = "SotrShaderCanvas";
