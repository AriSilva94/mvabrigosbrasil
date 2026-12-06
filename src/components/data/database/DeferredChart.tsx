"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ChartPlaceholder() {
  return (
    <div
      aria-hidden
      className="h-[460px] w-full animate-pulse rounded-xl border border-slate-200 bg-slate-50"
    />
  );
}

type DeferredChartProps = {
  children: ReactNode;
};

export default function DeferredChart({ children }: DeferredChartProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="min-w-0">
      {isVisible ? children : <ChartPlaceholder />}
    </div>
  );
}
