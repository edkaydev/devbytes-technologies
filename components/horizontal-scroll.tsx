"use client";

import { useEffect, useRef, type ReactNode } from "react";

const HEADER_OFFSET = 78;

export default function HorizontalScroll({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!container || !sticky || !track) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 961px)");
    let raf = 0;
    let distance = 0;
    let stickyHeight = 0;
    let active = false;

    const clamp = (value: number) => Math.min(1, Math.max(0, value));

    const update = () => {
      if (!active) return;
      const rect = container.getBoundingClientRect();
      const progress = distance > 0 ? clamp((HEADER_OFFSET - rect.top) / distance) : 0;
      track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
    };

    const measure = () => {
      if (!active) return;
      stickyHeight = sticky.getBoundingClientRect().height;
      distance = Math.max(0, track.scrollWidth - sticky.clientWidth);
      container.style.height = `${Math.ceil(stickyHeight + distance)}px`;
      update();
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
    };

    const onFocusIn = (event: FocusEvent) => {
      if (!active) return;
      const target = event.target as HTMLElement | null;
      if (!target || !track.contains(target)) return;
      const trackRect = track.getBoundingClientRect();
      const itemRect = target.getBoundingClientRect();
      const left = itemRect.left - trackRect.left;
      const desired = Math.min(distance, Math.max(0, left - 24));
      const start = window.scrollY + container.getBoundingClientRect().top - HEADER_OFFSET;
      window.scrollTo({ top: start + desired, behavior: "auto" });
    };

    const setMode = () => {
      const enabled = desktopQuery.matches && !motionQuery.matches;
      if (enabled === active) {
        if (enabled) measure();
        return;
      }
      active = enabled;
      container.classList.toggle("is-pinned", active);
      track.classList.toggle("is-pinned-track", active);
      if (!active) {
        container.style.height = "";
        track.style.transform = "";
        distance = 0;
        return;
      }
      measure();
    };

    setMode();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    track.addEventListener("focusin", onFocusIn);
    const observer = new ResizeObserver(() => {
      if (active) measure();
    });
    observer.observe(track);
    motionQuery.addEventListener("change", setMode);
    desktopQuery.addEventListener("change", setMode);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      track.removeEventListener("focusin", onFocusIn);
      observer.disconnect();
      motionQuery.removeEventListener("change", setMode);
      desktopQuery.removeEventListener("change", setMode);
    };
  }, []);

  return (
    <div ref={containerRef} className={`h-scroll ${className}`} role="region" aria-label={label} tabIndex={0}>
      <div ref={stickyRef} className="h-scroll-sticky">
        <div ref={trackRef} className="h-scroll-track">
          {children}
        </div>
      </div>
    </div>
  );
}
