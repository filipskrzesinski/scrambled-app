"use client";

import React from "react";
import * as SubframeUtils from "../utils";

/**
 * A ball on a pivot arm. Clicking (or pressing Enter/Space) flings it: most
 * throws are a half swing to the other side, some are multi-turn spins. Motion
 * is a damped spring, so every throw overshoots slightly and settles.
 */

const HALF_TURN = 180;

interface Fling {
  delta: number;
  stiffness: number;
  damping: number;
}

function nextFling(): Fling {
  const direction = Math.random() < 0.5 ? -1 : 1;
  const roll = Math.random();
  // Mostly a lazy half swing, occasionally one or two full spins on top of it.
  const turns = roll < 0.6 ? 0 : roll < 0.9 ? 1 : 2;

  return {
    delta: direction * (HALF_TURN + turns * 360),
    stiffness: 58 + Math.random() * 26,
    damping: 9.5 + Math.random() * 3.5,
  };
}

export interface SwingerRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Diameter of the ball, in px. Everything else scales from this. */
  size?: number;
  /** Starting angle, in degrees. 0 points the ball to the right. */
  defaultAngle?: number;
  /** Fired when a throw comes to rest, with the resting angle in degrees. */
  onSettle?: (angle: number) => void;
  disabled?: boolean;
  className?: string;
}

const SwingerRoot = React.forwardRef<HTMLDivElement, SwingerRootProps>(
  function SwingerRoot(
    {
      size = 40,
      defaultAngle = 0,
      onSettle,
      disabled = false,
      className,
      onClick,
      onKeyDown,
      ...otherProps
    }: SwingerRootProps,
    ref
  ) {
    const reach = size * 1.35;
    const pivot = Math.max(12, size * 0.36);
    const arm = Math.max(6, size * 0.26);
    const box = 2 * (reach + size / 2);

    const armRef = React.useRef<HTMLDivElement>(null);
    const ballRef = React.useRef<HTMLDivElement>(null);
    const angleRef = React.useRef(defaultAngle);
    const targetRef = React.useRef(defaultAngle);
    const velocityRef = React.useRef(0);
    const flingRef = React.useRef<Fling>({
      delta: 0,
      stiffness: 70,
      damping: 11,
    });
    const frameRef = React.useRef<number | null>(null);
    const lastRef = React.useRef(0);
    const onSettleRef = React.useRef(onSettle);
    onSettleRef.current = onSettle;

    const paint = React.useCallback(() => {
      const angle = angleRef.current;
      if (armRef.current) {
        armRef.current.style.transform = `rotate(${angle}deg)`;
      }
      // Counter-rotate the ball so its highlight and contact shadow stay put,
      // as if lit by a fixed source rather than tumbling with the arm.
      if (ballRef.current) {
        ballRef.current.style.transform = `rotate(${-angle}deg)`;
      }
    }, []);

    const step = React.useCallback(
      (now: number) => {
        const dt = Math.min((now - lastRef.current) / 1000, 0.064);
        lastRef.current = now;

        const { stiffness, damping } = flingRef.current;
        const substeps = Math.max(1, Math.ceil(dt / 0.004));
        const h = dt / substeps;

        for (let i = 0; i < substeps; i += 1) {
          const acceleration =
            -stiffness * (angleRef.current - targetRef.current) -
            damping * velocityRef.current;
          velocityRef.current += acceleration * h;
          angleRef.current += velocityRef.current * h;
        }

        const atRest =
          Math.abs(angleRef.current - targetRef.current) < 0.05 &&
          Math.abs(velocityRef.current) < 0.5;

        if (atRest) {
          angleRef.current = targetRef.current;
          velocityRef.current = 0;
          frameRef.current = null;
          paint();
          onSettleRef.current?.(targetRef.current);
          return;
        }

        paint();
        frameRef.current = requestAnimationFrame(step);
      },
      [paint]
    );

    const swing = React.useCallback(() => {
      if (disabled) {
        return;
      }

      const fling = nextFling();
      flingRef.current = fling;
      targetRef.current += fling.delta;

      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion) {
        angleRef.current = targetRef.current;
        velocityRef.current = 0;
        paint();
        onSettleRef.current?.(targetRef.current);
        return;
      }

      if (frameRef.current == null) {
        lastRef.current = performance.now();
        frameRef.current = requestAnimationFrame(step);
      }
    }, [disabled, paint, step]);

    React.useEffect(() => {
      paint();
      return () => {
        if (frameRef.current != null) {
          cancelAnimationFrame(frameRef.current);
          frameRef.current = null;
        }
      };
    }, [paint]);

    return (
      <div
        className={SubframeUtils.twClassNames(
          "group/swinger relative flex-none select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent-border-emphasis focus-visible:ring-offset-2",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          className
        )}
        style={{ width: box, height: box }}
        ref={ref}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-label="Swing the knob"
        onClick={(event) => {
          swing();
          onClick?.(event);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            swing();
          }
          onKeyDown?.(event);
        }}
        {...otherProps}
      >
        {/* Rotates around the pivot at the center of the box. */}
        <div
          className="absolute left-1/2 top-1/2 h-0 w-0"
          ref={armRef}
          style={{ transform: `rotate(${defaultAngle}deg)`, willChange: "transform" }}
        >
          {/* Capsule running from the pivot out to the ball. */}
          <div
            className="absolute rounded-full border border-solid border-neutral-200/70 shadow-sm"
            style={{
              left: -pivot / 2,
              top: -arm / 2,
              width: reach + pivot / 2,
              height: arm,
              backgroundImage:
                "linear-gradient(180deg, #ffffff 0%, #f4f1ed 55%, #e5e0d8 100%)",
            }}
          />
          {/* Pivot collar with its accent pin. */}
          <div
            className="absolute flex items-center justify-center rounded-full border border-solid border-neutral-200/70 bg-white shadow-sm"
            style={{
              left: -pivot / 2,
              top: -pivot / 2,
              width: pivot,
              height: pivot,
            }}
          >
            <div
              className="rounded-full bg-accent-fill"
              style={{
                width: Math.max(3, pivot * 0.22),
                height: Math.max(3, pivot * 0.22),
              }}
            />
          </div>
          {/* Ball, counter-rotated so its shading stays lit from above-left. */}
          <div
            className="absolute rounded-full"
            ref={ballRef}
            style={{
              left: reach - size / 2,
              top: -size / 2,
              width: size,
              height: size,
              transform: `rotate(${-defaultAngle}deg)`,
              willChange: "transform",
              backgroundImage:
                "radial-gradient(circle at 32% 26%, #ffffff 0%, #f6f4f1 34%, #ddd8d0 74%, #c2bcb2 100%)",
              boxShadow:
                "0 10px 16px -8px rgb(28 22 16 / 0.32), 0 2px 4px rgb(28 22 16 / 0.10), inset 0 -2px 6px rgb(28 22 16 / 0.06)",
            }}
          />
        </div>
      </div>
    );
  }
);

export const Swinger = SwingerRoot;
