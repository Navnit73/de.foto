import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export interface OgImageOptions {
  eyebrow: string;
  title: string;
  detail?: string;
}

const INK = "#0A0A0A";
const MUTED = "#4B5563";
const ACCENT = "#FBBF24";
const PAPER = "#F3F4F6";

export function renderOgImage({ eyebrow, title, detail }: OgImageOptions): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FFFFFF",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: ACCENT,
              color: INK,
              fontSize: 26,
              fontWeight: 700,
              padding: "10px 22px",
              borderRadius: 999,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: title.length > 42 ? 56 : 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              color: INK,
            }}
          >
            {title}
          </div>
          {detail ? (
            <div style={{ display: "flex", marginTop: 24, fontSize: 30, color: MUTED }}>{detail}</div>
          ) : null}
          <div
            style={{
              display: "flex",
              marginTop: "auto",
              alignItems: "center",
              fontSize: 30,
              fontWeight: 700,
              color: INK,
            }}
          >
            <svg width="34" height="34" viewBox="0 0 512 512" style={{ marginRight: 14 }}>
              <rect x="24" y="24" width="464" height="464" rx="112" fill="#050505" />
              <circle cx="256" cy="256" r="118" stroke="#6E6E6E" strokeWidth="54" fill="none" />
              <path
                d="M 256 138 A 118 118 0 0 1 372.85 272.4"
                stroke="#5BB300"
                strokeWidth="54"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 372.85 272.4 A 118 118 0 0 1 256 374"
                stroke="#FFFFFF"
                strokeWidth="54"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            {SITE_NAME}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 360,
            background: PAPER,
            borderRadius: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              position: "relative",
              width: 245,
              height: 315,
              background: "#FFFFFF",
              border: `4px solid ${INK}`,
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", position: "absolute", top: 34, left: 0, right: 0, borderTop: `3px dashed ${ACCENT}` }} />
            <div style={{ display: "flex", position: "absolute", top: 208, left: 0, right: 0, borderTop: `3px dashed ${ACCENT}` }} />
            <div style={{ display: "flex", marginTop: 40, width: 128, height: 164, borderRadius: 999, background: "#D1D5DB" }} />
            <div style={{ display: "flex", marginTop: 8, width: 230, height: 140, borderRadius: 120, background: "#D1D5DB" }} />
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
