"use client";

import { useEffect, useRef } from "react";
import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineDashedMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  EdgesGeometry,
} from "three";

export interface ProjectedAnchor {
  /** 0..1 relative to canvas width */
  x: number;
  /** 0..1 relative to canvas height */
  y: number;
}

interface VectorSpaceSceneProps {
  dimension: number;
  /** Accent colors for active providers (in order). */
  providerAccents: string[];
  /** Total provider slots (extra slots render as empty placeholders). */
  slots: number;
  reducedMotion: boolean;
  onAnchorsProjected?: (anchors: ProjectedAnchor[]) => void;
}

/* ------------------------------------------------------------------ */
/* Layout helpers                                                      */
/* ------------------------------------------------------------------ */

const MAX_POINTS = 2400;
const INK = new Color("#141C2E");
const INK_SOFT = new Color("#8A93A6");

function pointsForDimension(dim: number) {
  return Math.min(MAX_POINTS, Math.round(dim * 0.72));
}

function shellsForDimension(dim: number) {
  if (dim <= 768) return 2;
  if (dim <= 1536) return 3;
  if (dim <= 2048) return 4;
  return 5;
}

/** Deterministic PRNG so layouts are stable between renders. */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Layout {
  count: number;
  positions: Float32Array; // MAX_POINTS * 3, unused points collapse to core
  colors: Float32Array; // MAX_POINTS * 3
  lineIndex: Uint32Array;
}

