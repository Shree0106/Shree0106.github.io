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
    let width = 0;
    let height = 0;
    let nodes: NeuralNode[] = [];

    const initNodes = () => {
      const count = Math.min(42, Math.max(16, Math.floor((width * height) / 30000)));
      nodes = Array.from({ length: count }, (_, idx) => {
        const isHub = idx % 4 === 0;
        return {
          baseX: Math.random() * width,
          baseY: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.14,
          phase: Math.random() * Math.PI * 2,
          freqX: 0.00028 + Math.random() * 0.00022,
          freqY: 0.00024 + Math.random() * 0.0002,
          amp: 10 + Math.random() * 14,
          radius: isHub ? Math.random() * 1.1 + 1.8 : Math.random() * 1.1 + 0.85,
          alpha: isHub ? 0.55 + Math.random() * 0.25 : 0.24 + Math.random() * 0.28,
          isHub,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const maxDistance = width < 640 ? 115 : 150;
      const margin = 24;
      const positions = new Array<{ x: number; y: number; pulse: number }>(nodes.length);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!reducedMotion) {
          n.baseX += n.vx;
          n.baseY += n.vy;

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
          ? 0.85
          : 0.72 + 0.28 * Math.sin(time * 0.0014 + n.phase);

        positions[i] = { x, y, pulse };
      }

      // Draw subtle neural network connections first
      for (let i = 0; i < nodes.length; i++) {
        const p = positions[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const q = positions[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const strength = 1 - dist / maxDistance;
            const bothHubs = nodes[i].isHub || nodes[j].isHub;
            const opacity = strength * (bothHubs ? 0.2 : 0.13);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = bothHubs
              ? `rgba(182, 154, 255, ${opacity})`
              : `rgba(137, 87, 229, ${opacity})`;
            ctx.lineWidth = bothHubs ? 1.15 : 0.9;
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes & soft halos
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const { x, y, pulse } = positions[i];
        const nodeAlpha = n.alpha * pulse;

        if (n.isHub) {
          ctx.beginPath();
          ctx.arc(x, y, n.radius * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(137, 87, 229, ${nodeAlpha * 0.22})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.isHub
          ? `rgba(216, 202, 255, ${nodeAlpha})`
          : `rgba(182, 154, 255, ${nodeAlpha})`;
        ctx.fill();
      }
    };

    const tick = (time: number) => {
      if (!document.hidden && !reducedMotion) {
        drawFrame(time);
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const startOrStop = () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
      drawFrame(performance.now());
      if (!reducedMotion && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      startOrStop();
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !reducedMotion && !animationFrameId) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    resize();
    startOrStop();

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
