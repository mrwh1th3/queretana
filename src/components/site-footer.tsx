export function SiteFooter() {
  return (
    <div style={{ background: "linear-gradient(180deg,#22301f,#1a2418)", padding: "44px 24px 26px", overflow: "hidden" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div data-rv="up" style={{ fontFamily: "'Lora',serif", fontSize: "clamp(52px,10.5vw,130px)", fontWeight: 700, lineHeight: 0.95, color: "rgba(244,241,232,.14)", letterSpacing: "-.03em", whiteSpace: "nowrap", marginBottom: 30 }}>La Queretana</div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18, borderTop: "1px solid rgba(244,241,232,.12)", paddingTop: 20 }}>
          <div style={{ fontSize: 12.5, color: "rgba(244,241,232,.65)" }}>Todos los días · 7:00 – 20:00 h · Entrada libre · Jurica Poniente, Querétaro</div>
          <div style={{ flex: 1 }} />
          <a href="#top" className="lq-hv-footer" style={{ display: "inline-flex", alignItems: "center", background: "rgba(244,241,232,.08)", color: "#f4f1e8", border: "1px solid rgba(244,241,232,.25)", borderRadius: 10, padding: "9px 16px", fontSize: 12.5, fontWeight: 700, textDecoration: "none", transition: "box-shadow .5s cubic-bezier(.22,.61,.36,1)" }}>La app del parque · próximamente</a>
        </div>
      </div>
    </div>
  );
}
