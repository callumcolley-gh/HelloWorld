"use client";

import { useEffect, useRef, useState } from "react";

type FruitKind = {
  type: string;
  fill: string;
  inner: string;
  leaf: string;
  vwRadius: number;
};

type Fruit = FruitKind & {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rotation: number;
  vRot: number;
  sliced: boolean;
};

type Half = {
  type: string;
  fill: string;
  inner: string;
  leaf: string;
  radius: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vRot: number;
  side: "left" | "right";
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
};

type Trail = { x: number; y: number; t: number };

type FruitSliceProps = {
  onScore?: (score: number) => void;
};

const FRUIT: FruitKind[] = [
  { type: "apple", fill: "#d94a3d", inner: "#f2c9a0", leaf: "#3d7a4a", vwRadius: 2.4 },
  { type: "orange", fill: "#f06b3f", inner: "#ffd19a", leaf: "#4a8f58", vwRadius: 2.5 },
  { type: "lemon", fill: "#e8b931", inner: "#fff3b0", leaf: "#5a8f3c", vwRadius: 2.3 },
  { type: "lime", fill: "#7bbf5e", inner: "#e8f5c8", leaf: "#2f6a3c", vwRadius: 2.2 },
  { type: "peach", fill: "#f4a27a", inner: "#ffe0c2", leaf: "#3d7a4a", vwRadius: 2.4 },
  { type: "plum", fill: "#c45c7a", inner: "#f3c4d2", leaf: "#3d7a4a", vwRadius: 2.1 },
];

const FALLBACK_FRUIT = FRUIT[0];

const TRAIL_MS = 220;

function distToSegment(
  point: { x: number; y: number },
  a: { x: number; y: number },
  b: { x: number; y: number },
) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(point.x - a.x, point.y - a.y);
  let t = ((point.x - a.x) * dx + (point.y - a.y) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}

function pickFruit() {
  return FRUIT[Math.floor(Math.random() * FRUIT.length)] ?? FALLBACK_FRUIT;
}

