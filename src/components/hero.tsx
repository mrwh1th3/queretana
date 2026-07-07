import Image from "next/image";
import { HERO_IMG } from "@/content/landing";

export function Hero() {
  return (
    <div id="top" style={{ maxWidth: 1080, margin: "0 auto", padding: "150px 24px 40px", textAlign: "center" }}>
      <h1 data-rv="blur" style={{ fontFamily: "'Lora',serif", fontSize: "clamp(44px,7vw,84px)", lineHeight: 1.02, fontWeight: 700, letterSpacing: "-.02em", margin: "0 0 22px", textWrap: "balance" }}>
        El pulmón verde<br />
        <em style={{ fontStyle: "italic", color: "var(--lqa,#2f6b3f)" }}>de Querétaro</em>
      </h1>
      <p data-rv="up" style={{ fontSize: 18, lineHeight: 1.6, color: "#5a6152", margin: "0 auto 30px", maxWidth: 520, textWrap: "pretty" }}>
        95 hectáreas de lagos, senderos y deporte en Jurica Poniente. Entrada libre, todos los días.
      </p>
      <div data-rv="up" style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 26 }}>
        <a href="#hacer" className="lq-hv-hero" style={{ display: "inline-flex", alignItems: "center", background: "var(--lqa,#2f6b3f)", color: "#fff", borderRadius: 12, padding: "16px 28px", fontSize: 15.5, fontWeight: 800, textDecoration: "none", boxShadow: "0 8px 24px var(--lqash,rgba(47,107,63,.32))", transition: "box-shadow .5s cubic-bezier(.22,.61,.36,1)" }}>Explorar el parque</a>
        <a href="#llegar" className="lq-hv-ghost" style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,.8)", color: "#22301f", border: "1px solid rgba(0,0,0,.1)", borderRadius: 12, padding: "16px 28px", fontSize: 15.5, fontWeight: 800, textDecoration: "none", transition: "box-shadow .5s cubic-bezier(.22,.61,.36,1), color .3s ease" }}>Cómo llegar</a>
      </div>
      <div data-rv="up" style={{ display: "flex", justifyContent: "center", marginBottom: 52 }}>
        <a href="#imperdibles" className="lq-hv-link" style={{ fontSize: 13.5, fontWeight: 700, color: "#5a6152", textDecoration: "underline", textUnderlineOffset: 4, textDecorationColor: "var(--lqab,rgba(47,107,63,.35))", transition: "color .3s ease" }}>Conoce la app del parque (próximamente en tiendas)</a>
      </div>
      <div data-rv="scale" style={{ position: "relative", height: "min(58vh,520px)", borderRadius: 32, overflow: "hidden", boxShadow: "0 30px 70px rgba(34,48,31,.22)" }}>
        <div style={{ position: "absolute", inset: "-4%", background: "linear-gradient(180deg,#f6e3c8 0%,#eccfa6 40%,#d9a877 58%,#aecfe8 58%,#94bcdc 100%)", animation: "lqkb 18s ease-in-out infinite alternate", transformOrigin: "50% 62%" }}>
          <div style={{ position: "absolute", left: "50%", top: "58%", width: 120, height: 120, margin: "-104px 0 0 -60px", borderRadius: "50%", background: "#c2643f", opacity: 0.92 }} />
          <div style={{ position: "absolute", left: "-12%", bottom: "42%", width: "58%", height: "24%", background: "#4c8a5c", borderRadius: "60% 40% 0 0/100% 100% 0 0", opacity: 0.82 }} />
          <div style={{ position: "absolute", right: "-14%", bottom: "42%", width: "64%", height: "19%", background: "#2f6b3f", borderRadius: "45% 55% 0 0/100% 100% 0 0", opacity: 0.9 }} />
          <div style={{ position: "absolute", left: "44%", bottom: "32%", width: "12%", height: 6, borderRadius: 999, background: "rgba(244,241,232,.55)" }} />
          <div style={{ position: "absolute", left: "39%", bottom: "23%", width: "22%", height: 6, borderRadius: 999, background: "rgba(244,241,232,.4)" }} />
          <div style={{ position: "absolute", left: "46%", bottom: "14%", width: "10%", height: 6, borderRadius: 999, background: "rgba(244,241,232,.3)" }} />
          <div style={{ position: "absolute", left: "12%", bottom: "26%", width: "32%", height: 8, background: "#8a5a3b", borderRadius: 4, transform: "rotate(3deg)", transformOrigin: "left" }} />
        </div>
        <Image
          src={HERO_IMG.src}
          alt="Parque La Queretana"
          width={HERO_IMG.width}
          height={HERO_IMG.height}
          priority
          style={{ position: "absolute", inset: "-4%", width: "108%", height: "108%", objectFit: "cover", animation: "lqkb 18s ease-in-out infinite alternate" }}
        />
      </div>
    </div>
  );
}
