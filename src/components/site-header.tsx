export function SiteHeader() {
  return (
    <div style={{ position: "fixed", top: 18, left: 0, right: 0, zIndex: 100, display: "flex", justifyContent: "center", padding: "0 20px" }}>
      <div style={{ width: 740, maxWidth: "100%", display: "flex", alignItems: "center", gap: 15, background: "rgba(244,241,232,.72)", backdropFilter: "blur(18px) saturate(160%)", border: "1px solid rgba(255,255,255,.5)", borderRadius: 16, padding: "9px 10px 9px 18px", boxShadow: "0 8px 30px rgba(34,48,31,.14)" }}>
        <a href="#top" style={{ fontFamily: "'Lora',serif", fontSize: 17, fontWeight: 700, color: "#22301f", textDecoration: "none", letterSpacing: "-.01em" }}>La Queretana</a>
        <div style={{ flex: 1 }} />
        <a href="#hacer" style={{ fontSize: 13, fontWeight: 700, color: "#3a4536", textDecoration: "none" }}>Qué hacer</a>
        <a href="#imperdibles" style={{ fontSize: 13, fontWeight: 700, color: "#3a4536", textDecoration: "none" }}>Imperdibles</a>
        <a href="#faq" style={{ fontSize: 13, fontWeight: 700, color: "#3a4536", textDecoration: "none" }}>Preguntas</a>
        <a href="#llegar" className="lq-hv-in44" style={{ display: "inline-flex", alignItems: "center", background: "var(--lqa,#2f6b3f)", color: "#fff", borderRadius: 10, padding: "10px 18px", fontSize: 13, fontWeight: 800, textDecoration: "none", transition: "box-shadow .5s cubic-bezier(.22,.61,.36,1)" }}>Cómo llegar</a>
      </div>
    </div>
  );
}
