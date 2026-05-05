import { ImageResponse } from "next/og";
import { park } from "@/content/park";

export const alt = "Parque La Queretana — pulmón verde de Querétaro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #016e21 0%, #2d5a27 60%, #154212 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: 0.85,
          }}
        >
          {`${park.location.delegation} · ${park.location.city}`}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            {park.name}
          </div>
          <div
            style={{
              fontSize: 32,
              opacity: 0.9,
              maxWidth: 880,
              lineHeight: 1.3,
            }}
          >
            {`${park.area} · ${park.admission} · ${park.hours.days}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 24,
            opacity: 0.8,
            letterSpacing: 1,
          }}
        >
          parquelaqueretana
        </div>
      </div>
    ),
    { ...size },
  );
}
