"use client";

import { useState, type CSSProperties } from "react";
import { FAQS } from "@/content/landing";

const plusStyle = (open: boolean): CSSProperties => ({
  width: 34,
  height: 34,
  flex: "none",
  borderRadius: "50%",
  border: "1.5px solid var(--lqab,rgba(47,107,63,.35))",
  color: "var(--lqa,#2f6b3f)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 19,
  fontWeight: 600,
  transition: "transform .45s cubic-bezier(.22,.61,.36,1), background .3s ease",
  ...(open ? { transform: "rotate(45deg)", background: "var(--lqasf,rgba(47,107,63,.12))" } : {}),
});

const answerStyle = (open: boolean): CSSProperties => ({
  overflow: "hidden",
  transition: "max-height .55s cubic-bezier(.22,.61,.36,1), opacity .45s ease",
  ...(open ? { maxHeight: 220, opacity: 1 } : { maxHeight: 0, opacity: 0 }),
});

export function FaqList() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 14, alignItems: "start" }}>
      {FAQS.map((f, i) => {
        const open = faqOpen === i;
        return (
          <div
            key={f.q}
            data-rv="up"
            onClick={() => setFaqOpen(open ? null : i)}
            className="lq-hv-faq"
            style={{ background: "rgba(255,255,255,.8)", border: "1px solid rgba(0,0,0,.06)", borderRadius: 20, padding: "20px 22px", cursor: "pointer", transition: "background .3s ease" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ flex: 1, fontSize: 15.5, fontWeight: 800, lineHeight: 1.35 }}>{f.q}</span>
              <span style={plusStyle(open)}>+</span>
            </div>
            <div style={answerStyle(open)}>
              <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.6, color: "#5a6152" }}>{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
