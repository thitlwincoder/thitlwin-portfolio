import { ImageResponse } from "next/og";

export const alt = "Thit Lwin Soe — Software for the way we read, learn & remember";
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
          background: "#0c0b0a",
          backgroundImage:
            "radial-gradient(60% 70% at 78% 18%, rgba(255,77,28,0.22) 0%, rgba(12,11,10,0) 70%), radial-gradient(50% 60% at 12% 95%, rgba(242,239,233,0.09) 0%, rgba(12,11,10,0) 70%)",
          color: "#f2efe9",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#ff4d1c" }} />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 5,
              color: "rgba(242,239,233,0.72)",
            }}
          >
            THIT LWIN SOE — SENIOR FLUTTER DEVELOPER
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.02, letterSpacing: -3 }}>Software for the</div>
          <div style={{ fontSize: 92, lineHeight: 1.02, letterSpacing: -3, color: "#ff4d1c" }}>
            way we read, learn
          </div>
          <div style={{ fontSize: 92, lineHeight: 1.02, letterSpacing: -3 }}>&amp; remember.</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242,239,233,0.18)",
            paddingTop: 24,
            fontSize: 24,
            color: "rgba(242,239,233,0.66)",
          }}
        >
          <div>ThitKhet Reader · Momiyuri</div>
          <div>github.com/thitlwincoder</div>
        </div>
      </div>
    ),
    size,
  );
}
