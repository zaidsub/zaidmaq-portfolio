import { useEffect } from "react";

/** Subtle dot grid with a faint light that follows the cursor. */
export function Background() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <div className="dots" />
      <div className="spotlight" />
    </div>
  );
}
