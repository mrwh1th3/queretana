import { Fragment } from "react";
import { MARQUEE_ITEMS } from "@/content/landing";

export function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div data-rv="up" style={{ padding: "34px 0 10px", display: "flex", justifyContent: "center" }}>
      <div style={{ width: 720, maxWidth: "90vw", overflow: "hidden", position: "relative", WebkitMaskImage: "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)" }}>
        <div style={{ display: "flex", gap: 44, width: "max-content", animation: "lqmq 26s linear infinite" }}>
          {items.map((item, i) => (
            <Fragment key={i}>
              <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: ".18em", textTransform: "uppercase", color: "#8a917d", whiteSpace: "nowrap" }}>{item}</span>
              <span style={{ color: "var(--lqw,#c2643f)" }}>·</span>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
