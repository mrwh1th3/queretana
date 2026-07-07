import Image from "next/image";
import { IMPERDIBLE_IMGS } from "@/content/landing";

export function Imperdibles() {
  return (
    <div id="imperdibles" style={{ maxWidth: 1080, margin: "0 auto", padding: "20px 24px 80px", scrollMarginTop: 90 }}>
      <div data-rv="left" style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--lqw,#c2643f)", marginBottom: 12 }}>Los imperdibles</div>
      <h2 data-rv="left" style={{ fontFamily: "'Lora',serif", fontSize: "clamp(32px,4.5vw,52px)", fontWeight: 700, lineHeight: 1.05, margin: "0 0 50px", letterSpacing: "-.015em" }}>
        Lo que la gente<br />no se pierde
      </h2>

      <div style={{ position: "sticky", top: 104, marginBottom: 36, background: "var(--lqa,#2f6b3f)", borderRadius: 30, padding: 0, overflow: "hidden", boxShadow: "0 24px 60px rgba(34,48,31,.25)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div style={{ padding: "44px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(244,241,232,.6)", marginBottom: 14 }}>01 · Naturaleza</div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 34, fontWeight: 700, color: "#f4f1e8", lineHeight: 1.1, marginBottom: 14 }}>El atardecer desde el lago</div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(244,241,232,.85)" }}>Rema entre patos y garzas o míralo desde el muelle mirador. El plan favorito de los visitantes, y es gratis.</p>
        </div>
        <div style={{ position: "relative", minHeight: 280, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: "-4%", background: "linear-gradient(180deg,#f0d9b4 0%,#dfa877 46%,#8fb6d4 46%,#7ea6c6 100%)", animation: "lqkb 14s ease-in-out infinite alternate" }}>
            <div style={{ position: "absolute", left: "52%", top: "46%", width: 74, height: 74, margin: "-64px 0 0 -37px", borderRadius: "50%", background: "#c2643f", opacity: 0.92 }} />
            <div style={{ position: "absolute", left: "-14%", bottom: "46%", width: "64%", height: "22%", background: "#2f6b3f", borderRadius: "55% 45% 0 0/100% 100% 0 0", opacity: 0.85 }} />
            <div style={{ position: "absolute", right: "-12%", bottom: "46%", width: "52%", height: "17%", background: "#22301f", borderRadius: "45% 55% 0 0/100% 100% 0 0", opacity: 0.75 }} />
            <div style={{ position: "absolute", left: "44%", bottom: "34%", width: "14%", height: 5, borderRadius: 999, background: "rgba(244,241,232,.5)" }} />
            <div style={{ position: "absolute", left: "40%", bottom: "24%", width: "24%", height: 5, borderRadius: 999, background: "rgba(244,241,232,.35)" }} />
            <div style={{ position: "absolute", left: "10%", bottom: "28%", width: "34%", height: 8, background: "#8a5a3b", borderRadius: 4, transform: "rotate(3deg)", transformOrigin: "left" }} />
          </div>
          <Image
            src={IMPERDIBLE_IMGS.lagos.src}
            alt="Lago del parque"
            width={IMPERDIBLE_IMGS.lagos.width}
            height={IMPERDIBLE_IMGS.lagos.height}
            style={{ position: "absolute", inset: "-4%", width: "108%", height: "108%", objectFit: "cover", animation: "lqkb 14s ease-in-out infinite alternate" }}
          />
        </div>
      </div>

      <div style={{ position: "sticky", top: 130, marginBottom: 36, background: "var(--lqw,#c2643f)", borderRadius: 30, overflow: "hidden", boxShadow: "0 24px 60px rgba(34,48,31,.25)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div style={{ padding: "44px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(244,241,232,.65)", marginBottom: 14 }}>02 · Deporte</div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 34, fontWeight: 700, color: "#fdf6ec", lineHeight: 1.1, marginBottom: 14 }}>21 hoyos de disc golf</div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(253,246,236,.9)" }}>3.8 km de campo entre pastizales, calificado 4.5★ por la comunidad. Lleva tu disco o pide uno prestado.</p>
        </div>
        <div style={{ position: "relative", minHeight: 280, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: "-4%", background: "linear-gradient(180deg,#f4e4cc 0%,#e8cba0 56%,#c99e6a 56%,#b98d5f 100%)", animation: "lqkb 14s ease-in-out infinite alternate" }}>
            <div style={{ position: "absolute", left: "16%", top: "14%", width: 26, height: 26, borderRadius: "50%", background: "#c2643f", opacity: 0.85 }} />
            <div style={{ position: "absolute", right: "-12%", bottom: "44%", width: "56%", height: "20%", background: "#8a5a3b", borderRadius: "50% 50% 0 0/100% 100% 0 0", opacity: 0.45 }} />
            <div style={{ position: "absolute", left: "66%", bottom: "16%", width: 4, height: 74, background: "#22301f" }} />
            <div style={{ position: "absolute", left: "66%", bottom: "calc(16% + 46px)", width: 30, height: 18, marginLeft: -13, background: "#3a4536", borderRadius: "0 0 10px 10px" }} />
            <div style={{ position: "absolute", left: "26%", top: "40%", width: 30, height: 10, borderRadius: 999, background: "#f4f1e8", boxShadow: "0 2px 5px rgba(0,0,0,.2)", transform: "rotate(-14deg)" }} />
          </div>
          <Image
            src={IMPERDIBLE_IMGS.discGolf.src}
            alt="Prado deportivo"
            width={IMPERDIBLE_IMGS.discGolf.width}
            height={IMPERDIBLE_IMGS.discGolf.height}
            style={{ position: "absolute", inset: "-4%", width: "108%", height: "108%", objectFit: "cover", animation: "lqkb 14s ease-in-out infinite alternate" }}
          />
        </div>
      </div>

      <div style={{ position: "sticky", top: 156, background: "#22301f", borderRadius: 30, overflow: "hidden", boxShadow: "0 24px 60px rgba(34,48,31,.3)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
        <div style={{ padding: "44px 40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(244,241,232,.55)", marginBottom: 14 }}>03 · Mascotas</div>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 34, fontWeight: 700, color: "#f4f1e8", lineHeight: 1.1, marginBottom: 14 }}>2,000 m² sin correa</div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "rgba(244,241,232,.8)" }}>Área canina con obstáculos de agilidad, bebederos y doble puerta de seguridad. 4.6★ según sus mejores críticos.</p>
        </div>
        <div style={{ position: "relative", minHeight: 280, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: "-4%", background: "linear-gradient(180deg,#3a4536 0%,#2c3829 56%,#22301f 56%,#1b2519 100%)", animation: "lqkb 14s ease-in-out infinite alternate" }}>
            <div style={{ position: "absolute", right: "16%", top: "14%", width: 34, height: 34, borderRadius: "50%", background: "#f4f1e8", opacity: 0.9 }} />
            <div style={{ position: "absolute", left: "-12%", bottom: "44%", width: "58%", height: "18%", background: "#4c8a5c", borderRadius: "55% 45% 0 0/100% 100% 0 0", opacity: 0.35 }} />
            <div style={{ position: "absolute", left: "14%", bottom: "26%", width: 5, height: 30, background: "#8a5a3b", boxShadow: "20px 0 0 #8a5a3b, 40px 0 0 #8a5a3b, 60px 0 0 #8a5a3b" }} />
            <div style={{ position: "absolute", left: "13%", bottom: "calc(26% + 18px)", width: 72, height: 5, background: "#8a5a3b" }} />
            <div style={{ position: "absolute", left: "62%", bottom: "18%", width: 18, height: 18, borderRadius: "50%", background: "#c2643f", boxShadow: "0 2px 5px rgba(0,0,0,.3)" }} />
          </div>
          <Image
            src={IMPERDIBLE_IMGS.canina.src}
            alt="Parque para perros"
            width={IMPERDIBLE_IMGS.canina.width}
            height={IMPERDIBLE_IMGS.canina.height}
            style={{ position: "absolute", inset: "-4%", width: "108%", height: "108%", objectFit: "cover", animation: "lqkb 14s ease-in-out infinite alternate" }}
          />
        </div>
      </div>
    </div>
  );
}