function buildLayout(dim: number): Layout {
  const count = pointsForDimension(dim);
  const shells = shellsForDimension(dim);
  const positions = new Float32Array(MAX_POINTS * 3);
  const colors = new Float32Array(MAX_POINTS * 3);
  const rand = mulberry32(dim);

  const minR = 0.75;
  const maxR = 2.05;
  const radii = Array.from({ length: shells }, (_, s) => minR + ((maxR - minR) * s) / (shells - 1));
  const weightSum = radii.reduce((acc, r) => acc + r * r, 0);
  const perShell = radii.map((r) => Math.max(24, Math.round((count * r * r) / weightSum)));
  // Fix rounding so totals equal count
  const diff = count - perShell.reduce((a, b) => a + b, 0);
  perShell[perShell.length - 1] += diff;

  const golden = Math.PI * (3 - Math.sqrt(5));
  const lines: number[] = [];
  const tmp = new Color();
  let idx = 0;

  radii.forEach((radius, s) => {
    const n = perShell[s];
    const start = idx;
    const shellT = s / (shells - 1);
    for (let i = 0; i < n && idx < count; i++, idx++) {
      const y = 1 - (i / Math.max(1, n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const jitter = 1 + (rand() - 0.5) * 0.06;
      positions[idx * 3] = Math.cos(theta) * r * radius * jitter;
      positions[idx * 3 + 1] = y * radius * jitter;
      positions[idx * 3 + 2] = Math.sin(theta) * r * radius * jitter;

      tmp.copy(INK_SOFT).lerp(INK, 0.35 + shellT * 0.65);
      colors[idx * 3] = tmp.r;
      colors[idx * 3 + 1] = tmp.g;
      colors[idx * 3 + 2] = tmp.b;

      // Sparse spiral connections give each shell a fine lattice structure.
      if (i > 0 && i % 2 === 0) lines.push(idx - 1, idx);
      const stride = Math.round(Math.sqrt(n) * 1.6);
      if (i >= stride && i % 5 === 0) lines.push(idx - stride, idx);
    }
    // Radial spokes from the inner shell to the next shell
    if (s > 0) {
      const prevStart = start - perShell[s - 1];
      for (let k = 0; k < 10; k++) {
        const a = prevStart + Math.floor((perShell[s - 1] * k) / 10);
        const b = start + Math.floor((n * k) / 10);
        if (b < count) lines.push(a, b);
      }
    }
  });

  // Unused points collapse into the core (hidden behind it).
  for (let i = count; i < MAX_POINTS; i++) {
    colors[i * 3] = INK.r;
    colors[i * 3 + 1] = INK.g;
    colors[i * 3 + 2] = INK.b;
  }

  return { count, positions, colors, lineIndex: new Uint32Array(lines) };
}

function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.55, "rgba(255,255,255,1)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const FLOW_PER_PROVIDER = 7;

export default function VectorSpaceScene({
  dimension,
  providerAccents,
  slots,
  reducedMotion,
  onAnchorsProjected,
}: VectorSpaceSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<{
    setDimension: (dim: number) => void;
    setReducedMotion: (v: boolean) => void;
  } | null>(null);
  const onAnchorsRef = useRef(onAnchorsProjected);
  useEffect(() => {
    onAnchorsRef.current = onAnchorsProjected;
  }, [onAnchorsProjected]);
  const initialDim = useRef(dimension);
  const initialReduced = useRef(reducedMotion);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    /* ---------- Renderer / camera ---------- */
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    /* ---------- Vector cloud ---------- */
    const cloud = new Group();
    scene.add(cloud);

    let layout = buildLayout(initialDim.current);
    const current = new Float32Array(layout.positions);
    const target = new Float32Array(layout.positions);

    const posAttr = new BufferAttribute(current, 3);
    const colAttr = new BufferAttribute(new Float32Array(layout.colors), 3);

    const pointsGeo = new BufferGeometry();
    pointsGeo.setAttribute("position", posAttr);
    pointsGeo.setAttribute("color", colAttr);
    pointsGeo.setDrawRange(0, layout.count);

    const dotTex = makeDotTexture();
    const pointsMat = new PointsMaterial({
      size: 0.075,
      map: dotTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      sizeAttenuation: true,
      alphaTest: 0.05,
    });
    const points = new Points(pointsGeo, pointsMat);
    cloud.add(points);

    const linesGeo = new BufferGeometry();
    linesGeo.setAttribute("position", posAttr);
    linesGeo.setIndex(new BufferAttribute(layout.lineIndex, 1));
    const linesMat = new LineBasicMaterial({ color: INK, transparent: true, opacity: 0.09, depthWrite: false });
    const lattice = new LineSegments(linesGeo, linesMat);
    cloud.add(lattice);

    // Outer boundary shell hint
    const boundaryGeo = new EdgesGeometry(new IcosahedronGeometry(2.35, 1));
    const boundaryMat = new LineBasicMaterial({ color: INK, transparent: true, opacity: 0.06 });
    const boundary = new LineSegments(boundaryGeo, boundaryMat);
    cloud.add(boundary);

    /* ---------- Core ---------- */
    const coreGeo = new IcosahedronGeometry(0.34, 0);
    const coreMat = new MeshBasicMaterial({ color: INK });
    const core = new Mesh(coreGeo, coreMat);
    const coreEdgesGeo = new EdgesGeometry(new IcosahedronGeometry(0.5, 0));
    const coreEdgesMat = new LineBasicMaterial({ color: INK, transparent: true, opacity: 0.35 });
    const coreEdges = new LineSegments(coreEdgesGeo, coreEdgesMat);
    scene.add(core, coreEdges);

    /* ---------- Providers ---------- */
    const providerGroup = new Group();
    scene.add(providerGroup);
    const ringRadius = 3.55;
    const anchorPositions: Vector3[] = [];
    const curves: QuadraticBezierCurve3[] = [];
    const disposables: { dispose: () => void }[] = [];

    for (let i = 0; i < slots; i++) {
      // Distribute around the ring, starting top-left, slight depth variation
      const angle = Math.PI * 0.78 - (i / slots) * Math.PI * 2;
      const pos = new Vector3(Math.cos(angle) * ringRadius, Math.sin(angle) * ringRadius * 0.86, (i % 2 === 0 ? 0.4 : -0.4));
      anchorPositions.push(pos);
      const active = i < providerAccents.length;
      const color = new Color(active ? providerAccents[i] : "#B8BEC9");

      if (active) {
        const nodeGeo = new SphereGeometry(0.11, 20, 20);
        const nodeMat = new MeshBasicMaterial({ color });
        const node = new Mesh(nodeGeo, nodeMat);
        node.position.copy(pos);
        providerGroup.add(node);
        disposables.push(nodeGeo, nodeMat);

        const ctrl = pos.clone().multiplyScalar(0.45).add(new Vector3(0, 0, 1.4 * (i % 2 === 0 ? 1 : -1)));
        const curve = new QuadraticBezierCurve3(pos.clone(), ctrl, new Vector3(0, 0, 0));
        curves.push(curve);
        const curveGeo = new BufferGeometry().setFromPoints(curve.getPoints(48));
        const curveMat = new LineBasicMaterial({ color, transparent: true, opacity: 0.32 });
        providerGroup.add(new Line(curveGeo, curveMat));
        disposables.push(curveGeo, curveMat);
      } else {
        // Empty future slot: dashed ring
        const ringPts: Vector3[] = [];
        for (let k = 0; k <= 40; k++) {
          const a = (k / 40) * Math.PI * 2;
          ringPts.push(new Vector3(pos.x + Math.cos(a) * 0.14, pos.y + Math.sin(a) * 0.14, pos.z));
        }
        const ringGeo = new BufferGeometry().setFromPoints(ringPts);
        const ringMat = new LineDashedMaterial({ color, dashSize: 0.04, gapSize: 0.035, transparent: true, opacity: 0.8 });
        const ring = new Line(ringGeo, ringMat);
        ring.computeLineDistances();
        providerGroup.add(ring);
        disposables.push(ringGeo, ringMat);
      }
    }

    // Data packets flowing from providers into the core
    const flowCount = curves.length * FLOW_PER_PROVIDER;
    const flowPos = new Float32Array(flowCount * 3);
    const flowCol = new Float32Array(flowCount * 3);
    const flowT = new Float32Array(flowCount);
    const flowSpeed = new Float32Array(flowCount);
    const flowRand = mulberry32(42);
    for (let c = 0; c < curves.length; c++) {
      const col = new Color(providerAccents[c]);
      for (let k = 0; k < FLOW_PER_PROVIDER; k++) {
        const i = c * FLOW_PER_PROVIDER + k;
        flowT[i] = k / FLOW_PER_PROVIDER + flowRand() * 0.05;
        flowSpeed[i] = 0.09 + flowRand() * 0.05;
        flowCol[i * 3] = col.r;
        flowCol[i * 3 + 1] = col.g;
        flowCol[i * 3 + 2] = col.b;
      }
    }
    const flowGeo = new BufferGeometry();
    const flowAttr = new BufferAttribute(flowPos, 3);
    flowGeo.setAttribute("position", flowAttr);
    flowGeo.setAttribute("color", new BufferAttribute(flowCol, 3));
    const flowMat = new PointsMaterial({
      size: 0.12,
      map: dotTex,
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      alphaTest: 0.05,
    });
    const flow = new Points(flowGeo, flowMat);
    providerGroup.add(flow);

    const tmpV = new Vector3();
    function updateFlow() {
      for (let c = 0; c < curves.length; c++) {
        for (let k = 0; k < FLOW_PER_PROVIDER; k++) {
          const i = c * FLOW_PER_PROVIDER + k;
          curves[c].getPoint(flowT[i] % 1, tmpV);
          flowPos[i * 3] = tmpV.x;
          flowPos[i * 3 + 1] = tmpV.y;
          flowPos[i * 3 + 2] = tmpV.z;
        }
      }
      flowAttr.needsUpdate = true;
    }
    updateFlow();

    /* ---------- Sizing ---------- */
    function projectAnchors() {
      const cb = onAnchorsRef.current;
      if (!cb) return;
      camera.updateMatrixWorld();
      cb(
        anchorPositions.map((p) => {
          tmpV.copy(p).project(camera);
          return { x: (tmpV.x + 1) / 2, y: (1 - tmpV.y) / 2 };
        })
      );
    }

    function resize() {
      const w = container!.clientWidth;
      const h = container!.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Keep the whole composition in frame on narrow viewports
      camera.position.z = w / h < 1 ? 10.5 / Math.max(0.62, w / h) : 10.5;
      camera.updateProjectionMatrix();
      projectAnchors();
      renderOnce();
    }

    /* ---------- Animation ---------- */
    let reduced = initialReduced.current;
    let running = false;
    let inView = true;
    let raf = 0;
    let last = performance.now();
    let transitioning = false;
    let pendingDrawCount = layout.count;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    function renderOnce() {
      renderer.render(scene, camera);
    }

    function stepTransition(alpha: number) {
      let maxDelta = 0;
      for (let i = 0; i < current.length; i++) {
        const d = target[i] - current[i];
        current[i] += d * alpha;
        const ad = Math.abs(d);
        if (ad > maxDelta) maxDelta = ad;
      }
      posAttr.needsUpdate = true;
      if (maxDelta < 0.002) {
        current.set(target);
        posAttr.needsUpdate = true;
        transitioning = false;
        pointsGeo.setDrawRange(0, pendingDrawCount);
      }
    }

    function frame(now: number) {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!reduced) {
        cloud.rotation.y += dt * 0.12;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        cloud.rotation.x = 0.18 + pointer.y * 0.18;
        scene.rotation.y = pointer.x * 0.12;
        core.rotation.y -= dt * 0.35;
        core.rotation.x += dt * 0.2;
        coreEdges.rotation.y += dt * 0.25;
        for (let i = 0; i < flowT.length; i++) flowT[i] += dt * flowSpeed[i];
        updateFlow();
      }

      if (transitioning) stepTransition(reduced ? 1 : 1 - Math.pow(0.0015, dt));

      renderOnce();
      if (running) raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running || reduced || !inView || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function setDimension(dim: number) {
      const prevCount = layout.count;
      layout = buildLayout(dim);
      target.set(layout.positions);
      colAttr.array.set(layout.colors);
      colAttr.needsUpdate = true;
      linesGeo.setIndex(new BufferAttribute(layout.lineIndex, 1));
      // New points emerge from the core; removed points collapse into it.
      if (layout.count > prevCount) {
        for (let i = prevCount; i < layout.count; i++) {
          current[i * 3] = 0;
          current[i * 3 + 1] = 0;
          current[i * 3 + 2] = 0;
        }
      }
      pointsGeo.setDrawRange(0, Math.max(prevCount, layout.count));
      pendingDrawCount = layout.count;
      transitioning = true;
      if (reduced) {
        stepTransition(1);
        renderOnce();
      } else {
        start();
      }
    }

    function setReducedMotion(v: boolean) {
      reduced = v;
      if (v) {
        stop();
        if (transitioning) stepTransition(1);
        renderOnce();
      } else {
        start();
      }
    }

    apiRef.current = { setDimension, setReducedMotion };

    // Static pose for reduced motion
    cloud.rotation.set(0.18, 0.6, 0);

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView) start();
        else stop();
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(container);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    start();
    renderOnce();

    return () => {
      stop();
      apiRef.current = null;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      [
        pointsGeo, pointsMat, linesGeo, linesMat, boundaryGeo, boundaryMat,
        coreGeo, coreMat, coreEdgesGeo, coreEdgesMat, flowGeo, flowMat,
        dotTex, ...disposables,
      ].forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
    // Scene is built once; dimension/motion changes go through apiRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slots, providerAccents.join(",")]);

  useEffect(() => {
    apiRef.current?.setDimension(dimension);
  }, [dimension]);

  useEffect(() => {
    apiRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />;
}
