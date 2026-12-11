"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
type SmokePoint = Point & { time: number; angle: number; phase: number; startsTrail: boolean };

const lifetime = 1100;
const pointLimit = 100;

function createSmokePuff() {
  const puff = document.createElement("canvas");
  puff.width = 96;
  puff.height = 64;
  const context = puff.getContext("2d");
  if (!context) return puff;

  for (const [x, y, radius, opacity] of [
    [38, 33, 25, 0.32],
    [58, 32, 27, 0.25],
    [54, 23, 18, 0.27],
    [29, 25, 16, 0.14],
  ]) {
    const mist = context.createRadialGradient(x, y, 0, x, y, radius);
    mist.addColorStop(0, `rgba(179, 205, 220, ${opacity})`);
    mist.addColorStop(0.48, `rgba(179, 205, 220, ${opacity * 0.42})`);
    mist.addColorStop(1, "rgba(179, 205, 220, 0)");
    context.fillStyle = mist;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  return puff;
}

function mountSmoke(canvas: HTMLCanvasElement, hero: HTMLElement) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const puff = createSmokePuff();
  const trail: SmokePoint[] = [];
  let target: Point | undefined;
  let cursor: Point | undefined;
  let frame = 0;
  let previousTime = 0;
  let width = 0;
  let height = 0;

  const clear = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    target = undefined;
    cursor = undefined;
    trail.length = 0;
    context.clearRect(0, 0, width, height);
  };

  const observer = new ResizeObserver(([entry]) => {
    clear();
    ({ width, height } = entry.contentRect);
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
  });
  observer.observe(canvas);

  function advanceCursor(time: number, elapsed: number) {
    if (!target) return;
    if (!cursor) {
      cursor = target;
      trail.push({ ...cursor, time, angle: 0, phase: 0, startsTrail: true });
      return;
    }

    const response = 1 - Math.exp(-elapsed / 28);
    cursor = {
      x: cursor.x + (target.x - cursor.x) * response,
      y: cursor.y + (target.y - cursor.y) * response,
    };

    const last = trail.at(-1);
    if (!last) {
      trail.push({ ...cursor, time, angle: 0, phase: 0, startsTrail: true });
      return;
    }

    const dx = cursor.x - last.x;
    const dy = cursor.y - last.y;
    const steps = Math.min(16, Math.floor(Math.hypot(dx, dy) / 5));
    const angle = Math.atan2(dy, dx);
    for (let index = 1; index <= steps; index++) {
      trail.push({
        x: last.x + dx * index / steps,
        y: last.y + dy * index / steps,
        time,
        angle,
        phase: last.phase + index * 0.29,
        startsTrail: false,
      });
    }
  }

  function shiftedPoint(point: SmokePoint, time: number, strand: number) {
    const age = (time - point.time) / lifetime;
    const wave = Math.sin(point.phase - age * 3 + strand) * (2 + age * 9) + strand * (2.5 + age * 4);
    return {
      x: point.x - Math.sin(point.angle) * wave,
      y: point.y + Math.cos(point.angle) * wave - age * 24,
    };
  }

  const draw = (time: number) => {
    frame = 0;
    advanceCursor(time, previousTime ? Math.min(time - previousTime, 40) : 16);
    previousTime = time;
    while (trail.length && (time - trail[0].time >= lifetime || trail.length > pointLimit)) trail.shift();
    context.clearRect(0, 0, width, height);
    context.lineCap = "round";
    context.strokeStyle = "#bcd3df";

    for (let index = 1; index < trail.length; index++) {
      const point = trail[index];
      const previous = trail[index - 1];
      if (point.startsTrail) continue;

      const age = (time - point.time) / lifetime;
      const opacity = (1 - age) ** 2 * Math.min(1, 0.34 + age * 5);
      if (index % 2 === 0) {
        const center = shiftedPoint(point, time, 0);
        const spread = 38 + age * 41;
        context.save();
        context.translate(center.x, center.y);
        context.rotate(point.angle + age * 0.64);
        context.globalAlpha = opacity * 0.34;
        context.drawImage(puff, -spread / 2, -spread * 0.38, spread, spread * 0.76);
        context.restore();
      }

      for (const strand of [-1, 0, 1]) {
        const start = shiftedPoint(previous, time, strand);
        const end = shiftedPoint(point, time, strand);
        context.globalAlpha = opacity * (strand === 0 ? 0.145 : 0.075);
        context.lineWidth = 0.85 + age * 1.35;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.stroke();
      }
    }
    context.globalAlpha = 1;

    const moving = target && cursor && Math.hypot(cursor.x - target.x, cursor.y - target.y) > 1;
    if (trail.length > 1 || moving) frame = requestAnimationFrame(draw);
    else {
      previousTime = 0;
      trail.length = 0;
    }
  };

  function followPointer(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;

    const bounds = canvas.getBoundingClientRect();
    const next = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    if (!frame) {
      if (cursor && target) trail.push({ ...target, time: performance.now(), angle: 0, phase: 0, startsTrail: true });
      frame = requestAnimationFrame(draw);
    }
    target = next;
  }

  function leave() {
    target = undefined;
    cursor = undefined;
  }

  function onVisibilityChange() {
    if (document.hidden) clear();
  }

  hero.addEventListener("pointermove", followPointer, { passive: true });
  hero.addEventListener("pointerleave", leave);
  document.addEventListener("visibilitychange", onVisibilityChange);
  return () => {
    observer.disconnect();
    hero.removeEventListener("pointermove", followPointer);
    hero.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    clear();
  };
}

export function HeroSmoke() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest<HTMLElement>(".hero");
    if (!canvas || !hero) return;

    const pointer = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let unmount: (() => void) | undefined;
    const update = () => {
      unmount?.();
      unmount = pointer.matches ? mountSmoke(canvas, hero) : undefined;
    };

    update();
    pointer.addEventListener("change", update);
    return () => {
      unmount?.();
      pointer.removeEventListener("change", update);
    };
  }, []);

  return <canvas ref={ref} className="hero-smoke" aria-hidden="true" />;
}
