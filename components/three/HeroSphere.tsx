"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { Group, Mesh } from "three";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

/**
 * Subtle atmospheric backdrop for the hero — a slowly rotating wireframe
 * icosahedron that drifts toward the cursor. Tuned to sit *behind* the type:
 * monochrome, low-opacity, pointer-events-none, and decorative (aria-hidden).
 *
 * Client-only and lazy-loaded from the Hero so it never blocks LCP.
 */
export default function HeroSphere() {
  const reduced = usePrefersReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0"
      // Fade the edges into the canvas so the sphere reads as atmosphere, not a shape.
      style={{
        maskImage:
          "radial-gradient(120% 100% at 50% 45%, #000 35%, transparent 78%)",
        WebkitMaskImage:
          "radial-gradient(120% 100% at 50% 45%, #000 35%, transparent 78%)",
      }}
    >
      <Canvas
        // Static single frame under reduced motion; otherwise drive the loop.
        frameloop={reduced ? "demand" : "always"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <WireframeSphere reduced={reduced} />
      </Canvas>
    </div>
  );
}

function WireframeSphere({ reduced }: { reduced: boolean }) {
  const tilt = useRef<Group>(null); // cursor-driven tilt (eased)
  const spin = useRef<Mesh>(null); // constant slow rotation
  // Cursor in normalized device coords (-1..1). Tracked at the window level so
  // it still works despite the canvas being pointer-events-none.
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    function onMove(e: PointerEvent) {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    }
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((_, delta) => {
    if (reduced || !spin.current || !tilt.current) return;
    // Slow, never-bouncy constant rotation.
    spin.current.rotation.y += delta * 0.06;
    spin.current.rotation.x += delta * 0.015;
    // Ease the whole group toward the cursor — gentle and laggy.
    const targetX = pointer.current.y * 0.22;
    const targetY = pointer.current.x * 0.22;
    tilt.current.rotation.x += (targetX - tilt.current.rotation.x) * 0.03;
    tilt.current.rotation.y += (targetY - tilt.current.rotation.y) * 0.03;
  });

  return (
    <group ref={tilt}>
      <mesh ref={spin} rotation={[0.3, 0, 0]}>
        {/* Geodesic mesh — detail 4 gives a fine, even wireframe. */}
        <icosahedronGeometry args={[1.7, 4]} />
        <meshBasicMaterial
          color="#6f675d" // warm gray, kin to the bone accent
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>
    </group>
  );
}
