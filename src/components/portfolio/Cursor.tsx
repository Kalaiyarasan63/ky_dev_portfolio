import { useEffect, useRef } from "react";

export const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let mx = 0, my = 0, rx = 0, ry = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`;
    };
    const tick = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0)`;
      requestAnimationFrame(tick);
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a,button,[data-cursor='hover']")) ringRef.current?.classList.add("scale-[1.6]");
      else ringRef.current?.classList.remove("scale-[1.6]");
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    tick();
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", onOver); };
  }, []);

  return (
    <>
      <div ref={dotRef} className="hidden md:block fixed top-0 left-0 w-2 h-2 rounded-full bg-primary z-[9999] pointer-events-none" style={{ boxShadow: "0 0 12px hsl(var(--primary))" }} />
      <div ref={ringRef} className="hidden md:block fixed top-0 left-0 w-9 h-9 rounded-full border-2 border-primary/50 z-[9998] pointer-events-none transition-transform duration-200" />
    </>
  );
};
