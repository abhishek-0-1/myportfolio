import { useEffect, useRef, useState } from 'react';
import './SpatialSignalCanvas.css';

export type TopologyMode = 'multi-agent' | 'predictive-bi' | 'inference-api';

interface SpatialSignalCanvasProps {
  mode: TopologyMode;
  projectLabel: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  sx: number;
  sy: number;
  depth: number;
  scale: number;
}

const MODE_LABELS: Record<TopologyMode, { code: string; caption: string }> = {
  'multi-agent': {
    code: 'TOPO-01 · 5-NODE CONSTELLATION',
    caption: 'Multimodal vectors converging on Mission Control',
  },
  'predictive-bi': {
    code: 'TOPO-02 · FORECAST MANIFOLD',
    caption: 'Historical series + Prophet horizon & anomaly peak',
  },
  'inference-api': {
    code: 'TOPO-03 · CONTRACT BOUNDARY',
    caption: 'Pydantic schema shell enclosing ML inference core',
  },
};

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  // Rotate around Y (yaw)
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y1 = p.y;

  // Rotate around X (pitch)
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;

  return { x: x1, y: y2, z: z2 };
}

function projectPoint(
  p: Vec3,
  cx: number,
  cy: number,
  fov: number,
  cameraDist: number
): ProjectedPoint {
  const z = p.z + cameraDist;
  const scale = fov / Math.max(0.8, z);
  return {
    sx: cx + p.x * scale,
    sy: cy - p.y * scale,
    depth: z,
    scale,
  };
}

