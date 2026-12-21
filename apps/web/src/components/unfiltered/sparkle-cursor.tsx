"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";

const CURSOR_CLASS = "unfiltered-sparkle-cursor";
const CURSOR_SIZE = 36;
// Primary large sparkle sits on the left-center of the tight cropped artwork.
const HOTSPOT_X = 10;
const HOTSPOT_Y = 15;

const emptySubscribe = () => () => {};
const getClientSnapshot = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const getServerSnapshot = () => false;

export function SparkleCursor() {
  const isDesktopPointer = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );
  const cursorRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!isDesktopPointer) return;

    const root = document.documentElement;
    const el = cursorRef.current;
    if (!el) return;

    let rafId: number | null = null;
    let latestX = -999;
    let latestY = -999;
    let isVisible = false;

    const updatePosition = () => {
      rafId = null;
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${latestX - HOTSPOT_X}px, ${latestY - HOTSPOT_Y}px, 0)`;
    };

    const handleMouseMove = (event: MouseEvent) => {
      latestX = event.clientX;
      latestY = event.clientY;
      if (!isVisible) {
        isVisible = true;
        el.style.opacity = "1";
      }
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      el.style.opacity = "0";
    };

    const handleMouseEnter = () => {
      if (latestX >= 0 && latestY >= 0) {
        isVisible = true;
        el.style.opacity = "1";
      }
    };

    root.classList.add(CURSOR_CLASS);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      root.classList.remove(CURSOR_CLASS);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isDesktopPointer]);

  if (!isDesktopPointer) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={cursorRef}
      src="/cursors/unfiltered-sparkles.png"
      alt=""
      aria-hidden="true"
      width={CURSOR_SIZE}
      height={CURSOR_SIZE}
      draggable={false}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: `${CURSOR_SIZE}px`,
        height: `${CURSOR_SIZE}px`,
        objectFit: "contain",
        imageRendering: "pixelated",
        pointerEvents: "none",
        userSelect: "none",
        zIndex: 9999,
        opacity: 0,
        willChange: "transform",
        transform: "translate3d(-999px, -999px, 0)",
      }}
    />
  );
}
