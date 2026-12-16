"use client";
import { useEffect, useRef } from "react";

export function Fx() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, mx = -999, my = -999;
    type P = [number, number];
    let traces: { p: P[]; t: number; v: number }[] = [];
    const size = () => {
      w = c.width = innerWidth; h = c.height = innerHeight;
      traces = Array.from({ length: Math.min(34, Math.round(w / 40)) }, () => {
        const x = Math.random() * w, y = Math.random() * h;
        const a = 60 + Math.random() * 160, b = 30 + Math.random() * 90, s = Math.random() < .5 ? -1 : 1;
        return { p: [[x, y], [x + a, y], [x + a + b, y + b * s], [x + a + b + a / 2, y + b * s]] as P[], t: Math.random() * 3, v: .006 + Math.random() * .012 };
      });
      draw();
    };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      for (const tr of traces) {
        const near = Math.max(0, 1 - Math.hypot(tr.p[1][0] - mx, tr.p[1][1] - my) / 240);
        g.strokeStyle = `rgba(139,123,255,${.13 + near * .6})`; g.lineWidth = 1;
        g.beginPath(); tr.p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
        for (const [x, y] of [tr.p[0], tr.p[3]]) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.stroke(); }
        if (!still) tr.t = (tr.t + tr.v * (1 + near * 3)) % 3;
        const i = Math.floor(tr.t), f = tr.t - i, [a, b] = [tr.p[i], tr.p[i + 1]];
        g.fillStyle = "#5ef2d6"; g.shadowColor = "#5ef2d6"; g.shadowBlur = 12;
        g.beginPath(); g.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 2 + near * 2, 0, 7); g.fill();
        g.shadowBlur = 0;
      }
    };
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    const cards = ".project-card,.lab-card,.category-card,.proof-card,.achievement-item";
    let last: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      const el = (e.target as Element).closest<HTMLElement>(cards);
      if (last && last !== el) last.style.transform = "";
      last = el;
      if (!el || still || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect(), x = (mx - r.left) / r.width, y = (my - r.top) / r.height;
      el.style.setProperty("--x", `${x * 100}%`); el.style.setProperty("--y", `${y * 100}%`);
      el.style.transform = `perspective(900px) rotateX(${(.5 - y) * 6}deg) rotateY(${(x - .5) * 6}deg)`;
    };
    size(); if (!still) loop();
    addEventListener("resize", size); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <><canvas ref={ref} className="fx-canvas" aria-hidden="true" /><div className="fx-progress" aria-hidden="true" /></>;
}
