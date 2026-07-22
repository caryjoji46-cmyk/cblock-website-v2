import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  
  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  const [hovered, setHovered] = useState<boolean>(false);
  const [clickActive, setClickActive] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(true);

  useEffect(() => {
    // Detect mobile / touch devices
    const touchCheck = 
      window.matchMedia("(pointer: coarse)").matches || 
      'ontouchstart' in window || 
      navigator.maxTouchPoints > 0;
      
    setIsTouchDevice(touchCheck);
    if (touchCheck) return;

    // Initially hide until mouse starts moving to avoid cursor appearing stuck at (0,0)
    const onFirstMove = (e: MouseEvent) => {
      setIsVisible(true);
      mousePos.current = { x: e.clientX, y: e.clientY };
      dotPos.current = { x: e.clientX, y: e.clientY };
      ringPos.current = { x: e.clientX, y: e.clientY };
      window.removeEventListener("mousemove", onFirstMove);
    };
    window.addEventListener("mousemove", onFirstMove);

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Dynamically inject cursor coordinates relative to glassmorphic cards
      const target = e.target as HTMLElement;
      if (target) {
        const card = target.closest(".liquid-glass, .liquid-glass-strong") as HTMLElement;
        if (card) {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty("--mouse-x", `${x}px`);
          card.style.setProperty("--mouse-y", `${y}px`);
        }
      }
    };

    const onMouseDown = () => setClickActive(true);
    const onMouseUp = () => setClickActive(false);

    // Detect hovers on interactive links, buttons, and custom triggers
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") ||
        target.closest(".interactive-hover") ||
        target.classList.contains("interactive-hover");
        
      setHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("mouseover", onMouseOver);

    // Core high-performance linear interpolation (lerp) loop
    let animId: number;
    const updatePosition = () => {
      const lerpDot = 0.35; // Snappy
      const lerpRing = 0.12; // Smooth and fluid

      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * lerpDot;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * lerpDot;

      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * lerpRing;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * lerpRing;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = `${dotPos.current.x}px`;
        cursorDotRef.current.style.top = `${dotPos.current.y}px`;
      }
      if (cursorRingRef.current) {
        cursorRingRef.current.style.left = `${ringPos.current.x}px`;
        cursorRingRef.current.style.top = `${ringPos.current.y}px`;
      }

      animId = requestAnimationFrame(updatePosition);
    };

    animId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", onFirstMove);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Core Cursor Dot */}
      <div
        ref={cursorDotRef}
        className={`custom-cursor fixed pointer-events-none z-[10000] rounded-full transition-transform duration-200 -translate-x-1/2 -translate-y-1/2 mix-blend-difference ${
          hovered ? "scale-150 bg-accent" : "bg-white"
        } ${clickActive ? "scale-75" : ""}`}
        style={{
          width: "8px",
          height: "8px",
        }}
      />
      {/* Fluid Outer Ring */}
      <div
        ref={cursorRingRef}
        className={`custom-cursor-ring fixed pointer-events-none z-[9999] rounded-full transition-all duration-300 -translate-x-1/2 -translate-y-1/2 border border-solid ${
          hovered 
            ? "w-[50px] h-[50px] border-accent bg-accent/5" 
            : "w-[30px] h-[30px] border-white/20 bg-transparent"
        } ${clickActive ? "scale-90 opacity-65" : ""}`}
      />
    </>
  );
}
