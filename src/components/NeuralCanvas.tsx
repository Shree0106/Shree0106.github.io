import { useEffect, useRef } from 'react';

interface NeuralNode {
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  phase: number;
  freqX: number;
  freqY: number;
  amp: number;
  radius: number;
  alpha: number;
  isHub: boolean;
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let animationFrameId = 0;
    let lastTimestamp = 0;
    let width = 0;
    let height = 0;
    let nodes: NeuralNode[] = [];

    const createNodes = (w: number, h: number) => {
      const count = Math.min(44, Math.max(18, Math.floor((w * h) / 28000)));
      return Array.from({ length: count }, (_, idx) => {
        const isHub = idx % 4 === 0;
        const angle = Math.random() * Math.PI * 2;
        const speed = isHub
          ? 0.22 + Math.random() * 0.14
          : 0.26 + Math.random() * 0.18;
        return {
          baseX: Math.random() * w,
          baseY: Math.random() * h,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          phase: Math.random() * Math.PI * 2,
          freqX: 0.00045 + Math.random() * 0.0003,
          freqY: 0.0004 + Math.random() * 0.00028,
          amp: 12 + Math.random() * 14,
          radius: isHub ? 2.1 + Math.random() * 1.1 : 1.1 + Math.random() * 1.1,
          alpha: isHub ? 0.68 + Math.random() * 0.24 : 0.36 + Math.random() * 0.28,
          isHub,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const nextWidth = parent.clientWidth;
      const nextHeight = parent.clientHeight;
      if (nextWidth === 0 || nextHeight === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetCanvasWidth = Math.floor(nextWidth * dpr);
      const targetCanvasHeight = Math.floor(nextHeight * dpr);
      const prevWidth = width;
      const prevHeight = height;
      width = nextWidth;
      height = nextHeight;

      if (canvas.width !== targetCanvasWidth || canvas.height !== targetCanvasHeight) {
        canvas.width = targetCanvasWidth;
        canvas.height = targetCanvasHeight;
      }
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0 || prevWidth === 0 || prevHeight === 0) {
        nodes = createNodes(width, height);
      } else if (prevWidth !== width || prevHeight !== height) {
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;
        for (const n of nodes) {
          n.baseX *= scaleX;
          n.baseY *= scaleY;
        }
      }

      drawFrame(performance.now(), 0);
    };

    const drawFrame = (time: number, dtFactor: number) => {
      if (width === 0 || height === 0) return;
      ctx.clearRect(0, 0, width, height);

      const maxDistance = width < 640 ? 125 : 165;
      const margin = 28;
      const positions = new Array<{ x: number; y: number; pulse: number }>(nodes.length);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!reducedMotion && dtFactor > 0) {
          n.baseX += n.vx * dtFactor;
          n.baseY += n.vy * dtFactor;

          if (n.baseX < -margin) n.baseX = width + margin;
          if (n.baseX > width + margin) n.baseX = -margin;
          if (n.baseY < -margin) n.baseY = height + margin;
          if (n.baseY > height + margin) n.baseY = -margin;
        }

        const x = reducedMotion
          ? n.baseX
          : n.baseX + Math.sin(time * n.freqX + n.phase) * n.amp;
        const y = reducedMotion
          ? n.baseY
          : n.baseY + Math.cos(time * n.freqY + n.phase * 1.3) * n.amp;
        const pulse = reducedMotion
          ? 0.88
          : 0.72 + 0.28 * Math.sin(time * 0.002 + n.phase);

        positions[i] = { x, y, pulse };
      }

      // Connecting neural-network lines
      for (let i = 0; i < nodes.length; i++) {
        const p = positions[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const q = positions[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const strength = 1 - dist / maxDistance;
            const hasHub = nodes[i].isHub || nodes[j].isHub;
            const opacity = strength * (hasHub ? 0.28 : 0.18);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = hasHub
              ? `rgba(182, 154, 255, ${opacity})`
              : `rgba(137, 87, 229, ${opacity})`;
            ctx.lineWidth = hasHub ? 1.2 : 0.95;
            ctx.stroke();
          }
        }
      }

      // Softly glowing neural nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const { x, y, pulse } = positions[i];
        const nodeAlpha = n.alpha * pulse;

        if (n.isHub) {
          ctx.beginPath();
          ctx.arc(x, y, n.radius * 3.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(137, 87, 229, ${nodeAlpha * 0.26})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isHub
          ? `rgba(224, 210, 255, ${nodeAlpha})`
          : `rgba(182, 154, 255, ${nodeAlpha})`;
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
      lastTimestamp = 0;
    };

    const tick = (time: number) => {
      animationFrameId = 0;
      if (reducedMotion || document.hidden) {
        lastTimestamp = 0;
        return;
      }

      const dtMs = lastTimestamp > 0 ? Math.min(time - lastTimestamp, 50) : 16.667;
      lastTimestamp = time;
      drawFrame(time, dtMs / 16.667);

      animationFrameId = window.requestAnimationFrame(tick);
    };

    const startOrSync = () => {
      stopLoop();
      drawFrame(performance.now(), 0);
      if (!reducedMotion && !document.hidden) {
        lastTimestamp = performance.now();
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      startOrSync();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!reducedMotion && animationFrameId === 0) {
        lastTimestamp = performance.now();
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    startOrSync();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && canvas.parentElement
        ? new ResizeObserver(() => resize())
        : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
