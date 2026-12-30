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
          position: "relative",
          background: "#f6efe0",
          color: "#2a2a24",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1200,
            height: 630,
            background: "linear-gradient(180deg, #f6efe0 0%, #e7eee4 55%, #d3e3e6 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 860,
            top: 64,
            width: 116,
            height: 116,
            borderRadius: 999,
            background: "#f5d2a0",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 770,
            top: 150,
            width: 270,
            height: 70,
            borderRadius: 999,
            background: "#fdfaf1",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 850,
            top: 98,
            width: 130,
            height: 110,
            borderRadius: 999,
            background: "#fdfaf1",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 1000,
            top: 172,
            width: 210,
            height: 56,
            borderRadius: 999,
            background: "#fbf6ea",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -160,
            top: 470,
            width: 1000,
            height: 420,
            borderRadius: "50% 50% 0 0",
            background: "#a9c6ae",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 520,
            top: 442,
            width: 940,
            height: 420,
            borderRadius: "50% 50% 0 0",
            background: "#7ba488",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -80,
            top: 562,
            width: 1400,
            height: 360,
            borderRadius: "50% 50% 0 0",
            background: "#6d9c82",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "58px 72px 52px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 16, height: 16, borderRadius: 999, background: "#4f7a5b" }} />
            <div
              style={{
                fontSize: 21,
                letterSpacing: 3,
                color: "rgba(42,42,36,0.72)",
                fontWeight: 600,
              }}
            >
              THIT LWIN SOE — SENIOR FLUTTER DEVELOPER
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, lineHeight: 1.06, fontWeight: 700, letterSpacing: -1.5 }}>
              Software for the
            </div>
            <div
              style={{
                fontSize: 84,
                lineHeight: 1.06,
                fontWeight: 700,
                letterSpacing: -1.5,
                color: "#3f7058",
              }}
            >
              way we read, learn
            </div>
            <div style={{ fontSize: 84, lineHeight: 1.06, fontWeight: 700, letterSpacing: -1.5 }}>
              &amp; remember.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 22,
              color: "#173025",
              fontWeight: 600,
            }}
          >
            <div>ThitKhet Reader · Momiyuri</div>
            <div>github.com/thitlwincoder</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
