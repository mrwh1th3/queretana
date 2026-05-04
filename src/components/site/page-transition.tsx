"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const TITLE = "LA QUERETANA";
const DURATION = 1500;

export function PageTransition() {
  const pathname = usePathname();
  const isFirst = useRef(true);
  const [visible, setVisible] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    setAnimKey((k) => k + 1);
    setVisible(true);
    const t = window.setTimeout(() => setVisible(false), DURATION);
    return () => window.clearTimeout(t);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      key={animKey}
      aria-hidden
      className="page-transition pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-primary"
        style={{
          animation: `wave-cover ${DURATION}ms cubic-bezier(0.7, 0, 0.3, 1) forwards`,
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(255,255,255,0.22), transparent 55%), radial-gradient(circle at 0% 100%, rgba(0,0,0,0.18), transparent 60%)",
        }}
      />

      <div
        className="absolute inset-0 grid place-items-center"
        style={{
          animation: `wave-content ${DURATION}ms ease-in-out forwards`,
        }}
      >
        <h1 className="flex select-none gap-[0.04em] text-4xl font-semibold tracking-[-0.02em] text-primary-foreground sm:text-6xl md:text-7xl">
          {TITLE.split("").map((c, i) => (
            <span
              key={`${animKey}-${i}`}
              className="inline-block opacity-0"
              style={{
                animation: `letter-rise 0.55s ease-out forwards, letter-fade 0.4s ease-in forwards`,
                animationDelay: `${300 + i * 55}ms, ${DURATION - 350}ms`,
              }}
            >
              {c === " " ? " " : c}
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
}