function drawFruitBody(
  ctx: CanvasRenderingContext2D,
  fruit: { fill: string; inner: string; leaf: string; radius: number; type: string },
) {
  const r = fruit.radius;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = fruit.fill;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(-r * 0.28, -r * 0.3, r * 0.28, r * 0.18, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(r * 0.12, -r * 0.98, r * 0.22, r * 0.12, 0.45, 0, Math.PI * 2);
  ctx.fillStyle = fruit.leaf;
  ctx.fill();

  ctx.strokeStyle = "rgba(0,0,0,0.12)";
  ctx.lineWidth = Math.max(1, r * 0.06);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fillStyle = fruit.inner;
  ctx.globalAlpha = 0.35;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function startGame(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  host: HTMLElement,
  onScore: (score: number) => void,
) {
  let width = 0;
  let height = 0;
  let frame = 0;
  let running = true;
  let visible = true;
  let pageVisible = !document.hidden;
  let spawnCounter = 0;
  let score = 0;
  const fruits: Fruit[] = [];
  const halves: Half[] = [];
  const particles: Particle[] = [];
  const trail: Trail[] = [];

  function resize() {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function fruitRadius(kind: FruitKind) {
    const vw = window.innerWidth || width;
    const scale = vw < 768 ? 3.8 * kind.vwRadius : kind.vwRadius;
    return (scale / 100) * vw;
  }

  function spawn() {
    const kind = pickFruit();
    const radius = fruitRadius(kind);
    fruits.push({
      ...kind,
      id: Math.random(),
      radius,
      x: 0.15 * width + 0.7 * width * Math.random(),
      y: height + 0.5 * radius,
      vx: 0.004 * width * (Math.random() - 0.5),
      vy: -(0.018 * height + 0.008 * height * Math.random()),
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.12,
      sliced: false,
    });
  }

  function sliceFruit(fruit: Fruit) {
    fruit.sliced = true;
    score += 1;
    onScore(score);

    halves.push(
      {
        type: fruit.type,
        fill: fruit.fill,
        inner: fruit.inner,
        leaf: fruit.leaf,
        radius: fruit.radius,
        x: fruit.x - 6,
        y: fruit.y,
        vx: fruit.vx - 4.2,
        vy: fruit.vy - 2.2,
        rotation: fruit.rotation,
        vRot: -0.22,
        side: "left",
      },
      {
        type: fruit.type,
        fill: fruit.fill,
        inner: fruit.inner,
        leaf: fruit.leaf,
        radius: fruit.radius,
        x: fruit.x + 6,
        y: fruit.y,
        vx: fruit.vx + 4.2,
        vy: fruit.vy - 2.2,
        rotation: fruit.rotation,
        vRot: 0.22,
        side: "right",
      },
    );

    for (let i = 0; i < 14; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + 7 * Math.random();
      particles.push({
        x: fruit.x,
        y: fruit.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + 5 * Math.random(),
        color: fruit.fill,
        life: 1,
      });
    }
  }

  function tick() {
    if (!running) return;
    if (!visible || !pageVisible) {
      frame = requestAnimationFrame(tick);
      return;
    }

    spawnCounter += 1;
    if (spawnCounter % 50 === 0) {
      const count = Math.random() < 0.4 ? 2 : 1;
      for (let i = 0; i < count; i += 1) spawn();
    }

    ctx.clearRect(0, 0, width, height);

    const last = trail.at(-1);
    const prev = trail.at(-2);
    if (last && prev && Math.hypot(last.x - prev.x, last.y - prev.y) > 3) {
      for (const fruit of fruits) {
        if (!fruit.sliced && distToSegment(fruit, last, prev) < fruit.radius + 14) {
          sliceFruit(fruit);
        }
      }
    }

    for (let i = fruits.length - 1; i >= 0; i -= 1) {
      const fruit = fruits[i];
      if (!fruit || fruit.sliced || fruit.y > height + 60) {
        fruits.splice(i, 1);
        continue;
      }
      fruit.x += fruit.vx;
      fruit.y += fruit.vy;
      fruit.vy += 0.28;
      fruit.rotation += fruit.vRot;
      ctx.save();
      ctx.translate(fruit.x, fruit.y);
      ctx.rotate(fruit.rotation);
      drawFruitBody(ctx, fruit);
      ctx.restore();
    }

    for (let i = halves.length - 1; i >= 0; i -= 1) {
      const half = halves[i];
      if (!half || half.y > height + 60) {
        halves.splice(i, 1);
        continue;
      }
      half.x += half.vx;
      half.y += half.vy;
      half.vy += 0.35;
      half.rotation += half.vRot;
      ctx.save();
      ctx.translate(half.x, half.y);
      ctx.rotate(half.rotation);
      ctx.beginPath();
      if (half.side === "left") ctx.arc(0, 0, half.radius, 0.5 * Math.PI, 1.5 * Math.PI);
      else ctx.arc(0, 0, half.radius, 1.5 * Math.PI, 0.5 * Math.PI);
      ctx.closePath();
      ctx.clip();
      drawFruitBody(ctx, half);
      ctx.restore();
    }

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      if (!p || p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.18;
      p.life -= 0.035;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.1, p.size * p.life), 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    const now = Date.now();
    for (let i = trail.length - 1; i >= 0; i -= 1) {
      const point = trail[i];
      if (!point || now - point.t >= TRAIL_MS) trail.splice(i, 1);
    }

    if (trail.length >= 3) {
      const left: { x: number; y: number }[] = [];
      const right: { x: number; y: number }[] = [];
      for (let i = 0; i < trail.length - 1; i += 1) {
        const a = trail[i];
        const b = trail[i + 1];
        if (!a || !b) continue;
        const age = Math.max(0, 1 - (now - a.t) / TRAIL_MS);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        if (len === 0) continue;
        const nx = -dy / len;
        const ny = dx / len;
        const w = Math.min(16, 0.75 * len) * Math.sin((i / (trail.length - 1)) * Math.PI) * age;
        left.push({ x: a.x + nx * w, y: a.y + ny * w });
        right.push({ x: a.x - nx * w, y: a.y - ny * w });
      }
      if (left[0] && right.length > 1) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(left[0].x, left[0].y);
        for (const p of left.slice(1)) ctx.lineTo(p.x, p.y);
        for (let i = right.length - 1; i >= 0; i -= 1) {
          const p = right[i];
          if (p) ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.fillStyle = "#f06b3f";
        ctx.shadowColor = "#f06b3f";
        ctx.shadowBlur = 18;
        ctx.fill();
        ctx.fillStyle = "#f2f1ee";
        ctx.shadowColor = "#f2f1ee";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }
    }

    frame = requestAnimationFrame(tick);
  }

  function addTrail(clientX: number, clientY: number) {
    const rect = host.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (y < 0 || y > rect.height || x < 0 || x > rect.width) return;

    const last = trail.at(-1);
    if (last && Math.hypot(x - last.x, y - last.y) > 7 && Math.random() < 0.5) {
      particles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        size: 2 + 3 * Math.random(),
        color: "#f06b3f",
        life: 0.7,
      });
    }
    trail.push({ x, y, t: Date.now() });
  }

  function onPointerMove(event: PointerEvent) {
    addTrail(event.clientX, event.clientY);
  }

  resize();
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("resize", resize);
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    },
    { threshold: 0 },
  );
  observer.observe(host);
  const onVisibility = () => {
    pageVisible = !document.hidden;
  };
  document.addEventListener("visibilitychange", onVisibility);
  frame = requestAnimationFrame(tick);

  return () => {
    running = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("resize", resize);
  };
}

/**
 * Hover/touch-move fruit slicer. No click-and-hold — the pointer is the blade.
 */
export function FruitSlice({ onScore }: FruitSliceProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onScoreRef = useRef(onScore);
  const [score, setScore] = useState(0);

  useEffect(() => {
    onScoreRef.current = onScore;
  }, [onScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    return startGame(canvas, ctx, host, (next) => {
      setScore(next);
      onScoreRef.current?.(next);
    });
  }, []);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 z-[1] min-h-[360px] overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-10 h-full w-full cursor-crosshair touch-none"
      />
      {onScore ? null : (
        <p className="pointer-events-none absolute top-4 right-4 z-20 text-sm text-muted">
          Score {score}
        </p>
      )}
    </div>
  );
}
