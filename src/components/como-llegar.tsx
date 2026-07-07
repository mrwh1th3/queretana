import Image from "next/image";
import { MAPA_IMG } from "@/content/landing";

const TRANSPORTES = [
  { modo: "AUTO", detalle: "Recomendado · estacionamientos amplios y gratuitos" },
  { modo: "BUS", detalle: "Aún sin rutas directas · considera taxi o app de viaje" },
  { modo: "BICI", detalle: "Biciestacionamiento gratuito en los accesos" },
] as const;

export function ComoLlegar() {
  return (
    <div id="llegar" style={{ maxWidth: 1080, margin: "0 auto", padding: "10px 24px 90px", scrollMarginTop: 90 }}>
      <div data-rv="scale" style={{ background: "linear-gradient(135deg,var(--lqa,#2f6b3f),var(--lqad,#245232))", borderRadius: 34, padding: "54px 44px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 36, alignItems: "center", boxShadow: "0 30px 70px rgba(34,48,31,.28)" }}>
        <div>
          <h2 style={{ fontFamily: "'Lora',serif", fontSize: "clamp(30px,4vw,44px)", fontWeight: 700, lineHeight: 1.08, margin: "0 0 16px", color: "#f4f1e8", letterSpacing: "-.015em" }}>Cómo llegar</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, color: "rgba(244,241,232,.85)", margin: "0 0 22px" }}>
            Jurica Poniente, Santiago de Querétaro. El tip local: busca la <strong style={{ color: "#f4f1e8" }}>Secundaria &quot;Esperanza Cabrera&quot;</strong> en tu app de mapas y sigue las señales del parque.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 26 }}>
            {TRANSPORTES.map((t) => (
              <div key={t.modo} style={{ display: "flex", gap: 12, alignItems: "center", background: "rgba(244,241,232,.1)", border: "1px solid rgba(244,241,232,.15)", borderRadius: 14, padding: "12px 16px" }}>
                <span style={{ flex: "none", minWidth: 46, textAlign: "center", background: "rgba(244,241,232,.15)", color: "#f4f1e8", fontWeight: 800, fontSize: 11.5, borderRadius: 8, padding: "5px 8px" }}>{t.modo}</span>
                <span style={{ fontSize: 13.5, color: "rgba(244,241,232,.9)" }}>{t.detalle}</span>
              </div>
            ))}
          </div>
          <a href="https://www.google.com/maps/search/Parque+La+Queretana+Quer%C3%A9taro" target="_blank" rel="noreferrer" className="lq-hv-maps" style={{ display: "inline-flex", alignItems: "center", background: "#f4f1e8", color: "#22301f", borderRadius: 12, padding: "15px 28px", fontSize: 15, fontWeight: 800, textDecoration: "none", transition: "box-shadow .5s cubic-bezier(.22,.61,.36,1), color .3s ease" }}>Abrir en Google Maps</a>
        </div>
        <div style={{ position: "relative", height: 330, borderRadius: 24, overflow: "hidden", background: "#dcead2" }}>
          <div style={{ position: "absolute", left: "-6%", top: "-6%", width: "44%", height: "34%", background: "#cfe3c0", borderRadius: "48% 52% 60% 40%/55% 45% 55% 45%" }} />
          <div style={{ position: "absolute", right: "-5%", bottom: "-9%", width: "50%", height: "32%", background: "#cfe3c0", borderRadius: "55% 45% 48% 52%/45% 55% 45% 55%" }} />
          <div style={{ position: "absolute", left: "56%", top: "20%", width: "28%", height: "20%", background: "#aecfe8", borderRadius: "60% 40% 55% 45%/50% 50% 60% 40%" }} />
          <Image
            src={MAPA_IMG.src}
            alt="Mapa oficial del parque"
            width={MAPA_IMG.width}
            height={MAPA_IMG.height}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", left: "44%", top: "48%", transform: "translate(-50%,-50%)", display: "flex", flexDirection: "column", alignItems: "center", zIndex: 2 }}>
            <div style={{ width: 44, height: 44, borderRadius: "50% 50% 50% 8px", background: "var(--lqw,#c2643f)", border: "3px solid #fff", boxShadow: "0 6px 16px rgba(0,0,0,.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
            </div>
            <div style={{ marginTop: 6, background: "rgba(255,255,255,.94)", borderRadius: 999, padding: "5px 13px", fontSize: 12, fontWeight: 800, color: "#3a4536", boxShadow: "0 2px 8px rgba(0,0,0,.15)" }}>Parque La Queretana</div>
          </div>
          <div style={{ position: "absolute", left: 12, bottom: 12, background: "rgba(255,255,255,.85)", borderRadius: 8, padding: "4px 10px", fontFamily: "ui-monospace,monospace", fontSize: 9.5, color: "#5a6152" }}>Jurica Poniente · Querétaro</div>
        </div>
      </div>
    </div>
  );
}
