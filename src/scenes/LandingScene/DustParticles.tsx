import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  maxOpacity: number;
  life: number;
  maxLife: number;
}

interface DustParticlesProps {
  reducedMotion?: boolean;
}

export function DustParticles({ reducedMotion = false }: DustParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const COUNT = 60;

    function spawnParticle(): Particle {
      return {
        x: Math.random() * canvas!.width,
        y: canvas!.height * (0.3 + Math.random() * 0.7),
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.1 + Math.random() * 0.4),
        size: 0.5 + Math.random() * 1.5,
        opacity: 0,
        maxOpacity: 0.1 + Math.random() * 0.4,
        life: 0,
        maxLife: 180 + Math.random() * 240,
      };
    }

    // Initial fill
    particlesRef.current = Array.from({ length: COUNT }, spawnParticle);

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p, i) => {
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;

        // Fade in then out
        const halfLife = p.maxLife / 2;
        if (p.life < halfLife) {
          p.opacity = (p.life / halfLife) * p.maxOpacity;
        } else {
          p.opacity = ((p.maxLife - p.life) / halfLife) * p.maxOpacity;
        }

        if (p.life >= p.maxLife || p.y < 0) {
          particlesRef.current[i] = spawnParticle();
          return;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 213, 163, ${p.opacity})`;
        ctx.fill();
      });

      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 3,
      }}
      aria-hidden="true"
    />
  );
}
