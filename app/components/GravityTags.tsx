"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";

const WORDS = ["뜨개질 좋아", "기록러버", "주크박스", "INFJ", "다꾸러", "산책 좋아", "렙업중", "정보수집가"];

const COLORS = [
  "bg-[#ff8a5c] text-[#1a0d06]",
  "bg-[#7c9cff] text-[#0a1030]",
  "bg-[#f3f2f7] text-[#141418]",
  "bg-[#2ad3a5] text-[#04261c]",
  "bg-[#ffd25c] text-[#2a1f00]",
  "bg-[#ff5c7a] text-[#2b0710]",
];

type Tag = { body: Matter.Body; el: HTMLElement; hw: number; hh: number };

function initGravity(stage: HTMLElement, els: HTMLElement[]) {
  const { Engine, Bodies, Body, Composite, Constraint } = Matter;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const engine = Engine.create({ gravity: { x: 0, y: 1.3 } });

  // 원본은 창 크기(innerWidth) 기준 → 여기선 섹션 크기 기준
  let W = stage.clientWidth;
  let H = stage.clientHeight;

  let walls: Matter.Body[] = [];
  const buildWalls = () => {
    Composite.remove(engine.world, walls);
    const t = 200;
    walls = [
      Bodies.rectangle(W / 2, H + t / 2, W * 3, t, { isStatic: true }),
      Bodies.rectangle(-t / 2, H / 2 - 600, t, H + 1200, { isStatic: true }),
      Bodies.rectangle(W + t / 2, H / 2 - 600, t, H + 1200, { isStatic: true }),
    ];
    Composite.add(engine.world, walls);
  };
  buildWalls();

  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const tags: Tag[] = els.map((el, i) => {
    const bw = el.offsetWidth;
    const bh = el.offsetHeight;
    const x = bw / 2 + 10 + rnd() * (W - bw - 20);
    const y = reduce ? H - 30 - (i % 4) * 44 : -60 - i * 42 - rnd() * 30;
    const body = Bodies.rectangle(x, y, bw, bh, {
      chamfer: { radius: bh / 2 - 1 },
      restitution: 0.25,
      friction: 0.35,
      frictionAir: 0.012,
      density: 0.0016,
      angle: (rnd() - 0.5) * 0.8,
    });
    Composite.add(engine.world, body);
    return { body, el, hw: bw / 2, hh: bh / 2 };
  });

  // 섹션 기준 좌표로 변환 (페이지가 스크롤되니까 매번 계산)
  const toLocal = (e: PointerEvent) => {
    const r = stage.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  let grab: Matter.Constraint | null = null;
  let grabEl: HTMLElement | null = null;
  let hist: [number, number, number][] = [];

  const onDown = (e: PointerEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tag]");
    if (!el) return;
    const { body } = tags[Number(el.dataset.tag)];
    const p = toLocal(e);
    grab = Constraint.create({
      pointA: p,
      bodyB: body,
      pointB: { x: p.x - body.position.x, y: p.y - body.position.y },
      stiffness: 0.18,
      damping: 0.08,
      length: 0,
    });
    Composite.add(engine.world, grab);
    grabEl = el;
    el.style.cursor = "grabbing";
    stage.setPointerCapture(e.pointerId);
  };

  const onMove = (e: PointerEvent) => {
    if (!grab) return;
    const p = toLocal(e);
    grab.pointA.x = p.x;
    grab.pointA.y = p.y;
    const t = performance.now();
    hist.push([t, p.x, p.y]);
    while (hist.length > 2 && t - hist[0][0] > 90) hist.shift();
  };

  const release = () => {
    if (!grab) return;
    const b = grab.bodyB!;
    if (hist.length > 1) {
      const a = hist[0];
      const z = hist[hist.length - 1];
      const dt = Math.max(16, z[0] - a[0]);
      if (performance.now() - z[0] < 80) {
        const vx = ((z[1] - a[1]) / dt) * 16.7;
        const vy = ((z[2] - a[2]) / dt) * 16.7;
        Body.setVelocity(b, { x: b.velocity.x * 0.3 + vx * 0.75, y: b.velocity.y * 0.3 + vy * 0.75 });
        Body.setAngularVelocity(b, b.angularVelocity + vx * 0.004);
      }
    }
    hist = [];
    if (grabEl) grabEl.style.cursor = "";
    grabEl = null;
    Composite.remove(engine.world, grab);
    grab = null;
  };

  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);

  const ro = new ResizeObserver(() => {
    W = stage.clientWidth;
    H = stage.clientHeight;
    buildWalls();
    for (const { body, hw } of tags) {
      if (body.position.x > W - hw) Body.setPosition(body, { x: W - hw - 4, y: body.position.y });
    }
  });
  ro.observe(stage);

  // 화면 밖으로 스크롤되면 계산을 멈춤
  let visible = true;
  const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  io.observe(stage);

  let raf = 0;
  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(32, now - last);
    last = now;
    if (visible) {
      const steps = dt > 20 ? 3 : 2;
      for (let i = 0; i < steps; i++) Engine.update(engine, dt / steps);
      for (const { body, el, hw, hh } of tags) {
        if (body.position.y > H + 300) Body.setPosition(body, { x: W / 2, y: -80 });
        el.style.transform = `translate(${(body.position.x - hw).toFixed(1)}px,${(body.position.y - hh).toFixed(1)}px) rotate(${body.angle.toFixed(3)}rad)`;
        el.style.visibility = "visible";
      }
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  // 정리 함수: 컴포넌트가 사라질 때 전부 해제
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    stage.removeEventListener("pointerdown", onDown);
    stage.removeEventListener("pointermove", onMove);
    stage.removeEventListener("pointerup", release);
    stage.removeEventListener("pointercancel", release);
    Composite.clear(engine.world, false);
    Engine.clear(engine);
  };
}

export default function GravityTags() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    // 폰트가 로드된 뒤에 태그 너비를 재야 물리 바디 크기가 맞음
    document.fonts.ready.then(() => {
      if (!cancelled) dispose = initGravity(stage, tagRefs.current);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <div ref={stageRef} className="absolute inset-0 overflow-hidden select-none">
      {WORDS.map((word, i) => (
        <div
          key={word}
          ref={(el) => {
            if (el) tagRefs.current[i] = el;
          }}
          data-tag={i}
          className={`invisible absolute left-0 top-0 h-10 cursor-grab touch-none whitespace-nowrap rounded-full px-[18px] text-[15px] font-bold leading-10 will-change-transform shadow-[inset_0_1px_0_#ffffff40,0_6px_14px_#0007] ${COLORS[i % COLORS.length]}`}
        >
          {word}
        </div>
      ))}
    </div>
  );
}