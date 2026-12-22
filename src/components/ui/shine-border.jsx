"use client";
import * as React from "react"

import { cn } from "@/lib/utils"

// One shared observer: the shine only runs while on screen.
let shineObserver;
function observeShine(el) {
  shineObserver ??= new IntersectionObserver((entries) => {
    for (const e of entries) e.target.firstElementChild.style.animationPlayState = e.isIntersecting ? "running" : "paused";
  });
  shineObserver.observe(el);
  return () => shineObserver.unobserve(el);
}

/**
 * Shine Border
 *
 * An animated background border effect component with configurable properties.
 */
export function ShineBorder({
  borderWidth = 1,
  duration = 14,
  shineColor = "#000000",
  className,
  style,
  ...props
}) {
  const ref = React.useRef(null);
  React.useEffect(() => observeShine(ref.current), []);
  // The gradient lives on an oversized inner layer that is moved with a transform (runs on the GPU).
  // Animating background-position instead repainted the whole border on every frame.
  return (
    <div
      ref={ref}
      style={{
        "--border-width": `${borderWidth}px`,
        "--duration": `${duration}s`,
        mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        padding: "var(--border-width)",
        ...style,
      }}
      className={cn("pointer-events-none absolute inset-0 size-full overflow-hidden rounded-[inherit]", className)}
      {...props}>
      <div
        className="motion-safe:animate-shine absolute left-0 top-0 h-[300%] w-[300%] will-change-transform"
        style={{
          animationPlayState: "paused",
          backgroundImage: `radial-gradient(transparent,transparent, ${
            Array.isArray(shineColor) ? shineColor.join(",") : shineColor
          },transparent,transparent)`,
        }} />
    </div>
  );
}
