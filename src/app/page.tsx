import { Activities } from "@/components/activities";
import { ComoLlegar } from "@/components/como-llegar";
import { FaqList } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Imperdibles } from "@/components/imperdibles";
import { Marquee } from "@/components/marquee";
import { Overlays } from "@/components/overlays";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Stats } from "@/components/stats";

export default function Home() {
  return (
    <div style={{ fontFamily: "'Karla',sans-serif", color: "#22301f", background: "linear-gradient(180deg,#f4f1e8 0%,#f1efe3 40%,#eaeedd 100%)" }}>
      <Overlays />
      <SiteHeader />
      <Hero />
      <Marquee />
      <Activities />
      <Stats />
      <Imperdibles />

      <div id="faq" style={{ maxWidth: 1080, margin: "0 auto", padding: "30px 24px 80px", scrollMarginTop: 90 }}>
        <div data-rv="left" style={{ fontSize: 12, fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--lqw,#c2643f)", marginBottom: 12 }}>Preguntas frecuentes</div>
        <h2 data-rv="left" style={{ fontFamily: "'Lora',serif", fontSize: "clamp(30px,4vw,44px)", fontWeight: 700, lineHeight: 1.08, margin: "0 0 40px", letterSpacing: "-.015em" }}>Antes de venir</h2>
        <FaqList />
      </div>

      <ComoLlegar />
      <SiteFooter />
    </div>
  );
}
