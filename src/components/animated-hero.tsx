import React, { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, ArrowDown } from "lucide-react";
import styles from "./animated-hero.module.css";
import { Logo } from "./logo";

const PALETTE = ["#a78bfa","#67e8f9","#fbbf24","#5eead4","#fb7185","#c4b5fd","#93c5fd","#fdba74","#86efac"];

const ICONS: Record<string, { label: string; d: string[] }> = {
  saas: { label: "Technology", d: ["M9 6.5 3.5 12 9 17.5","M15 6.5 20.5 12 15 17.5"] },
  fintech: { label: "Fintech", d: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z","M9 8.5h6","M9 11.5h6","M14 8.5c0 3-2.4 3-5 3l4.6 5"] },
  retail: { label: "Retail & D2C", d: ["M5.5 8h13l-1.2 11.5H6.7z","M9 8V6.4a3 3 0 0 1 6 0V8"] },
  health: { label: "Healthcare", d: ["M6 3v4.5a4 4 0 0 0 8 0V3","M10 11.5V15a4.5 4.5 0 0 0 9 0v-1.6","M19 10.2a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z"] },
  edu: { label: "Education", d: ["M2.5 9 12 5.2 21.5 9 12 12.8z","M6.4 10.7v4.8c0 1.2 2.9 2.6 5.6 2.6s5.6-1.4 5.6-2.6v-4.8"] },
  agri: { label: "AgriTech", d: ["M12 20.5V12.5","M12 12.5c0-3.4-2.8-6.2-6.2-6.2 0 3.4 2.8 6.2 6.2 6.2z","M12 12.5c0-3.4 2.8-6.2 6.2-6.2 0 3.4-2.8 6.2-6.2 6.2z"] },
  travel: { label: "Travel", d: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z","M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"] },
  food: { label: "Food & Bev", d: ["M8 3v6a1.6 1.6 0 0 0 3.2 0V3","M9.6 9.6V21","M16.6 3c1.8 1.8 2.2 5 1.2 8.2h-3.2z","M17 11.2V21"] },
  logistics: { label: "Logistics", d: ["M2.5 6.5h10.5v9.5H2.5z","M13 10h4.2l3.3 3.3V16H13z","M7 19.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z","M17.4 19.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z"] },
  manufacturing: { label: "Manufacturing", d: ["M3 20V10l5 3V10l5 3V9l5.5 3.2V20z","M3 20h18"] },
  proptech: { label: "Real Estate", d: ["M6 21V4h8.5v17","M14.5 9.5H19V21","M9 8h3M9 12h3M9 16h3"] },
  media: { label: "Media", d: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z","M10.2 8.4 16 12l-5.8 3.6z"] },
  creative: { label: "Creative", d: ["M12 3a9 9 0 0 0 0 18c1.4 0 1.9-1 1.4-2.1-.5-1.3.4-2.3 1.8-2.3H18a3 3 0 0 0 3-3C21 7.2 17 3 12 3z","M7.6 9.6h.01","M11 7.4h.01","M7 13.8h.01"] },
  fashion: { label: "Fashion", d: ["M12 6.6a2.1 2.1 0 1 1 2.1-2.1","M12 6.6 3.6 14.6c-.9.9-.3 2.1.9 2.1h15c1.2 0 1.8-1.2.9-2.1L12 6.6z"] },
  green: { label: "Sustainability", d: ["M20.2 3.8C10 3.8 4 9.8 4 20c10.2 0 16.2-6 16.2-16.2z","M4.8 19.4C8.6 15.4 12.4 12.8 18 10"] },
  craft: { label: "Handicrafts", d: ["M9 3.5h6","M9.5 3.5c0 2.5-3.5 3.6-3.5 8 0 4.5 2.7 7 6 7s6-2.5 6-7c0-4.4-3.5-5.5-3.5-8"] }
};

const SVGNS = "http://www.w3.org/2000/svg";
function el(tag: string, attrs: Record<string, string | number>) {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) n.setAttribute(k, String(attrs[k]));
  return n;
}

function mulberry(seed: number) {
  let a = seed;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

class AnimationEngine {
  rootRef: HTMLElement;
  canvasRef: HTMLCanvasElement;
  backRef: SVGSVGElement;
  frontRef: SVGSVGElement;
  sunRef: HTMLElement;
  plexusRef: SVGSVGElement;
  plexusOuterRef: SVGSVGElement;
  
  reduced: boolean;
  t: number;
  intro: number;
  spawnTimer: number;
  arrivals: any[];
  lines: any[];
  dashed: any[];
  
  rings: any[];
  nodes: any[];
  iconNodes: any[];
  specks: any[];
  stars: any[];
  slots: any[];
  
  w: number = 0;
  h: number = 0;
  cx: number = 0;
  cy: number = 0;
  bandBottom: number = 0;
  sunR: number = 0;
  R: number = 0;
  ryF: number = 0;
  
  ctx: CanvasRenderingContext2D | null = null;
  gOrbits: SVGGElement | null = null;
  gMesh: SVGGElement | null = null;
  gBack: SVGGElement | null = null;
  gFront: SVGGElement | null = null;
  ringEls: SVGEllipseElement[] = [];
  
  hovered: any = null;
  auto: any = null;
  lastAuto: any = null;
  autoTimer: number | null = null;
  autoHold: number = 0;
  last: number = 0;
  dtSmooth: number | null = null;
  raf: number = 0;
  ro: ResizeObserver | null = null;
  
  constructor(refs: any) {
    this.rootRef = refs.rootRef;
    this.canvasRef = refs.canvasRef;
    this.backRef = refs.backRef;
    this.frontRef = refs.frontRef;
    this.sunRef = refs.sunRef;
    this.plexusRef = refs.plexusRef;
    this.plexusOuterRef = refs.plexusOuterRef;

    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.t = 0;
    this.intro = this.reduced ? 99 : 0;
    this.spawnTimer = 11;
    this.arrivals = [];
    this.lines = [];
    this.dashed = [];
    this.rings = [];
    this.nodes = [];
    this.iconNodes = [];
    this.specks = [];
    this.stars = [];
    this.slots = [];
  }

  init() {
    this.buildModel();
    this.buildDom();
    this.buildPlexus();
    this.ro = new ResizeObserver(() => this.layout());
    this.ro.observe(this.rootRef);
    this.layout();
    this.last = performance.now();
    if (this.reduced) { this.step(this.last); }
    else this.raf = requestAnimationFrame(this.loop);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    if (this.ro) this.ro.disconnect();
  }

  buildModel() {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
    const rnd = mulberry(20260823);
    this.rings = [
      { f: 0.40, w: 0.085 },
      { f: 0.60, w: 0.085 },
      { f: 0.78, w: 0.085 },
      { f: 0.96, w: 0.085 }
    ];
    const iconKeys = Object.keys(ICONS);
    this.nodes = [];
    const counts = [7, 9, 11, 13];
    const quota = [4, 4, 4, 4];
    let iconIdx = 0;
    counts.forEach((c, ring) => {
      const iconSlots = new Set();
      for (let j = 0; j < quota[ring]; j++) iconSlots.add(Math.round((j + 0.5) * c / quota[ring]) % c);
      for (let i = 0; i < c; i++) {
        const carriesIcon = iconIdx < iconKeys.length && iconSlots.has(i);
        const icon = carriesIcon ? iconKeys[iconIdx++] : null;
        const base = icon ? 8.2 + rnd() * 1.1 : 2.0 + Math.pow(rnd(), 1.7) * 3.8;
        const appear = 0.6 + ring * 0.25 + (i / c) * 0.6 + rnd() * 0.15;
        this.nodes.push({
          ring,
          a: (i / c) * Math.PI * 2 + ring * (Math.PI / 3) + (rnd() - 0.5) * 0.16,
          r: base,
          color: icon ? "#e9d5ff" : PALETTE[Math.floor(rnd() * PALETTE.length)],
          icon, appear,
          jitter: rnd() * Math.PI * 2,
          seed: rnd()
        });
      }
    });
    
    const iconNodes = this.nodes.filter(n => n.icon);
    iconNodes.forEach((n, idx) => {
      n.a = ((idx * 5) % iconNodes.length) / iconNodes.length * Math.PI * 2 + 0.17;
    });
    this.iconNodes = iconNodes;
    
    const companions: any[] = [];
    iconNodes.forEach(host => {
      const k = 2 + Math.round(rnd());
      host.companions = [];
      for (let j = 0; j < k; j++) {
        const dir = j % 2 === 0 ? 1 : -1;
        const rel = dir * (0.07 + rnd() * 0.1);
        const comp = {
          ring: host.ring,
          a: host.a + rel, rel,
          r: 1.6 + rnd() * 1.6,
          color: PALETTE[Math.floor(rnd() * PALETTE.length)],
          icon: null, tiny: true,
          appear: host.appear + 0.12 + j * 0.08,
          jitter: rnd() * Math.PI * 2,
          seed: rnd()
        };
        host.companions.push(comp);
        companions.push(comp);
      }
    });
    this.nodes.push(...companions);
    
    const speckCount = isMobile ? 28 : 48;
    for (let i = 0; i < speckCount; i++) {
      this.specks.push({ f: 1.05 + rnd() * 0.9, a: (i / speckCount) * Math.PI * 2 + (rnd() - 0.5) * 0.4, r: 0.6 + rnd() * 1.2, o: 0.06 + rnd() * 0.24, w: 0.012 + rnd() * 0.03 });
    }
    const starCount = isMobile ? 55 : 95;
    for (let i = 0; i < starCount; i++) {
      this.stars.push({ x: rnd(), y: rnd(), r: 0.35 + Math.pow(rnd(), 2.2) * 1.3, o: 0.15 + rnd() * 0.55, p: rnd() * Math.PI * 2, s: 0.4 + rnd() * 1.6 });
    }
  }

  buildPlexus() {
    const svg = this.plexusRef, outer = this.plexusOuterRef;
    if (!svg || !outer) return;
    svg.innerHTML = ""; outer.innerHTML = "";
    const rnd = mulberry(4471);
    const pts = [];
    for (let i = 0; i < 64; i++) {
      const u = rnd() * 2 - 1, th = rnd() * Math.PI * 2;
      const rr = Math.sqrt(1 - u * u);
      pts.push({ x: 50 + 47 * rr * Math.cos(th), y: 50 + 47 * u, z: rr * Math.sin(th) });
    }
    const gl = el("g", {});
    const gn = el("g", {});
    svg.appendChild(gl); svg.appendChild(gn);
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y, (a.z - b.z) * 47);
        if (d > 21) continue;
        const zf = ((a.z + b.z) / 2 + 1) / 2;
        gl.appendChild(el("line", { x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1),
          stroke: "#3b82f6", "stroke-width": (0.16 + zf * 0.2).toFixed(2), opacity: (0.08 + zf * 0.32).toFixed(2) }));
      }
    }
    pts.forEach(p => {
      const zf = (p.z + 1) / 2;
      const big = rnd() < 0.22;
      gn.appendChild(el("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1),
        r: (big ? 0.9 + rnd() * 0.5 : 0.35 + rnd() * 0.35).toFixed(2),
        fill: zf > 0.55 ? "#2563eb" : "#93b4e8", opacity: (0.25 + zf * 0.65).toFixed(2) }));
    });
    const go = el("g", {});
    outer.appendChild(go);
    for (let i = 0; i < 56; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 51 + Math.pow(rnd(), 1.6) * 13;
      go.appendChild(el("circle", { cx: (Math.cos(a) * r).toFixed(1), cy: (Math.sin(a) * r).toFixed(1),
        r: (0.25 + rnd() * 0.55).toFixed(2), fill: rnd() < 0.3 ? "#93c5fd" : "#60a5fa", opacity: (0.15 + rnd() * 0.5).toFixed(2) }));
    }
    for (let i = 0; i < 16; i++) {
      const a = rnd() * Math.PI * 2, r1 = 50 + rnd() * 4, r2 = r1 + 2 + rnd() * 6;
      const a2 = a + (rnd() - 0.5) * 0.3;
      go.appendChild(el("line", { x1: (Math.cos(a) * r1).toFixed(1), y1: (Math.sin(a) * r1).toFixed(1),
        x2: (Math.cos(a2) * r2).toFixed(1), y2: (Math.sin(a2) * r2).toFixed(1),
        stroke: "#60a5fa", "stroke-width": "0.18", opacity: (0.12 + rnd() * 0.25).toFixed(2) }));
    }
  }

  makeNodeEl(n: any) {
    const g = el("g", { style: "pointer-events: none;" });
    const col = n.color || "#e9d5ff";
    n.glow = el("circle", { r: n.r * 2.1, fill: n.plus ? "#f97316" : col, opacity: 0.12 });
    n.core = el("circle", { r: n.r, fill: n.plus || n.slot ? "none" : col, opacity: 0.95 });
    g.appendChild(n.glow); g.appendChild(n.core);
    if (n.plus) {
      n.core.setAttribute("stroke", "#f9a8d4");
      n.core.setAttribute("stroke-width", "1.4");
      n.core.setAttribute("stroke-opacity", "0.75");
      const p = el("path", { d: `M${-n.r * 0.45} 0H${n.r * 0.45}M0 ${-n.r * 0.45}V${n.r * 0.45}`, stroke: "#ffe4e6", "stroke-width": 1.6, "stroke-linecap": "round" });
      g.appendChild(p);
    }
    if (n.icon) {
      n.core.setAttribute("fill", "rgba(255,255,255,.08)");
      n.core.setAttribute("stroke", "rgba(255,255,255,.55)");
      n.core.setAttribute("stroke-width", "1");
      const ic = el("g", { transform: `translate(${-n.r * 0.58},${-n.r * 0.58}) scale(${(n.r * 1.16) / 24})`, fill: "none", stroke: "rgba(255,255,255,.85)", "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" });
      ICONS[n.icon].d.forEach((d: string) => ic.appendChild(el("path", { d })));
      g.appendChild(ic);
      n.label = el("text", { y: -n.r - 10, "text-anchor": "middle", fill: "#ffffff", opacity: 0, style: "font-family: inherit; font-size: 9px; letter-spacing: .16em; text-transform: uppercase; paint-order: stroke; stroke: rgba(5,3,13,.85); stroke-width: 2.5px;" });
      n.label.textContent = ICONS[n.icon].label.toUpperCase();
      n.label.classList.add("font-display"); // using the project's font classes
      g.appendChild(n.label);
    }
    n.el = g;
    return g;
  }

  buildDom() {
    const back = this.backRef, front = this.frontRef;
    back.innerHTML = ""; front.innerHTML = "";
    this.gOrbits = el("g", {}) as unknown as SVGGElement; this.gMesh = el("g", {}) as unknown as SVGGElement;
    this.gBack = el("g", {}) as unknown as SVGGElement; this.gFront = el("g", {}) as unknown as SVGGElement;
    back.appendChild(this.gOrbits!); back.appendChild(this.gMesh!); back.appendChild(this.gBack!);
    front.appendChild(this.gFront!);
    this.ringEls = this.rings.map(() => {
      const e = el("ellipse", { fill: "none", stroke: "rgba(255,255,255,.085)", "stroke-width": 1 });
      this.gOrbits!.appendChild(e); return e as unknown as SVGEllipseElement;
    });
    this.nodes.forEach(n => {
      this.gBack!.appendChild(this.makeNodeEl(n));
    });
  }

  setHover(n: any) {
    if (this.hovered === n) return;
    this.hovered = n;
    if (this.reduced) this.step(performance.now());
  }

  layout() {
    const root = this.rootRef; if (!root) return;
    const rect = root.getBoundingClientRect();
    this.w = rect.width; this.h = rect.height;
    this.cx = this.w * 0.5;
    
    const isMobile = this.w < 640;
    const top = this.h * (isMobile ? 0.36 : 0.35);
    const bottom = this.h * (isMobile ? 0.92 : 0.90);
    const band = Math.max(150, bottom - top);
    this.cy = top + band / 2; this.bandBottom = bottom;
    this.sunR = isMobile
      ? Math.max(15, Math.min(this.w, this.h) * 0.032)
      : Math.max(20, Math.min(this.w, this.h) * 0.04);
    const targetR = isMobile ? Math.min(this.w * 0.46, 260) : Math.min(this.w * 0.36, 520);
    this.R = Math.max((this.sunR + 22) / this.rings[0].f, targetR);
    const maxRyF = isMobile ? 0.52 : 0.40;
    this.ryF = Math.max(0.16, Math.min(maxRyF, (band / 2 - 20) / (this.R * this.rings[this.rings.length - 1].f)));
    const dpr = Math.min(isMobile ? 1.5 : 2, window.devicePixelRatio || 1);
    const c = this.canvasRef;
    c.width = Math.round(this.w * dpr); c.height = Math.round(this.h * dpr);
    this.ctx = c.getContext("2d");
    if (this.ctx) this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const fade = `linear-gradient(to bottom, #000 ${Math.round(bottom - 26)}px, rgba(0,0,0,0) ${Math.round(bottom + 8)}px)`;
    [this.backRef, this.frontRef].forEach(sv => {
      if (!sv) return;
      sv.style.webkitMaskImage = fade; sv.style.maskImage = fade;
    });
    // Place the sun (center sphere)
    if (this.sunRef) {
      this.sunRef.style.left = `${this.cx}px`;
      this.sunRef.style.top = `${this.cy}px`;
      this.sunRef.style.transform = "translate(-50%, -50%)";
      const s = this.sunR * 2;
      this.sunRef.style.width = `${s}px`;
      this.sunRef.style.height = `${s}px`;
    }
    if (this.reduced) this.step(performance.now());
  }

  avoidIcons(dt: number) {
    const ic = this.iconNodes; if (!ic || !ic.length || !this.R) return;
    const eff = Math.max(dt, this.reduced ? 0.05 : 0);
    if (eff <= 0) return;
    const P = ic.map(n => { const g = this.ringGeom(n.ring); const a = n.a + (n.aOff || 0) + this.t * this.rings[n.ring].w * 1.3;
      return [this.cx + Math.cos(a) * g.rx, this.cy + Math.sin(a) * g.ry]; });
    for (let i = 0; i < ic.length; i++) {
      for (let j = i + 1; j < ic.length; j++) {
        const A = ic[i], B = ic[j];
        const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]);
        const need = A.r + B.r + 20;
        if (d < need) {
          const push = ((need - d) / need) * 1.4 * eff;
          const sp = this.t * 1.3;
          const tangent = (n: any) => { const g = this.ringGeom(n.ring); const a = n.a + (n.aOff || 0) + sp * this.rings[n.ring].w;
            return [-Math.sin(a) * g.rx, Math.cos(a) * g.ry]; };
          const ex = P[i][0] - P[j][0], ey = P[i][1] - P[j][1];
          const tA = tangent(A), tB = tangent(B);
          const dirA = (tA[0] * ex + tA[1] * ey) >= 0 ? 1 : -1;
          const dirB = (tB[0] * ex + tB[1] * ey) >= 0 ? -1 : 1;
          A.aOff = (A.aOff || 0) + push * dirA;
          B.aOff = (B.aOff || 0) + push * dirB;
        }
      }
    }
    ic.forEach(n => {
      if (!n.aOff) return;
      n.aOff -= n.aOff * Math.min(1, 0.25 * eff);
      if (Math.abs(n.aOff) > 0.7) n.aOff = 0.7 * Math.sign(n.aOff);
      (n.companions || []).forEach((c: any) => { c.aOff = n.aOff; });
    });
  }

  ringGeom(ring: number) {
    const f = this.rings[ring].f;
    return { rx: this.R * f, ry: this.R * f * (this.ryF || 0.4) };
  }
  
  pos(n: any, t: number) {
    const g = this.ringGeom(n.ring);
    const speed = this.rings[n.ring].w * 1.3;
    const a = n.a + (n.aOff || 0) + t * speed;
    const wob = Math.sin(t * 0.22 + n.jitter) * 1.6;
    return { x: this.cx + Math.cos(a) * g.rx, y: this.cy + Math.sin(a) * g.ry + wob, depth: (Math.sin(a) + 1) / 2, a };
  }

  loop = (now: number) => {
    this.step(now);
    this.raf = requestAnimationFrame(this.loop);
  };

  step(now: number) {
    let raw = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    this.dtSmooth = this.dtSmooth == null ? raw : this.dtSmooth + (raw - this.dtSmooth) * 0.18;
    let dt = this.dtSmooth;
    if (this.reduced) dt = 0;
    this.t += dt;
    this.intro += dt;
    if (!this.w) return;
    this.introSun();
    this.tickAutoReveal(dt);
    this.drawBackground();
    this.drawOrbits();
    this.tickSpawn(dt);
    this.avoidIcons(dt);
    this.placeNodes();
    this.drawMesh();
  }

  fade(a: number, b: number) {
    return Math.max(0, Math.min(1, (this.intro - a) / (b - a)));
  }

  introSun() {
    const s = this.sunRef; if (!s) return;
    const f = easeOut(this.fade(0.15, 1.0));
    s.style.opacity = f.toFixed(3);
    s.style.transform = `translate(-50%, -50%) scale(${(0.45 + 0.55 * f).toFixed(3)})`;
  }

  drawBackground() {
    const ctx = this.ctx, w = this.w, h = this.h, t = this.t;
    if (!ctx) return;
    const g = ctx.createLinearGradient(0, 0, w * 0.35, h);
    g.addColorStop(0, "#1a1030"); g.addColorStop(0.55, "#0c0720"); g.addColorStop(1, "#05030d");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const starA = this.fade(0.05, 0.7), nebA = easeOut(this.fade(0.2, 1.2)), speckA = this.fade(1.2, 2.2);
    ctx.save();
    ctx.globalAlpha = nebA;
    const neb = ctx.createRadialGradient(this.cx, this.cy, 0, this.cx, this.cy, this.R * 1.9);
    neb.addColorStop(0, "rgba(56,189,248,.14)");
    neb.addColorStop(0.28, "rgba(99,102,241,.12)");
    neb.addColorStop(0.62, "rgba(120,40,120,.05)");
    neb.addColorStop(1, "rgba(5,3,13,0)");
    ctx.fillStyle = neb; ctx.fillRect(0, 0, w, h);
    ctx.restore();
    ctx.save();
    this.stars.forEach(s => {
      const tw = this.reduced ? 1 : 0.55 + 0.45 * Math.sin(t * s.s + s.p);
      ctx.globalAlpha = s.o * tw * starA;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, 6.2832); ctx.fill();
    });
    this.specks.forEach(sp => {
      const a = sp.a + t * sp.w * 1.3;
      const rx = this.R * sp.f, ry = rx * (this.ryF || 0.4);
      const sy = this.cy + Math.sin(a) * ry;
      const clip = this.bandBottom ? Math.max(0, Math.min(1, (this.bandBottom - sy) / 26)) : 1;
      if (clip <= 0) return;
      ctx.globalAlpha = sp.o * (0.5 + 0.5 * ((Math.sin(a) + 1) / 2)) * clip * speckA;
      ctx.fillStyle = "#e9d5ff";
      ctx.beginPath(); ctx.arc(this.cx + Math.cos(a) * rx, sy, sp.r, 0, 6.2832); ctx.fill();
    });
    ctx.restore();
  }

  drawOrbits() {
    this.ringEls.forEach((e, i) => {
      const g = this.ringGeom(i);
      const rev = easeOut(this.fade(0.4 + i * 0.2, 1.0 + i * 0.2));
      e.setAttribute("cx", String(this.cx)); e.setAttribute("cy", String(this.cy));
      e.setAttribute("rx", String(g.rx * (0.86 + 0.14 * rev))); e.setAttribute("ry", String(g.ry * (0.86 + 0.14 * rev)));
      e.setAttribute("opacity", rev.toFixed(3));
    });
  }

  tickAutoReveal(dt: number) {
    if (this.reduced) return;
    if (this.intro < 2.4) { this.auto = null; this.autoTimer = 1.6; return; }
    if (this.hovered) { this.auto = null; this.autoTimer = 1.2; return; }
    if (this.autoTimer == null) this.autoTimer = 1.5;
    if (this.auto) {
      this.autoHold -= dt;
      if (this.autoHold <= 0) { this.auto = null; this.autoTimer = 2 + Math.random() * 2; }
      return;
    }
    this.autoTimer -= dt;
    if (this.autoTimer > 0) return;
    const pool = this.nodes.filter(n => n.icon && n.depth > 0.35 && n !== this.lastAuto);
    if (!pool.length) { this.autoTimer = 0.6; return; }
    this.auto = pool[Math.floor(Math.random() * pool.length)];
    this.lastAuto = this.auto;
    this.autoHold = 2.4;
  }

  tickSpawn(dt: number) {
    if (!this.reduced) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) { this.spawnTimer = 9; this.spawnNode(); }
    }
    this.arrivals.forEach(n => {
      if (n.flight != null) {
        n.flight = Math.min(1, n.flight + dt / 2.8);
      } else if (n.fading != null) {
        n.fading = Math.min(1, n.fading + dt / 1.6);
      }
    });
    const gone = this.arrivals.filter(n => n.fading >= 1);
    if (gone.length) {
      gone.forEach(n => { n.el.remove(); this.nodes.splice(this.nodes.indexOf(n), 1); });
      this.arrivals = this.arrivals.filter(n => n.fading < 1);
    }
  }

  spawnNode() {
    const rnd = Math.random;
    const ring = Math.floor(rnd() * this.rings.length);
    const edge = rnd() * Math.PI * 2;
    const n = {
      ring, a: rnd() * Math.PI * 2, r: 2.6 + rnd() * 4,
      color: PALETTE[Math.floor(rnd() * PALETTE.length)], icon: null,
      jitter: rnd() * Math.PI * 2, seed: rnd(), flight: 0,
      from: { x: this.cx + Math.cos(edge) * this.w * 1.1, y: this.cy + Math.sin(edge) * this.h * 1.1 }
    };
    this.nodes.push(n);
    this.arrivals.push(n);
    this.gBack!.appendChild(this.makeNodeEl(n));
    if (this.arrivals.length > 5) {
      const old = this.arrivals.find(x => x.fading == null && x.flight >= 1);
      if (old) { old.fading = 0; old.flight = null; }
    }
  }

  placeNodes() {
    const all = this.nodes;
    all.forEach(n => {
      const p = this.pos(n, this.t);
      let x = p.x, y = p.y, extra = 1, op = 1;
      if (n.flight != null && n.flight < 1) {
        const e = easeOut(n.flight);
        x = n.from.x + (p.x - n.from.x) * e;
        y = n.from.y + (p.y - n.from.y) * e;
        op = Math.min(1, n.flight * 2.2);
      }
      if (n.fading != null) op = 1 - n.fading;
      const k = Math.min(1, (this.dtSmooth || 0.016) * 7);
      const on = this.hovered === n ? 1 : (this.auto === n ? 0.85 : 0);
      n.hv = (n.hv || 0) + (on - (n.hv || 0)) * k;
      const hov = n.hv;
      const rev = n.appear != null ? easeOut(this.fade(n.appear, n.appear + 0.75)) : 1;
      const pop = rev < 1 ? 0.5 + 0.5 * rev + Math.sin(rev * Math.PI) * 0.18 : 1;
      op *= rev;
      const sizeBase = this.w < 640 ? 0.72 : 0.92;
      const scale = sizeBase * (0.74 + p.depth * 0.32) * (1 + hov * 0.35) * extra * pop;
      n.x = x; n.y = y; n.depth = p.depth;
      n.el.setAttribute("transform", `translate(${x.toFixed(2)},${y.toFixed(2)}) scale(${scale.toFixed(3)})`);
      n.el.setAttribute("opacity", (op * (0.55 + p.depth * 0.45)).toFixed(3));
      if (n.plus) {
        const pulse = this.reduced ? 1 : 0.55 + 0.45 * Math.sin(this.t * 1.8);
        n.glow.setAttribute("opacity", (0.12 + pulse * 0.34).toFixed(3));
      } else if (!n.icon) {
        n.glow.setAttribute("opacity", (0.1 + p.depth * 0.16 + hov * 0.28).toFixed(3));
      } else {
        n.glow.setAttribute("opacity", (hov * 0.3 + (rev < 1 ? Math.sin(rev * Math.PI) * 0.3 : 0)).toFixed(3));
      }
      if (n.label) n.label.setAttribute("opacity", hov.toFixed(3));
      const target = p.depth > 0.5 ? this.gFront : this.gBack;
      if (n.el.parentNode !== target) target!.appendChild(n.el);
    });
  }

  drawMesh() {
    const meshA = easeOut(this.fade(0.9, 1.8));
    this.gMesh!.setAttribute("opacity", meshA.toFixed(3));
    if (meshA <= 0) return;
    const pts = this.nodes.filter(n => !n.tiny && n.x != null && (n.fading == null || n.fading < 1));
    const CAP = 130;
    const maxD = this.R * 0.34;
    let k = 0;
    const need = (a: any, b: any, o: number, hot: number) => {
      let ln = this.lines[k];
      if (!ln) { ln = el("line", { "stroke-width": 1 }); this.lines[k] = ln; this.gMesh!.appendChild(ln); }
      ln.setAttribute("x1", a.x.toFixed(1)); ln.setAttribute("y1", a.y.toFixed(1));
      ln.setAttribute("x2", b.x.toFixed(1)); ln.setAttribute("y2", b.y.toFixed(1));
      ln.setAttribute("stroke", hot > 0.04 ? `rgba(125,211,252,${(0.55 + hot * 0.35).toFixed(3)})` : "rgba(196,181,253,.55)");
      ln.setAttribute("stroke-width", (0.8 + hot * 0.55).toFixed(2));
      ln.setAttribute("opacity", o.toFixed(3));
      k++;
    };
    const cands = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const dx = a.x - b.x, dy = (a.y - b.y) * 1.9;
        const d = Math.hypot(dx, dy);
        if (d > maxD) continue;
        cands.push({ a, b, d, ph: i + j });
      }
    }
    cands.sort((p, q) => p.d - q.d);
    const use = cands.length > CAP ? cands.slice(0, CAP) : cands;
    for (const c of use) {
      const hot = Math.max(c.a.hv || 0, c.b.hv || 0);
      const pulse = this.reduced ? 1 : 0.72 + 0.28 * Math.sin(this.t * 0.6 + c.ph * 0.7);
      const base = (1 - c.d / maxD) * 0.34 * pulse;
      need(c.a, c.b, base + hot * (Math.min(1, base * 3.4 + 0.28) - base), hot);
    }
    for (let i = k; i < this.lines.length; i++) this.lines[i].setAttribute("opacity", "0");
  }
}

