import { STATS } from "@/content/landing";

export function Stats() {
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "50px 24px 70px" }}>
      <div data-rv="up" style={{ background: "rgba(255,255,255,.7)", border: "1px solid rgba(0,0,0,.06)", borderRadius: 30, padding: "44px 30px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 26, textAlign: "center" }}>
        {STATS.map((s) => (
          <div key={s.label}>
            <div
              data-count={s.count}
              data-dec={s.dec}
              data-suf={s.suf}
              style={{ fontFamily: "'Lora',serif", fontSize: 46, fontWeight: 700, color: "var(--lqa,#2f6b3f)" }}
            >
              0{s.suf}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6b7263", letterSpacing: ".06em", textTransform: "uppercase" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
