"use client";

import { useEffect, useRef } from "react";

interface RevealGridProps {
  children: React.ReactNode;
  className: string;
}

export function RevealGrid({ children, className }: RevealGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (
      !grid ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    grid.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          grid.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} ref={gridRef}>
      {children}
    </div>
  );
}
