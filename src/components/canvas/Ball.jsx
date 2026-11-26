import React, { Suspense, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Decal,
  Float,
  OrbitControls,
  PerspectiveCamera,
  Preload,
  useTexture,
  View,
} from "@react-three/drei";

const Ball = ({ imgUrl }) => {
  const [decal] = useTexture([imgUrl]);

  return (
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[0, 0, 1]} />
      <mesh castShadow receiveShadow scale={2.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#fff'
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          scale={1}
          map={decal}
          flatShading
        />
      </mesh>
    </Float>
  );
};

// Wipes the whole canvas each frame before the balls are drawn,
// so nothing is left behind where a ball used to be while scrolling.
const ClearCanvas = () => {
  useFrame(({ gl }) => {
    gl.setScissorTest(false);
    gl.clear(true, true);
  }, 1);
  return null;
};

/**
 * OrbitControls (three-stdlib) keeps rotating on every mouse move if it never sees a
 * `pointerup`: e.g. when the browser cancels the drag (text selection / native drag),
 * the button is released outside the window, or the window loses focus mid-drag.
 * This makes sure every drag on a ball ends with a `pointerup` the controls can see.
 */
const useReliableDragEnd = (refs) => {
  useEffect(() => {
    const cleanups = refs.map((ref) => {
      const el = ref.current;
      if (!el) return () => {};
      let active = null; // the pointer currently dragging this ball

      const onDown = (e) => {
        active = { pointerId: e.pointerId, pointerType: e.pointerType };
        // Deliver the release to this element even if it happens outside the window
        try { el.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      };
      const onUp = (e) => {
        if (active && e.pointerId === active.pointerId) active = null;
      };
      // Drag ended without a pointerup: fake one so the controls stop rotating
      const forceEnd = () => {
        if (!active) return;
        const { pointerId, pointerType } = active;
        active = null;
        // The controls release capture on pointerup; that can throw for an already-ended
        // touch, so skip it just for this synthetic event.
        el.releasePointerCapture = () => {};
        try {
          el.dispatchEvent(new PointerEvent("pointerup", { pointerId, pointerType, bubbles: true }));
        } finally {
          delete el.releasePointerCapture;
        }
      };

      el.addEventListener("pointerdown", onDown);
      el.addEventListener("pointerup", onUp);
      el.addEventListener("pointercancel", forceEnd);
      el.addEventListener("lostpointercapture", forceEnd);
      window.addEventListener("blur", forceEnd);
      return () => {
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointerup", onUp);
        el.removeEventListener("pointercancel", forceEnd);
        el.removeEventListener("lostpointercapture", forceEnd);
        window.removeEventListener("blur", forceEnd);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, [refs]);
};

/**
 * Draws every tech ball inside ONE shared WebGL canvas.
 * Each ball is rendered into the screen area of its placeholder div (`refs[i]`).
 * Browsers only allow ~16 WebGL canvases at once (fewer on phones); with one canvas
 * per ball the oldest canvases (e.g. the hero computer) were being dropped.
 */
const BallsCanvas = ({ icons, refs, containerRef }) => {
  const [visible, setVisible] = useState(false);
  useReliableDragEnd(refs);

  // Only render while the tech section is on (or near) the screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, 2]}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        visibility: visible ? "visible" : "hidden",
      }}
    >
      <ClearCanvas />
      {icons.map((icon, i) => (
        <View key={i} track={refs[i]} index={i + 2}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
          <Suspense fallback={null}>
            <Ball imgUrl={icon} />
          </Suspense>
          <OrbitControls enableZoom={false} enablePan={false} domElement={refs[i].current} />
        </View>
      ))}
      <Preload all />
    </Canvas>
  );
};

export default BallsCanvas;
