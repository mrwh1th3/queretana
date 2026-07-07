import Image from "next/image";
import { ACTIVITIES } from "@/content/landing";

export function Activities() {
  return (
    <div id="hacer" style={{ maxWidth: 1080, margin: "0 auto", padding: "70px 24px 30px", scrollMarginTop: 90 }}>
      <div data-rv="left" style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--lqw,#c2643f)", marginBottom: 12 }}>Qué hacer</div>
      <h2 data-rv="left" style={{ fontFamily: "'Lora',serif", fontSize: "clamp(32px,4.5vw,52px)", fontWeight: 700, lineHeight: 1.05, margin: "0 0 44px", maxWidth: 640, letterSpacing: "-.015em" }}>
        Un plan distinto<br />cada visita
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
        {ACTIVITIES.map((a) => (
          <div key={a.name} data-rv="up" className="lq-hv-card" style={{ background: "rgba(255,255,255,.85)", border: "1px solid rgba(0,0,0,.06)", borderRadius: 26, overflow: "hidden", boxShadow: "0 4px 14px rgba(34,48,31,.07)", transition: "transform .5s cubic-bezier(.22,.61,.36,1), box-shadow .5s ease" }}>
            <div style={{ position: "relative", height: 190, overflow: "hidden" }}>
              <div style={a.scene}>
                {a.shapes.map((shape, i) => (
                  <div key={i} style={shape} />
                ))}
              </div>
              <Image
                src={a.img.src}
                alt={a.name}
                width={a.img.width}
                height={a.img.height}
                style={{ position: "absolute", inset: "-5%", width: "110%", height: "110%", objectFit: "cover", animation: "lqkb 16s ease-in-out infinite alternate" }}
              />
              <span style={{ position: "absolute", left: 14, top: 14, background: "rgba(244,241,232,.92)", backdropFilter: "blur(6px)", borderRadius: 999, padding: "6px 13px", fontSize: 11, fontWeight: 800, color: "var(--lqa,#2f6b3f)" }}>{a.tag}</span>
            </div>
            <div style={{ padding: "20px 22px 22px", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Lora',serif", fontSize: 21, fontWeight: 700, marginBottom: 4 }}>{a.name}</div>
                <div style={{ fontSize: 13.5, color: "#6b7263", lineHeight: 1.5 }}>{a.meta}</div>
              </div>
              <span className="lq-hv-arrow" style={{ width: 42, height: 42, flex: "none", borderRadius: "50%", border: "1.5px solid var(--lqab,rgba(47,107,63,.35))", color: "var(--lqa,#2f6b3f)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, transition: "transform .45s cubic-bezier(.22,.61,.36,1), background .3s ease" }}>↗</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
