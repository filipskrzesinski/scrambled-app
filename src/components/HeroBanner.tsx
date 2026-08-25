"use client";

import { useEffect, useRef } from "react";
import { CurrentDateTime } from "@/src/components/CurrentDateTime";
import {
  RESTAURANT_NAME,
  RESTAURANT_ADDRESS,
  RESTAURANT_IMAGE_URL,
} from "@/src/lib/data";

/** Max vertical travel of the image, in px, across a full pass through the viewport. */
const PARALLAX_RANGE = 48;

export function HeroBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const banner = bannerRef.current;
    const image = imageRef.current;
    if (!banner || !image) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = banner.getBoundingClientRect();
      // -1 when the banner sits just below the viewport, 1 when just above it.
      const progress =
        (rect.top + rect.height / 2 - window.innerHeight / 2) /
        ((window.innerHeight + rect.height) / 2);
      const offset = Math.max(-1, Math.min(1, progress)) * PARALLAX_RANGE;
      image.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={bannerRef}
      className="flex h-80 w-full max-w-[768px] flex-none flex-col items-center justify-center gap-8 overflow-hidden rounded-xl relative"
    >
      <div className="flex flex-col items-center justify-center gap-1 absolute z-10">
        <span className="text-heading-1 font-heading-1 text-white">
          {RESTAURANT_NAME}
        </span>
        <span className="text-body font-body text-white">
          {RESTAURANT_ADDRESS}
        </span>
        <div className="mt-1">
          <CurrentDateTime />
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex h-1.5 w-1.5 flex-none items-start rounded-full bg-[#4ade80]" />
          <span className="text-caption font-caption text-white">
            Now open
          </span>
        </div>
      </div>
      {/* No radius on the overlay or image: the banner clips both to its own rounded-xl. */}
      <div className="flex w-full flex-col items-start gap-2 overflow-hidden bg-[#00000033] px-2 py-2 absolute inset-0 z-[1] backdrop-blur-sm" />
      <img
        ref={imageRef}
        className="min-h-[0px] w-full grow shrink-0 basis-0 object-cover scale-125 will-change-transform"
        src={RESTAURANT_IMAGE_URL}
        alt={RESTAURANT_NAME}
      />
    </div>
  );
}