export function SpatialSignalCanvas({ mode, projectLabel }: SpatialSignalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<TopologyMode>(mode);
  const transitionRef = useRef<number>(1);
  const [angles, setAngles] = useState({ yaw: 28, pitch: 18 });

  useEffect(() => {
    modeRef.current = mode;
    transitionRef.current = 0;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Interaction & damped camera state
    let targetYaw = 0.48;
    let targetPitch = 0.34;
    let currentYaw = targetYaw;
    let currentPitch = targetPitch;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragBaseYaw = targetYaw;
    let dragBasePitch = targetPitch;
    let hoverOffsetX = 0;
    let hoverOffsetY = 0;
    let lastAngleUpdate = 0;
    let rafId = 0;
    let time = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragBaseYaw = targetYaw;
      dragBasePitch = targetPitch;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        targetYaw = dragBaseYaw + dx * 0.011;
        targetPitch = Math.max(-0.85, Math.min(0.95, dragBasePitch + dy * 0.009));
      } else {
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        hoverOffsetX = nx * 0.28;
        hoverOffsetY = ny * 0.22;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging) {
        isDragging = false;
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // ignore if not captured
        }
      }
    };

    const onPointerLeave = () => {
      if (!isDragging) {
        hoverOffsetX = 0;
        hoverOffsetY = 0;
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const drawLine3D = (
      a: Vec3,
      b: Vec3,
      yaw: number,
      pitch: number,
      cx: number,
      cy: number,
      fov: number,
      dist: number,
      stroke: string,
      lineWidth = 1,
      dashed = false
    ) => {
      const pa = projectPoint(rotatePoint(a, yaw, pitch), cx, cy, fov, dist);
      const pb = projectPoint(rotatePoint(b, yaw, pitch), cx, cy, fov, dist);
      ctx.save();
      ctx.beginPath();
      if (dashed) ctx.setLineDash([3, 3]);
      ctx.moveTo(pa.sx, pa.sy);
      ctx.lineTo(pb.sx, pb.sy);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.restore();
    };

    const renderFrame = () => {
      if (!prefersReduced) {
        time += 0.014;
        if (!isDragging) {
          targetYaw += 0.0022;
        }
      }

      if (transitionRef.current < 1) {
        transitionRef.current = Math.min(1, transitionRef.current + 0.045);
      }
      const easeT = 1 - Math.pow(1 - transitionRef.current, 3);

      const desiredYaw = targetYaw + hoverOffsetX;
      const desiredPitch = Math.max(-0.85, Math.min(0.95, targetPitch + hoverOffsetY));

      currentYaw += (desiredYaw - currentYaw) * 0.09;
      currentPitch += (desiredPitch - currentPitch) * 0.09;

      // Update displayed angles gently (~8Hz) to avoid excessive React re-renders
      const now = performance.now();
      if (now - lastAngleUpdate > 140) {
        lastAngleUpdate = now;
        const degYaw = Math.round((((currentYaw * 180) / Math.PI) % 360 + 360) % 360);
        const degPitch = Math.round((currentPitch * 180) / Math.PI);
        setAngles((prev) =>
          prev.yaw === degYaw && prev.pitch === degPitch ? prev : { yaw: degYaw, pitch: degPitch }
        );
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.53;
      const fov = Math.min(width, height) * 1.48;
      const dist = 4.2;

      // Subtle architectural base reference plane (Y = -0.78)
      const planeY = -0.78;
      const gridStep = 0.45;
      for (let i = -2; i <= 2; i++) {
        const offset = i * gridStep;
        drawLine3D(
          { x: -0.9, y: planeY, z: offset },
          { x: 0.9, y: planeY, z: offset },
          currentYaw,
          currentPitch,
          cx,
          cy,
          fov,
          dist,
          'rgba(23, 22, 20, 0.09)',
          1
        );
        drawLine3D(
          { x: offset, y: planeY, z: -0.9 },
          { x: offset, y: planeY, z: 0.9 },
          currentYaw,
          currentPitch,
          cx,
          cy,
          fov,
          dist,
          'rgba(23, 22, 20, 0.09)',
          1
        );
      }

      const activeMode = modeRef.current;

      if (activeMode === 'multi-agent') {
        // 5 specialized agents arranged across two orbital elevations converging on Mission Control core
        const nodeLabels = ['IMG', 'DOC', 'RSK', 'SIM', 'REC'];
        const nodes: Vec3[] = [];
        for (let i = 0; i < 5; i++) {
          const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
          const r = 0.92 * easeT + 0.25 * (1 - easeT);
          const elev = Math.sin(angle * 2 + time * 0.9) * 0.22 + (i % 2 === 0 ? 0.26 : -0.14);
          nodes.push({
            x: Math.cos(angle) * r,
            y: elev,
            z: Math.sin(angle) * r,
          });
        }

        const core: Vec3 = { x: 0, y: 0.08, z: 0 };

        // Outer constellation ring
        for (let i = 0; i < 5; i++) {
          const next = (i + 1) % 5;
          drawLine3D(
            nodes[i],
            nodes[next],
            currentYaw,
            currentPitch,
            cx,
            cy,
            fov,
            dist,
            'rgba(30, 58, 95, 0.34)',
            1
          );
          // Drop-lines to architectural base plane
          drawLine3D(
            nodes[i],
            { x: nodes[i].x, y: planeY, z: nodes[i].z },
            currentYaw,
            currentPitch,
            cx,
            cy,
            fov,
            dist,
            'rgba(23, 22, 20, 0.14)',
            1,
            true
          );
          // Signal vector to Mission Control core
          drawLine3D(
            nodes[i],
            core,
            currentYaw,
            currentPitch,
            cx,
            cy,
            fov,
            dist,
            'rgba(23, 22, 20, 0.45)',
            1.15
          );
        }

        // Animated signal packet traveling from active agent to core
        const activeAgentIdx = prefersReduced ? 0 : Math.floor((time * 0.55) % 5);
        const packetProgress = prefersReduced ? 0.5 : (time * 0.55) % 1;
        const src = nodes[activeAgentIdx];
        const packetPos: Vec3 = {
          x: src.x + (core.x - src.x) * packetProgress,
          y: src.y + (core.y - src.y) * packetProgress,
          z: src.z + (core.z - src.z) * packetProgress,
        };
        drawLine3D(
          src,
          core,
          currentYaw,
          currentPitch,
          cx,
          cy,
          fov,
          dist,
          '#B83A28',
          1.6
        );

        // Depth-sort & draw vertices + labels
        const drawables: { p: ProjectedPoint; kind: 'agent' | 'core' | 'packet'; label?: string; active?: boolean }[] =
          nodes.map((n, idx) => ({
            p: projectPoint(rotatePoint(n, currentYaw, currentPitch), cx, cy, fov, dist),
            kind: 'agent',
            label: nodeLabels[idx],
            active: idx === activeAgentIdx,
          }));
        drawables.push({
          p: projectPoint(rotatePoint(core, currentYaw, currentPitch), cx, cy, fov, dist),
          kind: 'core',
          label: 'MC',
        });
        drawables.push({
          p: projectPoint(rotatePoint(packetPos, currentYaw, currentPitch), cx, cy, fov, dist),
          kind: 'packet',
        });

        drawables.sort((a, b) => b.p.depth - a.p.depth);

        for (const item of drawables) {
          const { sx, sy } = item.p;
          if (item.kind === 'core') {
            ctx.fillStyle = '#B83A28';
            ctx.beginPath();
            ctx.arc(sx, sy, 5.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#F3EFE6';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.font = '500 9px "IBM Plex Mono", monospace';
            ctx.fillStyle = '#B83A28';
            ctx.fillText('CORE', sx + 8, sy + 3);
          } else if (item.kind === 'packet') {
            ctx.fillStyle = '#B83A28';
            ctx.fillRect(sx - 2.5, sy - 2.5, 5, 5);
          } else {
            ctx.fillStyle = item.active ? '#B83A28' : '#1E3A5F';
            ctx.beginPath();
            ctx.arc(sx, sy, item.active ? 4 : 3.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.font = '500 9px "IBM Plex Mono", monospace';
            ctx.fillStyle = item.active ? '#B83A28' : '#4E4A44';
            ctx.fillText(item.label ?? '', sx + 7, sy + 3);
          }
        }
      } else if (activeMode === 'predictive-bi') {
        // 3D Prophet Forecast Surface Manifold (cols x rows)
        const cols = 9;
        const rows = 6;
        const grid: Vec3[][] = [];

        for (let r = 0; r < rows; r++) {
          const rowPts: Vec3[] = [];
          const nz = (r / (rows - 1)) * 1.4 - 0.7;
          for (let c = 0; c < cols; c++) {
            const nx = (c / (cols - 1)) * 1.8 - 0.9;
            const trend = (nx + 0.9) * 0.28;
            const wave =
              Math.sin(nx * 3.1 + nz * 1.7 + (prefersReduced ? 0 : time * 0.85)) * 0.17;
            const anomaly = r === 1 && c === 6 ? 0.36 : 0;
            const ny = (-0.28 + trend + wave + anomaly) * easeT;
            rowPts.push({ x: nx, y: ny, z: nz });
          }
          grid.push(rowPts);
        }

        // Draw surface wireframe
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const isForecast = c >= 5;
            const stroke = isForecast ? 'rgba(184, 58, 40, 0.75)' : 'rgba(30, 58, 95, 0.58)';
            if (c < cols - 1) {
              drawLine3D(
                grid[r][c],
                grid[r][c + 1],
                currentYaw,
                currentPitch,
                cx,
                cy,
                fov,
                dist,
                stroke,
                isForecast ? 1.35 : 1.05
              );
            }
            if (r < rows - 1) {
              drawLine3D(
                grid[r][c],
                grid[r + 1][c],
                currentYaw,
                currentPitch,
                cx,
                cy,
                fov,
                dist,
                isForecast ? 'rgba(184, 58, 40, 0.35)' : 'rgba(23, 22, 20, 0.2)',
                1
              );
            }
          }
        }

        // Horizon split marker & Anomaly pin
        const anomalyPt = grid[1][6];
        drawLine3D(
          anomalyPt,
          { x: anomalyPt.x, y: planeY, z: anomalyPt.z },
          currentYaw,
          currentPitch,
          cx,
          cy,
          fov,
          dist,
          'rgba(184, 58, 40, 0.5)',
          1,
          true
        );
        const projAnomaly = projectPoint(
          rotatePoint(anomalyPt, currentYaw, currentPitch),
          cx,
          cy,
          fov,
          dist
        );
        ctx.fillStyle = '#B83A28';
        ctx.beginPath();
        ctx.arc(projAnomaly.sx, projAnomaly.sy, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '500 9px "IBM Plex Mono", monospace';
        ctx.fillText('ANOMALY', projAnomaly.sx + 7, projAnomaly.sy - 4);
      } else {
        // Contract-Validated ML APIs: Nested Pydantic Boundary Cube + Inference Octahedron Core
        const s = 0.68 * easeT + 0.25 * (1 - easeT);
        const cubeVerts: Vec3[] = [
          { x: -s, y: -s, z: -s },
          { x: s, y: -s, z: -s },
          { x: s, y: s, z: -s },
          { x: -s, y: s, z: -s },
          { x: -s, y: -s, z: s },
          { x: s, y: -s, z: s },
          { x: s, y: s, z: s },
          { x: -s, y: s, z: s },
        ];
        const cubeEdges: [number, number][] = [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ];

        for (const [a, b] of cubeEdges) {
          drawLine3D(
            cubeVerts[a],
            cubeVerts[b],
            currentYaw,
            currentPitch,
            cx,
            cy,
            fov,
            dist,
            'rgba(23, 22, 20, 0.42)',
            1.15
          );
        }

        // Validation strata horizontal plane at y = 0.22
        const strataY = 0.22 * s;
        const strata: Vec3[] = [
          { x: -s, y: strataY, z: -s },
          { x: s, y: strataY, z: -s },
          { x: s, y: strataY, z: s },
          { x: -s, y: strataY, z: s },
        ];
        for (let i = 0; i < 4; i++) {
          drawLine3D(
            strata[i],
            strata[(i + 1) % 4],
            currentYaw,
            currentPitch,
            cx,
            cy,
            fov,
            dist,
            'rgba(30, 58, 95, 0.65)',
            1.2,
            true
          );
        }

        // Counter-rotating inner Inference Octahedron
        const innerAngle = prefersReduced ? 0.35 : time * 0.7;
        const rIn = 0.38 * easeT;
        const rawOcta: Vec3[] = [
          { x: 0, y: rIn * 1.15, z: 0 },
          { x: 0, y: -rIn * 1.15, z: 0 },
          { x: rIn, y: 0, z: 0 },
          { x: -rIn, y: 0, z: 0 },
          { x: 0, y: 0, z: rIn },
          { x: 0, y: 0, z: -rIn },
        ];
        const octa = rawOcta.map((v) => rotatePoint(v, -innerAngle, 0.15));
        const octaEdges: [number, number][] = [
          [0, 2], [0, 3], [0, 4], [0, 5],
          [1, 2], [1, 3], [1, 4], [1, 5],
          [2, 4], [4, 3], [3, 5], [5, 2],
        ];
        for (const [a, b] of octaEdges) {
          drawLine3D(
            octa[a],
            octa[b],
            currentYaw,
            currentPitch,
            cx,
            cy,
            fov,
            dist,
            '#B83A28',
            1.35
          );
        }

        // Schema corner markers
        for (const idx of [0, 2, 5, 7]) {
          const pv = projectPoint(rotatePoint(cubeVerts[idx], currentYaw, currentPitch), cx, cy, fov, dist);
          ctx.fillStyle = '#1E3A5F';
          ctx.fillRect(pv.sx - 2, pv.sy - 2, 4, 4);
        }
        const topCorner = projectPoint(
          rotatePoint(cubeVerts[2], currentYaw, currentPitch),
          cx,
          cy,
          fov,
          dist
        );
        ctx.font = '500 9px "IBM Plex Mono", monospace';
        ctx.fillStyle = '#1E3A5F';
        ctx.fillText('PYDANTIC', topCorner.sx + 6, topCorner.sy - 2);
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const meta = MODE_LABELS[mode];

  return (
    <div className="spatial-stage">
      <div className="spatial-stage__bar font-mono">
        <span className="spatial-stage__code">{meta.code}</span>
        <span className="spatial-stage__coords">
          θ {String(angles.yaw).padStart(3, '0')}° · φ {angles.pitch}°
        </span>
      </div>

      <div className="spatial-stage__viewport">
        <canvas
          ref={canvasRef}
          className="spatial-stage__canvas"
          aria-label={`Interactive 3D architectural topology for ${projectLabel}. Drag to rotate.`}
        />
      </div>

      <div className="spatial-stage__foot font-mono">
        <span>{meta.caption}</span>
        <span className="spatial-stage__hint">Drag to orbit 3D</span>
      </div>
    </div>
  );
}
