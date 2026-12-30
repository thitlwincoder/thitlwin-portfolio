import { ImageResponse } from "next/og";

export const dynamic = "force-static";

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
          background: "#7eafd0",
          color: "#f4f7f4",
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
            background: "linear-gradient(180deg, #6aa4cc 0%, #9cc4dc 42%, #d5e6ea 72%, #3f6d52 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 860,
            top: 64,
            width: 92,
            height: 92,
            borderRadius: 999,
            background: "#f0d7a0",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -160,
            top: 390,
            width: 1000,
            height: 420,
            borderRadius: "50% 50% 0 0",
            background: "#5d8a6c",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 520,
            top: 360,
            width: 940,
            height: 420,
            borderRadius: "50% 50% 0 0",
            background: "#3f6d52",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -80,
            top: 500,
            width: 1400,
            height: 360,
            borderRadius: "50% 50% 0 0",
            background: "#2c684c",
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
          <div style={{ fontSize: 22, color: "rgba(244,247,244,0.86)", fontWeight: 600 }}>
            Thit Lwin Soe — Senior Flutter Developer
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 72, lineHeight: 1.06, fontWeight: 600, letterSpacing: -1.5 }}>
              Software for the
            </div>
            <div style={{ fontSize: 72, lineHeight: 1.06, fontWeight: 600, letterSpacing: -1.5 }}>
              way we read, learn
            </div>
            <div style={{ fontSize: 72, lineHeight: 1.06, fontWeight: 600, letterSpacing: -1.5 }}>
              &amp; remember.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 22,
              color: "#f4f7f4",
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