export function AnimatedHero() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backRef = useRef<SVGSVGElement>(null);
  const frontRef = useRef<SVGSVGElement>(null);
  const sunRef = useRef<HTMLDivElement>(null);
  const plexusRef = useRef<SVGSVGElement>(null);
  const plexusOuterRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!rootRef.current || !canvasRef.current || !backRef.current || !frontRef.current || !sunRef.current || !plexusRef.current || !plexusOuterRef.current) return;
    
    const refs = {
      rootRef: rootRef.current,
      canvasRef: canvasRef.current,
      backRef: backRef.current,
      frontRef: frontRef.current,
      sunRef: sunRef.current,
      plexusRef: plexusRef.current,
      plexusOuterRef: plexusOuterRef.current
    };

    const engine = new AnimationEngine(refs);
    engine.init();

    return () => {
      engine.destroy();
    };
  }, []);

  return (
    <section ref={rootRef} className={`relative w-full overflow-hidden font-sans ${styles.heroContainer} h-[calc(100svh-64px)] min-h-[600px]`}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      <svg ref={backRef} className="absolute inset-0 w-full h-full z-10 overflow-visible" />
      
      <div ref={sunRef} className="absolute z-20 pointer-events-none">
        <div className={`absolute inset-[-34%] rounded-full opacity-50 blur-[18px] ${styles.coronaSpin}`} style={{ background: "conic-gradient(from 0deg, rgba(59,130,246,.7), rgba(34,211,238,.72), rgba(99,102,241,.28), rgba(56,189,248,.66), rgba(59,130,246,.7))" }}></div>
        <div className={`absolute inset-[-18%] rounded-full opacity-45 blur-[10px] ${styles.coronaSpinRev}`} style={{ background: "conic-gradient(from 140deg, rgba(34,211,238,.7), rgba(59,130,246,.6), rgba(99,102,241,.18), rgba(56,189,248,.7))" }}></div>
        <div className={`absolute inset-[-78%] rounded-full ${styles.halo}`} style={{ background: "radial-gradient(circle, rgba(59,130,246,.22) 0%, rgba(34,211,238,.10) 40%, rgba(59,130,246,0) 72%)" }}></div>
        <div className={`absolute inset-[-14%] rounded-full blur-[10px] ${styles.breathe}`} style={{ background: "radial-gradient(circle, rgba(59,130,246,.55) 58%, rgba(96,165,250,.42) 78%, rgba(59,130,246,0) 100%)" }}></div>
        
        <svg ref={plexusOuterRef} viewBox="-70 -70 140 140" className="absolute inset-[-20%] w-[140%] h-[140%] z-10 pointer-events-none overflow-visible"></svg>
        
        <div className="relative w-full h-full rounded-full overflow-hidden grid place-items-center" style={{ background: "radial-gradient(circle at 44% 38%, rgba(255,255,255,.98) 0%, rgba(246,249,254,.96) 38%, rgba(226,236,250,.94) 68%, rgba(196,214,240,.92) 100%)", boxShadow: "inset 0 0 30px rgba(59,130,246,.35), 0 0 26px 6px rgba(59,130,246,.4), 0 0 80px 26px rgba(37,99,235,.25)" }}>
          <svg ref={plexusRef} viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-10 pointer-events-none overflow-hidden"></svg>
          <div className="absolute inset-0 flex items-center justify-center z-30">
            <img src="/hero-logo.png" alt="TechKnowHub Logo" className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
          </div>
          <div className="absolute inset-0 rounded-full z-20 pointer-events-none" style={{ background: "radial-gradient(circle at 36% 26%, rgba(255,255,255,.6) 0%, rgba(255,255,255,.16) 32%, rgba(255,255,255,0) 55%), radial-gradient(circle at 70% 80%, rgba(90,115,170,.22) 0%, rgba(90,115,170,.07) 36%, rgba(90,115,170,0) 62%)" }}></div>
          <div className="absolute inset-0 rounded-full z-20 pointer-events-none mix-blend-multiply" style={{ background: "radial-gradient(circle at 50% 50%, rgba(37,99,235,0) 62%, rgba(96,165,250,.2) 82%, rgba(59,130,246,.5) 94%, rgba(37,99,235,.8) 100%)" }}></div>
          <div className="absolute inset-0 rounded-full z-20 pointer-events-none shadow-[inset_0_0_12px_rgba(125,211,252,.5)]"></div>
        </div>
      </div>

      <svg ref={frontRef} className="absolute inset-0 w-full h-full z-30 overflow-visible"></svg>

      <div className="relative z-40 pointer-events-none grid grid-rows-[auto_1fr_auto] h-full px-[clamp(24px,4vw,56px)] py-[clamp(24px,4vw,56px)] pb-[clamp(14px,1.8vw,26px)]">
        <header className="flex flex-col items-center text-center gap-[18px] max-w-[min(72vw,780px)] mx-auto mt-4">
          <div className="w-14 h-[2px] bg-gradient-to-r from-blue-500 via-blue-400 to-blue-300"></div>
          <div className="font-display text-[11px] tracking-[.28em] uppercase text-white/60">
            TECHKNOWHUB
          </div>
          <h1 className="m-0 font-display font-normal text-[clamp(28px,4.2vw,56px)] leading-[1.02] tracking-[-.025em] text-white text-pretty">
            The Power House of Startups and Businesses
          </h1>
          <div className="mt-2.5 mb-11 flex flex-wrap justify-center gap-3.5 pointer-events-auto">
            <Link
              to="/signup"
              className="inline-flex items-center gap-3 rounded-[99px] bg-[#3b82f6] px-[22px] py-[15px] font-display text-[13px] font-semibold tracking-[.06em] text-white uppercase no-underline shadow-[inset_0_1px_1px_rgba(255,255,255,.35),0_4px_12px_rgba(59,130,246,.7),0_12px_34px_rgba(37,99,235,.5)] transition-transform hover:scale-[1.02]"
            >
              Build With TechKnowHub
              <span className="text-[15px] leading-none">→</span>
            </Link>
            <button
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 rounded-[99px] bg-[#0a122a]/70 backdrop-blur-[6px] px-[22px] py-[15px] font-display text-[13px] font-normal tracking-[.1em] text-white/90 uppercase no-underline shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)] transition-colors hover:bg-[#0a122a] cursor-pointer"
            >
              Explore the Ecosystem
              <ArrowDown className="h-4 w-4 opacity-80" />
            </button>
          </div>
        </header>
        <footer className="flex flex-wrap items-end gap-5">
          <div className="flex flex-col items-start gap-3.5 max-w-[46ch]">
            <div className="w-full h-[2px] bg-white/10"></div>
            <p className="m-0 font-sans font-light text-[clamp(13px,1.15vw,16px)] leading-[1.5] text-white/70">
              Enabling startups and businesses through a decentralized approach — building a balanced, sustainable ecosystem.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
