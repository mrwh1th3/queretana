"use client";

import { useEffect, useRef, useState } from "react";

// Ritmo "agil" horneado (default del prototipo)
const PRE = 350;
const DUR = 0.55;
const STAG = 55;

export function Overlays() {
  const [loading, setLoading] = useState(true);
  const [pop1, setPop1] = useState(false);
  const [pop2, setPop2] = useState(false);
  const pop1Closed = useRef(false);
  const p2done = useRef(false);

  useEffect(() => {
    const t1 = setTimeout(() => setLoading(false), PRE);
    const t2 = setTimeout(() => {
      if (!pop1Closed.current) setPop1(true);
    }, 2100);

    const ease = "cubic-bezier(.22,.61,.36,1)";
    const els = [...document.querySelectorAll<HTMLElement>("[data-rv]")];
    els.forEach((el) => {
      const k = el.getAttribute("data-rv");
      el.style.opacity = "0";
      el.style.transform =
        k === "left" ? "translateX(-40px)" : k === "scale" ? "scale(.93)" : "translateY(38px)";
      if (k === "blur") {
        el.style.filter = "blur(12px)";
        el.style.transform = "translateY(24px)";
      }
      el.style.transition = `opacity ${DUR}s ${ease}, transform ${DUR}s ${ease}, filter ${DUR}s ease`;
      el.style.willChange = "opacity, transform";
    });
    const pending = new Set(els);
    const counts = new Set(document.querySelectorAll<HTMLElement>("[data-count]"));
    const runCount = (el: HTMLElement) => {
      const target = parseFloat(el.getAttribute("data-count") ?? "0");
      const dec = parseInt(el.getAttribute("data-dec") ?? "0", 10);
      const suf = el.getAttribute("data-suf") ?? "";
      const t0 = performance.now();
      const dur = 1700;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * e).toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const check = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      let batch = 0;
      pending.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          pending.delete(el);
          const d = (batch++ % 5) * STAG;
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "none";
            el.style.filter = "none";
          }, d);
        }
      });
      counts.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) {
          counts.delete(el);
          runCount(el);
        }
      });
    };
    check();
    const t3 = setTimeout(check, 1000);
    const t4 = setTimeout(check, 2200);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);

    const onScroll = () => {
      if (p2done.current) return;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (max > 0 && h.scrollTop / max > 0.5) {
        p2done.current = true;
        setPop2(true);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const closePop1 = () => {
    pop1Closed.current = true;
    setPop1(false);
  };
  const closePop2 = () => {
    p2done.current = true;
    setPop2(false);
  };

  return (
    <>
      {loading && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "#22301f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ fontFamily: "'Lora',serif", fontSize: 30, fontWeight: 700, color: "#f4f1e8", letterSpacing: "-.01em" }}>La Queretana</div>
          <div style={{ width: 34, height: 34, borderRadius: "50%", border: "3px solid rgba(244,241,232,.2)", borderTopColor: "var(--lqw,#c2643f)", animation: "lqspin 1s linear infinite" }} />
        </div>
      )}

      {pop1 && (
        <div onClick={closePop1} style={{ position: "fixed", inset: 0, zIndex: 150, background: "rgba(34,48,31,.35)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ width: 420, maxWidth: "100%", background: "rgba(244,241,232,.88)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,.5)", borderRadius: 26, padding: 30, boxShadow: "0 30px 80px rgba(0,0,0,.35)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 800 }}>
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#3aa356", animation: "lqpulse 2s infinite" }} />
                Abierto hoy · 7:00 – 20:00 h
              </span>
              <button onClick={closePop1} style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(0,0,0,.12)", background: "rgba(255,255,255,.7)", cursor: "pointer", fontSize: 16, color: "#3a4536", fontFamily: "'Karla',sans-serif" }}>×</button>
            </div>
            <div style={{ fontFamily: "'Lora',serif", fontSize: 27, fontWeight: 700, lineHeight: 1.15, marginBottom: 10 }}>Planea tu visita en 2 minutos</div>
            <p style={{ margin: "0 0 18px", fontSize: 14.5, lineHeight: 1.55, color: "#5a6152" }}>Entrada libre, estacionamiento gratuito y 8+ actividades. El tip local: busca &quot;Secundaria Esperanza Cabrera&quot; en tu app de mapas.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <a href="#llegar" onClick={closePop1} className="lq-hv-in50" style={{ display: "inline-flex", alignItems: "center", background: "var(--lqa,#2f6b3f)", color: "#fff", borderRadius: 12, padding: "13px 22px", fontSize: 14, fontWeight: 800, textDecoration: "none", transition: "box-shadow .5s cubic-bezier(.22,.61,.36,1)" }}>Cómo llegar</a>
              <button onClick={closePop1} style={{ background: "transparent", border: "none", color: "#5a6152", fontSize: 13.5, fontWeight: 700, cursor: "pointer", fontFamily: "'Karla',sans-serif" }}>Ahora no</button>
            </div>
          </div>
        </div>
      )}

      {pop2 && (
        <div style={{ position: "fixed", left: "50%", bottom: 26, transform: "translateX(-50%)", zIndex: 140, width: 460, maxWidth: "calc(100vw - 40px)", background: "rgba(244,241,232,.88)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,.5)", borderRadius: 22, padding: "20px 22px", boxShadow: "0 20px 60px rgba(0,0,0,.3)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Lora',serif", fontSize: 18, fontWeight: 700, marginBottom: 3 }}>¿Te avisamos de eventos y cierres?</div>
              <div style={{ fontSize: 13, color: "#5a6152", lineHeight: 1.45 }}>Carreras, reforestaciones y avisos de clima, directo del parque.</div>
            </div>
            <button onClick={closePop2} style={{ width: 32, height: 32, flex: "none", borderRadius: "50%", border: "1px solid rgba(0,0,0,.12)", background: "rgba(255,255,255,.7)", cursor: "pointer", fontSize: 15, color: "#3a4536", fontFamily: "'Karla',sans-serif" }}>×</button>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <input placeholder="tu@correo.com" className="lq-fc-input" style={{ flex: 1, minWidth: 0, background: "rgba(255,255,255,.85)", border: "1px solid rgba(0,0,0,.1)", borderRadius: 999, padding: "12px 18px", fontSize: 13.5, fontFamily: "'Karla',sans-serif", outline: "none" }} />
            <button onClick={closePop2} className="lq-hv-in44" style={{ display: "inline-flex", alignItems: "center", background: "var(--lqa,#2f6b3f)", color: "#fff", border: "none", borderRadius: 12, padding: "12px 20px", fontSize: 13.5, fontWeight: 800, cursor: "pointer", fontFamily: "'Karla',sans-serif", transition: "box-shadow .5s cubic-bezier(.22,.61,.36,1)" }}>Avísame</button>
          </div>
        </div>
      )}
    </>
  );
}
