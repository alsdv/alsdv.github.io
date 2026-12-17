import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

// Generate clean icosahedron vertices & edges for a lightweight 3D WebGL-inspired orb
function createGeodesicMesh(): { vertices: Point3D[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ];

  const vertices = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dx = vertices[i].x - vertices[j].x;
      const dy = vertices[i].y - vertices[j].y;
      const dz = vertices[i].z - vertices[j].z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 1.15) {
        edges.push([i, j]);
      }
    }
  }

  // Add inner dual ring vertices for richer depth
  const ringCount = 12;
  const baseIdx = vertices.length;
  for (let i = 0; i < ringCount; i++) {
    const angle = (i / ringCount) * Math.PI * 2;
    vertices.push({
      x: Math.cos(angle) * 0.62,
      y: Math.sin(angle) * 0.18,
      z: Math.sin(angle) * 0.62,
    });
    edges.push([baseIdx + i, baseIdx + ((i + 1) % ringCount)]);
  }

  return { vertices, edges };
}

const MESH = createGeodesicMesh();

export function WireframeOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationFrameId = 0;
    let angleY = 0.4;
    let angleX = 0.28;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 240;
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const renderFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      if (!prefersReducedMotion) {
        angleY += 0.0055;
        pointerRef.current.currentX +=
          (pointerRef.current.targetX - pointerRef.current.currentX) * 0.08;
        pointerRef.current.currentY +=
          (pointerRef.current.targetY - pointerRef.current.currentY) * 0.08;
      }

      const rotY = angleY + pointerRef.current.currentX * 0.65;
      const rotX = angleX + pointerRef.current.currentY * 0.45;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const radius = 84;
      const cx = size / 2;
      const cy = size / 2;
      const fov = 320;

      const projected = MESH.vertices.map((v) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.z * cosY + v.x * sinY;
        const y2 = v.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + v.y * sinX;

        const scale = fov / (fov - z2 * radius);
        return {
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2,
        };
      });

      // Draw edges with depth-based violet-to-cyan gradient opacity
      for (const [i, j] of MESH.edges) {
        const a = projected[i];
        const b = projected[j];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.14, Math.min(0.85, 0.42 + depth * 0.35));

        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(124, 58, 237, ${alpha})`);
        grad.addColorStop(1, `rgba(6, 182, 212, ${alpha * 0.85})`);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = depth > 0.15 ? 1.35 : 0.9;
        ctx.stroke();
      }

      // Draw glowing vertices
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const alpha = Math.max(0.2, Math.min(0.95, 0.5 + p.z * 0.4));
        const isOuter = i < 12;

        ctx.beginPath();
        ctx.arc(p.x, p.y, isOuter ? 2.3 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle =
          i % 3 === 0
            ? `rgba(6, 182, 212, ${alpha})`
            : `rgba(167, 139, 250, ${alpha})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className="relative flex h-[220px] w-full max-w-[280px] select-none items-center justify-center sm:h-[240px]"
    >
      {/* Dual Violet + Cyan Atmospheric Orb Glow */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, rgba(124, 58, 237, 0.35), rgba(6, 182, 212, 0.2) 55%, transparent 75%)',
        }}
      />

      {/* Subtle Orbital Ring */}
      <div className="pointer-events-none absolute h-48 w-48 rounded-full border border-white/[0.06] bg-[radial-gradient(circle,rgba(24,24,27,0.5)_0%,transparent_72%)]" />

      <canvas
        ref={canvasRef}
        className="relative z-10 h-[240px] w-[240px] cursor-grab active:cursor-grabbing"
      />

      {/* Floating 3D / WebGL Tech Badges */}
      <span
        dir="ltr"
        className="font-tech pointer-events-none absolute right-2 top-4 rounded-full border border-[#27272A] bg-[rgba(24,24,27,0.8)] px-2.5 py-1 text-[11px] font-medium text-cyan-300 shadow-lg backdrop-blur-md"
      >
        WebGL
      </span>
      <span
        dir="ltr"
        className="font-tech pointer-events-none absolute bottom-5 left-2 rounded-full border border-[#27272A] bg-[rgba(24,24,27,0.8)] px-2.5 py-1 text-[11px] font-medium text-violet-300 shadow-lg backdrop-blur-md"
      >
        Three.js
      </span>
    </div>
  );
}
