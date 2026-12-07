"use client";

import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    const updateHover = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      cursor.classList.toggle("is-hovering", Boolean(element?.closest("a, button, [role='button']")));
    };
    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      updateHover(event.target);
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursor.classList.add("is-visible");
      });
    };
    const press = () => cursor.classList.add("is-pressed");
    const release = () => cursor.classList.remove("is-pressed");
    const hover = (event: PointerEvent) => updateHover(event.target);
    const leave = () => cursor.classList.remove("is-visible", "is-hovering", "is-pressed");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointerover", hover, { passive: true });
    window.addEventListener("pointerleave", leave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointerover", hover);
      window.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={cursorRef} className="cursor-trail" aria-hidden="true" />;
}
