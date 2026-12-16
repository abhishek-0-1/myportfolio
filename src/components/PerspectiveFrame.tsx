import { useEffect, useRef } from 'react';
import './PerspectiveFrame.css';

interface PerspectiveFrameProps {
  src: string;
  alt: string;
  figureCode: string;
  caption: string;
  theme?: 'paper' | 'obsidian';
  aspect?: '16-9' | '16-10' | '21-9';
  maxTilt?: number;
  className?: string;
}

export function PerspectiveFrame({
  src,
  alt,
  figureCode,
  caption,
  theme = 'paper',
  aspect = '16-9',
  maxTilt = 3.5,
  className = '',
}: PerspectiveFrameProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    const inner = innerRef.current;
    const sheen = sheenRef.current;
    if (!card || !inner || !sheen) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let targetX = 50;
    let targetY = 50;
    let currentX = 50;
    let currentY = 50;
    let active = false;
    let rafId = 0;

    const step = () => {
      currentRx += (targetRx - currentRx) * 0.1;
      currentRy += (targetRy - currentRy) * 0.1;
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;

      card.style.transform = `perspective(1100px) rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg)`;
      inner.style.transform = `translate3d(${(-currentRy * 0.65).toFixed(2)}px, ${(currentRx * 0.65).toFixed(2)}px, 0) scale(${active ? 1.035 : 1.01})`;
      sheen.style.background = `radial-gradient(circle at ${currentX.toFixed(1)}% ${currentY.toFixed(1)}%, rgba(255, 255, 255, ${active ? 0.14 : 0}), transparent 62%)`;

      const settled =
        !active &&
        Math.abs(currentRx) < 0.02 &&
        Math.abs(currentRy) < 0.02;

      if (!settled) {
        rafId = window.requestAnimationFrame(step);
      } else {
        rafId = 0;
        card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
        inner.style.transform = 'translate3d(0, 0, 0) scale(1)';
      }
    };

    const kick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
      targetRy = (nx - 0.5) * 2 * maxTilt;
      targetRx = -(ny - 0.5) * 2 * maxTilt;
      targetX = nx * 100;
      targetY = ny * 100;
      active = true;
      kick();
    };

    const onLeave = () => {
      active = false;
      targetRx = 0;
      targetRy = 0;
      targetX = 50;
      targetY = 50;
      kick();
    };

    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
    };
  }, [maxTilt]);

  return (
    <figure className={`plate-frame plate-frame--${theme} ${className}`}>
      <div ref={cardRef} className="plate-frame__tilt">
        <div className={`plate-frame__media plate-frame__media--${aspect}`}>
          <div ref={innerRef} className="plate-frame__parallax">
            <img src={src} alt={alt} loading="lazy" decoding="async" className="plate-frame__img" />
          </div>
          <div ref={sheenRef} className="plate-frame__sheen" aria-hidden="true" />
          <div className="plate-frame__reticle" aria-hidden="true">
            <span />
            <span />
          </div>
        </div>
        <figcaption className="plate-frame__caption font-mono">
          <span className="plate-frame__code">{figureCode}</span>
          <span className="plate-frame__text">{caption}</span>
        </figcaption>
      </div>
    </figure>
  );
}
