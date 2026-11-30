import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export interface OgImageOptions {
  eyebrow: string;
  title: string;
  detail?: string;
}

export function renderOgImage({ eyebrow, title, detail }: OgImageOptions): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F4F4F4",
          padding: 56,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            background: "#FFFFFF",
            borderRadius: 32,
            padding: 48,
            border: "2px solid #DEDAD6",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 40 }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                background: "#B45309",
                color: "#FFFFFF",
                fontSize: 22,
                fontWeight: 700,
                padding: "9px 22px",
                borderRadius: 999,
              }}
            >
              {eyebrow}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: title.length > 44 ? 48 : 56,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: -1.2,
                color: "#231212",
              }}
            >
              {title}
            </div>
            {detail ? (
              <div style={{ display: "flex", marginTop: 20, fontSize: 24, color: "#524848" }}>
                {detail}
              </div>
            ) : null}
            <div
              style={{
                display: "flex",
                marginTop: "auto",
                alignItems: "center",
                fontSize: 26,
                fontWeight: 800,
                color: "#231212",
              }}
            >
              <svg
                width="34"
                height="34"
                viewBox="0 0 512 512"
                style={{ marginRight: 12 }}
              >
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
              {SITE_NAME} · DE · AT · CH
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 310,
              background: "#E3E2F7",
              borderRadius: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                position: "relative",
                width: 210,
                height: 270,
                background: "#FFFFFF",
                border: "3px solid #231212",
                borderRadius: 12,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  position: "absolute",
                  top: 28,
                  left: 0,
                  right: 0,
                  borderTop: "2px dashed #B45309",
                }}
              />
              <div
                style={{
                  display: "flex",
                  position: "absolute",
                  top: 178,
                  left: 0,
                  right: 0,
                  borderTop: "2px dashed #B45309",
                }}
              />
              <div
                style={{
                  display: "flex",
                  marginTop: 34,
                  width: 108,
                  height: 138,
                  borderRadius: 999,
                  background: "#DEDAD6",
                }}
              />
              <div
                style={{
                  display: "flex",
                  marginTop: 10,
                  width: 196,
                  height: 105,
                  borderRadius: 100,
                  background: "#231212",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
